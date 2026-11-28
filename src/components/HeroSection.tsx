"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Bot,
  MessageSquareText,
  PhoneCall,
  Users,
  UserCheck,
  BarChart3,
  MessageCircle,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { ModalIntent } from "@/data/landing-data";

interface HeroSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-surface-muted/60 to-white bg-enterprise-grid pt-12 pb-20 lg:pt-16 lg:pb-28">
      {/* Subtle radial glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-r from-electric-500/10 via-brand-purple-500/10 to-brand-cyan-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-semibold text-navy-900 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-cyan-500 animate-pulse" />
            <span>One Platform. Every Lead. More Sales.</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-900 leading-[1.1]">
            Turn Every Lead Into a{" "}
            <span className="bg-gradient-to-r from-electric-600 via-brand-purple-600 to-brand-cyan-600 bg-clip-text text-transparent">
              Sales Opportunity
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            SalesBoostify brings CRM, messaging, AI calling, call center
            automation, and workforce management together in one powerful
            platform. Capture leads, connect with customers, automate
            operations, and grow your business from a single workspace.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal("trial")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-electric-600/25 transition-all cursor-pointer"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("demo")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-surface-muted text-navy-900 font-semibold text-sm sm:text-base border border-slate-200 shadow-xs transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-brand-purple-600" />
              <span>Book a Demo</span>
            </button>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-medium text-slate-500">
            One platform for sales, customer engagement, and team performance.
          </p>
        </motion.div>

        {/* Enterprise Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-12 lg:mt-16 relative"
        >
          {/* Floating Card Left: AI Calling Activity */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden xl:flex flex-col gap-2 absolute -left-6 top-20 z-20 w-60 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl p-3.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-brand-purple-50 text-brand-purple-600">
                  <Bot className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-navy-900">AI Voice Agent</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                Active
              </span>
            </div>
            <p className="text-[11px] text-slate-600">
              Qualifying inbound SMS click:{" "}
              <span className="font-semibold text-navy-900">Rohan K.</span>
            </p>
            <div className="flex items-center gap-1.5">
              {[40, 75, 50, 90, 65, 85, 45, 70].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.round(h / 4)}px` }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-brand-purple-600 to-brand-cyan-500"
                />
              ))}
              <span className="ml-auto text-[10px] font-mono text-slate-400">
                01:18
              </span>
            </div>
          </motion.div>

          {/* Floating Card Right: Employee Attendance & Shift */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden xl:flex flex-col gap-2 absolute -right-5 bottom-16 z-20 w-64 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl p-3.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-electric-50 text-electric-600">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-navy-900">Workforce Live</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Shift A</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-lg bg-surface-muted p-1.5">
                <p className="text-xs font-bold text-navy-900">42</p>
                <p className="text-[10px] text-slate-500">Checked In</p>
              </div>
              <div className="rounded-lg bg-surface-muted p-1.5">
                <p className="text-xs font-bold text-amber-600">3</p>
                <p className="text-[10px] text-slate-500">On Break</p>
              </div>
              <div className="rounded-lg bg-surface-muted p-1.5">
                <p className="text-xs font-bold text-emerald-600">94%</p>
                <p className="text-[10px] text-slate-500">On-Time</p>
              </div>
            </div>
          </motion.div>

          {/* Main Workspace Frame */}
          <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-navy-900/10 overflow-hidden">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-navy-900 text-white border-b border-navy-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs font-mono text-slate-300 hidden sm:inline">
                  app.salesboostify.com/workspace
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-navy-800 border border-navy-700 text-[11px] text-brand-cyan-400 font-medium">
                  Illustrative Workspace Preview
                </span>
              </div>
            </div>

            {/* Workspace Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-surface-muted">
              {/* Left Mini Sidebar */}
              <div className="hidden lg:flex lg:col-span-2 flex-col justify-between bg-white border-r border-slate-200 p-3.5">
                <div className="space-y-1">
                  {[
                    { label: "CRM Pipeline", icon: Users, active: true },
                    { label: "Omnichannel Inbox", icon: MessageCircle, active: false },
                    { label: "Bulk SMS", icon: MessageSquareText, active: false },
                    { label: "Dialer & AI Voice", icon: PhoneCall, active: false },
                    { label: "Workforce", icon: UserCheck, active: false },
                    { label: "Analytics", icon: BarChart3, active: false },
                  ].map((nav) => (
                    <div
                      key={nav.label}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold ${
                        nav.active
                          ? "bg-electric-50 text-electric-600"
                          : "text-slate-600"
                      }`}
                    >
                      <nav.icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{nav.label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl bg-surface-muted p-2.5 border border-slate-200">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-900">
                    <Sparkles className="w-3.5 h-3.5 text-brand-purple-600" />
                    <span>AI QA Active</span>
                  </div>
                  <p className="mt-1 text-[10px] text-slate-500">
                    100% of calls & chats monitored
                  </p>
                </div>
              </div>

              {/* Center + Right Panels */}
              <div className="lg:col-span-10 p-4 sm:p-5 space-y-4">
                {/* Top KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      CRM Leads Today
                    </p>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-lg font-bold text-navy-900">1,284</span>
                      <span className="text-[11px] font-semibold text-emerald-600">
                        +18.4%
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Bulk SMS CTR
                    </p>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-lg font-bold text-navy-900">16.8%</span>
                      <span className="text-[11px] font-semibold text-electric-600">
                        2,140 clicks
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Call Center Connect
                    </p>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-lg font-bold text-navy-900">68.2%</span>
                      <span className="text-[11px] font-semibold text-brand-purple-600">
                        AI + Predictive
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200 p-3">
                    <p className="text-[11px] font-medium text-slate-500">
                      Pipeline Conversion
                    </p>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-lg font-bold text-navy-900">$142.8k</span>
                      <span className="text-[11px] font-semibold text-brand-cyan-600">
                        Sample KPI
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle Grid: CRM Pipeline + Conversations + Call Center & SMS */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* CRM Pipeline */}
                  <div className="md:col-span-5 rounded-xl bg-white border border-slate-200 p-3.5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-navy-900">
                        CRM Sales Pipeline
                      </span>
                      <span className="text-[10px] font-semibold text-electric-600 bg-electric-50 px-2 py-0.5 rounded-full">
                        Auto-Assigned
                      </span>
                    </div>
                    <div className="space-y-2">
                      {[
                        {
                          lead: "Ananya Sharma",
                          source: "SMS Link Click",
                          stage: "Qualified",
                          val: "$4,200",
                          color: "bg-electric-50 text-electric-600",
                        },
                        {
                          lead: "David Chen",
                          source: "WhatsApp Inbox",
                          stage: "AI Call Done",
                          val: "$8,900",
                          color: "bg-brand-purple-50 text-brand-purple-600",
                        },
                        {
                          lead: "Neha Verma",
                          source: "Web Chat",
                          stage: "Proposal Sent",
                          val: "$12,500",
                          color: "bg-brand-cyan-50 text-brand-cyan-600",
                        },
                      ].map((row) => (
                        <div
                          key={row.lead}
                          className="flex items-center justify-between p-2 rounded-lg bg-surface-muted border border-slate-100"
                        >
                          <div>
                            <p className="text-xs font-semibold text-navy-900">
                              {row.lead}
                            </p>
                            <p className="text-[10px] text-slate-500">
                              {row.source}
                            </p>
                          </div>
                          <div className="text-right">
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${row.color}`}
                            >
                              {row.stage}
                            </span>
                            <p className="text-[11px] font-mono font-semibold text-navy-900 mt-0.5">
                              {row.val}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Conversations */}
                  <div className="md:col-span-4 rounded-xl bg-white border border-slate-200 p-3.5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-navy-900">
                        Unified Inbox
                      </span>
                      <span className="text-[10px] text-slate-400">
                        WA • SMS • RCS • IG
                      </span>
                    </div>
                    <div className="space-y-2">
                      {[
                        {
                          name: "Vikram Patel",
                          channel: "WhatsApp",
                          msg: "Can we schedule a product demo today?",
                          time: "Just now",
                        },
                        {
                          name: "Sophia Martinez",
                          channel: "Instagram",
                          msg: "Clicked your link — interested in Business plan.",
                          time: "2m ago",
                        },
                        {
                          name: "Karan Gill",
                          channel: "RCS",
                          msg: "Confirmed appointment for 4:00 PM.",
                          time: "6m ago",
                        },
                      ].map((c) => (
                        <div
                          key={c.name}
                          className="p-2 rounded-lg border border-slate-100 hover:bg-surface-muted transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-navy-900">
                              {c.name}
                            </span>
                            <span className="text-[10px] font-medium text-electric-600">
                              {c.channel}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {c.msg}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Call Center + Analytics Mini */}
                  <div className="md:col-span-3 flex flex-col gap-3">
                    <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-navy-900">
                          Bulk SMS Campaign
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Q4 Promo • Tracking Link
                      </p>
                      <div className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-electric-600 to-brand-cyan-500" />
                      </div>
                      <p className="mt-1.5 text-[10px] font-mono text-slate-500">
                        9,840 / 12,000 delivered
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-navy-900">
                          Sales Analytics
                        </span>
                        <Clock className="w-3.5 h-3.5 text-brand-purple-600" />
                      </div>
                      <div className="flex items-end gap-1.5 h-12 pt-1">
                        {[35, 52, 46, 68, 60, 84, 95].map((v, idx) => (
                          <div
                            key={idx}
                            style={{ height: `${v}%` }}
                            className="flex-1 rounded-t bg-gradient-to-t from-electric-600 to-brand-purple-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
