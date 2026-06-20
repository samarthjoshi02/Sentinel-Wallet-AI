"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";
import { User, Mail, Phone, ShieldCheck, ArrowLeft, LogOut, Save, Image as ImageIcon, Sparkles } from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateProfile, logout, loading } = useAuth();
  
  const [name, setName] = useState("");
  const [photoSeed, setPhotoSeed] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      setName(user.displayName || "");
      // Extract seed from dicebear URL if possible
      const match = user.photoURL?.match(/seed=(.*)/);
      setPhotoSeed(match ? match[1] : "sentinel");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-primary-bg flex justify-center items-center">
        <div className="w-8 h-8 rounded-full border-t-2 border-accent-green animate-spin" />
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${photoSeed || "sentinel"}`;
      await updateProfile(name, avatarUrl);
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-primary-bg flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-accent-green/5 blur-[120px] pointer-events-none" />

      <div className="absolute top-6 left-6">
        <Link href="/dashboard" className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <Logo className="justify-center" iconSize={36} />
          <h2 className="mt-6 text-3xl font-extrabold text-white font-sans">User Profile</h2>
          <p className="mt-2 text-xs text-gray-400">
            Configure your account identity & key parameters
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${photoSeed || "sentinel"}`}
                alt="Profile Avatar"
                className="w-24 h-24 rounded-full border-2 border-accent-green bg-black/60 p-1"
              />
              <div className="absolute bottom-0 right-0 bg-accent-green text-black p-1.5 rounded-full shadow-lg">
                <ImageIcon className="w-4 h-4" />
              </div>
            </div>
            <span className="text-xs text-gray-400">UID: {user.uid}</span>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Display Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="Your Name"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Avatar Bot Seed</label>
              <div className="relative">
                <Sparkles className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="text"
                  value={photoSeed}
                  onChange={(e) => setPhotoSeed(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
                  placeholder="bot-seed-name"
                />
              </div>
              <p className="text-[10px] text-gray-500">Changes the generated avatar using RoboHash seeds.</p>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Linked Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="email"
                  disabled
                  value={user.email || "No Email linked"}
                  className="w-full bg-black/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Linked Phone</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-500" />
                <input
                  type="tel"
                  disabled
                  value={user.phoneNumber || "No Phone linked"}
                  className="w-full bg-black/60 border border-white/5 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs bg-white/5 p-3 rounded-xl border border-white/5">
              <ShieldCheck className="w-5 h-5 text-accent-green" />
              <div>
                <div className="text-white font-semibold">Account Status</div>
                <div className="text-gray-400">Verified Web3 zkLogin Session active.</div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-accent-green text-black font-bold py-3 rounded-xl hover:opacity-90 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                {saving ? "Saving..." : "Save Profile"}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl hover:bg-red-500/20 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
