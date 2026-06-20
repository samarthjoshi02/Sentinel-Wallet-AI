"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "What is Sentinel Wallet AI?",
      answer: "Sentinel Wallet AI is an autonomous, policy-enforced finance hub designed to let users manage their personal, business, and shared finances while safely granting SUI blockchain spending capabilities to AI agents.",
    },
    {
      question: "How does the AI Agent Wallet work?",
      answer: "It operates by linking an AI trading or expense agent to a dedicated smart contract wallet on the Sui blockchain. You issue cryptographic permissions restricted by custom parameters like budget ceilings, allowed DeFi protocols (e.g., DeepBook), and expiration timers.",
    },
    {
      question: "Can AI spend unlimited money?",
      answer: "No. The AI agent can never spend more than the budget allocation you configure. The limits are self-enforced on-chain using smart contracts; attempts to exceed your designated ceiling are automatically rejected.",
    },
    {
      question: "How does policy enforcement work?",
      answer: "Policies are written directly into smart contract objects. Every transaction initiated by the agent must pass programmatic checks that verify the total budget remaining, max trade limits, and allowed protocols before signing the Transaction Block.",
    },
    {
      question: "Can I revoke the AI?",
      answer: "Yes, immediately. You can pause or permanently revoke agent authorization with a single click. Revocation halts all ongoing strategies and rejects any future actions initiated by the AI agent.",
    },
    {
      question: "How secure is my data?",
      answer: "Your security is our priority. Authentication is managed via Firebase utilizing industry-standard secure token handling. Blockchain transactions are executed on-chain with client-side signatures or secure zkLogin keys.",
    },
    {
      question: "Is bank synchronization secure?",
      answer: "Absolutely. Our Bank Aggregator simulations use realistic sandboxes. In production environments, we link accounts through secure banking APIs (like Plaid) which utilize read-only tokens and never store your direct bank credentials.",
    },
    {
      question: "Do I need blockchain knowledge?",
      answer: "Not at all. The interface abstracts the complexity. You create simple policies in plain English and sliders (e.g., '100 USDC per day on DeepBook'), and our system compiles these rules into smart contract blocks under the hood.",
    },
    {
      question: "How are transactions logged?",
      answer: "Every action—both successful operations and policy-rejected attempts—is logged chronologically. Successful trades include verify links pointing directly to the Sui Explorer with their corresponding transaction hashes.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-primary-bg/50 relative border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,255,136,0.05),transparent_60%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent-green/20 bg-accent-green/5 text-accent-green text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Support Center
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Got questions about programmable AI wallets or on-chain security? Find answers below.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl overflow-hidden border border-white/5 transition-all duration-300"
              >
                <button
                  suppressHydrationWarning
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-semibold text-white text-base hover:text-accent-green transition-colors duration-200">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      isOpen ? "transform rotate-180 text-accent-green" : ""
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100 border-t border-white/5" : "max-h-0 opacity-0"
                  } overflow-hidden`}
                >
                  <p className="p-6 text-sm text-gray-400 leading-relaxed bg-white/[0.01]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
