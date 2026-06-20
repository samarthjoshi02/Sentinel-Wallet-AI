"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Wallet,
  Briefcase,
  Users,
  Brain,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", Inflow: 4000, Outflow: 2400 },
  { name: "Feb", Inflow: 3000, Outflow: 1398 },
  { name: "Mar", Inflow: 5000, Outflow: 3000 },
  { name: "Apr", Inflow: 2780, Outflow: 3908 },
  { name: "May", Inflow: 6890, Outflow: 4800 },
  { name: "Jun", Inflow: 8900, Outflow: 3800 },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState("Hello");

  useEffect(() => {
    const hrs = new Date().getHours();
    if (hrs < 12) setGreeting("Good morning");
    else if (hrs < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const stats = [
    {
      name: "Personal Wallet",
      value: "$2,482.35",
      desc: "Savings Rate: 34.5%",
      icon: <Wallet className="w-5 h-5 text-accent-green" />,
      change: "+4.2%",
      positive: true,
    },
    {
      name: "Business Board",
      value: "$8,995.00",
      desc: "Gross Invoiced: $12,850",
      icon: <Briefcase className="w-5 h-5 text-accent-green" />,
      change: "+12.8%",
      positive: true,
    },
    {
      name: "ShareCost Split",
      value: "-$150.00",
      desc: "2 Pending settlements",
      icon: <Users className="w-5 h-5 text-accent-green" />,
      change: "-$30.00",
      positive: false,
    },
    {
      name: "AI Agent Allocation",
      value: "420.00 USDC",
      desc: "Budget Remaining / $500",
      icon: <Brain className="w-5 h-5 text-accent-green" />,
      change: "Active Policy",
      positive: true,
    },
  ];

  const transactions = [
    { id: "tx-1", desc: "Bought SUI (AI Agent DeepBook)", amount: "-$80.00", time: "Just Now", status: "Success" },
    { id: "tx-2", desc: "Settle Bali Dinner - Alex", amount: "-$30.00", time: "1 hour ago", status: "Success" },
    { id: "tx-3", desc: "Acme Corp Invoice Payment", amount: "+$3,500.00", time: "3 hours ago", status: "Success" },
    { id: "tx-4", desc: "Limit Breach Attempt - AI Bot", amount: "$100.00", time: "4 hours ago", status: "Rejected" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-tight">
            {greeting}, {user?.displayName?.split(" ")[0] || "Agent"}
          </h1>
          <p className="text-gray-400 text-xs mt-1">
            Here is your financial overview across personal, business, and SUI AI agent policies.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-dark-grey px-4 py-2 rounded-xl border border-white/5 text-xs text-gray-300">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          On-Chain Status: Syncing with SUI Mainnet
        </div>
      </div>

      {/* Stats KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div className="p-2.5 bg-white/5 rounded-xl border border-white/5">
                {stat.icon}
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                stat.positive 
                  ? "bg-accent-green/10 text-accent-green" 
                  : "bg-red-400/10 text-red-400"
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold block">
                {stat.name}
              </span>
              <span className="text-2xl font-bold text-white block mt-1">{stat.value}</span>
              <span className="text-[10px] text-gray-400 mt-1 block">{stat.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content: Chart & Activity logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-white/10 flex flex-col justify-between shadow-2xl">
          <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
            <div>
              <h2 className="text-base font-bold text-white">Cash Flow Analysis</h2>
              <p className="text-[10px] text-gray-500">Comparing Inflow vs Outflow over last 6 months</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-accent-green"><span className="w-2.5 h-2.5 rounded-full bg-accent-green inline-block" /> Inflow</span>
              <span className="flex items-center gap-1.5 text-gray-400"><span className="w-2.5 h-2.5 rounded-full bg-gray-400 inline-block" /> Outflow</span>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00FF88" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00FF88" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4B5563" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4B5563" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="name" stroke="#555" fontSize={10} />
                <YAxis stroke="#555" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#181818", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px", fontSize: "12px" }}
                  labelClassName="text-white font-bold"
                />
                <Area type="monotone" dataKey="Inflow" stroke="#00FF88" strokeWidth={2} fillOpacity={1} fill="url(#colorInflow)" />
                <Area type="monotone" dataKey="Outflow" stroke="#9CA3AF" strokeWidth={2} fillOpacity={1} fill="url(#colorOutflow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Transactions & AI Insights */}
        <div className="space-y-6 flex flex-col justify-between">
          {/* Recent Logs */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-2xl flex-1 flex flex-col">
            <h2 className="text-base font-bold text-white pb-3 border-b border-white/5 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-3.5 flex-grow overflow-y-auto">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex justify-between items-start text-xs py-1">
                  <div>
                    <span className="font-semibold text-white block">{tx.desc}</span>
                    <span className="text-[10px] text-gray-500 mt-0.5 block">{tx.time}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-bold block ${tx.amount.startsWith("-") ? "text-white" : "text-accent-green"}`}>
                      {tx.amount}
                    </span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded mt-1 inline-block ${
                      tx.status === "Success" 
                        ? "bg-accent-green/10 text-accent-green" 
                        : "bg-red-400/10 text-red-400"
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="bg-[#181818]/60 border border-accent-green/10 p-6 rounded-3xl shadow-xl space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent-green/5 blur-2xl pointer-events-none" />
            <div className="flex items-center gap-2 text-accent-green font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              AI Sentinel Insights
            </div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Your AI Trading Bot has <b>$60 USDC remaining</b> for today. SUI is trading in range at <b>$1.85</b> (Conservative risk). Consider topping up policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
