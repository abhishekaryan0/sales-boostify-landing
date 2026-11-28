"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCTS_LIST, ProductItem } from "@/data/landing-data";
import { DynamicIcon, getAccentClasses } from "./DynamicIcon";

function ProductMiniPreview({ type }: { type: ProductItem["previewType"] }) {
  switch (type) {
    case "crm":
      return (
        <div className="space-y-1.5 text-[10px]">
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white border border-slate-200">
            <span className="font-semibold text-navy-900">Lead #402 • Priya R.</span>
            <span className="px-1.5 py-0.5 rounded bg-electric-50 text-electric-600 font-semibold">
              Hot
            </span>
          </div>
          <div className="flex items-center justify-between px-2 py-1 rounded bg-white border border-slate-200">
            <span className="text-slate-600">Pipeline: Demo Booked</span>
            <span className="font-mono text-navy-900">$6,400</span>
          </div>
        </div>
      );
    case "inbox":
      return (
        <div className="space-y-1.5 text-[10px]">
          <div className="flex items-center gap-1.5">
            {["WhatsApp", "SMS", "IG", "Chat"].map((ch) => (
              <span
                key={ch}
                className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-600"
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="px-2 py-1 rounded bg-white border border-slate-200 text-slate-600 truncate">
            &ldquo;Hi, I need pricing for 25 seats.&rdquo;
          </div>
        </div>
      );
    case "sms":
      return (
        <div className="space-y-1.5 text-[10px]">
          <div className="flex justify-between text-slate-600">
            <span>Campaign CTR</span>
            <span className="font-mono font-bold text-brand-purple-600">18.4%</span>
          </div>
          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full w-3/4 bg-brand-purple-600 rounded-full" />
          </div>
          <p className="font-mono text-[9px] text-slate-500">
            sb.fy/promo → Auto CRM Lead
          </p>
        </div>
      );
    case "automation":
      return (
        <div className="flex items-center justify-between gap-1 text-[9px] font-semibold">
          <span className="px-2 py-1 rounded bg-white border border-slate-200 text-navy-900">
            Link Click
          </span>
          <span className="text-electric-600">→</span>
          <span className="px-2 py-1 rounded bg-electric-50 border border-electric-100 text-electric-600">
            Tag + Route
          </span>
          <span className="text-electric-600">→</span>
          <span className="px-2 py-1 rounded bg-white border border-slate-200 text-navy-900">
            Assign Rep
          </span>
        </div>
      );
    case "web-dialer":
      return (
        <div className="flex items-center justify-between px-2.5 py-2 rounded bg-white border border-slate-200 text-[10px]">
          <div>
            <p className="font-semibold text-navy-900">+1 (415) 555-0192</p>
            <p className="text-[9px] text-emerald-600 font-medium">
              Connected • 02:14
            </p>
          </div>
          <span className="px-2 py-1 rounded-md bg-rose-50 text-rose-600 font-semibold">
            End
          </span>
        </div>
      );
    case "mobile-dialer":
      return (
        <div className="flex items-center justify-between px-2.5 py-2 rounded bg-white border border-slate-200 text-[10px]">
          <div>
            <p className="font-semibold text-navy-900">Mobile Sync Active</p>
            <p className="text-[9px] text-slate-500">Auto-logged to CRM</p>
          </div>
          <span className="px-2 py-0.5 rounded bg-electric-50 text-electric-600 font-semibold">
            REC
          </span>
        </div>
      );
    case "ai-calling":
      return (
        <div className="space-y-1.5 text-[10px]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-brand-purple-600">
              AI Voice Agent
            </span>
            <span className="text-[9px] font-mono text-slate-500">Qualifying</span>
          </div>
          <div className="flex items-center gap-1">
            {[35, 70, 50, 85, 45, 75, 60, 40, 80].map((v, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(v / 5)}px` }}
                className="flex-1 rounded-full bg-brand-purple-500/70"
              />
            ))}
          </div>
        </div>
      );
    case "predictive":
      return (
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          <div className="p-1.5 rounded bg-white border border-slate-200">
            <p className="text-[9px] text-slate-500">Pacing Ratio</p>
            <p className="font-bold text-navy-900">3.2x</p>
          </div>
          <div className="p-1.5 rounded bg-white border border-slate-200">
            <p className="text-[9px] text-slate-500">Live Connect</p>
            <p className="font-bold text-emerald-600">68%</p>
          </div>
        </div>
      );
    case "rcs":
      return (
        <div className="p-2 rounded bg-white border border-slate-200 text-[10px] space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-navy-900">Verified Brand Card</span>
            <span className="text-[9px] text-brand-cyan-600 font-semibold">RCS</span>
          </div>
          <div className="flex gap-1.5">
            <span className="px-2 py-0.5 rounded bg-brand-cyan-50 text-brand-cyan-600 font-semibold">
              Book Now
            </span>
            <span className="px-2 py-0.5 rounded bg-surface-muted text-slate-600 font-semibold">
              View Offer
            </span>
          </div>
        </div>
      );
    case "ai-qa":
      return (
        <div className="flex items-center justify-between p-2 rounded bg-white border border-slate-200 text-[10px]">
          <div>
            <p className="font-semibold text-navy-900">Call QA Score</p>
            <p className="text-[9px] text-slate-500">0 Policy Flags</p>
          </div>
          <span className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">
            94 / 100
          </span>
        </div>
      );
    case "workforce":
      return (
        <div className="grid grid-cols-3 gap-1 text-center text-[9px]">
          <div className="p-1.5 rounded bg-white border border-slate-200">
            <p className="font-bold text-navy-900">09:00</p>
            <p className="text-slate-500">Check-In</p>
          </div>
          <div className="p-1.5 rounded bg-white border border-slate-200">
            <p className="font-bold text-amber-600">15m</p>
            <p className="text-slate-500">Break</p>
          </div>
          <div className="p-1.5 rounded bg-white border border-slate-200">
            <p className="font-bold text-emerald-600">2</p>
            <p className="text-slate-500">Leave Req</p>
          </div>
        </div>
      );
    case "analytics":
    default:
      return (
        <div className="flex items-end gap-1 h-10 px-2 py-1.5 rounded bg-white border border-slate-200">
          {[30, 50, 40, 75, 65, 90, 82].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t bg-gradient-to-t from-navy-900 to-electric-500"
            />
          ))}
        </div>
      );
  }
}

export function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-electric-50 border border-electric-100 text-xs font-bold uppercase tracking-wider text-electric-600 mb-4">
            12 Integrated Modules
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            Everything Your Business Needs. One Platform.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Replace disconnected point solutions with a unified suite built for
            lead generation, customer communication, AI voice, and team
            operations.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {PRODUCTS_LIST.map((product, idx) => {
            const acc = getAccentClasses(product.accent);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (idx % 4) * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 hover:border-electric-500/40 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div
                      className={`p-2.5 rounded-xl border ${acc.bg} ${acc.text} ${acc.border}`}
                    >
                      <DynamicIcon name={product.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900 leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                <div>
                  <div className="rounded-xl bg-surface-muted border border-slate-100 p-2.5 mb-4">
                    <ProductMiniPreview type={product.previewType} />
                  </div>

                  <a
                    href={product.targetSection}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-electric-600 group-hover:text-brand-purple-600 transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
