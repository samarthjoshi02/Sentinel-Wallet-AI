"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-primary-bg text-gray-400 pt-16 pb-8 border-t border-white/5 overflow-hidden">
      {/* Top green glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent-green to-transparent shadow-[0_0_15px_rgba(0,255,136,0.8)] opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12">
          {/* Logo & Pitch */}
          <div className="md:col-span-2 space-y-4">
            <Logo iconSize={36} />
            <p className="text-sm text-gray-500 max-w-sm">
              Give your AI agents secure, policy-enforced wallets on SUI. The future of autonomous on-chain finance is safe, smart, and fully programmable.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 01-1.873-.894.077.077 0 01-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 01.077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 01.078.009c.12.099.246.195.373.289a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.894.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" /></svg>
              </a>
              <a href="https://telegram.org" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 5 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.66-.52.36-.99.53-1.41.52-.46-.01-1.35-.26-2.01-.48-.81-.27-1.46-.42-1.4-.88.03-.24.36-.49.99-.74 3.87-1.69 6.45-2.8 7.74-3.35 3.69-1.55 4.45-1.82 4.95-1.83.11 0 .36.03.53.17.14.11.18.26.2.37.03.12.02.26.01.37z" /></svg>
              </a>
            </div>
          </div>

          {/* Products links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#products" className="hover:text-accent-green transition-colors">Wallet</Link></li>
              <li><Link href="#products" className="hover:text-accent-green transition-colors">Board</Link></li>
              <li><Link href="#products" className="hover:text-accent-green transition-colors">ShareCost</Link></li>
              <li><Link href="#products" className="hover:text-accent-green transition-colors">AI Agent Wallet</Link></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent-green transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Legal Center</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Cookies</a></li>
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent-green transition-colors">Documentation</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-green transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-accent-green transition-colors">Blog</a></li>
              <li><a href="#faq" className="hover:text-accent-green transition-colors">FAQs</a></li>
            </ul>
            <h4 className="text-xs font-semibold text-white tracking-wider uppercase mt-6 mb-2">Contact</h4>
            <ul className="space-y-1 text-xs">
              <li><a href="mailto:support@sentinelwallet.ai" className="hover:text-accent-green hover:underline transition-colors block">support@sentinelwallet.ai</a></li>
              <li><a href="mailto:hello@sentinelwallet.ai" className="hover:text-accent-green hover:underline transition-colors block">hello@sentinelwallet.ai</a></li>
            </ul>
          </div>
        </div>

        {/* Separator and copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Sentinel Wallet AI. All rights reserved. Built for Sui Overflow 2026.
          </p>
          <div className="flex space-x-6 text-xs text-gray-500">
            <a href="#" className="hover:text-accent-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-green transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent-green transition-colors">Security Audit</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
