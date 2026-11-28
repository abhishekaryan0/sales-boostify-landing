"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Pause } from "lucide-react";
import { WORKFLOW_STEPS } from "@/data/landing-data";
import { DynamicIcon } from "./DynamicIcon";

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section
      id="workflow"
      className="py-20 lg:py-28 bg-surface-muted border-y border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-purple-50 border border-brand-purple-100 text-xs font-bold uppercase tracking-wider text-brand-purple-600 mb-3">
              End-to-End Revenue Engine
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              From First Contact to Final Conversion.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Watch how a single SMS campaign click flows automatically into
              your CRM, call center dialer, and revenue analytics—zero manual
              handoffs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoPlay(!autoPlay)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-navy-900 hover:bg-slate-50 transition-colors cursor-pointer shadow-xs"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-electric-600" />
                  <span>Pause Flow</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-electric-600" />
                  <span>Play Flow</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive 10-Step Pipeline */}
        <div className="relative rounded-3xl bg-white border border-slate-200 shadow-xl shadow-navy-900/5 p-5 sm:p-8">
          {/* Row 1: Steps 1 to 5 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
            {WORKFLOW_STEPS.slice(0, 5).map((step, idx) => {
              const isActive = activeIndex === idx;
              const isPassed = activeIndex > idx;
              return (
                <div key={step.id} className="relative flex items-center">
                  <motion.button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    whileHover={{ y: -2 }}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      isActive
                        ? "bg-navy-900 border-navy-900 text-white shadow-lg shadow-navy-900/20"
                        : isPassed
                        ? "bg-electric-50/70 border-electric-200 text-navy-900"
                        : "bg-surface-muted border-slate-200 text-navy-900 hover:border-electric-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className={`p-2 rounded-xl ${
                          isActive
                            ? "bg-electric-600 text-white"
                            : "bg-white text-electric-600 border border-slate-200"
                        }`}
                      >
                        <DynamicIcon name={step.iconName} className="w-4 h-4" />
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold ${
                          isActive ? "text-brand-cyan-400" : "text-slate-400"
                        }`}
                      >
                        0{step.id}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </motion.button>

                  {idx < 4 && (
                    <div className="hidden lg:flex items-center justify-center w-4 shrink-0 z-10 -mx-2">
                      <ArrowRight
                        className={`w-4 h-4 ${
                          activeIndex > idx
                            ? "text-electric-600"
                            : "text-slate-300"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Animated Connector Bridge between Row 1 and Row 2 */}
          <div className="hidden lg:flex items-center justify-between px-12 py-3">
            <div className="h-0.5 flex-1 bg-gradient-to-r from-electric-500/20 via-brand-purple-500/40 to-brand-cyan-500/20 relative overflow-hidden rounded-full">
              <motion.div
                animate={{ x: ["-20%", "120%"] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                className="w-24 h-full bg-gradient-to-r from-transparent via-electric-600 to-transparent"
              />
            </div>
            <span className="mx-4 text-[11px] font-mono font-semibold text-brand-purple-600 bg-brand-purple-50 px-2.5 py-0.5 rounded-full border border-brand-purple-100">
              Real-Time Event Sync
            </span>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-brand-cyan-500/20 via-brand-purple-500/40 to-electric-500/20" />
          </div>

          {/* Row 2: Steps 6 to 10 */}
          <div className="mt-4 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
            {WORKFLOW_STEPS.slice(5, 10).map((step, i) => {
              const idx = i + 5;
              const isActive = activeIndex === idx;
              const isPassed = activeIndex > idx;
              return (
                <div key={step.id} className="relative flex items-center">
                  <motion.button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    whileHover={{ y: -2 }}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      isActive
                        ? "bg-navy-900 border-navy-900 text-white shadow-lg shadow-navy-900/20"
                        : isPassed
                        ? "bg-electric-50/70 border-electric-200 text-navy-900"
                        : "bg-surface-muted border-slate-200 text-navy-900 hover:border-electric-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span
                        className={`p-2 rounded-xl ${
                          isActive
                            ? "bg-brand-cyan-500 text-navy-950"
                            : "bg-white text-brand-purple-600 border border-slate-200"
                        }`}
                      >
                        <DynamicIcon name={step.iconName} className="w-4 h-4" />
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold ${
                          isActive ? "text-brand-cyan-400" : "text-slate-400"
                        }`}
                      >
                        {step.id < 10 ? `0${step.id}` : step.id}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug">
                      {step.title}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </motion.button>

                  {i < 4 && (
                    <div className="hidden lg:flex items-center justify-center w-4 shrink-0 z-10 -mx-2">
                      <ArrowRight
                        className={`w-4 h-4 ${
                          activeIndex > idx
                            ? "text-electric-600"
                            : "text-slate-300"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Stage Inspector Bar */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-lg bg-electric-50 text-electric-600 text-xs font-bold">
                Step {activeStep.id} of 10
              </span>
              <span className="text-sm font-bold text-navy-900">
                {activeStep.title}
              </span>
              <span className="text-xs text-slate-500 hidden md:inline">
                • Powered by {activeStep.module}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-900 text-white text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-brand-cyan-400 animate-pulse" />
              <span>{activeStep.metricPreview}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
