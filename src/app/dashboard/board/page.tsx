"use client";

import React, { useState } from "react";
import {
  Briefcase,
  TrendingUp,
  TrendingDown,
  Download,
  Plus,
  FileText,
  DollarSign,
  PieChart as PieIcon,
  Percent,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const barData = [
  { name: "Q1-25", Revenue: 18500, Expenses: 4200 },
  { name: "Q2-25", Revenue: 22400, Expenses: 5100 },
  { name: "Q3-25", Revenue: 29800, Expenses: 7800 },
  { name: "Q4-25", Revenue: 34100, Expenses: 8300 },
];

const categoryColors = ["#00FF88", "#3B82F6", "#EC4899", "#F59E0B"];
const expensePieData = [
  { name: "Node Infrastructure", value: 3400 },
  { name: "Agent Compute Tokens", value: 1800 },
  { name: "Developer Grants", value: 2500 },
  { name: "Legal & Audits", value: 1200 },
];

interface Invoice {
  id: string;
  client: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Pending" | "Overdue";
}

export default function BoardPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: "inv-1", client: "Acme Corp", amount: 3500.0, dueDate: "2026-07-10", status: "Paid" },
    { id: "inv-2", client: "Sui Foundation", amount: 4800.0, dueDate: "2026-07-20", status: "Pending" },
    { id: "inv-3", client: "Solana Labs Inc", amount: 2200.0, dueDate: "2026-06-15", status: "Overdue" },
  ]);

  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");

  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = invoices.filter((i) => i.status === "Paid").reduce((sum, inv) => sum + inv.amount, 0);

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !amount || !dueDate) return;
    const newInv: Invoice = {
      id: `inv-${Date.now()}`,
      client: clientName,
      amount: parseFloat(amount),
      dueDate,
      status: "Pending",
    };
    setInvoices([...invoices, newInv]);
    setClientName("");
    setAmount("");
    setDueDate("");
    setShowAddInvoice(false);
  };

  // Export CSV Data
  const exportToCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Invoice ID,Client Name,Amount (USD),Due Date,Status\n";
    
    invoices.forEach((inv) => {
      csvContent += `${inv.id},"${inv.client}",${inv.amount},${inv.dueDate},${inv.status}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sentinel_business_invoices_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Mock PDF report compilation
  const exportToPDF = () => {
    // We trigger window print formatted for our print styles
    window.print();
  };

  return (
    <div className="space-y-8 print:p-6 print:bg-white print:text-black">
      {/* Title / Action bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/5 print:hidden">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Business Board</h1>
          <p className="text-xs text-gray-400 mt-1">Cash flow dashboards, forecasting parameters, and automated billing.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-1.5 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-1.5 bg-accent-green text-black font-bold text-xs px-4 py-2.5 rounded-xl hover:opacity-90 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Print PDF Report
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
            Total Revenue
            <TrendingUp className="w-4 h-4 text-accent-green" />
          </div>
          <div className="text-2xl font-bold text-white mt-3">$42,850.00</div>
          <p className="text-[10px] text-gray-400 mt-1">Invoiced this Q: ${totalInvoiced}</p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
            Total Expenses
            <TrendingDown className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-bold text-white mt-3">$8,900.00</div>
          <p className="text-[10px] text-gray-400 mt-1">Calculated computing & gas fees</p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
            Gross Net Profit
            <Percent className="w-4 h-4 text-accent-green" />
          </div>
          <div className="text-2xl font-bold text-accent-green glow-text-green mt-3">$33,950.00</div>
          <p className="text-[10px] text-gray-400 mt-1">Estimated profit margin: 79.2%</p>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center text-xs text-gray-500 font-bold uppercase tracking-wider">
            SUI Cash Reserves
            <Briefcase className="w-4 h-4 text-accent-green" />
          </div>
          <div className="text-2xl font-bold text-white mt-3">$84,350.00</div>
          <p className="text-[10px] text-gray-400 mt-1">Secured in zkLogin vault contracts</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-1">
        {/* Quarter Bar Chart */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white">Quarterly Performance</h2>
          <div className="h-60 w-full text-xs">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="name" stroke="#555" />
                <YAxis stroke="#555" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#181818", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px", fontSize: "11px" }}
                  labelClassName="text-white font-bold"
                />
                <Bar dataKey="Revenue" fill="#00FF88" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expenses" fill="#9CA3AF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expenses Pie Chart */}
        <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white">Corporate Outlays Breakdown</h2>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height={192}>
                <PieChart>
                  <Pie
                    data={expensePieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {expensePieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={categoryColors[index % categoryColors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 flex-1 w-full">
              {expensePieData.map((entry, idx) => (
                <div key={idx} className="flex justify-between items-center py-1.5 px-2 border-b border-white/5">
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: categoryColors[idx % categoryColors.length] }}
                    />
                    {entry.name}
                  </span>
                  <span className="font-bold text-white">${entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Dashboard */}
      <div className="glass-panel p-6 rounded-3xl border border-white/10 shadow-xl space-y-6 print:border-none print:shadow-none">
        <div className="flex justify-between items-center pb-3 border-b border-white/5 print:border-black/10">
          <h2 className="text-base font-bold text-white print:text-black">Corporate Invoices Log</h2>
          {!showAddInvoice && (
            <button
              onClick={() => setShowAddInvoice(true)}
              className="flex items-center gap-1 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-semibold text-xs px-3.5 py-1.5 rounded-xl transition-all cursor-pointer print:hidden"
            >
              <Plus className="w-3.5 h-3.5" />
              New Invoice
            </button>
          )}
        </div>

        {/* Invoice Creation Panel */}
        {showAddInvoice && (
          <form onSubmit={handleAddInvoice} className="bg-black/40 p-5 rounded-2xl border border-white/5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs print:hidden">
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-semibold">Client Business</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Name"
                className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-semibold">Invoice Amount ($)</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 2500"
                className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-semibold">Due Date</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl p-2.5 text-white"
              />
            </div>
            <div className="flex gap-2 items-end pt-1">
              <button type="submit" className="flex-1 bg-accent-green text-black font-bold py-2.5 rounded-xl hover:opacity-90">
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowAddInvoice(false)}
                className="border border-white/10 text-gray-400 px-3 py-2.5 rounded-xl hover:text-white"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gray-500 uppercase font-semibold">
                <th className="py-3 px-2">Invoice ID</th>
                <th className="py-3 px-2">Client name</th>
                <th className="py-3 px-2">Amount (USD)</th>
                <th className="py-3 px-2">Due Date</th>
                <th className="py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 print:divide-black/10">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/[0.01]">
                  <td className="py-3 px-2 font-mono text-gray-500">{inv.id}</td>
                  <td className="py-3 px-2 font-bold text-white print:text-black">{inv.client}</td>
                  <td className="py-3 px-2 font-bold text-white print:text-black">${inv.amount.toFixed(2)}</td>
                  <td className="py-3 px-2 text-gray-400 print:text-gray-600">{inv.dueDate}</td>
                  <td className="py-3 px-2">
                    <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                      inv.status === "Paid"
                        ? "bg-accent-green/10 text-accent-green"
                        : inv.status === "Pending"
                        ? "bg-yellow-400/10 text-yellow-400"
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
