import Layout from "@/components/Layout";
import CatchCard from "@/components/CatchCard";
import { useCatches } from "@/lib/catchContext";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { catches } = useCatches();
  const recentCatches = [...catches].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Layout>
      <div className="space-y-8 max-w-5xl mx-auto">
        {/* Welcome / Stats Summary */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Good Morning, Jack</h2>
              <p className="text-muted-foreground text-lg mt-1">Tide is rising at Montauk Point.</p>
            </div>
            <Link href="/log">
              <Button className="md:hidden w-full shadow-lg">
                <Plus className="w-4 h-4 mr-2" /> Log Catch
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-card border border-border rounded-xl p-4 md:p-6 flex flex-col items-center justify-center shadow-sm hover:border-primary/20 transition-colors">
              <span className="text-3xl md:text-5xl font-mono font-bold text-primary mb-1">{catches.length}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium">Total Catches</span>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 md:p-6 flex flex-col items-center justify-center shadow-sm hover:border-primary/20 transition-colors">
              <span className="text-3xl md:text-5xl font-mono font-bold text-primary mb-1">{new Set(catches.map(c => c.species)).size}</span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium">Species</span>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 md:p-6 flex flex-col items-center justify-center shadow-sm hover:border-primary/20 transition-colors">
              <span className="text-3xl md:text-5xl font-mono font-bold text-primary mb-1">42<span className="text-lg md:text-2xl ml-1 text-muted-foreground/60">lbs</span></span>
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground font-medium">Personal Best</span>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-border/40 pb-2">
            <h3 className="font-serif text-xl md:text-2xl font-bold">Recent Catches</h3>
            <Link href="/explore">
              <Button variant="ghost" className="text-primary hover:text-primary/80">
                View All <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentCatches.map((item) => (
              <CatchCard key={item.id} data={item} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
