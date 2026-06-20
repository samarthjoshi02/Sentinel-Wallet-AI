"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Shield, Bell, Building, Brain, Settings, CheckCircle, Save } from "lucide-react";

export default function SettingsPage() {
  const { user, isDemoMode, updateProfile } = useAuth();
  
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "banks" | "notifications">("profile");

  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phoneNumber || "");
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [notifTrades, setNotifTrades] = useState(true);
  const [notifBreaches, setNotifBreaches] = useState(true);
  const [notifBanks, setNotifBanks] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(async () => {
      await updateProfile(name);
      setSaving(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 800);
  };

  const tabs = [
    { id: "profile", name: "Profile Settings", icon: <User className="w-4 h-4" /> },
    { id: "security", name: "Security & Keys", icon: <Shield className="w-4 h-4" /> },
    { id: "banks", name: "Connected Banks", icon: <Building className="w-4 h-4" /> },
    { id: "notifications", name: "Notification Preferences", icon: <Bell className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="pb-4 border-b border-white/5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
          <Settings className="w-7 h-7 text-accent-green" /> Settings
        </h1>
        <p className="text-xs text-gray-400 mt-1">Configure profile details, linked banks, and blockchain parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Tabs */}
        <div className="lg:col-span-4 bg-dark-grey rounded-3xl border border-white/5 p-4 space-y-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setSavedSuccess(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                activeTab === tab.id
                  ? "bg-accent-green text-black"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Right Side: Tab Contents */}
        <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl min-h-[400px]">
          {activeTab === "profile" && (
            <form onSubmit={handleProfileSave} className="space-y-6 text-xs">
              <h2 className="text-base font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Profile Settings
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-semibold">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-accent-green/50"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-semibold">Avatar seed</label>
                  <input
                    type="text"
                    disabled
                    value="Bot Seed Managed in User Profile"
                    className="w-full bg-black/60 border border-white/5 rounded-xl p-3 text-gray-500 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-semibold">Linked Email</label>
                  <input
                    type="email"
                    disabled
                    value={email || "No Email linked"}
                    className="w-full bg-black/60 border border-white/5 rounded-xl p-3 text-gray-500 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-semibold">Linked Phone</label>
                  <input
                    type="tel"
                    disabled
                    value={phone || "No Phone linked"}
                    className="w-full bg-black/60 border border-white/5 rounded-xl p-3 text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-accent-green text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save Profile Details"}
                </button>
                {savedSuccess && (
                  <span className="text-accent-green flex items-center gap-1 text-[11px] font-bold">
                    <CheckCircle className="w-4 h-4" /> Changes saved!
                  </span>
                )}
              </div>
            </form>
          )}

          {activeTab === "security" && (
            <div className="space-y-6 text-xs text-gray-400">
              <h2 className="text-base font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Security & Keys
              </h2>

              <div className="space-y-4">
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-2">
                  <h3 className="font-bold text-white text-xs">zkLogin Context Keys</h3>
                  <p className="text-[11px] leading-relaxed">
                    Identity validation creates secure ephemerals on Sui. Your cryptographic private keys remain local and are never transmitted to our databases.
                  </p>
                  <span className="text-[9px] bg-accent-green/10 text-accent-green px-2 py-0.5 rounded font-bold uppercase tracking-wider inline-block mt-2">
                    Active & Enforced
                  </span>
                </div>

                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-2">
                  <h3 className="font-bold text-white text-xs">Firebase Authorization Token</h3>
                  <p className="text-[11px] leading-relaxed">
                    Sessions are verified on-demand by token signing. Revoking logs out all active devices immediately.
                  </p>
                  <span className="text-[9px] bg-accent-green/10 text-accent-green px-2 py-0.5 rounded font-bold uppercase tracking-wider inline-block mt-2">
                    Token verified
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "banks" && (
            <div className="space-y-6 text-xs text-gray-400">
              <h2 className="text-base font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Connected Banks
              </h2>

              <div className="space-y-3">
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white text-xs">HDFC Bank</h3>
                    <p className="text-[10px] text-gray-500 mt-1">Savings Account • xxxx-8392</p>
                  </div>
                  <span className="text-[10px] text-accent-green font-bold">Sync Active</span>
                </div>
                
                <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white text-xs">ICICI Bank</h3>
                    <p className="text-[10px] text-gray-500 mt-1">Reserve Account • xxxx-4091</p>
                  </div>
                  <span className="text-[10px] text-accent-green font-bold">Sync Active</span>
                </div>

                <p className="text-[10px] text-gray-500 italic mt-3 leading-relaxed">
                  Connections are simulated in Demo Sync mode. Linking real banking cards in production requires Plaid integration credentials in environment variables.
                </p>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6 text-xs">
              <h2 className="text-base font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">
                Notification Preferences
              </h2>

              <div className="space-y-4">
                <label className="flex items-center gap-3 p-3 bg-white/[0.01] border border-white/5 rounded-2xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifTrades}
                    onChange={(e) => setNotifTrades(e.target.checked)}
                    className="w-4 h-4 rounded border-white/10 text-accent-green focus:ring-accent-green bg-black"
                  />
                  <div>
                    <div className="text-white font-bold">Trade execution logs</div>
                    <div className="text-[10px] text-gray-500">Notify me immediately when AI executes swaps on Sui.</div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-white/[0.01] border border-white/5 rounded-2xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifBreaches}
                    onChange={(e) => setNotifBreaches(e.target.checked)}
                    className="w-4 h-4 rounded border-white/10 text-accent-green focus:ring-accent-green bg-black"
                  />
                  <div>
                    <div className="text-white font-bold">Policy violations & limits</div>
                    <div className="text-[10px] text-gray-500">Notify me when the AI attempts to violate configured trade ceilings.</div>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 bg-white/[0.01] border border-white/5 rounded-2xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifBanks}
                    onChange={(e) => setNotifBanks(e.target.checked)}
                    className="w-4 h-4 rounded border-white/10 text-accent-green focus:ring-accent-green bg-black"
                  />
                  <div>
                    <div className="text-white font-bold">Bank syncing tickers</div>
                    <div className="text-[10px] text-gray-500">Send alerts for credit card summaries or transaction balances.</div>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
