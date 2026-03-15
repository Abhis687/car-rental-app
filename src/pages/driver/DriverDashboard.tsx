import { useGetDriverBookings, useStartRide, useFinishRide, getGetDriverBookingsQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/Button";
import { useQueryClient } from "@tanstack/react-query";
import { User, LogOut, Navigation } from "lucide-react";
import { clearAuthSession } from "@/lib/auth";
import { useLocation } from "wouter";

export default function DriverDashboard() {
  const { data: bookings, isLoading } = useGetDriverBookings();
  const queryClient = useQueryClient();
  const [_, setLocation] = useLocation();

  const startMutation = useStartRide({
    mutation: { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetDriverBookingsQueryKey() }) }
  });
  
  const finishMutation = useFinishRide({
    mutation: { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetDriverBookingsQueryKey() }) }
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <nav className="border-b border-white/10 bg-zinc-900/50 p-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Navigation className="h-6 w-6" />
            </div>
            <span className="font-display font-bold text-xl text-white">Driver Portal</span>
          </div>
          <Button variant="ghost" onClick={() => { clearAuthSession(); setLocation('/driver/login'); }}>
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 pt-12">
        <h1 className="text-3xl font-display font-bold text-white mb-8">My Assignments</h1>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => <div key={i} className="h-32 bg-zinc-900/50 rounded-2xl animate-pulse border border-white/5" />)}
          </div>
        ) : bookings?.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl border-dashed border-2 border-white/10">
            <h3 className="text-xl font-bold text-white">No active assignments</h3>
            <p className="text-zinc-400 mt-2">Take a break, you have no pending rides.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings?.map((booking) => (
              <div key={booking.id} className="glass-card p-6 rounded-2xl border-l-4" 
                   style={{ borderLeftColor: booking.rideStatus === 'in_progress' ? 'hsl(var(--primary))' : 'hsl(var(--border))' }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-white`}>
                        {booking.rideStatus.replace('_', ' ')}
                      </span>
                      <span className="text-sm text-zinc-400 font-medium">
                        {format(new Date(booking.bookingTime), 'MMM d, yyyy • h:mm a')}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1">{booking.car?.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <User className="h-4 w-4" />
                      Passenger: <span className="text-white">{booking.user?.name}</span> ({booking.user?.email})
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {(booking.rideStatus === 'pending' || booking.rideStatus === 'confirmed') && (
                      <Button 
                        onClick={() => startMutation.mutate({ bookingId: booking.id })}
                        isLoading={startMutation.isPending && startMutation.variables?.bookingId === booking.id}
                      >
                        Start Ride
                      </Button>
                    )}
                    {booking.rideStatus === 'in_progress' && (
                      <Button 
                        variant="secondary"
                        onClick={() => finishMutation.mutate({ bookingId: booking.id })}
                        isLoading={finishMutation.isPending && finishMutation.variables?.bookingId === booking.id}
                      >
                        Finish Ride
                      </Button>
                    )}
                    {booking.rideStatus === 'completed' && (
                      <div className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-xl font-medium text-sm border border-emerald-500/20">
                        Ride Completed
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
