import Layout from "@/components/Layout";
import CatchCard from "@/components/CatchCard";
import { useCatches } from "@/lib/catchContext";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { catches } = useCatches();
  const recentCatches = [...catches].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Welcome / Stats Summary */}
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-primary">Good Morning, Jack</h2>
            <p className="text-muted-foreground">Tide is rising at Montauk Point.</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-card border border-border rounded-xl p-3 flex flex-col items-center justify-center shadow-sm">
              <span className="text-3xl font-mono font-bold text-primary">{catches.length}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Catches</span>
            </div>
            <div className="bg-card border border-border rounded-xl p-3 flex flex-col items-center justify-center shadow-sm">
              <span className="text-3xl font-mono font-bold text-primary">{new Set(catches.map(c => c.species)).size}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Species</span>
            </div>
            <div className="bg-card border border-border rounded-xl p-3 flex flex-col items-center justify-center shadow-sm">
              <span className="text-3xl font-mono font-bold text-primary">PB</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">42 lbs</span>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold">Recent Catches</h3>
            <Link href="/explore">
              <span className="text-xs font-medium text-primary cursor-pointer hover:underline">View All</span>
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentCatches.map((item) => (
              <CatchCard key={item.id} data={item} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
