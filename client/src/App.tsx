import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";
import DashboardPage from "@/pages/dashboard";
import AdUnitsPage from "@/pages/ad-units";
import PaymentsPage from "@/pages/payments";
import WebsitesPage from "@/pages/websites";
import InsightsPage from "@/pages/insights";
import ReferralProgramPage from "@/pages/referral";
import PriorityProgramPage from "@/pages/priority";
import HelpCenterPage from "@/pages/help";

function Router() {
  return (
    <Switch>
      <Route path="/" component={DashboardPage} />
      <Route path="/ad-units" component={AdUnitsPage} />
      <Route path="/payments" component={PaymentsPage} />
      <Route path="/websites" component={WebsitesPage} />
      <Route path="/insights" component={InsightsPage} />
      <Route path="/referral" component={ReferralProgramPage} />
      <Route path="/priority" component={PriorityProgramPage} />
      <Route path="/help" component={HelpCenterPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between p-4 border-b bg-background">
                <div className="flex items-center gap-2">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <h1 className="text-xl font-bold text-foreground">Monetization Dashboard</h1>
                </div>
                <ThemeToggle />
              </header>
              <main className="flex-1 overflow-y-auto p-6 bg-background">
                <div className="max-w-7xl mx-auto">
                  <Router />
                </div>
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
