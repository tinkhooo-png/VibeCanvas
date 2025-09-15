import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SelectionProvider } from "@/contexts/selection-context";
import Home from "@/pages/home";
import AdminStats from "@/pages/admin-stats";
import StartPage from "@/pages/start";
import WizardPage from "@/pages/wizard";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/">
        <Redirect to="/start" />
      </Route>
      <Route path="/start" component={StartPage} />
      <Route path="/wizard/:step" component={WizardPage} />
      <Route path="/admin/stats" component={AdminStats} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="vibe-canvas-theme">
        <SelectionProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </SelectionProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
