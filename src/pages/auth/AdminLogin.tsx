import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useLoginAdmin } from "@workspace/api-client-react";
import { setAuthSession } from "@/lib/auth";
import { ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [_, setLocation] = useLocation();

  const loginMutation = useLoginAdmin({
    mutation: {
      onSuccess: (data) => {
        setAuthSession(data.token, "admin");
        setLocation("/admin");
      },
      onError: (err: any) => {
        setError(err.data?.message || err.message || "Invalid admin credentials");
      }
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #fff 0%, transparent 40%)' }} />
      
      <div className="w-full max-w-md border border-white/10 bg-zinc-900/80 shadow-2xl rounded-3xl p-8 relative z-10 backdrop-blur-xl">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10">
            <ShieldCheck className="h-8 w-8" />
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-display font-bold text-white mb-2">System Administration</h1>
          <p className="text-zinc-400 text-sm">Secure access required.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setError(""); loginMutation.mutate({ data: { email, password } }); }} className="space-y-5">
          <Input 
            label="Admin Email" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Master Password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-sm text-destructive text-center">{error}</p>}
          <Button type="submit" variant="secondary" className="w-full mt-2" isLoading={loginMutation.isPending}>
            Authenticate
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
