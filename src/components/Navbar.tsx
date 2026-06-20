"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "./Logo";
import { Menu, X, ArrowRight, Wallet } from "lucide-react";

export const Navbar: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Products", href: "#products" },
    { name: "Pricing", href: "#pricing" },
    { name: "Documentation", href: "#docs" },
    { name: "FAQs", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary-bg/85 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo iconSize={32} />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-400 hover:text-accent-green hover:glow-text-green transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {mounted && (
              user ? (
                <button
                  suppressHydrationWarning
                  onClick={() => router.push("/dashboard")}
                  className="flex items-center gap-2 text-sm font-semibold bg-accent-green text-black px-5 py-2.5 rounded-full hover:bg-accent-green/90 transition-all hover:scale-105 active:scale-95 shadow-md shadow-accent-green/20"
                >
                  <Wallet className="w-4 h-4" />
                  Go to Dashboard
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-sm font-semibold text-white hover:text-accent-green transition-colors"
                  >
                    Log In
                  </Link>
                  <button
                    suppressHydrationWarning
                    onClick={() => router.push("/signup")}
                    className="flex items-center gap-1.5 text-sm font-semibold border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 text-white px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-all"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              suppressHydrationWarning
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2 rounded-md focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-primary-bg/95 border-b border-white/10 py-4 px-4 space-y-3 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-gray-300 hover:text-accent-green py-2 px-3 rounded-md hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            {mounted && (
              user ? (
                <button
                  suppressHydrationWarning
                  onClick={() => {
                    setIsOpen(false);
                    router.push("/dashboard");
                  }}
                  className="w-full text-center bg-accent-green text-black py-3 rounded-full font-bold shadow-md shadow-accent-green/20"
                >
                  Go to Dashboard
                </button>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center text-gray-300 hover:text-white py-2"
                  >
                    Log In
                  </Link>
                  <button
                    suppressHydrationWarning
                    onClick={() => {
                      setIsOpen(false);
                      router.push("/signup");
                    }}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white py-3 rounded-full font-bold"
                  >
                    Get Started
                  </button>
                </>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
