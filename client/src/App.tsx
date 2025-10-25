import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Search from "./pages/Search";
import RestaurantProfile from "./pages/RestaurantProfile";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import RestaurantDashboard from "./pages/dashboard/RestaurantDashboard";
import SuperuserPanel from "./pages/dashboard/SuperuserPanel";
import { useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/search"} component={Search} />
      <Route path={"/restaurant/:slug"} component={RestaurantProfile} />
      <Route path={"/login"} component={Login} />
      <Route path={"/register"} component={Register} />
      <Route path={"/dashboard/restaurant/*"} component={RestaurantDashboard} />
      <Route path={"/dashboard/admin/*"} component={SuperuserPanel} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - Theme is switchable to support dark/light mode
// - RTL support for Arabic language
// - Use `useTheme` hook to toggle theme and language

function App() {
  // Set RTL support based on language preference
  useEffect(() => {
    const lang = localStorage.getItem('language') || 'ar';
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
