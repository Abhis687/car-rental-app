import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { getAuthRole } from "@/lib/auth";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      throwOnError: false,
    },
    mutations: {
      throwOnError: false,
    },
  },
});

// Pages
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import DriverLogin from "./pages/auth/DriverLogin";
import AdminLogin from "./pages/auth/AdminLogin";
import MyBookings from "./pages/user/MyBookings";
import DriverDashboard from "./pages/driver/DriverDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCars from "./pages/admin/AdminCars";
import AdminDrivers from "./pages/admin/AdminDrivers";
import AdminBookings from "./pages/admin/AdminBookings";

// Helper for protected routes
function ProtectedRoute({ component: Component, allowedRole }: { component: any, allowedRole: string }) {
  const role = getAuthRole();
  const [_, setLocation] = useLocation();
  
  if (role !== allowedRole) {
    // Quick mount effect to redirect smoothly
    setTimeout(() => {
      if (!role) setLocation("/login");
      else setLocation("/");
    }, 0);
    return null;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public/Auth Routes */}
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/driver/login" component={DriverLogin} />
      <Route path="/admin/login" component={AdminLogin} />

      {/* User Routes */}
      <Route path="/bookings">
        {() => <ProtectedRoute component={MyBookings} allowedRole="user" />}
      </Route>

      {/* Driver Routes */}
      <Route path="/driver/dashboard">
        {() => <ProtectedRoute component={DriverDashboard} allowedRole="driver" />}
      </Route>

      {/* Admin Routes */}
      <Route path="/admin">
        {() => <ProtectedRoute component={AdminDashboard} allowedRole="admin" />}
      </Route>
      <Route path="/admin/cars">
        {() => <ProtectedRoute component={AdminCars} allowedRole="admin" />}
      </Route>
      <Route path="/admin/drivers">
        {() => <ProtectedRoute component={AdminDrivers} allowedRole="admin" />}
      </Route>
      <Route path="/admin/bookings">
        {() => <ProtectedRoute component={AdminBookings} allowedRole="admin" />}
      </Route>

      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
