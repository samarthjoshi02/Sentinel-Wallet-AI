"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "../Logo";
import {
  LayoutDashboard,
  Wallet,
  Briefcase,
  Users,
  Brain,
  Settings,
  LogOut,
  User,
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "Wallet", href: "/dashboard/wallet", icon: <Wallet className="w-5 h-5" /> },
    { name: "Board", href: "/dashboard/board", icon: <Briefcase className="w-5 h-5" /> },
    { name: "ShareCost", href: "/dashboard/sharecost", icon: <Users className="w-5 h-5" /> },
    { name: "AI Agent Wallet", href: "/dashboard/agent", icon: <Brain className="w-5 h-5" /> },
    { name: "Settings", href: "/dashboard/settings", icon: <Settings className="w-5 h-5" /> },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <aside className="w-64 bg-dark-grey border-r border-white/5 flex flex-col justify-between h-screen sticky top-0 left-0 overflow-y-auto">
      <div className="flex flex-col">
        {/* Header Logo */}
        <div className="p-6 border-b border-white/5">
          <Link href="/dashboard">
            <Logo iconSize={32} />
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5 flex-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-accent-green/10 text-accent-green border-l-2 border-accent-green shadow-[0_0_10px_rgba(0,255,136,0.05)]"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User profile bottom item */}
      <div className="p-4 border-t border-white/5 space-y-2 bg-black/10">
        {user && (
          <Link
            href="/profile"
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`}
              alt="Avatar"
              className="w-10 h-10 rounded-full border border-white/10 bg-black/40"
            />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white truncate group-hover:text-accent-green transition-colors">
                {user.displayName || "Auth Agent"}
              </div>
              <div className="text-[10px] text-gray-500 truncate">
                {user.email || user.phoneNumber || "Verified Session"}
              </div>
            </div>
          </Link>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-left"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};
