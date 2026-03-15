import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useLoginUser } from "@workspace/api-client-react";
import { setAuthSession } from "@/lib/auth";
import { Car, ArrowRight } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [_, setLocation] = useLocation();

  const loginMutation = useLoginUser({
    mutation: {
      onSuccess: (data) => {
        setAuthSession(data.token, "user");
        setLocation("/");
      },
      onError: (err: any) => {
        setError(err.data?.message || err.message || "Invalid credentials");
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    loginMutation.mutate({ data: { email, password } });
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side form */}
      <div className="w-full lg:w-[480px] flex flex-col justify-center px-8 sm:px-16 py-12 bg-background relative z-10">
        <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
          <Car className="h-6 w-6" />
          <span className="font-display font-bold text-xl text-white">ApexDrive</span>
        </Link>

        <div className="mb-10 mt-16">
          <h1 className="text-3xl font-display font-bold text-white mb-3">Welcome back</h1>
          <p className="text-zinc-400">Enter your details to access your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" className="w-full mt-4" isLoading={loginMutation.isPending}>
            Sign In
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:text-primary/80 font-medium">
            Sign up
          </Link>
        </p>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col gap-3">
          <Link href="/driver/login" className="text-sm text-zinc-400 hover:text-white flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
            Sign in as Driver <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/admin/login" className="text-sm text-zinc-400 hover:text-white flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
            Sign in as Administrator <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Right side image */}
      <div className="hidden lg:block flex-1 relative">
        {/* luxury car steering wheel interior */}
        <img 
          src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1600&q=80" 
          alt="Luxury interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
      </div>
    </div>
  );
}
