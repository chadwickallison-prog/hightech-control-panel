// Design Philosophy: Swiss aerospace mission-control shell with dark graphite theme, cyan telemetry accents, and executive-grade operational clarity.
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import GlobalReportControls from "./components/GlobalReportControls";
import { ThemeProvider } from "./contexts/ThemeContext";
import ActionWorkbench from "./pages/ActionWorkbench";
import ControlDetail from "./pages/ControlDetail";
import Home from "./pages/Home";
import TeamDashboard from "./pages/TeamDashboard";
import NetworkTools from "./pages/NetworkTools";
import ReportingHub from "./pages/ReportingHub";
import USNetworkMap from "./pages/USNetworkMap";
import StateDetail from "./pages/StateDetail";
import CityDetail from "./pages/CityDetail";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/controls/:slug"} component={ControlDetail} />
      <Route path={"/teams/:slug"} component={TeamDashboard} />
      <Route path={"/tools/network"} component={NetworkTools} />
      <Route path={"/tools/network/:toolId"} component={NetworkTools} />
      <Route path={"/map"} component={USNetworkMap} />
      <Route path={"/map/:stateCode"} component={StateDetail} />
      <Route path={"/map/:stateCode/:citySlug"} component={CityDetail} />
      <Route path={"/tools/action/:teamSlug/:actionSlug"} component={ActionWorkbench} />
      <Route path={"/reporting"} component={ReportingHub} />
      <Route path={"/reporting/:segment"} component={ReportingHub} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <GlobalReportControls />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
