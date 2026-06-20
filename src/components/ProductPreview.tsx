"use client";

import React, { useState } from "react";
import { Wallet, Briefcase, Users, Brain, ShieldAlert, Sparkles, Plus, Check } from "lucide-react";

interface ProductCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  demo: React.ReactNode;
}

export const ProductPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("wallet");

  const [walletExpenses, setWalletExpenses] = useState([
    { name: "Coffee", amt: -4.5, cat: "Food" },
    { name: "Sui Gas Fee", amt: -0.15, cat: "Gas" },
    { name: "USDC Deposit", amt: 250, cat: "Income" },
  ]);
  const [newExp, setNewExp] = useState("");
  const [newAmt, setNewAmt] = useState("");

  const addExpDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExp || !newAmt) return;
    setWalletExpenses([{ name: newExp, amt: -Math.abs(parseFloat(newAmt)), cat: "General" }, ...walletExpenses]);
    setNewExp("");
    setNewAmt("");
  };

  const [invoices, setInvoices] = useState([
    { client: "Acme Corp", amt: 3500, status: "Paid" },
    { client: "Solana Devs", amt: 1200, status: "Pending" },
  ]);
  const [invClient, setInvClient] = useState("");
  const [invAmt, setInvAmt] = useState("");

  const addInvoiceDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invClient || !invAmt) return;
    setInvoices([...invoices, { client: invClient, amt: parseFloat(invAmt), status: "Pending" }]);
    setInvClient("");
    setInvAmt("");
  };

  const [shares, setShares] = useState([
    { item: "Airbnb Stay", paidBy: "Alex", split: "Split 3 ways", cost: 360 },
    { item: "Dinner", paidBy: "Sarah", split: "Split 3 ways", cost: 90 },
  ]);
  const [shareItem, setShareItem] = useState("");
  const [shareCost, setShareCost] = useState("");

  const addShareDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shareItem || !shareCost) return;
    setShares([{ item: shareItem, paidBy: "You", split: "Split equally", cost: parseFloat(shareCost) }, ...shares]);
    setShareItem("");
    setShareCost("");
  };

  const [aiLimit, setAiLimit] = useState(150);
  const [aiProtocol, setAiProtocol] = useState("DeepBook");
  const [simulationStatus, setSimulationStatus] = useState<string | null>(null);

  const triggerAiDemoTrade = () => {
    setSimulationStatus("Evaluating Market...");
    setTimeout(() => {
      setSimulationStatus("Checking Spending Limits...");
      setTimeout(() => {
        if (aiLimit > 100) {
          setSimulationStatus("Success! Executed Buy Order: 80 USDC on SUI.");
        } else {
          setSimulationStatus("Rejected: Transaction exceeds SUI Agent wallet policy.");
        }
      }, 1000);
    }, 1000);
  };

  const cards: ProductCard[] = [
    {
      id: "wallet",
      title: "Personal Wallet",
      subtitle: "Unified Finance",
      description: "Take control of your finances through budgeting, expense tracking, and intelligent bank synchronization.",
      icon: <Wallet className="w-6 h-6 text-accent-green" />,
      demo: (
        <div className="bg-[#181818] p-5 rounded-2xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <span className="text-xs font-semibold text-accent-green uppercase tracking-wider">Sandbox Personal Wallet</span>
            <span className="text-xs text-gray-500">Balance: $2,482.35</span>
          </div>
          <div className="space-y-2">
            {walletExpenses.map((exp, idx) => (
              <div key={idx} className="flex justify-between text-xs py-1.5 px-2 bg-white/5 rounded border border-white/5">
                <div>
                  <span className="font-semibold text-white">{exp.name}</span>
                  <span className="text-[10px] text-gray-500 ml-2">({exp.cat})</span>
                </div>
                <span className={exp.amt > 0 ? "text-accent-green" : "text-red-400"}>
                  {exp.amt > 0 ? `+$${exp.amt}` : `-$${Math.abs(exp.amt)}`}
                </span>
              </div>
            ))}
          </div>
          <form onSubmit={addExpDemo} className="flex gap-2 text-xs">
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Expense name"
              value={newExp}
              onChange={(e) => setNewExp(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white flex-1 focus:outline-none focus:border-accent-green/50"
            />
            <input
              suppressHydrationWarning
              type="number"
              placeholder="Amt"
              value={newAmt}
              onChange={(e) => setNewAmt(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white w-16 focus:outline-none focus:border-accent-green/50"
            />
            <button suppressHydrationWarning type="submit" className="bg-accent-green text-black px-3 rounded hover:opacity-90 font-semibold flex items-center justify-center">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ),
    },
    {
      id: "board",
      title: "Business Board",
      subtitle: "Corporate Insight",
      description: "Professional cash flow management, revenue analysis, tax forecasts, and invoice creation for freelancers & teams.",
      icon: <Briefcase className="w-6 h-6 text-accent-green" />,
      demo: (
        <div className="bg-[#181818] p-5 rounded-2xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <span className="text-xs font-semibold text-accent-green uppercase tracking-wider">Business Analytics</span>
            <span className="text-xs text-gray-500">Invoiced: $4,700</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white/5 p-2 rounded border border-white/5">
              <div className="text-[10px] text-gray-500 uppercase">Gross Profit</div>
              <div className="text-sm font-bold text-white">$12,850</div>
            </div>
            <div className="bg-white/5 p-2 rounded border border-white/5">
              <div className="text-[10px] text-gray-500 uppercase">Est. Tax</div>
              <div className="text-sm font-bold text-red-400">-$3,855</div>
            </div>
          </div>
          <div className="space-y-1.5">
            {invoices.map((inv, idx) => (
              <div key={idx} className="flex justify-between text-xs py-1.5 px-2 bg-white/5 rounded border border-white/5">
                <span className="text-white">{inv.client}</span>
                <div className="flex gap-2 items-center">
                  <span className="text-gray-300 font-semibold">${inv.amt}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${inv.status === "Paid" ? "bg-accent-green/10 text-accent-green" : "bg-yellow-400/10 text-yellow-400"}`}>
                    {inv.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={addInvoiceDemo} className="flex gap-2 text-xs">
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Client name"
              value={invClient}
              onChange={(e) => setInvClient(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white flex-1 focus:outline-none focus:border-accent-green/50"
            />
            <input
              suppressHydrationWarning
              type="number"
              placeholder="Amt"
              value={invAmt}
              onChange={(e) => setInvAmt(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white w-20 focus:outline-none focus:border-accent-green/50"
            />
            <button suppressHydrationWarning type="submit" className="bg-accent-green text-black px-3 rounded hover:opacity-90 font-semibold flex items-center justify-center">
              Add
            </button>
          </form>
        </div>
      ),
    },
    {
      id: "sharecost",
      title: "ShareCost splitting",
      subtitle: "Shared Expenses",
      description: "Split travel expenses, manage rent with roommates, and track pending settlements in real time.",
      icon: <Users className="w-6 h-6 text-accent-green" />,
      demo: (
        <div className="bg-[#181818] p-5 rounded-2xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <span className="text-xs font-semibold text-accent-green uppercase tracking-wider">Group: Trip to Bali</span>
            <span className="text-xs text-gray-500">Owes: Alex -$150</span>
          </div>
          <div className="space-y-2">
            {shares.map((share, idx) => (
              <div key={idx} className="flex justify-between text-xs py-1.5 px-2 bg-white/5 rounded border border-white/5">
                <div>
                  <div className="text-white font-semibold">{share.item}</div>
                  <div className="text-[10px] text-gray-500">{share.paidBy} paid • {share.split}</div>
                </div>
                <span className="text-gray-300 font-bold">${share.cost}</span>
              </div>
            ))}
          </div>
          <form onSubmit={addShareDemo} className="flex gap-2 text-xs">
            <input
              suppressHydrationWarning
              type="text"
              placeholder="Item e.g. Taxi"
              value={shareItem}
              onChange={(e) => setShareItem(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white flex-1 focus:outline-none focus:border-accent-green/50"
            />
            <input
              suppressHydrationWarning
              type="number"
              placeholder="Cost"
              value={shareCost}
              onChange={(e) => setShareCost(e.target.value)}
              className="bg-black border border-white/10 rounded px-2 py-1.5 text-white w-20 focus:outline-none focus:border-accent-green/50"
            />
            <button suppressHydrationWarning type="submit" className="bg-accent-green text-black px-3 rounded hover:opacity-90 font-semibold flex items-center justify-center">
              Add
            </button>
          </form>
        </div>
      ),
    },
    {
      id: "agent",
      title: "AI Agent Wallet",
      subtitle: "Autonomous Smart Policy",
      description: "Allow autonomous AI agents to execute trading and arbitrage strategies within secure, on-chain enforced spending limits.",
      icon: <Brain className="w-6 h-6 text-accent-green" />,
      demo: (
        <div className="bg-[#181818] p-5 rounded-2xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-accent-green" />
              <span className="text-xs font-semibold text-accent-green uppercase tracking-wider">AI Policy Configurator</span>
            </div>
            <span className="text-xs bg-white/5 px-2 py-0.5 rounded text-gray-400">Agent Active</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-gray-400">
                <span>Maximum Spending Limit:</span>
                <span className="text-white font-bold">{aiLimit} USDC</span>
              </div>
              <input
                suppressHydrationWarning
                type="range"
                min="50"
                max="250"
                step="25"
                value={aiLimit}
                onChange={(e) => {
                  setAiLimit(parseInt(e.target.value));
                  setSimulationStatus(null);
                }}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-green"
              />
              <span className="text-[10px] text-gray-500">Limits lower than $100 trigger policy rejections on $80 trades.</span>
            </div>
            <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-white/5">
              <span className="text-gray-400">Approved Protocol:</span>
              <select
                suppressHydrationWarning
                value={aiProtocol}
                onChange={(e) => setAiProtocol(e.target.value)}
                className="bg-[#181818] border border-white/10 rounded text-white px-2 py-0.5"
              >
                <option value="DeepBook">DeepBook (Default)</option>
                <option value="Cetus">Cetus AMM</option>
                <option value="Turbos">Turbos Finance</option>
              </select>
            </div>
            <button
              suppressHydrationWarning
              onClick={triggerAiDemoTrade}
              className="w-full bg-accent-green text-black font-semibold py-2 rounded hover:opacity-90 transition-all flex items-center justify-center gap-1.5"
            >
              Simulate $80 Trade Block
            </button>
            {simulationStatus && (
              <div suppressHydrationWarning className={`p-2.5 rounded border text-[11px] font-mono leading-tight ${
                simulationStatus.includes("Rejected") 
                  ? "bg-red-950/20 border-red-500/30 text-red-400"
                  : simulationStatus.includes("Success")
                  ? "bg-green-950/20 border-green-500/30 text-accent-green"
                  : "bg-white/5 border-white/10 text-gray-300"
              }`}>
                {simulationStatus}
              </div>
            )}
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="products" className="py-24 bg-primary-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Interactive Product Modules
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Click on a module to expand its detailed interactive sandbox demo and experience the interface controls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Menu selectors */}
          <div className="lg:col-span-5 space-y-4">
            {cards.map((card) => {
              const isActive = activeTab === card.id;
              return (
                <div
                  key={card.id}
                  onClick={() => setActiveTab(card.id)}
                  className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 text-left ${
                    isActive
                      ? "bg-white/5 border-accent-green/30 shadow-[0_4px_30px_rgba(0,255,136,0.05)]"
                      : "bg-transparent border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-2">
                    <div className={`p-2.5 rounded-xl ${isActive ? "bg-accent-green/10" : "bg-white/5"}`}>
                      {card.icon}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-accent-green/80 uppercase tracking-wider">
                        {card.subtitle}
                      </span>
                      <h3 className="text-lg font-bold text-white">{card.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm pl-12 leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>

          {/* Interactive display sandbox container */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 min-h-[400px] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              {/* Window bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-accent-green rounded-full animate-ping" />
                  Sentinel Terminal OS
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center">
                {cards.find((c) => c.id === activeTab)?.demo}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
