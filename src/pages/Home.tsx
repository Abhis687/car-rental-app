import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useListCars, useCreateBooking, getListBookingsQueryKey, getListCarsQueryKey } from "@workspace/api-client-react";
import { formatCurrency } from "@/lib/utils";
import { Calendar, User, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { getAuthRole } from "@/lib/auth";
import { useLocation } from "wouter";

export default function Home() {
  const { data: cars, isLoading } = useListCars({ status: "available" });
  const [selectedCar, setSelectedCar] = useState<number | null>(null);

  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Luxury abstract background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">
            Elevate Your <span className="text-gradient-primary">Journey</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            Experience premium mobility with our curated fleet of luxury vehicles and professional chauffeurs. Arrive in style.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' })}>
              Browse Fleet
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet" className="max-w-7xl mx-auto px-4 mt-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-white">Available Vehicles</h2>
            <p className="text-zinc-400 mt-2">Ready for immediate booking</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[400px] rounded-2xl bg-zinc-900/50 animate-pulse border border-white/5" />
            ))}
          </div>
        ) : cars?.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-3xl">
            <Car className="h-16 w-16 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white">No cars available</h3>
            <p className="text-zinc-400 mt-2">Check back later for available vehicles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars?.map((car) => (
              <div key={car.id} className="glass-card rounded-3xl overflow-hidden group flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  {/* luxury black car realistic */}
                  <img 
                    src={car.imageUrl || "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80"} 
                    alt={car.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-500/20 flex items-center gap-1.5 backdrop-blur-md">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available
                    </span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white">{car.name}</h3>
                    <div className="text-right">
                      <span className="text-xl font-bold text-primary">{formatCurrency(car.pricePerKm)}</span>
                      <span className="text-xs text-zinc-500 block">per km</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-8 flex-1">
                    <div className="flex items-center gap-3 text-sm text-zinc-400">
                      <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center">
                        <User className="h-4 w-4 text-zinc-300" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{car.driver?.name || "Unassigned"}</p>
                        <p className="text-xs">Professional Chauffeur</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => setSelectedCar(car.id)}>
                    Book This Ride
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {selectedCar && (
        <BookingModal 
          carId={selectedCar} 
          onClose={() => setSelectedCar(null)} 
        />
      )}
    </div>
  );
}

import { Car } from "lucide-react";

function BookingModal({ carId, onClose }: { carId: number, onClose: () => void }) {
  const [bookingTime, setBookingTime] = useState("");
  const queryClient = useQueryClient();
  const [_, setLocation] = useLocation();
  const role = getAuthRole();
  const [error, setError] = useState("");

  const bookMutation = useCreateBooking({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListCarsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getListBookingsQueryKey() });
        setLocation("/bookings");
      },
      onError: (err: any) => {
        setError(err.message || "Failed to book car. Are you logged in?");
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) {
      setLocation("/login");
      return;
    }
    if (!bookingTime) return;
    
    // Format to ISO-8601 for backend
    const dateStr = new Date(bookingTime).toISOString();
    bookMutation.mutate({ data: { carId, bookingTime: dateStr } });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <h3 className="text-2xl font-display font-bold text-white mb-2">Schedule Ride</h3>
        <p className="text-zinc-400 text-sm mb-6">Select when you want to be picked up.</p>
        
        {error && (
          <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-xl text-sm text-destructive flex items-center gap-2">
            <AlertCircle className="h-4 w-4" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            type="datetime-local" 
            label="Pickup Date & Time"
            value={bookingTime}
            onChange={(e) => setBookingTime(e.target.value)}
            required
            min={new Date().toISOString().slice(0, 16)}
          />
          
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="ghost" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1" isLoading={bookMutation.isPending}>
              Confirm Booking
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
