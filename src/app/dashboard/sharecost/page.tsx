"use client";

import React, { useState } from "react";
import {
  Users,
  Plus,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  User,
  DollarSign,
  ArrowRight,
  TrendingDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface Group {
  id: string;
  name: string;
  type: string;
  members: string[];
}

interface SharedExpense {
  id: string;
  item: string;
  cost: number;
  paidBy: string;
  splitType: string;
  date: string;
}

interface Settlement {
  from: string;
  to: string;
  amount: number;
}

export default function ShareCostPage() {
  const [groups, setGroups] = useState<Group[]>([
    { id: "g1", name: "Trip to Bali", type: "Travel Groups", members: ["Alex", "Sarah", "Dave", "You"] },
    { id: "g2", name: "Roommates Hub", type: "Roommates", members: ["Chloe", "Mark", "You"] },
    { id: "g3", name: "Design Squad", type: "Teams", members: ["Jane", "You"] },
  ]);

  const [activeGroupId, setActiveGroupId] = useState("g1");

  const [expenses, setExpenses] = useState<Record<string, SharedExpense[]>>({
    g1: [
      { id: "se-1", item: "Airbnb Stay", cost: 360.0, paidBy: "Alex", splitType: "Equal", date: "2026-06-18" },
      { id: "se-2", item: "Beach Club Cabana", cost: 120.0, paidBy: "Sarah", splitType: "Equal", date: "2026-06-19" },
      { id: "se-3", item: "Dinner at Seminyak", cost: 80.0, paidBy: "You", splitType: "Equal", date: "2026-06-20" },
    ],
    g2: [
      { id: "se-4", item: "Monthly Utilities", cost: 150.0, paidBy: "Chloe", splitType: "Equal", date: "2026-06-01" },
      { id: "se-5", item: "Grocery run", cost: 75.0, paidBy: "You", splitType: "Equal", date: "2026-06-12" },
    ],
    g3: [
      { id: "se-6", item: "Software Subscriptions", cost: 50.0, paidBy: "You", splitType: "Equal", date: "2026-06-10" },
    ],
  });

  const [showAddExpense, setShowAddExpense] = useState(false);
  const [itemName, setItemName] = useState("");
  const [cost, setCost] = useState("");
  const [paidBy, setPaidBy] = useState("You");
  const [splitType, setSplitType] = useState("Equal");

  const [showAddGroup, setShowAddGroup] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupType, setGroupType] = useState("Friends");
  const [membersInput, setMembersInput] = useState("");

  const activeGroup = groups.find((g) => g.id === activeGroupId) || groups[0];
  const activeExpenses = expenses[activeGroup.id] || [];

  // Calculate settlement matrix dynamically
  const calculateSettlements = (): Settlement[] => {
    const balanceMap: Record<string, number> = {};
    activeGroup.members.forEach((m) => {
      balanceMap[m] = 0;
    });

    const shareCount = activeGroup.members.length;
    activeExpenses.forEach((exp) => {
      const perShare = exp.cost / shareCount;
      // Add total paid by the payer
      balanceMap[exp.paidBy] += exp.cost;
      // Subtract share from all members
      activeGroup.members.forEach((m) => {
        balanceMap[m] -= perShare;
      });
    });

    // Solve debt matrix
    const creditors = Object.keys(balanceMap)
      .filter((k) => balanceMap[k] > 0)
      .map((k) => ({ name: k, bal: balanceMap[k] }));
    const debtors = Object.keys(balanceMap)
      .filter((k) => balanceMap[k] < 0)
      .map((k) => ({ name: k, bal: Math.abs(balanceMap[k]) }));

    const res: Settlement[] = [];
    let cIdx = 0;
    let dIdx = 0;

    while (cIdx < creditors.length && dIdx < debtors.length) {
      const creditor = creditors[cIdx];
      const debtor = debtors[dIdx];
      const amount = Math.min(creditor.bal, debtor.bal);

      if (amount > 0.01) {
        res.push({
          from: debtor.name,
          to: creditor.name,
          amount: parseFloat(amount.toFixed(2)),
        });
      }

      creditor.bal -= amount;
      debtor.bal -= amount;

      if (creditor.bal <= 0.01) cIdx++;
      if (debtor.bal <= 0.01) dIdx++;
    }

    return res;
  };

  const settlements = calculateSettlements();

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !cost) return;

    const newExp: SharedExpense = {
      id: `se-${Date.now()}`,
      item: itemName,
      cost: parseFloat(cost),
      paidBy,
      splitType,
      date: new Date().toISOString().split("T")[0],
    };

    setExpenses({
      ...expenses,
      [activeGroup.id]: [newExp, ...activeExpenses],
    });

    setItemName("");
    setCost("");
    setShowAddExpense(false);

    triggerLocalNotif("Shared expense added", `Added: $${newExp.cost} for ${newExp.item} in ${activeGroup.name}.`);
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName) return;

    const mList = membersInput
      .split(",")
      .map((m) => m.trim())
      .filter((m) => m.length > 0);
    
    // Always include current user
    if (!mList.includes("You")) {
      mList.push("You");
    }

    const newGroup: Group = {
      id: `g-${Date.now()}`,
      name: groupName,
      type: groupType,
      members: mList,
    };

    setGroups([...groups, newGroup]);
    setExpenses({
      ...expenses,
      [newGroup.id]: [],
    });

    setGroupName("");
    setMembersInput("");
    setShowAddGroup(false);
    setActiveGroupId(newGroup.id);

    triggerLocalNotif("Shared Group Created", `Successfully created bill split group: ${newGroup.name}.`);
  };

  const settleDebt = (settlement: Settlement) => {
    // To simulate settlement, we inject a negative expense paid by the debtor to credit the creditor
    const fixExp: SharedExpense = {
      id: `se-${Date.now()}`,
      item: `Settlement: ${settlement.from} to ${settlement.to}`,
      cost: settlement.amount * activeGroup.members.length, // multiplied to match splits
      paidBy: settlement.from,
      splitType: "Equal",
      date: new Date().toISOString().split("T")[0],
    };

    setExpenses({
      ...expenses,
      [activeGroup.id]: [fixExp, ...activeExpenses],
    });

    triggerLocalNotif("Debt Settle Payment", `Paid $${settlement.amount} to settle debt.`);
  };

  const triggerLocalNotif = (title: string, desc: string) => {
    const stored = localStorage.getItem("sentinel_notifications");
    const list = stored ? JSON.parse(stored) : [];
    const item = {
      id: `notif-${Date.now()}`,
      title,
      desc,
      time: "Just Now",
      type: "info",
      read: false,
    };
    localStorage.setItem("sentinel_notifications", JSON.stringify([item, ...list]));
    window.dispatchEvent(new Event("sentinel_new_notification"));
  };

  // Compile member expense metrics for Recharts
  const chartData = React.useMemo(() => {
    const map: Record<string, number> = {};
    activeGroup.members.forEach((m) => {
      map[m] = 0;
    });
    activeExpenses.forEach((e) => {
      map[e.paidBy] += e.cost;
    });
    return Object.keys(map).map((name) => ({
      name,
      Spent: parseFloat(map[name].toFixed(2)),
    }));
  }, [activeExpenses, activeGroup]);

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">ShareCost splits</h1>
          <p className="text-xs text-gray-400 mt-1">Split rent, dining tabs, and holiday trips with peers.</p>
        </div>
      </div>

      {/* Group selector tabs */}
      <div className="flex justify-between items-center bg-dark-grey p-1.5 rounded-2xl border border-white/5">
        <div className="flex flex-wrap gap-2">
          {groups.map((group) => (
            <button
              key={group.id}
              onClick={() => {
                setActiveGroupId(group.id);
                setShowAddExpense(false);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeGroupId === group.id
                  ? "bg-accent-green text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {group.name}
            </button>
          ))}
        </div>
        {!showAddGroup && (
          <button
            onClick={() => setShowAddGroup(true)}
            className="flex items-center gap-1 text-[10px] border border-white/10 hover:border-white/20 text-white font-semibold px-3 py-2 rounded-xl transition-all cursor-pointer ml-4"
          >
            <Plus className="w-3.5 h-3.5" />
            New Group
          </button>
        )}
      </div>

      {/* Group creation modal */}
      {showAddGroup && (
        <form onSubmit={handleAddGroup} className="glass-panel p-6 rounded-3xl border border-accent-green/20 space-y-4 max-w-md text-xs">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Create Splitting Group</h3>
          <div className="space-y-1">
            <label className="text-[10px] text-gray-500 uppercase font-semibold">Group Name</label>
            <input
              type="text"
              required
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-accent-green/50"
              placeholder="e.g. Roommates Hub"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-semibold">Group Type</label>
              <select
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none"
              >
                <option value="Travel Groups">Travel Groups</option>
                <option value="Roommates">Roommates</option>
                <option value="Teams">Teams</option>
                <option value="Friends">Friends</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-semibold">Members (comma separated)</label>
              <input
                type="text"
                required
                value={membersInput}
                onChange={(e) => setMembersInput(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:outline-none"
                placeholder="Alex, Sarah, Dave"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="submit" className="flex-1 bg-accent-green text-black font-bold py-3 rounded-xl hover:opacity-90">
              Create Group
            </button>
            <button
              type="button"
              onClick={() => setShowAddGroup(false)}
              className="border border-white/10 text-gray-400 px-4 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Main dashboard content grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: ledger log and add expense */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-accent-green" /> Shared Expense Ledger
              </h2>
              {!showAddExpense && (
                <button
                  onClick={() => setShowAddExpense(true)}
                  className="flex items-center gap-1 bg-white/5 border border-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Bill
                </button>
              )}
            </div>

            {/* Expense form */}
            {showAddExpense && (
              <form onSubmit={handleAddExpense} className="bg-black/40 p-5 rounded-2xl border border-white/5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-semibold">Bill item description</label>
                  <input
                    type="text"
                    required
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="e.g. Taxi ride"
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-semibold">Cost Amount ($)</label>
                  <input
                    type="number"
                    required
                    value={cost}
                    onChange={(e) => setCost(e.target.value)}
                    placeholder="e.g. 45"
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-500 uppercase font-semibold">Paid By</label>
                  <select
                    value={paidBy}
                    onChange={(e) => setPaidBy(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
                  >
                    {activeGroup.members.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 items-end pt-1">
                  <button type="submit" className="flex-1 bg-accent-green text-black font-bold py-2.5 rounded-xl hover:opacity-90">
                    Add Bill
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddExpense(false)}
                    className="border border-white/10 text-gray-400 px-3 py-2.5 rounded-xl"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Ledger items list */}
            <div className="space-y-2">
              {activeExpenses.length === 0 ? (
                <div className="text-center py-10 text-xs text-gray-500">The bill ledger is empty. Add expenses to begin splitting.</div>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {activeExpenses.map((exp) => (
                    <div key={exp.id} className="flex justify-between items-center text-xs py-3 px-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                      <div>
                        <h4 className="font-bold text-white">{exp.item}</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          Paid by <span className="text-accent-green font-semibold">{exp.paidBy}</span> • split equally
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-white block">${exp.cost.toFixed(2)}</span>
                        <span className="text-[9px] text-gray-600 font-mono block mt-0.5">{exp.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Debt settlement suggestions and bar charts */}
        <div className="lg:col-span-5 space-y-6">
          {/* Debt solver */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-green" /> Settlement Suggestions
            </h2>
            {settlements.length === 0 ? (
              <div className="text-center py-8 text-xs text-accent-green flex items-center justify-center gap-2 bg-accent-green/5 border border-accent-green/10 rounded-2xl p-4">
                <CheckCircle className="w-4 h-4" />
                All balances are perfectly settled!
              </div>
            ) : (
              <div className="space-y-3">
                {settlements.map((settle, idx) => (
                  <div key={idx} className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex justify-between items-center text-xs">
                    <div>
                      <div className="flex items-center gap-2 text-white">
                        <span className="font-semibold">{settle.from}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-accent-green" />
                        <span className="font-semibold">{settle.to}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">Suggested peer settlement</p>
                    </div>
                    <div className="text-right">
                      <span className="font-extrabold text-white block">${settle.amount.toFixed(2)}</span>
                      {settle.from === "You" ? (
                        <button
                          onClick={() => settleDebt(settle)}
                          className="bg-accent-green text-black font-bold text-[9px] px-2.5 py-1 rounded-full mt-2 hover:opacity-90 transition-all cursor-pointer uppercase tracking-wider"
                        >
                          Settle Now
                        </button>
                      ) : (
                        <span className="text-[9px] text-gray-500 uppercase block mt-1">Pending payment</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bar Chart: Member expense shares */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white">Expense Distribution</h2>
            <div className="h-56 w-full text-xs">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                  <XAxis dataKey="name" stroke="#555" />
                  <YAxis stroke="#555" />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#181818", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px" }}
                    labelClassName="text-white font-bold"
                  />
                  <Bar dataKey="Spent" fill="#00FF88" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
