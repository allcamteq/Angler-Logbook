import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import LogCatch from "@/pages/LogCatch";
import Explore from "@/pages/Explore";
import Search from "@/pages/Search";
import { CatchProvider } from "@/lib/catchContext";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/log" component={LogCatch} />
      <Route path="/explore" component={Explore} />
      <Route path="/search" component={Search} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CatchProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </CatchProvider>
    </QueryClientProvider>
  );
}

export default App;
