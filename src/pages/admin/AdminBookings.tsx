import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListBookings } from "@workspace/api-client-react";
import { format } from "date-fns";

export default function AdminBookings() {
  const { data: bookings } = useListBookings();

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'text-amber-400 bg-amber-400/10';
      case 'confirmed': return 'text-blue-400 bg-blue-400/10';
      case 'in_progress': return 'text-indigo-400 bg-indigo-400/10';
      case 'completed': return 'text-emerald-400 bg-emerald-400/10';
      case 'cancelled': return 'text-red-400 bg-red-400/10';
      default: return 'text-zinc-400 bg-zinc-800';
    }
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-white mb-2">All Bookings</h1>
        <p className="text-zinc-400">Monitor all platform ride activity.</p>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10 text-zinc-400">
            <tr>
              <th className="px-6 py-4 font-medium">ID / Time</th>
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-6 py-4 font-medium">Car</th>
              <th className="px-6 py-4 font-medium">Driver</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {bookings?.map((booking) => (
              <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-mono text-xs text-zinc-500">#{booking.id}</span>
                  <br/>
                  <span className="text-white whitespace-nowrap">{format(new Date(booking.bookingTime), 'MMM d, h:mm a')}</span>
                </td>
                <td className="px-6 py-4 text-white">
                  {booking.user?.name}<br/><span className="text-xs text-zinc-400">{booking.user?.email}</span>
                </td>
                <td className="px-6 py-4 font-medium text-white">{booking.car?.name}</td>
                <td className="px-6 py-4 text-zinc-400">{booking.driver?.name || "Unassigned"}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${getStatusColor(booking.rideStatus)}`}>
                    {booking.rideStatus.replace('_', ' ')}
                  </span>
                </td>
              </tr>
            ))}
            {bookings?.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-zinc-500">No bookings found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
