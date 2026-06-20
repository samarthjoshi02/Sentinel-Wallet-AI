"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ProductPreview } from "@/components/ProductPreview";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  Sliders,
  Play,
  Layers,
  Fingerprint,
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();

  const explorePlatform = () => {
    if (user) {
      router.push("/dashboard");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="relative min-h-screen bg-primary-bg overflow-x-hidden flex flex-col justify-between">
      {/* Sticky Header */}
      <Navbar />

      {/* Hero Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[20%] w-[350px] h-[350px] rounded-full bg-accent-green/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-accent-green/5 blur-[150px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-36 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex-1">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-300 text-xs font-semibold mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-ping" />
          <span className="text-accent-green glow-text-green font-bold mr-1">Sui Overflow 2026</span>
          Autonomous Policy Framework
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto">
          Autonomous Finance. <br />
          <span className="bg-gradient-to-r from-white via-gray-300 to-accent-green bg-clip-text text-transparent">
            Intelligent Control.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Manage personal finances, automate trading strategies, monitor expenses, and empower AI agents with programmable financial permissions on Sui.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <button
            suppressHydrationWarning
            onClick={() => router.push(user ? "/dashboard" : "/signup")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent-green text-black font-bold text-base px-8 py-4 rounded-full hover:bg-accent-green/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent-green/20 glow-btn"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            suppressHydrationWarning
            onClick={explorePlatform}
            className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-semibold text-base px-8 py-4 rounded-full transition-all active:scale-95"
          >
            Explore Platform
          </button>
        </div>

        {/* Floating Cards Simulation Visual */}
        <div className="relative max-w-5xl mx-auto">
          <div className="glass-panel p-4 sm:p-6 rounded-3xl border border-white/10 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4 text-left">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <span className="text-xs text-gray-500 font-mono">https://app.sentinelwallet.ai/overview</span>
            </div>
            
            {/* Simulation Dashboard mockup */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <div className="text-xs text-gray-500 mb-1">PERSONAL CAPITAL</div>
                <div className="text-2xl font-bold text-white">$14,248.60</div>
                <div className="text-[10px] text-accent-green mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +12.4% this month
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <div className="text-xs text-gray-500 mb-1">BUSINESS BOARD RESERVE</div>
                <div className="text-2xl font-bold text-white">$84,350.00</div>
                <div className="text-[10px] text-gray-400 mt-1">Pending payments: $4,200</div>
              </div>
              <div className="bg-[#181818]/60 border border-accent-green/20 p-5 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-accent-green/5 blur-2xl pointer-events-none" />
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs text-accent-green font-bold">AI BOT PROTOCOL</span>
                  <span className="text-[9px] bg-accent-green/10 text-accent-green px-1.5 py-0.5 rounded font-mono uppercase">DeepBook</span>
                </div>
                <div className="text-2xl font-bold text-white">420.00 USDC</div>
                <div className="text-[10px] text-gray-400 mt-1">Remaining budget out of $500</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grids */}
      <section id="features" className="py-20 border-t border-white/5 bg-gradient-to-b from-primary-bg via-[#0E0E0E] to-primary-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Why Sentinel Wallet AI?</h2>
            <p className="text-gray-400 text-sm max-w-md mx-auto mt-3">
              Combines robust daily money splitting tools with the cutting-edge power of programmable smart contracts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="glass-card p-6 rounded-2xl text-left border border-white/5">
              <Sliders className="w-8 h-8 text-accent-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Programmable Rules</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Build granular on-chain policies to define exactly how much your AI can trade and which smart contracts it is allowed to interact with.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-left border border-white/5">
              <ShieldCheck className="w-8 h-8 text-accent-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Self-Enforced Ceiling</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Rules are compiled into smart contracts. If an AI agent attempts to bypass constraints, the transaction is rejected at the validator level.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-left border border-white/5">
              <Zap className="w-8 h-8 text-accent-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Real-Time Syncing</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Synchronize and manage offline bank cards, digital wallets, and shared group costs in a fast, beautiful fintech dashboard.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl text-left border border-white/5">
              <Fingerprint className="w-8 h-8 text-accent-green mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">zkLogin Integration</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Verify identities using standard Web2 accounts (like Gmail and Google Auth) while generating secure Web3 SUI cryptographic signatures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Preview Accordions */}
      <ProductPreview />

      {/* FAQ Section Accordion */}
      <FaqSection />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
