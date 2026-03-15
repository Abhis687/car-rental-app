import { Navbar } from "@/components/layout/Navbar";
import { useListBookings } from "@workspace/api-client-react";
import { format } from "date-fns";
import { CalendarClock, MapPin, Loader2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function MyBookings() {
  const { data: bookings, isLoading } = useListBookings();

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'confirmed': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'in_progress': return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
      case 'completed': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'cancelled': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-zinc-400 bg-zinc-800 border-zinc-700';
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 pt-32">
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-white mb-2">My Bookings</h1>
          <p className="text-zinc-400">View and manage your ride history.</p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
        ) : bookings?.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl">
            <CalendarClock className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white">No bookings yet</h3>
            <p className="text-zinc-400 mt-2">When you book a ride, it will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings?.map((booking) => (
              <div key={booking.id} className="glass-card p-6 rounded-2xl flex flex-col md:flex-row md:items-center gap-6">
                <div className="h-24 w-32 shrink-0 rounded-xl overflow-hidden bg-zinc-800">
                  <img 
                    src={booking.car?.imageUrl || "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&q=80"} 
                    alt={booking.car?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white">{booking.car?.name}</h3>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(booking.rideStatus)} uppercase tracking-wider`}>
                      {booking.rideStatus.replace('_', ' ')}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-zinc-400">
                    <div className="flex items-center gap-1.5">
                      <CalendarClock className="h-4 w-4" />
                      {format(new Date(booking.bookingTime), 'MMM d, yyyy • h:mm a')}
                    </div>
                    {booking.driver && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        Driver: {booking.driver.name}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-white">{formatCurrency(booking.car?.pricePerKm || 0)} <span className="text-sm font-normal text-zinc-400">/km</span></p>
                  <p className="text-xs text-zinc-500 mt-1">Booking #{booking.id}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
