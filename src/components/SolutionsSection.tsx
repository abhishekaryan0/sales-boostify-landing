"use client";

import React from "react";
import { motion } from "framer-motion";
import { INDUSTRIES } from "@/data/landing-data";
import { DynamicIcon } from "./DynamicIcon";

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="py-20 lg:py-28 bg-surface-muted border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-navy-900 mb-4">
            Solutions by Industry
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            Built for High-Velocity Teams Across Every Sector
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Tailored workflows for lead capture, customer messaging, outbound
            calling, and team management—ready for your industry.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {INDUSTRIES.map((ind, idx) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: (idx % 5) * 0.05 }}
              className="group rounded-2xl bg-white border border-slate-200 p-5 hover:border-electric-500/40 hover:shadow-lg hover:shadow-navy-900/5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-electric-50 border border-electric-100 text-electric-600 flex items-center justify-center mb-4 group-hover:bg-electric-600 group-hover:text-white transition-colors">
                  <DynamicIcon name={ind.iconName} className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-navy-900">
                  {ind.name}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {ind.value}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-brand-purple-600">
                  {ind.highlight}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
