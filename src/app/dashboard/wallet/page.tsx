"use client";

import React, { useState, useEffect } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Building,
  CheckCircle,
  Plus,
  RefreshCw,
  Info,
  DollarSign,
  PieChart as PieIcon,
  Trash2,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

// Mock Data
const categoryColors = ["#00FF88", "#3B82F6", "#EC4899", "#F59E0B", "#10B981"];

const trendData = [
  { day: "Mon", Spending: 120 },
  { day: "Tue", Spending: 80 },
  { day: "Wed", Spending: 230 },
  { day: "Thu", Spending: 140 },
  { day: "Fri", Spending: 310 },
  { day: "Sat", Spending: 90 },
  { day: "Sun", Spending: 150 },
];

interface BankAccount {
  id: string;
  bankName: string;
  accName: string;
  accNum: string;
  ifsc: string;
  balance: number;
}

export default function WalletPage() {
  // Expenses state
  const [expenses, setExpenses] = useState([
    { id: "e1", name: "Groceries HDFC", amount: 84.5, category: "Food" },
    { id: "e2", name: "Sui gas faucet topup", amount: 15.0, category: "DeFi" },
    { id: "e3", name: "Starbucks Coffee", amount: 6.2, category: "Dining" },
    { id: "e4", name: "Uber Taxi ride", amount: 24.5, category: "Travel" },
  ]);

  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCat, setNewCat] = useState("Food");

  // Bank syncing state
  const [banks, setBanks] = useState<BankAccount[]>([
    {
      id: "b1",
      bankName: "HDFC Bank",
      accName: "Personal Savings",
      accNum: "xxxx-xxxx-8392",
      ifsc: "HDFC0001202",
      balance: 1450.25,
    },
    {
      id: "b2",
      bankName: "ICICI Bank",
      accName: "DeFi Reserve Account",
      accNum: "xxxx-xxxx-4091",
      ifsc: "ICIC0000032",
      balance: 1032.10,
    },
  ]);

  const [showAddBank, setShowAddBank] = useState(false);
  const [bankName, setBankName] = useState("HDFC Bank");
  const [accHolder, setAccHolder] = useState("");
  const [accNum, setAccNum] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [initialBal, setInitialBal] = useState("1000");

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  // Auto calculate total wallet balance
  const totalBalance = banks.reduce((sum, bank) => sum + bank.balance, 0) - expenses.reduce((sum, e) => sum + e.amount, 0);

  // Group categories for Pie Chart
  const categoryData = React.useMemo(() => {
    const map: Record<string, number> = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.keys(map).map((name) => ({
      name,
      value: parseFloat(map[name].toFixed(2)),
    }));
  }, [expenses]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newAmount) return;
    const item = {
      id: `e-${Date.now()}`,
      name: newName,
      amount: parseFloat(newAmount),
      category: newCat,
    };
    setExpenses([item, ...expenses]);
    setNewName("");
    setNewAmount("");

    // Trigger local notification
    triggerLocalNotif("New expense recorded", `Saved: $${item.amount} under ${item.category}.`);
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const handleAddBankSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accHolder || !accNum || !ifsc) return;
    
    setIsSyncing(true);
    setSyncProgress(10);
  };

  // Sync animation progress ticker
  useEffect(() => {
    let interval: any;
    if (isSyncing) {
      interval = setInterval(() => {
        setSyncProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsSyncing(false);
            // Append the new bank account
            const newAcc: BankAccount = {
              id: `b-${Date.now()}`,
              bankName,
              accName: accHolder,
              accNum: `xxxx-xxxx-${accNum.slice(-4)}`,
              ifsc: ifsc.toUpperCase(),
              balance: parseFloat(initialBal) || 500,
            };
            setBanks([...banks, newAcc]);
            setShowAddBank(false);
            setAccHolder("");
            setAccNum("");
            setIfsc("");
            
            triggerLocalNotif("New bank connected", `${bankName} account successfully linked.`);
            return 0;
          }
          return prev + 15;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isSyncing, bankName, accHolder, accNum, ifsc, initialBal, banks]);

  const triggerLocalNotif = (title: string, desc: string) => {
    const stored = localStorage.getItem("sentinel_notifications");
    const list = stored ? JSON.parse(stored) : [];
    const item = {
      id: `notif-${Date.now()}`,
      title,
      desc,
      time: "Just Now",
      type: "success",
      read: false,
    };
    localStorage.setItem("sentinel_notifications", JSON.stringify([item, ...list]));
    window.dispatchEvent(new Event("sentinel_new_notification"));
  };

  return (
    <div className="space-y-8 relative">
      {/* Dynamic Sync Overlay */}
      {isSyncing && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="glass-panel p-8 rounded-3xl border border-accent-green/20 max-w-sm w-full text-center space-y-6">
            <RefreshCw className="w-12 h-12 text-accent-green animate-spin mx-auto" />
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Synchronizing Bank</h3>
            <p className="text-gray-400 text-xs">
              Initializing secure link handshake context. Requesting read-only balance summaries.
            </p>
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-accent-green h-full transition-all duration-300 shadow-[0_0_10px_#00FF88]"
                style={{ width: `${syncProgress}%` }}
              />
            </div>
            <span className="text-xs font-bold text-accent-green">{Math.min(syncProgress, 100)}% Complete</span>
          </div>
        </div>
      )}

      {/* Title */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Personal Wallet</h1>
          <p className="text-xs text-gray-400 mt-1">Manage budgets, track daily outlays, and sync bank cards.</p>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-gray-500 uppercase tracking-widest">Total Available Balance</div>
          <div className="text-3xl font-extrabold text-accent-green glow-text-green">${totalBalance.toFixed(2)}</div>
        </div>
      </div>

      {/* Main grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Budgeting and expense lists */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tracker Form & Lists */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-accent-green" /> Add Wallet Outlay
            </h2>
            <form onSubmit={addExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Item name (e.g. Uber ride)"
                className="bg-black border border-white/10 rounded-xl p-3 text-white sm:col-span-2 focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
              />
              <input
                type="number"
                required
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                placeholder="Amt ($)"
                className="bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-600"
              />
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                className="bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-accent-green/50"
              >
                <option value="Food">Food</option>
                <option value="Dining">Dining</option>
                <option value="Travel">Travel</option>
                <option value="DeFi">DeFi</option>
                <option value="Utilities">Utilities</option>
              </select>
              <button
                type="submit"
                className="w-full sm:col-span-4 bg-accent-green text-black font-bold py-3 rounded-xl hover:opacity-90 transition-all cursor-pointer text-xs"
              >
                Record Transaction
              </button>
            </form>

            <div className="border-t border-white/5 pt-4 space-y-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Outlays Log</h3>
              {expenses.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-500">No expenses recorded yet.</div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {expenses.map((e) => (
                    <div key={e.id} className="flex justify-between items-center text-xs py-2 px-3 bg-white/[0.02] border border-white/5 rounded-xl">
                      <div>
                        <span className="font-semibold text-white">{e.name}</span>
                        <span className="text-[10px] text-accent-green bg-accent-green/10 px-1.5 py-0.5 rounded ml-2 font-mono">
                          {e.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-red-400">-${e.amount.toFixed(2)}</span>
                        <button
                          onClick={() => deleteExpense(e.id)}
                          className="text-gray-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Line Chart: Daily spendings trend */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl">
            <h2 className="text-base font-bold text-white mb-4">Daily Spending Trend</h2>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="day" stroke="#555" fontSize={10} />
                  <YAxis stroke="#555" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#181818", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px", fontSize: "12px" }}
                    labelClassName="text-white font-bold"
                  />
                  <Line type="monotone" dataKey="Spending" stroke="#00FF88" strokeWidth={2} dot={{ fill: "#00FF88" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Bank Syncing & Pie charts */}
        <div className="lg:col-span-5 space-y-6">
          {/* Bank Aggregator */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Building className="w-5 h-5 text-accent-green" /> Bank Aggregator
              </h2>
              <span className="text-[9px] bg-accent-green/15 text-accent-green px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Demo Bank Sync Mode
              </span>
            </div>

            {/* List banks */}
            <div className="space-y-3">
              {banks.map((bank) => (
                <div key={bank.id} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex justify-between items-center text-xs">
                  <div>
                    <h3 className="font-bold text-white">{bank.bankName}</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">{bank.accName} • {bank.accNum}</p>
                    <p className="text-[9px] font-mono text-gray-600 uppercase mt-0.5">IFSC: {bank.ifsc}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-white block">${bank.balance.toFixed(2)}</span>
                    <span className="text-[9px] text-accent-green flex items-center gap-1 mt-1 justify-end">
                      <CheckCircle className="w-2.5 h-2.5" /> Sync Active
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {showAddBank ? (
              <form onSubmit={handleAddBankSubmit} className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-semibold">Select Banking Institution</label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                  >
                    <option value="SBI (State Bank of India)">SBI</option>
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Canara Bank">Canara Bank</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-semibold">Account Holder Name</label>
                  <input
                    type="text"
                    required
                    value={accHolder}
                    onChange={(e) => setAccHolder(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                    placeholder="e.g. John Doe"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase font-semibold">Account Number</label>
                    <input
                      type="text"
                      required
                      value={accNum}
                      onChange={(e) => setAccNum(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                      placeholder="9876543210"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-500 uppercase font-semibold">IFSC Code</label>
                    <input
                      type="text"
                      required
                      value={ifsc}
                      onChange={(e) => setIfsc(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                      placeholder="HDFC0000001"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-500 uppercase font-semibold">Initial Balance ($)</label>
                  <input
                    type="number"
                    value={initialBal}
                    onChange={(e) => setInitialBal(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-accent-green text-black font-bold py-2.5 rounded-xl hover:opacity-90"
                  >
                    Establish Secure Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddBank(false)}
                    className="border border-white/10 px-3 rounded-xl text-gray-400 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => setShowAddBank(true)}
                className="w-full border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 py-3 rounded-2xl font-semibold text-xs text-white transition-colors"
              >
                + Connect Bank Card (SBI, HDFC, ICICI...)
              </button>
            )}
          </div>

          {/* Pie Chart: Categories breakdown */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-accent-green" /> Category Distribution
            </h2>
            {categoryData.length === 0 ? (
              <div className="text-center py-10 text-xs text-gray-500">Record an outlay to generate chart data.</div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="h-44 w-44">
                  <ResponsiveContainer width="100%" height={176}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1.5 flex-1 w-full text-xs">
                  {categoryData.map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1 px-2 border-b border-white/5">
                      <span className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full inline-block"
                          style={{ backgroundColor: categoryColors[idx % categoryColors.length] }}
                        />
                        {entry.name}
                      </span>
                      <span className="font-bold text-white">${entry.value.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
