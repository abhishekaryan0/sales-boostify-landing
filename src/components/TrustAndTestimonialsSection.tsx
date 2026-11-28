"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import {
  PLACEHOLDER_TESTIMONIALS,
  TRUST_PILLARS,
} from "@/data/landing-data";
import { DynamicIcon } from "./DynamicIcon";

export function TrustAndTestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-surface-muted border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Testimonials */}
        <div>
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              Placeholder Customer Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Built for Teams That Measure Every Interaction
            </h2>
            <p className="mt-2 text-xs text-slate-500">
              Illustrative placeholder testimonials shown below for layout
              preview.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
              <motion.div
                key={item.author}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-electric-500/40 mb-3" />
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <p className="text-sm font-bold text-navy-900">
                    {item.author}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.role} • {item.company}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust & Security */}
        <div>
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-3 py-1 rounded-full bg-electric-50 border border-electric-100 text-xs font-bold uppercase tracking-wider text-electric-600 mb-3">
              Trust &amp; Governance
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
              Enterprise-Minded Security &amp; Access Controls
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Protect customer conversations, call recordings, and workforce
              records with structured permissions and visibility.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-white border border-slate-200 p-5"
              >
                <div className="w-9 h-9 rounded-xl bg-navy-900 text-brand-cyan-400 flex items-center justify-center mb-3.5">
                  <DynamicIcon name={pillar.iconName} className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-navy-900">
                  {pillar.title}
                </h4>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
