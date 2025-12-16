import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import CatchCard from "@/components/CatchCard";
import { useCatches } from "@/lib/catchContext";
import { MOON_PHASES, TIDE_STATES } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, X, Fish } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


export default function Explore() {
  const { catches } = useCatches();
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    species: "all",
    tide: "all",
    moon: "all"
  });

  const uniqueSpecies = Array.from(new Set(catches.map(c => c.species)));

  const filteredCatches = useMemo(() => {
    return catches.filter(c => {
      const matchesSearch = c.species.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            c.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSpecies = filters.species === "all" || c.species === filters.species;
      const matchesTide = filters.tide === "all" || c.conditions.tide === filters.tide;
      const matchesMoon = filters.moon === "all" || c.conditions.moonPhase === filters.moon;

      return matchesSearch && matchesSpecies && matchesTide && matchesMoon;
    });
  }, [searchQuery, filters, catches]);

  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length;

  const clearFilters = () => setFilters({ species: "all", tide: "all", moon: "all" });

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <header className="space-y-4 sticky top-0 z-20 bg-background/95 backdrop-blur-sm pb-2 border-b border-border/40 -mx-4 px-4 pt-2">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search species, locations..." 
                className="pl-9 bg-muted/40 border-border/60" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 relative">
                  <Filter className="w-4 h-4" />
                  {activeFilterCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border border-background" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filter Catches</SheetTitle>
                  <SheetDescription>
                    Narrow down catches by conditions.
                  </SheetDescription>
                </SheetHeader>
                
                <div className="py-6 space-y-6">
                  <div className="space-y-2">
                    <Label>Species</Label>
                    <Select 
                      value={filters.species} 
                      onValueChange={(v) => setFilters(prev => ({ ...prev, species: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Species" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Species</SelectItem>
                        {uniqueSpecies.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Tide Phase</Label>
                    <Select 
                      value={filters.tide} 
                      onValueChange={(v) => setFilters(prev => ({ ...prev, tide: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Tides" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Tides</SelectItem>
                        {TIDE_STATES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Moon Phase</Label>
                    <Select 
                      value={filters.moon} 
                      onValueChange={(v) => setFilters(prev => ({ ...prev, moon: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="All Phases" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Phases</SelectItem>
                        {MOON_PHASES.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button variant="ghost" onClick={clearFilters} className="w-full text-muted-foreground hover:text-destructive">
                    Clear Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {activeFilterCount > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {filters.species !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2" onClick={() => setFilters(prev => ({ ...prev, species: "all" }))}>
                  {filters.species} <X className="w-3 h-3 cursor-pointer" />
                </Badge>
              )}
              {filters.tide !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2" onClick={() => setFilters(prev => ({ ...prev, tide: "all" }))}>
                  {filters.tide} <X className="w-3 h-3 cursor-pointer" />
                </Badge>
              )}
              {filters.moon !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2" onClick={() => setFilters(prev => ({ ...prev, moon: "all" }))}>
                  {filters.moon} <X className="w-3 h-3 cursor-pointer" />
                </Badge>
              )}
            </div>
          )}
        </header>

        <div className="space-y-6 max-w-5xl mx-auto">
          <h2 className="font-serif text-lg md:text-xl font-bold text-muted-foreground">
            Found {filteredCatches.length} {filteredCatches.length === 1 ? 'catch' : 'catches'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCatches.map((item) => (
              <CatchCard key={item.id} data={item} />
            ))}
          </div>

          {filteredCatches.length === 0 && (
            <div className="text-center py-12 md:py-24 text-muted-foreground bg-muted/10 rounded-xl border border-dashed border-border">
              <Fish className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p className="text-lg">No catches match your filters.</p>
              <Button variant="link" onClick={clearFilters}>Clear all filters</Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
