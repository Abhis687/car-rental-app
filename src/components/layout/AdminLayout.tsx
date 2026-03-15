import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, CarFront, Users, CalendarCheck, LogOut } from "lucide-react";
import { clearAuthSession } from "@/lib/auth";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Cars", href: "/admin/cars", icon: CarFront },
    { label: "Drivers", href: "/admin/drivers", icon: Users },
    { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 fixed inset-y-0 left-0 glass-panel border-r border-white/5 border-y-0 rounded-none flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-lg text-white">Apex Admin</span>
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? "text-primary" : ""}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={() => {
              clearAuthSession();
              setLocation("/admin/login");
            }}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-400 hover:bg-white/5 hover:text-white transition-all"
          >
            <LogOut className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pl-64">
        <div className="p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

// Temporary import replacement since ShieldCheck wasn't in lucide-react import above
import { ShieldCheck } from "lucide-react";
