import { Fish, Calendar, MapPin, Moon, Waves, Wind, Thermometer } from "lucide-react";

export type MoonPhase = "New Moon" | "Waxing Crescent" | "First Quarter" | "Waxing Gibbous" | "Full Moon" | "Waning Gibbous" | "Last Quarter" | "Waning Crescent";
export type TideState = "High" | "Low" | "Rising" | "Falling";

export interface Catch {
  id: string;
  species: string;
  weight: number; // lbs
  length: number; // inches
  location: string;
  date: string;
  image: string;
  angler: {
    name: string;
    avatar: string;
  };
  conditions: {
    tide: TideState;
    moonPhase: MoonPhase;
    waterTemp: number; // F
    windSpeed: number; // mph
    windDirection: string;
    weather: string;
  };
  notes: string;
}

export const MOCK_CATCHES: Catch[] = [
  {
    id: "1",
    species: "Striped Bass",
    weight: 28.5,
    length: 42,
    location: "Montauk Point, NY",
    date: "2024-10-15T05:30:00",
    image: "https://images.unsplash.com/photo-1596484552834-8a474d262137?q=80&w=2000&auto=format&fit=crop",
    angler: {
      name: "Jack O'Neill",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    conditions: {
      tide: "Falling",
      moonPhase: "Full Moon",
      waterTemp: 62,
      windSpeed: 15,
      windDirection: "NE",
      weather: "Overcast"
    },
    notes: "Caught on a topwater plug right at first light. Blitzing conditions."
  },
  {
    id: "2",
    species: "Redfish",
    weight: 12.2,
    length: 29,
    location: "Charleston, SC",
    date: "2024-11-02T14:15:00",
    image: "https://images.unsplash.com/photo-1544229986-e24c29d661e5?q=80&w=2000&auto=format&fit=crop",
    angler: {
      name: "Sarah Jenkins",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    conditions: {
      tide: "Rising",
      moonPhase: "Waxing Crescent",
      waterTemp: 71,
      windSpeed: 8,
      windDirection: "SE",
      weather: "Sunny"
    },
    notes: "Sight casted in the grass. Took a crab fly."
  },
  {
    id: "3",
    species: "Tarpon",
    weight: 85,
    length: 68,
    location: "Key West, FL",
    date: "2024-06-20T09:45:00",
    image: "https://images.unsplash.com/photo-1583308548232-2d12975949d2?q=80&w=2000&auto=format&fit=crop",
    angler: {
      name: "Mike Trout",
      avatar: "https://randomuser.me/api/portraits/men/88.jpg"
    },
    conditions: {
      tide: "High",
      moonPhase: "New Moon",
      waterTemp: 82,
      windSpeed: 12,
      windDirection: "E",
      weather: "Partly Cloudy"
    },
    notes: "Landed after a 45 minute fight. Released strong."
  },
  {
    id: "4",
    species: "Rainbow Trout",
    weight: 4.5,
    length: 22,
    location: "Madison River, MT",
    date: "2024-09-10T18:20:00",
    image: "https://images.unsplash.com/photo-1557876735-3032d8478443?q=80&w=2000&auto=format&fit=crop",
    angler: {
      name: "Alex River",
      avatar: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    conditions: {
      tide: "Low", // N/A really but keeping type consistency
      moonPhase: "First Quarter",
      waterTemp: 54,
      windSpeed: 5,
      windDirection: "W",
      weather: "Clear"
    },
    notes: "Evening hatch, dry fly action."
  }
];

export const MOON_PHASES: MoonPhase[] = [
  "New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", 
  "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"
];

export const TIDE_STATES: TideState[] = ["High", "Low", "Rising", "Falling"];
