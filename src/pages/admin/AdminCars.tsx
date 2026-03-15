import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListCars, useCreateCar, useListDrivers, getListCarsQueryKey, CarStatus } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";

export default function AdminCars() {
  const { data: cars } = useListCars();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Fleet Management</h1>
          <p className="text-zinc-400">Add and manage vehicles in your fleet.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Car
        </Button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10 text-zinc-400">
            <tr>
              <th className="px-6 py-4 font-medium">Car Info</th>
              <th className="px-6 py-4 font-medium">Price per km</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Assigned Driver</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {cars?.map((car) => (
              <tr key={car.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-16 rounded overflow-hidden bg-zinc-800">
                      {car.imageUrl && <img src={car.imageUrl} alt={car.name} className="w-full h-full object-cover" />}
                    </div>
                    <span className="font-bold text-white">{car.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-zinc-300">{formatCurrency(car.pricePerKm)}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${
                    car.status === 'available' ? 'bg-emerald-500/10 text-emerald-400' :
                    car.status === 'in_use' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-amber-500/10 text-amber-400'
                  }`}>
                    {car.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400">
                  {car.driver?.name || "Unassigned"}
                </td>
              </tr>
            ))}
            {cars?.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-8 text-center text-zinc-500">No cars found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isAddOpen && <AddCarModal onClose={() => setIsAddOpen(false)} />}
    </AdminLayout>
  );
}

function AddCarModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({ name: "", imageUrl: "", pricePerKm: "", driverId: "" });
  const { data: drivers } = useListDrivers();
  const queryClient = useQueryClient();
  
  const createMutation = useCreateCar({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListCarsQueryKey() });
        onClose();
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({
      data: {
        name: formData.name,
        imageUrl: formData.imageUrl || null,
        pricePerKm: Number(formData.pricePerKm),
        driverId: formData.driverId ? Number(formData.driverId) : null
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-8">
        <h3 className="text-xl font-bold text-white mb-6">Add New Vehicle</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Car Name / Model" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <Input 
            label="Image URL (optional)" 
            value={formData.imageUrl}
            onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
          />
          <Input 
            label="Price per KM ($)" 
            type="number" step="0.01" min="0"
            value={formData.pricePerKm}
            onChange={(e) => setFormData({...formData, pricePerKm: e.target.value})}
            required
          />
          
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-zinc-300">Assign Driver (optional)</label>
            <select 
              className="flex h-12 w-full rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={formData.driverId}
              onChange={(e) => setFormData({...formData, driverId: e.target.value})}
            >
              <option value="">-- No driver --</option>
              {drivers?.map(d => (
                <option key={d.id} value={d.id}>{d.name} ({d.isAvailable ? 'Available' : 'Busy'})</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="flex-1" isLoading={createMutation.isPending}>Save Car</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
