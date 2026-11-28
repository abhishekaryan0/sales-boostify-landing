"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Bot, MessageCircle, PhoneCall, BarChart3 } from "lucide-react";
import { ModalIntent } from "@/data/landing-data";

interface FinalCtaSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function FinalCtaSection({ onOpenModal }: FinalCtaSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 text-white shadow-2xl"
        >
          {/* Decorative Gradient Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-electric-600/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-brand-purple-600/20 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-brand-cyan-400 mb-4">
                One Platform. Every Lead. More Sales.
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Ready to Boost Your Sales?
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Bring your leads, messaging, CRM, calling, customer support, and
                workforce operations together with SalesBoostify.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal("trial")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-electric-600/30 transition-all cursor-pointer"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal("demo")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-brand-cyan-400" />
                  <span>Book a Demo</span>
                </button>
              </div>
            </div>

            {/* Dashboard Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300 pb-2 border-b border-white/10">
                  <span className="font-semibold text-white">
                    SalesBoostify Unified Command
                  </span>
                  <span className="font-mono text-brand-cyan-400">Preview</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { icon: MessageCircle, label: "Omnichannel Inbox", val: "Active" },
                    { icon: Bot, label: "AI Voice Agents", val: "Qualifying" },
                    { icon: PhoneCall, label: "Smart Dialers", val: "Connected" },
                    { icon: BarChart3, label: "Revenue Analytics", val: "Live Sync" },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl bg-navy-950/60 border border-white/10 p-3"
                    >
                      <card.icon className="w-4 h-4 text-brand-cyan-400 mb-2" />
                      <p className="text-xs font-semibold text-white">
                        {card.label}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {card.val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
