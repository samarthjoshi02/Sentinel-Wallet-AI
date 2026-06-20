"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";
import { isFirebaseConfigured } from "@/utils/firebase";
import { Mail, Lock, Phone, User, ShieldAlert, Sparkles, ArrowLeft } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const { user, signUpWithEmail, isDemoMode, error, setError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError(null);
    try {
      await signUpWithEmail(email, password, name);
      // Store/update profile metadata in local storage for instant state syncing
      const stored = localStorage.getItem("sentinel_demo_user");
      let u = stored ? JSON.parse(stored) : {};
      u.displayName = name || u.displayName || "";
      u.phoneNumber = phoneNumber || u.phoneNumber || null;
      localStorage.setItem("sentinel_demo_user", JSON.stringify(u));
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent-green/5 blur-[120px] pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to landing
        </Link>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <Logo className="justify-center" iconSize={40} />
          <h2 className="mt-6 text-3xl font-extrabold text-white">Create Account</h2>
          <p className="mt-2 text-xs text-gray-400">
            Sign up to deploy programmable agent policies
          </p>
        </div>

        {/* Demo mode indicator */}
        {!isFirebaseConfigured && (
          <div className="bg-accent-green/5 border border-accent-green/20 rounded-2xl p-4 text-xs space-y-2 text-gray-300">
            <div className="flex items-center gap-2 text-accent-green font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Auth Sandbox Active
            </div>
            <p>
              Firebase configurations are not loaded. Registering in sandbox mode will immediately create a secure mock session with any input details.
            </p>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl">
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Phone Number (Optional)</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="At least 6 characters"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-100 transition-colors text-sm disabled:opacity-50 mt-2"
            >
              {loading ? "Registering..." : "Create Account"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-accent-green hover:underline font-semibold">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
