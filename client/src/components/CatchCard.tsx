import { Catch } from "@/lib/mockData";
import { Calendar, MapPin, Wind, Waves, Moon, Ruler, Weight, Thermometer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { format } from "date-fns";

interface CatchCardProps {
  data: Catch;
}

export default function CatchCard({ data }: CatchCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={data.image} 
          alt={data.species} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
        
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex justify-between items-end">
            <div>
              <h3 className="font-serif text-2xl font-bold leading-tight">{data.species}</h3>
              <div className="flex items-center gap-1 text-white/80 text-sm mt-1">
                <MapPin className="w-3 h-3" />
                <span>{data.location}</span>
              </div>
            </div>
            <div className="text-right">
               <span className="block text-2xl font-bold font-mono tracking-tighter">{data.weight}<span className="text-sm font-sans font-normal ml-1">lbs</span></span>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground border-b border-border/50 pb-3">
          <div className="flex items-center gap-2">
            <img src={data.angler.avatar} alt={data.angler.name} className="w-6 h-6 rounded-full border border-border" />
            <span className="font-medium text-foreground">{data.angler.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{format(new Date(data.date), "MMM d, yyyy")}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Conditions</span>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-xs px-1.5 py-0.5 h-auto font-normal bg-blue-100/50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                <Waves className="w-3 h-3 mr-1" /> {data.conditions.tide}
              </Badge>
              <Badge variant="secondary" className="text-xs px-1.5 py-0.5 h-auto font-normal bg-indigo-100/50 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800">
                <Moon className="w-3 h-3 mr-1" /> {data.conditions.moonPhase}
              </Badge>
              {data.conditions.pressure && (
                <Badge variant="secondary" className="text-xs px-1.5 py-0.5 h-auto font-normal bg-slate-100/50 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300 border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] mr-1">hPa</span> {data.conditions.pressure}
                </Badge>
              )}
            </div>
          </div>
          
          <div className="space-y-1">
             <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Details</span>
             <div className="flex items-center gap-3 text-sm text-foreground/80">
                <div className="flex items-center gap-1" title="Water Temp">
                  <Thermometer className="w-3.5 h-3.5 text-muted-foreground" />
                  {data.conditions.waterTemp}°
                </div>
                <div className="flex items-center gap-1" title="Length">
                  <Ruler className="w-3.5 h-3.5 text-muted-foreground" />
                  {data.length}"
                </div>
                <div className="flex items-center gap-1" title="Wind">
                  <Wind className="w-3.5 h-3.5 text-muted-foreground" />
                  {data.conditions.windSpeed}mph
                </div>
             </div>
          </div>
        </div>

        {data.notes && (
          <div className="bg-muted/30 p-3 rounded-md text-sm italic text-muted-foreground border border-border/50">
            "{data.notes}"
          </div>
        )}
      </CardContent>
    </Card>
  );
}
