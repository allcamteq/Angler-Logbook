import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { MOON_PHASES, TIDE_STATES, TIMES_OF_DAY, Catch } from "@/lib/mockData";
import { Camera, MapPin, Fish, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useCatches } from "@/lib/catchContext";

export default function LogCatch() {
  const { toast } = useToast();
  const [_, setLocation] = useLocation();
  const { addCatch } = useCatches();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock form state (in a real app use react-hook-form)
  const [formData, setFormData] = useState({
    species: "",
    weight: "",
    length: "",
    location: "",
    tide: "",
    moon: "",
    timeOfDay: "",
    hoursBeforeHighTide: "0",
    currentSpeed: "",
    windSpeed: "",
    windDirection: "",
    pressure: "",
    waterTemp: 65,
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create new catch object from form data
    const newCatch: Catch = {
      id: Math.random().toString(36).substr(2, 9),
      species: formData.species,
      weight: parseFloat(formData.weight) || 0,
      length: parseFloat(formData.length) || 0,
      location: formData.location,
      date: new Date().toISOString(),
      image: "https://images.unsplash.com/photo-1544229986-e24c29d661e5?q=80&w=2000&auto=format&fit=crop", // Placeholder
      angler: {
        name: "Jack O'Neill",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      conditions: {
        tide: (formData.tide as any) || "High",
        moonPhase: (formData.moon as any) || "New Moon",
        timeOfDay: (formData.timeOfDay as any) || "Morning",
        hoursBeforeHighTide: parseInt(formData.hoursBeforeHighTide) || 0,
        waterTemp: formData.waterTemp,
        currentSpeed: parseFloat(formData.currentSpeed) || 0,
        windSpeed: parseFloat(formData.windSpeed) || 0,
        windDirection: formData.windDirection || "N",
        pressure: parseFloat(formData.pressure) || 1013,
        weather: "Clear" // Default for now
      },
      notes: formData.notes
    };

    // Simulate API call
    setTimeout(() => {
      addCatch(newCatch);
      setIsSubmitting(false);
      toast({
        title: "Catch Logged!",
        description: `Your ${formData.species} has been added to your log.`,
      });
      setLocation("/");
    }, 1000);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="space-y-2">
          <h2 className="text-3xl font-serif font-bold text-primary">Log a Catch</h2>
          <p className="text-muted-foreground">Record the details of your latest landing.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Photo Upload Placeholder */}
          <div className="aspect-video bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-muted/70 transition-colors group">
            <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Upload Photo</span>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="species">Species</Label>
                <Input 
                  id="species" 
                  placeholder="e.g. Striped Bass" 
                  required 
                  value={formData.species}
                  onChange={(e) => setFormData({...formData, species: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <Input 
                    id="location" 
                    placeholder="e.g. Montauk" 
                    className="pl-9" 
                    required 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                  <MapPin className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs)</Label>
                <Input 
                  id="weight" 
                  type="number" 
                  step="0.1" 
                  placeholder="0.0"
                  value={formData.weight}
                  onChange={(e) => setFormData({...formData, weight: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="length">Length (in)</Label>
                <Input 
                  id="length" 
                  type="number" 
                  step="0.5" 
                  placeholder="0.0" 
                  value={formData.length}
                  onChange={(e) => setFormData({...formData, length: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-border/50">
              <h3 className="font-serif font-bold text-xl">Conditions</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Tide Phase</Label>
                  <Select 
                    value={formData.tide} 
                    onValueChange={(v) => setFormData({...formData, tide: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Tide" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIDE_STATES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Moon Phase</Label>
                  <Select
                    value={formData.moon} 
                    onValueChange={(v) => setFormData({...formData, moon: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Moon" />
                    </SelectTrigger>
                    <SelectContent>
                      {MOON_PHASES.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Time of Day</Label>
                  <Select
                    value={formData.timeOfDay} 
                    onValueChange={(v) => setFormData({...formData, timeOfDay: v})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Time" />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMES_OF_DAY.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Hours to High Tide</Label>
                   <Select
                     value={formData.hoursBeforeHighTide} 
                     onValueChange={(v) => setFormData({...formData, hoursBeforeHighTide: v})}
                   >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Hours" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="-2">-2 Hours</SelectItem>
                      <SelectItem value="-1">-1 Hour</SelectItem>
                      <SelectItem value="0">High Tide</SelectItem>
                      <SelectItem value="1">+1 Hour</SelectItem>
                      <SelectItem value="2">+2 Hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4 bg-secondary/10 p-4 rounded-lg border border-border/50">
                 <div className="flex justify-between items-center">
                    <Label className="text-base">Water Temp</Label>
                    <span className="text-lg font-mono text-primary">{formData.waterTemp}°F</span>
                 </div>
                 <Slider 
                   defaultValue={[65]} 
                   max={100} 
                   min={30} 
                   step={1} 
                   value={[formData.waterTemp]}
                   onValueChange={([v]) => setFormData(prev => ({ ...prev, waterTemp: v }))}
                   className="py-2"
                 />
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="current">Current (kts)</Label>
                    <Input 
                      id="current" 
                      type="number" 
                      step="0.1" 
                      placeholder="0.0" 
                      value={formData.currentSpeed}
                      onChange={(e) => setFormData({...formData, currentSpeed: e.target.value})}
                    />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="pressure">Pressure (hPa)</Label>
                    <Input 
                      id="pressure" 
                      type="number" 
                      step="1" 
                      placeholder="1013" 
                      value={formData.pressure}
                      onChange={(e) => setFormData({...formData, pressure: e.target.value})}
                    />
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="windSpeed">Wind Speed (mph)</Label>
                    <Input 
                      id="windSpeed" 
                      type="number" 
                      step="1" 
                      placeholder="0" 
                      value={formData.windSpeed}
                      onChange={(e) => setFormData({...formData, windSpeed: e.target.value})}
                    />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="windDirection">Wind Direction</Label>
                    <Select
                      value={formData.windDirection} 
                      onValueChange={(v) => setFormData({...formData, windDirection: v})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Direction" />
                      </SelectTrigger>
                      <SelectContent>
                        {["N", "NE", "E", "SE", "S", "SW", "W", "NW"].map(d => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                 </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea 
                id="notes" 
                placeholder="Lure used, fight details, weather conditions..." 
                className="min-h-[120px] text-base" 
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>
          </div>

          <div className="pt-4">
            <Button type="submit" className="w-full h-14 text-lg font-medium shadow-lg hover:shadow-primary/20 transition-all" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Saving Catch...
                </>
              ) : (
                <>
                  <Fish className="w-5 h-5 mr-2" /> Log Catch
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
