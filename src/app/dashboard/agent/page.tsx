"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Brain,
  Sliders,
  Play,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Pause,
  Trash2,
  Sparkles,
  TrendingUp,
  Activity,
  ArrowRight,
  Search,
  CheckCircle,
  Eye,
  RefreshCw,
} from "lucide-react";
import confetti from "canvas-confetti";

interface TradeLog {
  id: string;
  time: string;
  action: string;
  amount: string;
  status: "Success" | "Rejected" | "Pending";
  txHash: string;
  reason?: string;
}

export default function AgentWalletPage() {
  // Navigation tabs
  const [activeSubTab, setActiveSubTab] = useState<"terminal" | "insights">("terminal");

  // Policy Builder configurations
  const [budget, setBudget] = useState(500);
  const [budgetRemaining, setBudgetRemaining] = useState(420);
  const [protocol, setProtocol] = useState("DeepBook only");
  const [maxTrade, setMaxTrade] = useState(100);
  const [duration, setDuration] = useState("24 Hours");
  const [riskLevel, setRiskLevel] = useState<"Conservative" | "Moderate" | "Aggressive">("Conservative");

  // Agent owner status
  const [agentStatus, setAgentStatus] = useState<"Active" | "Paused" | "Revoked">("Active");

  // Market metrics
  const [suiPrice, setSuiPrice] = useState(1.85);
  const [liveRisk, setLiveRisk] = useState(38);
  const [spread, setSpread] = useState(0.002);
  const [volume, setVolume] = useState("4.2M SUI");
  const [sentiment, setSentiment] = useState("Positive");

  // Simulation parameters
  const [simAmount, setSimAmount] = useState(80);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [simMessage, setSimMessage] = useState<string | null>(null);
  const [simStatus, setSimStatus] = useState<"idle" | "running" | "success" | "failed">("idle");

  // Activity logs
  const [logs, setLogs] = useState<TradeLog[]>([
    {
      id: "tx-a1",
      time: "2026-06-20 16:10:22",
      action: "Buy SUI (DeepBook)",
      amount: "80 USDC",
      status: "Success",
      txHash: "0x8fa2...b32c",
    },
    {
      id: "tx-a2",
      time: "2026-06-20 15:42:01",
      action: "Swap SUI/USDC (DeepBook)",
      amount: "100 USDC",
      status: "Success",
      txHash: "0x7da4...a19f",
    },
    {
      id: "tx-a3",
      time: "2026-06-20 14:05:12",
      action: "Exceed Max Trade Block Attempt",
      amount: "150 USDC",
      status: "Rejected",
      txHash: "—",
      reason: "Single trade limit exceeded ($100 max)",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterTime, setFilterTime] = useState<"All" | "Today" | "Week">("All");

  // Simulated live Sui market ticker
  useEffect(() => {
    const timer = setInterval(() => {
      // Random walk for Sui Price
      setSuiPrice((prev) => {
        const delta = (Math.random() - 0.5) * 0.02;
        return parseFloat(Math.max(1.5, prev + delta).toFixed(3));
      });
      // Volatility risk walk
      setLiveRisk((prev) => {
        const delta = Math.round((Math.random() - 0.5) * 6);
        const next = Math.max(15, Math.min(prev + delta, 95));
        
        // Dynamic sentiment shifts
        if (next > 70) setSentiment("Highly Volatile");
        else if (next > 50) setSentiment("Neutral / Negative");
        else setSentiment("Positive Momentum");

        return next;
      });
      // Spread variance
      setSpread((prev) => {
        const delta = (Math.random() - 0.5) * 0.0005;
        return parseFloat(Math.max(0.001, Math.min(prev + delta, 0.005)).toFixed(4));
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Sandbox simulation block execution
  const executeSandboxSimulation = () => {
    if (simStatus === "running") return;
    setSimStatus("running");
    setSimMessage("Initializing PTB Context...");
    
    // Step-by-step flowchart ticks
    const steps = [
      { step: 0, msg: "Step 1: Check spending policy compliance..." },
      { step: 1, msg: "Step 2: Scan live liquidity pool orderbooks..." },
      { step: 2, msg: "Step 3: Evaluate risk indicators..." },
      { step: 3, msg: "Step 4: Formulate trading decision parameters..." },
      { step: 4, msg: "Step 5: Sign Programmable Transaction Block..." },
      { step: 5, msg: "Step 6: Syncing on-chain ledger state..." }
    ];

    let current = 0;
    const runNextStep = () => {
      if (current < steps.length) {
        setActiveStep(current);
        setSimMessage(steps[current].msg);

        // Branching validation triggers at step 0 (Policy check)
        if (current === 0) {
          if (agentStatus === "Revoked") {
            setTimeout(() => {
              setSimStatus("failed");
              setSimMessage("REJECTED: AI Agent permission has been permanently revoked by the owner.");
              setActiveStep(null);
              // Append logs
              appendLog("Simulated Trade Block", `${simAmount} USDC`, "Rejected", "Authorization revoked by owner");
            }, 1000);
            return;
          }
          if (agentStatus === "Paused") {
            setTimeout(() => {
              setSimStatus("failed");
              setSimMessage("REJECTED: AI Agent is paused. Resume to enable execution.");
              setActiveStep(null);
              appendLog("Simulated Trade Block", `${simAmount} USDC`, "Rejected", "Agent is paused");
            }, 1000);
            return;
          }
          if (simAmount > maxTrade) {
            setTimeout(() => {
              setSimStatus("failed");
              setSimMessage(`REJECTED: Single trade limit exceeded. Configured max: ${maxTrade} USDC.`);
              setActiveStep(null);
              appendLog("Exceed Single Limit Block", `${simAmount} USDC`, "Rejected", `Policy limit violated ($${maxTrade} max)`);
            }, 1000);
            return;
          }
          if (simAmount > budgetRemaining) {
            setTimeout(() => {
              setSimStatus("failed");
              setSimMessage(`REJECTED: Remaining budget ceiling breached. Available: ${budgetRemaining} USDC.`);
              setActiveStep(null);
              appendLog("Exceed Budget Ceiling", `${simAmount} USDC`, "Rejected", "Policy budget ceiling exceeded");
            }, 1000);
            return;
          }
        }

        current++;
        setTimeout(runNextStep, 900);
      } else {
        // Complete execution loop successfully
        setSimStatus("success");
        setSimMessage(`Success! Purchased SUI using ${simAmount} USDC via DeepBook Order.`);
        setActiveStep(null);
        setBudgetRemaining((prev) => Math.max(0, prev - simAmount));

        // Confetti effect
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
          colors: ["#00FF88", "#FFFFFF", "#181818"],
        });

        appendLog("Buy SUI (DeepBook)", `${simAmount} USDC`, "Success");
      }
    };

    runNextStep();
  };

  const appendLog = (action: string, amount: string, status: "Success" | "Rejected", reason?: string) => {
    const hash = status === "Success" 
      ? `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`
      : "—";

    const item: TradeLog = {
      id: `tx-a-${Date.now()}`,
      time: new Date().toISOString().replace("T", " ").slice(0, 19),
      action,
      amount,
      status,
      txHash: hash,
      reason,
    };

    setLogs((prev) => [item, ...prev]);

    // Send notifications to top bar list
    const stored = localStorage.getItem("sentinel_notifications");
    const list = stored ? JSON.parse(stored) : [];
    const notifItem = {
      id: `notif-${Date.now()}`,
      title: status === "Success" ? "Trade executed successfully" : "Trade attempt rejected",
      desc: status === "Success" 
        ? `AI Agent successfully swapped ${amount} on Sui.`
        : `Policy Blocked: ${reason || "Budget constraint breach."}`,
      time: "Just Now",
      type: status === "Success" ? "success" : "alert",
      read: false,
    };
    localStorage.setItem("sentinel_notifications", JSON.stringify([notifItem, ...list]));
    window.dispatchEvent(new Event("sentinel_new_notification"));
  };

  const togglePause = () => {
    if (agentStatus === "Revoked") return;
    const nextStatus = agentStatus === "Active" ? "Paused" : "Active";
    setAgentStatus(nextStatus);
    
    // Log notifications
    const desc = nextStatus === "Paused" ? "AI Agent operations temporarily suspended." : "AI Agent operations resumed.";
    triggerLocalNotif("Agent Status Updated", desc);
  };

  const revokeAgent = () => {
    setAgentStatus("Revoked");
    triggerLocalNotif("Agent Wallet Revoked", "All future on-chain permissioning checks will reject AI requests.");
  };

  const resetAgent = () => {
    setAgentStatus("Active");
    setBudgetRemaining(500);
    triggerLocalNotif("Agent Context Re-Established", "Policy parameters reset and budget re-allocated.");
  };

  const triggerLocalNotif = (title: string, desc: string) => {
    const stored = localStorage.getItem("sentinel_notifications");
    const list = stored ? JSON.parse(stored) : [];
    const item = {
      id: `notif-${Date.now()}`,
      title,
      desc,
      time: "Just Now",
      type: "warning",
      read: false,
    };
    localStorage.setItem("sentinel_notifications", JSON.stringify([item, ...list]));
    window.dispatchEvent(new Event("sentinel_new_notification"));
  };

  // Filter transaction list
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.txHash.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Dynamic SUI Live Ticker */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-dark-grey p-4 rounded-3xl border border-white/5 text-xs">
        <div>
          <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">Live SUI Price</span>
          <span className="text-sm font-extrabold text-white mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-ping" />
            ${suiPrice.toFixed(3)}
          </span>
        </div>
        <div>
          <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">24h Vol</span>
          <span className="text-sm font-extrabold text-white mt-1">{volume}</span>
        </div>
        <div>
          <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">Bid-Ask Spread</span>
          <span className="text-sm font-extrabold text-white mt-1">{(spread * 100).toFixed(3)}%</span>
        </div>
        <div>
          <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">Market Sentiment</span>
          <span className="text-sm font-extrabold text-white mt-1">{sentiment}</span>
        </div>
        <div className="col-span-2 md:col-span-1">
          <span className="text-gray-500 block uppercase font-bold text-[9px] tracking-wider">Live Risk Score</span>
          <span className={`text-sm font-extrabold mt-1 block ${
            liveRisk > 70 ? "text-red-400" : liveRisk > 45 ? "text-yellow-400" : "text-accent-green glow-text-green"
          }`}>
            {liveRisk} / 100 ({liveRisk > 60 ? "Aggressive" : "Stable"})
          </span>
        </div>
      </div>

      {/* Title */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Brain className="w-7 h-7 text-accent-green" /> AI Agent Wallet
          </h1>
          <p className="text-xs text-gray-400 mt-1">Allow autonomous AI bots to execute trade strategies within secure policy blocks.</p>
        </div>
        <div className="flex bg-black/40 p-1 rounded-full border border-white/5 text-xs">
          <button
            onClick={() => setActiveSubTab("terminal")}
            className={`px-4 py-1.5 rounded-full font-bold transition-all ${
              activeSubTab === "terminal" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            Agent Sandbox Terminal
          </button>
          <button
            onClick={() => setActiveSubTab("insights")}
            className={`px-4 py-1.5 rounded-full font-bold transition-all ${
              activeSubTab === "insights" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            AI Insights Hub
          </button>
        </div>
      </div>

      {activeSubTab === "terminal" ? (
        /* TERMINAL WORKFLOW TAB */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Policy settings & revoker */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-6">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-accent-green" /> Programmable Policy Builder
              </h2>
              
              <div className="space-y-4 text-xs">
                {/* Budget Allocator slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400 font-semibold">
                    <span>Spending Allocation (USDC):</span>
                    <span className="text-white font-bold">{budget} USDC</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1000"
                    step="50"
                    value={budget}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      setBudget(val);
                      setBudgetRemaining(val);
                    }}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-green"
                  />
                  <div className="flex justify-between text-[9px] text-gray-500">
                    <span>$100 min</span>
                    <span>Remaining: {budgetRemaining} USDC</span>
                    <span>$1000 max</span>
                  </div>
                </div>

                {/* Single Trade Limit */}
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400 font-semibold">
                    <span>Maximum Single Trade (USDC):</span>
                    <span className="text-white font-bold">{maxTrade} USDC</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="200"
                    step="10"
                    value={maxTrade}
                    onChange={(e) => setMaxTrade(parseInt(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-green"
                  />
                  <div className="flex justify-between text-[9px] text-gray-500">
                    <span>$20 min</span>
                    <span>$200 max</span>
                  </div>
                </div>

                {/* Protocol selector */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 uppercase font-semibold">Approved Protocols</label>
                    <select
                      value={protocol}
                      onChange={(e) => setProtocol(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                    >
                      <option value="DeepBook only">DeepBook only</option>
                      <option value="Cetus AMM">Cetus AMM</option>
                      <option value="Turbos Finance">Turbos Finance</option>
                      <option value="All Swaps">All Swaps</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-500 uppercase font-semibold">Risk Tolerance Profile</label>
                    <select
                      value={riskLevel}
                      onChange={(e) => setRiskLevel(e.target.value as any)}
                      className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                    >
                      <option value="Conservative">Conservative</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Aggressive">Aggressive</option>
                    </select>
                  </div>
                </div>

                {/* Duration Limit */}
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-semibold">Enforcement Duration</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                  >
                    <option value="24 Hours">24 Hours</option>
                    <option value="7 Days">7 Days</option>
                    <option value="30 Days">30 Days</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Revoke panel */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
              <h2 className="text-base font-bold text-white">Owner Permission Controls</h2>
              
              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5 text-xs">
                <div>
                  <span className="text-gray-500 block uppercase font-bold text-[9px]">Agent Status</span>
                  <span className={`text-sm font-extrabold mt-1 block ${
                    agentStatus === "Active" 
                      ? "text-accent-green glow-text-green" 
                      : agentStatus === "Paused" 
                      ? "text-yellow-400" 
                      : "text-red-400"
                  }`}>
                    {agentStatus.toUpperCase()}
                  </span>
                </div>
                {agentStatus === "Revoked" ? (
                  <button
                    onClick={resetAgent}
                    className="bg-accent-green text-black font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Re-Authorize
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={togglePause}
                      className="bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 hover:bg-yellow-400/20 p-2.5 rounded-xl transition-all cursor-pointer"
                      title={agentStatus === "Active" ? "Pause Agent" : "Resume Agent"}
                    >
                      {agentStatus === "Active" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={revokeAgent}
                      className="bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 p-2.5 rounded-xl transition-all cursor-pointer"
                      title="Revoke Permission"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Revocation triggers on-chain object overrides, causing subsequent AI transactions to immediately fail.
              </p>
            </div>
          </div>

          {/* Right Column: Execution flowchart and simulation */}
          <div className="lg:col-span-7 space-y-6">
            {/* Flowchart Loop */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-6">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent-green" /> AI Agent PTB Execution Visualizer
              </h2>

              {/* Dynamic steps grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[10px] uppercase tracking-wider font-bold">
                {[
                  "1. Policy Check",
                  "2. Market Monitor",
                  "3. Risk Calculation",
                  "4. Decision action",
                  "5. PTB Execution",
                  "6. Activity Log",
                ].map((sName, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border text-center transition-all duration-300 ${
                      activeStep === idx
                        ? "bg-accent-green/20 border-accent-green text-accent-green shadow-[0_0_15px_rgba(0,255,136,0.3)] scale-105"
                        : "bg-white/[0.01] border-white/5 text-gray-500"
                    }`}
                  >
                    {sName}
                  </div>
                ))}
              </div>

              {/* Sandbox trade tester */}
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white uppercase tracking-wider text-[10px]">Test Self-Enforced Ceiling</span>
                  <span className="text-gray-500">Exceed $100 limits to test rejects.</span>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                    <input
                      type="number"
                      value={simAmount}
                      onChange={(e) => setSimAmount(parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl py-2.5 pl-7 pr-4 text-white focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={executeSandboxSimulation}
                    disabled={simStatus === "running"}
                    className="bg-accent-green text-black font-bold px-6 py-2.5 rounded-xl hover:opacity-90 transition-all flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                  >
                    {simStatus === "running" ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" /> Executing
                      </>
                    ) : (
                      "Simulate Trade Cycle"
                    )}
                  </button>
                </div>

                {/* Simulated outputs */}
                {simMessage && (
                  <div className={`p-3.5 rounded-xl border font-mono text-[11px] leading-relaxed transition-all duration-300 ${
                    simStatus === "failed"
                      ? "bg-red-950/20 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                      : simStatus === "success"
                      ? "bg-green-950/20 border-green-500/30 text-accent-green"
                      : "bg-white/5 border-white/10 text-gray-300 animate-pulse"
                  }`}>
                    {simMessage}
                  </div>
                )}
              </div>
            </div>

            {/* Decisions */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
              <h2 className="text-base font-bold text-white">Active AI Trading Decisions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl text-xs space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-accent-green uppercase tracking-wider text-[9px] bg-accent-green/10 px-1.5 py-0.5 rounded">
                      Decision Recommendation
                    </span>
                    <span className="text-[10px] text-gray-500">Confidence: 81%</span>
                  </div>
                  <div className="text-sm font-bold text-white">Action: Buy SUI</div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    Momentum index triggers buy flags. Spread gap at { (spread*100).toFixed(3) }% represents an optimal arbitrage window.
                  </p>
                </div>

                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-2xl text-xs space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-yellow-400 uppercase tracking-wider text-[9px] bg-yellow-400/10 px-1.5 py-0.5 rounded">
                      Liquidity Scan
                    </span>
                    <span className="text-[10px] text-gray-500">Volume: {volume}</span>
                  </div>
                  <div className="text-sm font-bold text-white">Routing: DeepBook V3</div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">
                    DeepBook volume indexes highest depth for order size. Spreads optimal compared to standard Cetus pools.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Logs bottom panel */}
          <div className="col-span-1 lg:col-span-12 glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-white/5">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent-green" /> On-Chain Activity logs
              </h2>
              <div className="flex gap-2 text-xs w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-gray-500" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search logs..."
                    className="w-full bg-[#181818] border border-white/5 rounded-xl py-2 pl-8 pr-4 text-[11px] focus:outline-none"
                  />
                </div>
                <select
                  value={filterTime}
                  onChange={(e) => setFilterTime(e.target.value as any)}
                  className="bg-[#181818] border border-white/5 rounded-xl px-2.5 text-[11px] text-gray-400 focus:outline-none"
                >
                  <option value="All">All Logs</option>
                  <option value="Today">Today</option>
                  <option value="Week">This Week</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-gray-500 uppercase font-semibold">
                    <th className="py-3 px-2">Time</th>
                    <th className="py-3 px-2">Action Type</th>
                    <th className="py-3 px-2">Allocation</th>
                    <th className="py-3 px-2">Status</th>
                    <th className="py-3 px-2">TX Hash</th>
                    <th className="py-3 px-2">Execution Log / Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredLogs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-gray-500">
                        No transactions match filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-white/[0.01]">
                        <td className="py-3 px-2 text-gray-500 font-mono text-[10px]">{log.time}</td>
                        <td className="py-3 px-2 font-bold text-white">{log.action}</td>
                        <td className="py-3 px-2 font-semibold text-white">{log.amount}</td>
                        <td className="py-3 px-2">
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                            log.status === "Success"
                              ? "bg-accent-green/10 text-accent-green"
                              : "bg-red-500/10 text-red-400"
                          }`}>
                            {log.status}
                          </span>
                        </td>
                        <td className="py-3 px-2 font-mono text-gray-400">
                          {log.status === "Success" ? (
                            <a
                              href={`https://suiscan.xyz/mainnet/tx/${log.txHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent-green hover:underline flex items-center gap-1"
                            >
                              {log.txHash} <ArrowRight className="w-3 h-3 rotate-[-45deg]" />
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="py-3 px-2 text-gray-400 italic text-[11px]">
                          {log.status === "Success" ? "Policy Enforced Check: PASS." : log.reason}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* AI INSIGHTS TAB */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-accent-green font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Portfolio Health
            </div>
            <p className="text-2xl font-bold text-white">Stable & Secure</p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Agent operations remain locked to DeepBook contracts. Volatility levels show safe tracking indexes.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-accent-green font-bold text-xs uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              Market Opportunities
            </div>
            <p className="text-2xl font-bold text-white">SUI Arbitrage</p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Cetus and DeepBook spreads are presenting a 0.05% pricing discrepancy. Volatility limits are too narrow for bots to execute arbitrage.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-2 text-accent-green font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              Risk Analysis
            </div>
            <p className="text-2xl font-bold text-white">Low Volatility</p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              Live SUI risk score fluctuates at {liveRisk}. Conservative settings prevent high-speed trades.
            </p>
          </div>

          <div className="col-span-1 md:col-span-3 glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white">Recommended Owner Optimizations</h2>
            <ul className="space-y-3 text-xs text-gray-400">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-accent-green flex-shrink-0" />
                <span>
                  <b>Increase budget slightly:</b> SUI momentum indicators are positive. Extending policy by 50 USDC could unlock higher swap returns.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4.5 h-4.5 text-accent-green flex-shrink-0" />
                <span>
                  <b>Enable Cetus Protocol:</b> Spreads on Cetus AMM are showing high daily trading margins. Adding Cetus to approved contracts allows broader routing opportunities.
                </span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
