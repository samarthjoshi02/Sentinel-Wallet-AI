"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Search, Bell, Sun, Moon, Sparkles, Check, Trash } from "lucide-react";

export interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  type: "success" | "alert" | "info" | "warning";
  read: boolean;
}

export const Topbar: React.FC = () => {
  const { user, isDemoMode } = useAuth();
  const router = useRouter();
  
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load default notifications and listen for custom notifications
  useEffect(() => {
    const loadNotifications = () => {
      const stored = localStorage.getItem("sentinel_notifications");
      if (stored) {
        setNotifications(JSON.parse(stored));
      } else {
        const defaults: NotificationItem[] = [
          {
            id: "notif-1",
            title: "Market risk increased",
            desc: "SUI/USDC volatility spiked to 72%. AI policy remains active.",
            time: "10 mins ago",
            type: "warning",
            read: false,
          },
          {
            id: "notif-2",
            title: "New bank connected",
            desc: "Your HDFC demo account is sync-ready.",
            time: "2 hours ago",
            type: "success",
            read: true,
          },
          {
            id: "notif-3",
            title: "Expense reminder",
            desc: "Trip to Bali splits have pending settlements.",
            time: "1 day ago",
            type: "info",
            read: true,
          },
        ];
        localStorage.setItem("sentinel_notifications", JSON.stringify(defaults));
        setNotifications(defaults);
      }
    };

    loadNotifications();

    // Custom event to update notifications list on other pages
    const handleNotifUpdate = () => {
      const stored = localStorage.getItem("sentinel_notifications");
      if (stored) {
        setNotifications(JSON.parse(stored));
      }
    };

    window.addEventListener("sentinel_new_notification", handleNotifUpdate);
    window.addEventListener("storage", handleNotifUpdate);
    
    return () => {
      window.removeEventListener("sentinel_new_notification", handleNotifUpdate);
      window.removeEventListener("storage", handleNotifUpdate);
    };
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    localStorage.setItem("sentinel_notifications", JSON.stringify(updated));
    setNotifications(updated);
  };

  const clearAll = () => {
    localStorage.setItem("sentinel_notifications", JSON.stringify([]));
    setNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-16 border-b border-white/5 bg-primary-bg px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Search Input bar */}
      <div className="relative w-80 max-w-xs sm:max-w-sm hidden sm:block">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search transactions, agents..."
          className="w-full bg-dark-grey border border-white/5 rounded-full py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-accent-green/50 placeholder-gray-500 transition-colors"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        {/* Sandbox Flag */}
        {isDemoMode && (
          <div className="flex items-center gap-1 bg-accent-green/5 border border-accent-green/20 text-accent-green text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            Sandbox active
          </div>
        )}

        {/* Theme Toggle (Locked in Dark Mode for fintech style) */}
        <button
          className="p-2 text-gray-400 hover:text-white rounded-full bg-dark-grey/50 border border-white/5 cursor-pointer"
          title="Theme Toggle (Dark Mode locked)"
          onClick={() => alert("Sentinel Wallet is optimized in dark mode for premium fintech aesthetics.")}
        >
          <Moon className="w-4 h-4 text-accent-green glow-text-green" />
        </button>

        {/* Notifications Icon & Drawer */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-400 hover:text-white rounded-full bg-dark-grey/50 border border-white/5 relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-green animate-ping shadow-[0_0_10px_#00FF88]" />
            )}
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-dark-grey border border-white/10 rounded-2xl shadow-2xl p-4 space-y-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Notifications ({unreadCount})
                </span>
                <div className="flex gap-2 text-[10px]">
                  <button onClick={markAllAsRead} className="text-accent-green hover:underline">
                    Mark Read
                  </button>
                  <span className="text-gray-600">|</span>
                  <button onClick={clearAll} className="text-red-400 hover:underline">
                    Clear
                  </button>
                </div>
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                {notifications.length === 0 ? (
                  <div className="text-center py-6 text-xs text-gray-500">
                    No notifications to display.
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-2.5 rounded-xl border transition-colors ${
                        notif.read ? "bg-white/[0.01] border-white/5" : "bg-white/[0.03] border-accent-green/20"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-semibold text-white">{notif.title}</span>
                        <span className="text-[9px] text-gray-500">{notif.time}</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{notif.desc}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Quick Circle */}
        {user && (
          <Link
            href="/profile"
            className="w-8 h-8 rounded-full border border-accent-green bg-black/60 overflow-hidden flex-shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </Link>
        )}
      </div>
    </header>
  );
};
