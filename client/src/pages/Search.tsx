import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import CatchCard from "@/components/CatchCard";
import { MOCK_CATCHES } from "@/lib/mockData";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, X, Fish, History } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(["Montauk", "Striped Bass", "Full Moon"]);

  const filteredCatches = useMemo(() => {
    if (!searchQuery) return [];
    return MOCK_CATCHES.filter(c => {
      return c.species.toLowerCase().includes(searchQuery.toLowerCase()) || 
             c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
             c.notes.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery]);

  const handleSearch = (term: string) => {
    setSearchQuery(term);
  };

  const clearSearch = () => setSearchQuery("");

  return (
    <Layout>
      <div className="p-4 space-y-6">
        <header className="space-y-4 sticky top-0 z-20 bg-background/95 backdrop-blur-sm pb-2 border-b border-border/40 -mx-4 px-4 pt-2">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-3.5 w-5 h-5 text-primary" />
            <Input 
              placeholder="Search catches, locations, notes..." 
              className="pl-10 h-12 text-lg bg-muted/40 border-border/60 shadow-sm focus-visible:ring-primary/20" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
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
        </header>

        <div className="space-y-6">
          {!searchQuery && (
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

          {searchQuery && (
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-muted-foreground">
                {filteredCatches.length > 0 ? `Found ${filteredCatches.length} results` : 'No results found'}
              </h2>
              
              <div className="grid gap-4">
                {filteredCatches.map((item) => (
                  <CatchCard key={item.id} data={item} />
                ))}
              </div>

              {filteredCatches.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Fish className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>Try adjusting your search terms.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
