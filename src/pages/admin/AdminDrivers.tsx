import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useListDrivers, useCreateDriver, getListDriversQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";

export default function AdminDrivers() {
  const { data: drivers } = useListDrivers();
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Driver Management</h1>
          <p className="text-zinc-400">Manage chauffeur accounts.</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <Plus className="h-4 w-4 mr-2" /> Add Driver
        </Button>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 border-b border-white/10 text-zinc-400">
            <tr>
              <th className="px-6 py-4 font-medium">Driver</th>
              <th className="px-6 py-4 font-medium">Contact</th>
              <th className="px-6 py-4 font-medium">License</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {drivers?.map((driver) => (
              <tr key={driver.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{driver.name}</td>
                <td className="px-6 py-4 text-zinc-400">
                  {driver.email}<br/><span className="text-xs">{driver.phone}</span>
                </td>
                <td className="px-6 py-4 text-zinc-300 font-mono text-xs">{driver.licenseNumber}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    driver.isAvailable ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {driver.isAvailable ? 'Available' : 'On Ride'}
                  </span>
                </td>
              </tr>
            ))}
            {drivers?.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-8 text-center text-zinc-500">No drivers found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {isAddOpen && <AddDriverModal onClose={() => setIsAddOpen(false)} />}
    </AdminLayout>
  );
}

function AddDriverModal({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", licenseNumber: "", password: "" });
  const queryClient = useQueryClient();
  
  const createMutation = useCreateDriver({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListDriversQueryKey() });
        onClose();
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate({ data: formData });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-8">
        <h3 className="text-xl font-bold text-white mb-6">Create Driver Account</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <Input label="Email Address" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          <Input label="Phone Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
          <Input label="License Number" value={formData.licenseNumber} onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})} required />
          <Input label="Initial Password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required minLength={6} />

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="flex-1" isLoading={createMutation.isPending}>Save Driver</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
