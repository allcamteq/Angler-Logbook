import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import CatchCard from "@/components/CatchCard";
import { useCatches } from "@/lib/catchContext";
import { TIDE_STATES, MOON_PHASES, TIMES_OF_DAY } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, X, Fish, History, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export default function Search() {
  const { catches } = useCatches();
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(["Montauk", "Striped Bass", "Full Moon"]);
  
  // Advanced filters state
  const [filters, setFilters] = useState({
    tide: "all",
    moonPhase: "all",
    timeOfDay: "all",
    currentSpeedMin: 0,
    windSpeedMax: 50,
    pressureMin: 980,
    hoursBeforeHighTide: "all"
  });

  const filteredCatches = useMemo(() => {
    return catches.filter(c => {
      // Text search
      const matchesSearch = !searchQuery || 
        c.species.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.notes.toLowerCase().includes(searchQuery.toLowerCase());
        
      // Advanced filters
      const matchesTide = filters.tide === "all" || c.conditions.tide === filters.tide;
      const matchesMoon = filters.moonPhase === "all" || c.conditions.moonPhase === filters.moonPhase;
      const matchesTime = filters.timeOfDay === "all" || c.conditions.timeOfDay === filters.timeOfDay;
      const matchesCurrent = c.conditions.currentSpeed >= filters.currentSpeedMin;
      const matchesWind = c.conditions.windSpeed <= filters.windSpeedMax;
      const matchesPressure = c.conditions.pressure >= filters.pressureMin;
      const matchesHoursHigh = filters.hoursBeforeHighTide === "all" || 
        Math.abs(c.conditions.hoursBeforeHighTide - parseInt(filters.hoursBeforeHighTide as string)) <= 1; // within 1 hour

      return matchesSearch && matchesTide && matchesMoon && matchesTime && 
             matchesCurrent && matchesWind && matchesPressure && matchesHoursHigh;
    });
  }, [searchQuery, filters, catches]);

  const activeFilterCount = Object.values(filters).filter(v => v !== "all" && v !== 0 && v !== 50 && v !== 980).length;

  const handleSearch = (term: string) => {
    setSearchQuery(term);
  };

  const clearSearch = () => setSearchQuery("");
  
  const clearFilters = () => setFilters({
    tide: "all",
    moonPhase: "all",
    timeOfDay: "all",
    currentSpeedMin: 0,
    windSpeedMax: 50,
    pressureMin: 980,
    hoursBeforeHighTide: "all"
  });

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <header className="space-y-4 sticky top-0 z-20 bg-background/95 backdrop-blur-sm pb-2 border-b border-border/40 -mx-4 px-4 pt-2">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-3.5 w-5 h-5 text-primary" />
              <Input 
                placeholder="Search catches..." 
                className="pl-10 h-12 text-lg bg-muted/40 border-border/60 shadow-sm focus-visible:ring-primary/20" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-1 top-1 h-10 w-10 text-muted-foreground hover:text-foreground"
                  onClick={clearSearch}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="h-12 w-12 shrink-0 relative border-border/60 bg-muted/40">
                  <SlidersHorizontal className="w-5 h-5" />
                  {activeFilterCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border border-background" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Advanced Filters</SheetTitle>
                  <SheetDescription>
                    Filter catches by environmental conditions.
                  </SheetDescription>
                </SheetHeader>
                
                <div className="py-6 space-y-6">
                  {/* Tide & Time */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Timing</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Tide State</Label>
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
                        <Label>Hours to High Tide</Label>
                        <Select 
                          value={filters.hoursBeforeHighTide.toString()} 
                          onValueChange={(v) => setFilters(prev => ({ ...prev, hoursBeforeHighTide: v }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Any Time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Any Time</SelectItem>
                            <SelectItem value="-2">-2 Hours</SelectItem>
                            <SelectItem value="-1">-1 Hour</SelectItem>
                            <SelectItem value="0">High Tide</SelectItem>
                            <SelectItem value="1">+1 Hour</SelectItem>
                            <SelectItem value="2">+2 Hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Time of Day</Label>
                      <Select 
                        value={filters.timeOfDay} 
                        onValueChange={(v) => setFilters(prev => ({ ...prev, timeOfDay: v }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Any Time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Any Time</SelectItem>
                          {TIMES_OF_DAY.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Environment */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Conditions</h4>
                    
                    <div className="space-y-2">
                      <Label>Moon Phase</Label>
                      <Select 
                        value={filters.moonPhase} 
                        onValueChange={(v) => setFilters(prev => ({ ...prev, moonPhase: v }))}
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

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label>Min Current Speed</Label>
                          <span className="text-xs text-muted-foreground">{filters.currentSpeedMin} knots</span>
                        </div>
                        <Slider 
                          value={[filters.currentSpeedMin]} 
                          max={10} 
                          step={0.5} 
                          onValueChange={([v]) => setFilters(prev => ({ ...prev, currentSpeedMin: v }))} 
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label>Max Wind Speed</Label>
                          <span className="text-xs text-muted-foreground">{filters.windSpeedMax} mph</span>
                        </div>
                        <Slider 
                          value={[filters.windSpeedMax]} 
                          max={50} 
                          step={5} 
                          onValueChange={([v]) => setFilters(prev => ({ ...prev, windSpeedMax: v }))} 
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label>Min Pressure</Label>
                          <span className="text-xs text-muted-foreground">{filters.pressureMin} mbar</span>
                        </div>
                        <Slider 
                          value={[filters.pressureMin]} 
                          max={1050} 
                          min={980}
                          step={5} 
                          onValueChange={([v]) => setFilters(prev => ({ ...prev, pressureMin: v }))} 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" className="flex-1" onClick={clearFilters}>
                      Reset
                    </Button>
                    <SheetTrigger asChild>
                      <Button className="flex-1">Apply Filters</Button>
                    </SheetTrigger>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          
          {activeFilterCount > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {filters.tide !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2 whitespace-nowrap">
                  Tide: {filters.tide}
                </Badge>
              )}
              {filters.timeOfDay !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2 whitespace-nowrap">
                  Time: {filters.timeOfDay}
                </Badge>
              )}
              {filters.moonPhase !== "all" && (
                <Badge variant="secondary" className="gap-1 pl-2 whitespace-nowrap">
                  Moon: {filters.moonPhase}
                </Badge>
              )}
              {filters.currentSpeedMin > 0 && (
                <Badge variant="secondary" className="gap-1 pl-2 whitespace-nowrap">
                  Current &gt; {filters.currentSpeedMin}kts
                </Badge>
              )}
            </div>
          )}
        </header>

        <div className="space-y-6">
          {!searchQuery && activeFilterCount === 0 && (
            <section>
              <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                <History className="w-4 h-4" /> Recent Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <Button 
                    key={term} 
                    variant="secondary" 
                    className="rounded-full bg-secondary/30 hover:bg-secondary/50 border border-secondary/50 text-secondary-foreground"
                    onClick={() => handleSearch(term)}
                  >
                    {term}
                  </Button>
                ))}
              </div>
            </section>
          )}

          <div className="space-y-6 max-w-5xl mx-auto">
            <h2 className="font-serif text-lg md:text-xl font-bold text-muted-foreground">
              {filteredCatches.length > 0 ? `Found ${filteredCatches.length} results` : 'No results found'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCatches.map((item) => (
                <CatchCard key={item.id} data={item} />
              ))}
            </div>

            {filteredCatches.length === 0 && (
              <div className="text-center py-12 md:py-24 text-muted-foreground bg-muted/10 rounded-xl border border-dashed border-border">
                <Fish className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p className="text-lg">No catches match your criteria.</p>
                <Button variant="link" onClick={clearFilters}>Clear filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
