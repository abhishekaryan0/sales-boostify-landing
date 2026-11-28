"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PRICING_TIERS, ModalIntent } from "@/data/landing-data";

interface PricingSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function PricingSection({ onOpenModal }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-electric-50 border border-electric-100 text-xs font-bold uppercase tracking-wider text-electric-600 mb-4">
            Transparent Plans
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            Flexible Pricing for Growing Teams
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Choose a plan tailored to your team size and communication channels.
            <span className="block text-xs text-slate-400 mt-1">
              Note: Displayed prices are editable placeholder tiers for preview.
            </span>
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all ${
                tier.highlighted
                  ? "bg-navy-900 text-white border-2 border-electric-500 shadow-2xl shadow-navy-900/15"
                  : "bg-white text-navy-900 border border-slate-200 hover:border-electric-500/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  {tier.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-electric-600 text-white text-[11px] font-bold">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {tier.price}
                  </span>
                  <span
                    className={`text-xs ${
                      tier.highlighted ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {tier.period}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    tier.highlighted ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.highlighted
                            ? "text-brand-cyan-400"
                            : "text-electric-600"
                        }`}
                      />
                      <span
                        className={
                          tier.highlighted ? "text-slate-100" : "text-slate-700"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(tier.ctaIntent)}
                className={`mt-8 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  tier.highlighted
                    ? "bg-electric-600 hover:bg-electric-500 text-white shadow-lg shadow-electric-600/25"
                    : tier.name === "Enterprise"
                    ? "bg-navy-900 hover:bg-navy-800 text-white"
                    : "bg-surface-muted hover:bg-electric-50 text-navy-900 border border-slate-200 hover:border-electric-200"
                }`}
              >
                {tier.ctaLabel}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
