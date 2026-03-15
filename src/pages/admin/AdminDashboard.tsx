import { AdminLayout } from "@/components/layout/AdminLayout";
import { useGetAdminStats } from "@workspace/api-client-react";
import { Users, CarFront, Contact, CalendarCheck, Loader2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetAdminStats();

  if (isLoading) return (
    <AdminLayout>
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    </AdminLayout>
  );

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers || 0, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Total Drivers", value: stats?.totalDrivers || 0, icon: Contact, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Total Fleet", value: stats?.totalCars || 0, icon: CarFront, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Total Bookings", value: stats?.totalBookings || 0, icon: CalendarCheck, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  const chartData = [
    { name: "Users", count: stats?.totalUsers || 0 },
    { name: "Drivers", count: stats?.totalDrivers || 0 },
    { name: "Cars", count: stats?.totalCars || 0 },
    { name: "Bookings", count: stats?.totalBookings || 0 },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-zinc-400">Real-time statistics for the entire platform.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((stat, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl flex items-center gap-4">
            <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-400">{stat.label}</p>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Platform Metrics</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} 
                />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Live Status</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-zinc-400">Available Cars</span>
                <span className="font-bold text-emerald-400">{stats?.availableCars}</span>
              </div>
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(stats?.availableCars || 0) / (stats?.totalCars || 1) * 100}%`}} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-zinc-400">Active Rides</span>
                <span className="font-bold text-primary">{stats?.activeRides}</span>
              </div>
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: `${(stats?.activeRides || 0) / (stats?.totalBookings || 1) * 100}%`}} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
