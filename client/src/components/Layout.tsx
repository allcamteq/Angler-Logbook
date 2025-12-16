import { Link, useLocation } from "wouter";
import { Compass, PlusCircle, Home, User, Anchor, Search } from "lucide-react";
import texture from "@assets/generated_images/subtle_topographic_map_background_texture.png";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const NavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => {
    const isActive = location === href;
    return (
      <Link href={href}>
        <div className={`flex flex-col items-center justify-center p-2 cursor-pointer transition-all duration-300 ${isActive ? 'text-primary scale-110' : 'text-muted-foreground hover:text-foreground'}`}>
          <Icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-2' : 'stroke-1.5'}`} />
          <span className="text-[10px] font-medium tracking-wider uppercase">{label}</span>
        </div>
      </Link>
    );
  };

  const DesktopNavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => {
    const isActive = location === href;
    return (
       <Link href={href}>
        <Button variant="ghost" className={`gap-2 ${isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
          <Icon className="w-4 h-4" />
          {label}
        </Button>
       </Link>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-hidden flex flex-col">
      {/* Texture Overlay */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-multiply"
        style={{ backgroundImage: `url(${texture})`, backgroundSize: '400px' }}
      />

      {/* Top Navigation / Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <Anchor className="w-6 h-6 text-primary" />
                <h1 className="font-serif text-xl font-bold tracking-tight text-primary">Angler's Log</h1>
              </div>
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              <DesktopNavItem href="/" icon={Home} label="Home" />
              <DesktopNavItem href="/search" icon={Search} label="Search" />
              <DesktopNavItem href="/explore" icon={Compass} label="Explore" />
            </div>
          </div>

          <div className="flex items-center gap-4">
             <Link href="/log">
               <Button className="hidden md:flex gap-2 shadow-lg hover:shadow-primary/20">
                 <PlusCircle className="w-4 h-4" /> Log Catch
               </Button>
             </Link>
            <div className="w-8 h-8 rounded-full bg-secondary/30 border border-secondary flex items-center justify-center cursor-pointer hover:bg-secondary/50 transition-colors">
              <User className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto pb-24 md:pb-12 pt-6 px-4 md:px-6">
        {children}
      </main>

      {/* Bottom Navigation (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-t border-border shadow-lg">
        <div className="max-w-md mx-auto px-6 h-20 flex items-center justify-between">
          <NavItem href="/" icon={Home} label="Home" />
          
          <NavItem href="/search" icon={Search} label="Search" />

          <Link href="/log">
            <div className="relative -top-5 mx-2">
              <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl flex items-center justify-center transform transition-transform hover:scale-105 active:scale-95 cursor-pointer border-4 border-background">
                <PlusCircle className="w-8 h-8" />
              </div>
            </div>
          </Link>
          
          <NavItem href="/explore" icon={Compass} label="Explore" />
        </div>
      </nav>
    </div>
  );
}
