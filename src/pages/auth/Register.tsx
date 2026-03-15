import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useRegisterUser } from "@workspace/api-client-react";
import { setAuthSession } from "@/lib/auth";
import { Car } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const [_, setLocation] = useLocation();

  const registerMutation = useRegisterUser({
    mutation: {
      onSuccess: (data) => {
        setAuthSession(data.token, "user");
        setLocation("/");
      },
      onError: (err: any) => {
        setError(err.error?.message || "Failed to create account");
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    registerMutation.mutate({ data: formData });
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-full lg:w-[480px] flex flex-col justify-center px-8 sm:px-16 py-12 bg-background relative z-10">
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
          <Car className="h-6 w-6" />
          <span className="font-display font-bold text-xl text-white">ApexDrive</span>
        </Link>

        <div className="mb-10 mt-16">
          <h1 className="text-3xl font-display font-bold text-white mb-3">Create an account</h1>
          <p className="text-zinc-400">Join the premium mobility network.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <Input 
            label="Phone Number" 
            type="tel" 
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            minLength={6}
          />

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full mt-6" isLoading={registerMutation.isPending}>
            Create Account
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:text-primary/80 font-medium">
            Sign in
          </Link>
        </p>
      </div>

      <div className="hidden lg:block flex-1 relative">
        {/* luxury car highway dark */}
        <img 
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1600&q=80" 
          alt="Luxury travel" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
      </div>
    </div>
  );
}
