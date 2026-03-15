import { Link, useLocation } from "wouter";
import { Car, User, LogOut, ShieldCheck, Navigation } from "lucide-react";
import { getAuthRole, clearAuthSession } from "@/lib/auth";
import { Button } from "../ui/Button";

export function Navbar() {
  const [_, setLocation] = useLocation();
  const role = getAuthRole();

  const handleLogout = () => {
    clearAuthSession();
    setLocation("/login");
  };

  return (
    <nav className="fixed top-0 inset-x-0 h-20 z-50 glass-panel border-b border-white/5 border-t-0 border-x-0 rounded-none">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
            <Car className="h-6 w-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            Apex<span className="text-primary">Drive</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {!role ? (
            <>
              <Link href="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors px-4">
                Sign In
              </Link>
              <Button onClick={() => setLocation("/register")}>Get Started</Button>
            </>
          ) : (
            <>
              {role === "user" && (
                <Link href="/bookings" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors mr-4">
                  My Bookings
                </Link>
              )}
              {role === "driver" && (
                <Link href="/driver/dashboard" className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mr-4">
                  <Navigation className="h-4 w-4" />
                  Dashboard
                </Link>
              )}
              {role === "admin" && (
                <Link href="/admin" className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mr-4">
                  <ShieldCheck className="h-4 w-4" />
                  Admin Panel
                </Link>
              )}
              <Button variant="ghost" size="icon" onClick={handleLogout} className="text-zinc-400 hover:text-white">
                <LogOut className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
