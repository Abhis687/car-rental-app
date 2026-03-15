import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useLoginDriver } from "@workspace/api-client-react";
import { setAuthSession } from "@/lib/auth";
import { Navigation } from "lucide-react";

export default function DriverLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [_, setLocation] = useLocation();

  const loginMutation = useLoginDriver({
    mutation: {
      onSuccess: (data) => {
        setAuthSession(data.token, "driver");
        setLocation("/driver/dashboard");
      },
      onError: (err: any) => {
        setError(err.data?.message || err.message || "Invalid driver credentials");
      }
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #3b82f6 0%, transparent 40%)' }} />
      
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 relative z-10">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <Navigation className="h-8 w-8" />
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-display font-bold text-white mb-2">Driver Portal</h1>
          <p className="text-zinc-400 text-sm">Sign in to manage your rides.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setError(""); loginMutation.mutate({ data: { email, password } }); }} className="space-y-5">
          <Input 
            label="Driver Email" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-sm text-destructive text-center">{error}</p>}
          <Button type="submit" className="w-full mt-2" isLoading={loginMutation.isPending}>
            Access Portal
          </Button>
        </form>

        <div className="mt-8 text-center">
          <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">
            &larr; Return to main site
          </Link>
        </div>
      </div>
    </div>
  );
}
