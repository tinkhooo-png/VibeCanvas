import { Switch, Route, Redirect } from "wouter";
import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SelectionProvider } from "@/contexts/selection-context";
import { useAuth } from "@/hooks/useAuth";
import Home from "@/pages/home";
import AdminStats from "@/pages/admin-stats";
import StartPage from "@/pages/start";
import WizardPage from "@/pages/wizard";
import NotFound from "@/pages/not-found";
import { Footer } from "@/components/footer";
import { useEffect } from "react";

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
  // Track session on app load
  useEffect(() => {
    const trackSession = async () => {
      try {
        await apiRequest("POST", "/api/analytics/session", {
          userAgent: navigator.userAgent,
          completedWizard: "false", // Will be updated if user completes wizard
        });
      } catch (error) {
        console.error("Failed to track session:", error);
        // Don't block the app if analytics fails
      }
    };

    trackSession();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="vibe-canvas-theme">
        <SelectionProvider>
          <TooltipProvider>
            <div className="min-h-screen flex flex-col">
              <div className="flex-1">
                <Toaster />
                <Router />
              </div>
              <Footer />
            </div>
          </TooltipProvider>
        </SelectionProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
