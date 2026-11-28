"use client";

import React from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, Layers } from "lucide-react";
import { WHY_ITEMS } from "@/data/landing-data";

const DISCONNECTED_PAINS = [
  "Customer data scattered across CRM, spreadsheets, and phones",
  "Slow manual lead assignment causing missed sales windows",
  "Disconnected SMS tools with zero click-to-CRM attribution",
  "Separate inbox tabs for WhatsApp, Instagram, and email",
  "No AI voice qualification or predictive dialer integration",
  "HR attendance and shift tracking isolated from sales output",
  "Manual call spot-checks covering less than 2% of volume",
  "Fragmented reporting with no end-to-end ROI visibility",
];

export function WhySalesBoostifySection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-electric-50 border border-electric-100 text-xs font-bold uppercase tracking-wider text-electric-600 mb-4">
            Why SalesBoostify?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            One Connected Platform. Better Business Performance.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Stop stitching together fragile point tools. Unify your entire
            revenue and workforce stack.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Disconnected Tools */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-slate-200 bg-surface-muted p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Legacy Stack
                </p>
                <h3 className="text-xl font-bold text-navy-900 mt-1">
                  Disconnected Tools
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
                6+ Separate Apps
              </span>
            </div>

            <ul className="space-y-3.5">
              {DISCONNECTED_PAINS.map((pain) => (
                <li
                  key={pain}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* SalesBoostify Unified Platform */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border-2 border-electric-600 bg-white p-6 sm:p-8 shadow-xl shadow-electric-600/10 relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-slate-100">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-electric-600">
                  Unified Ecosystem
                </p>
                <h3 className="text-xl font-bold text-navy-900 mt-1">
                  SalesBoostify Platform
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-50 border border-electric-100 text-xs font-bold text-electric-600">
                <Layers className="w-3.5 h-3.5" />
                <span>1 Workspace</span>
              </span>
            </div>

            <ul className="space-y-3.5">
              {WHY_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-semibold text-navy-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
