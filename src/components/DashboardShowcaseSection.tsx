"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Inbox,
  MessageSquareText,
  PhoneCall,
  ShieldCheck,
  UserCheck,
  BarChart3,
} from "lucide-react";

type TabId =
  | "crm"
  | "inbox"
  | "sms"
  | "calling"
  | "ai-qa"
  | "workforce"
  | "analytics";

const TABS: {
  id: TabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "crm", label: "CRM Dashboard", icon: Users },
  { id: "inbox", label: "Inbox Dashboard", icon: Inbox },
  { id: "sms", label: "SMS Campaign Dashboard", icon: MessageSquareText },
  { id: "calling", label: "Calling Dashboard", icon: PhoneCall },
  { id: "ai-qa", label: "AI QA Dashboard", icon: ShieldCheck },
  { id: "workforce", label: "Workforce Dashboard", icon: UserCheck },
  { id: "analytics", label: "Analytics Dashboard", icon: BarChart3 },
];

interface DashboardData {
  kpis: { label: string; value: string; note: string }[];
  tableTitle: string;
  headers: string[];
  rows: string[][];
  bars: { label: string; pct: number }[];
  barTitle: string;
}

const DASHBOARD_CONTENT: Record<TabId, DashboardData> = {
  crm: {
    kpis: [
      { label: "Active Leads", value: "3,420", note: "Illustrative total" },
      { label: "Qualified Pipeline", value: "$284,500", note: "42 open deals" },
      { label: "Lead Assignment Speed", value: "1.4s", note: "Automated routing" },
      { label: "Win Rate", value: "24.8%", note: "Sample period" },
    ],
    tableTitle: "Recent CRM Lead Activity",
    headers: ["Lead", "Source", "Assigned To", "Stage", "Est. Value"],
    rows: [
      ["Aarav Mehta", "Bulk SMS Click", "Priya S.", "Demo Scheduled", "$4,800"],
      ["Sarah Jenkins", "WhatsApp", "Sam K.", "Proposal Sent", "$9,200"],
      ["Vikram Rao", "Web Live Chat", "Neha T.", "Qualified", "$3,500"],
      ["Horizon Retail", "AI Voice Call", "Rohan D.", "Negotiation", "$18,000"],
    ],
    barTitle: "Pipeline Volume by Stage",
    bars: [
      { label: "New", pct: 85 },
      { label: "Qual", pct: 68 },
      { label: "Demo", pct: 52 },
      { label: "Prop", pct: 40 },
      { label: "Won", pct: 28 },
    ],
  },
  inbox: {
    kpis: [
      { label: "Open Conversations", value: "184", note: "8 channels active" },
      { label: "Median First Reply", value: "48s", note: "SLA target: 2m" },
      { label: "Multilingual Auto-Translated", value: "62", note: "Hindi, Spanish, EN" },
      { label: "Resolved Today", value: "412", note: "Sample volume" },
    ],
    tableTitle: "Live Omnichannel Queue",
    headers: ["Customer", "Channel", "Language", "Agent", "Status"],
    rows: [
      ["Rajesh Kumar", "WhatsApp", "Hindi → EN", "Mia P.", "Active Reply"],
      ["Chloe Adams", "Instagram DM", "English", "Sam K.", "Assigned"],
      ["Dev Patel", "RCS", "English", "Auto-Bot", "Confirmed"],
      ["Lina Chen", "Live Chat", "English", "Priya S.", "Resolved"],
    ],
    barTitle: "Messages by Channel",
    bars: [
      { label: "WA", pct: 90 },
      { label: "SMS", pct: 70 },
      { label: "IG", pct: 48 },
      { label: "RCS", pct: 38 },
      { label: "Chat", pct: 55 },
    ],
  },
  sms: {
    kpis: [
      { label: "Messages Dispatched", value: "48,500", note: "3 active campaigns" },
      { label: "Delivery Rate", value: "98.6%", note: "Carrier verified" },
      { label: "Tracking Link Clicks", value: "8,140", note: "16.8% CTR" },
      { label: "Auto-Created Leads", value: "3,290", note: "Synced to CRM" },
    ],
    tableTitle: "Campaign Performance & Link Attribution",
    headers: ["Campaign", "Sent", "Delivered", "Link Clicks", "CRM Leads"],
    rows: [
      ["Q4 Renewal Offer", "15,000", "14,810", "2,640", "1,190"],
      ["Webinar Reminder", "12,500", "12,350", "2,180", "840"],
      ["Flash Upgrade", "21,000", "20,660", "3,320", "1,260"],
    ],
    barTitle: "Hourly Click Velocity",
    bars: [
      { label: "10a", pct: 45 },
      { label: "11a", pct: 82 },
      { label: "12p", pct: 94 },
      { label: "1p", pct: 65 },
      { label: "2p", pct: 74 },
    ],
  },
  calling: {
    kpis: [
      { label: "Outbound Calls Today", value: "2,840", note: "Web + Mobile + Predictive" },
      { label: "AI Voice Calls", value: "960", note: "Qualification & reminders" },
      { label: "Live Connect Rate", value: "68.4%", note: "Predictive pacing" },
      { label: "Avg Handle Time", value: "03:42", note: "Recorded & transcribed" },
    ],
    tableTitle: "Active Dialer & AI Voice Sessions",
    headers: ["Agent / Bot", "Mode", "Lead", "Duration", "Outcome"],
    rows: [
      ["AI Agent #01", "AI Calling", "Karan M.", "01:45", "Qualified → Booked"],
      ["Priya Sharma", "Web Dialer", "Ananya S.", "04:12", "Proposal Requested"],
      ["Rohan Das", "Predictive", "Apex Corp", "03:18", "Follow-up Set"],
      ["Neha Verma", "Mobile Dialer", "Field Lead", "02:50", "Site Visit Confirmed"],
    ],
    barTitle: "Connects by Hour",
    bars: [
      { label: "9a", pct: 50 },
      { label: "11a", pct: 88 },
      { label: "1p", pct: 62 },
      { label: "3p", pct: 80 },
      { label: "5p", pct: 70 },
    ],
  },
  "ai-qa": {
    kpis: [
      { label: "Interactions Audited", value: "100%", note: "Calls & chats" },
      { label: "Avg Quality Score", value: "91.4", note: "Out of 100" },
      { label: "Policy Flags", value: "14", note: "Queued for Team Lead" },
      { label: "Coaching Notes Sent", value: "38", note: "This week" },
    ],
    tableTitle: "AI Quality Assurance Review Queue",
    headers: ["Interaction", "Agent", "QA Score", "Compliance", "Review Status"],
    rows: [
      ["Call #SB-8821", "Neha T.", "92 / 100", "1 Disclosure Flag", "Team Lead Review"],
      ["Chat #CH-4102", "Sam K.", "97 / 100", "All Passed", "Approved"],
      ["Call #SB-8819", "Rohan D.", "84 / 100", "Script Pacing Tip", "Coaching Sent"],
      ["Call #SB-8805", "Priya S.", "98 / 100", "All Passed", "Approved"],
    ],
    barTitle: "Team QA Score Distribution",
    bars: [
      { label: "95+", pct: 48 },
      { label: "90+", pct: 82 },
      { label: "85+", pct: 60 },
      { label: "80+", pct: 25 },
      { label: "<80", pct: 10 },
    ],
  },
  workforce: {
    kpis: [
      { label: "Checked In Today", value: "42 / 45", note: "Shift A & B" },
      { label: "Active Breaks", value: "3", note: "Within 15m policy" },
      { label: "Pending Leave Requests", value: "2", note: "Awaiting approval" },
      { label: "Bonus Eligibility", value: "88%", note: "Target attainment" },
    ],
    tableTitle: "Employee Attendance & Performance",
    headers: ["Employee", "Check-In", "Break Time", "Leave Balance", "Performance"],
    rows: [
      ["Priya Sharma", "08:58 AM", "12m", "8 days", "96% Target"],
      ["Daniel Kim", "09:00 AM", "15m (Active)", "6 days", "91% Target"],
      ["Rohan Das", "09:01 AM", "08m", "10 days", "94% Target"],
      ["Mia Patel", "08:55 AM", "10m", "7 days", "98% Target"],
    ],
    barTitle: "Weekly On-Time Attendance",
    bars: [
      { label: "Mon", pct: 95 },
      { label: "Tue", pct: 92 },
      { label: "Wed", pct: 96 },
      { label: "Thu", pct: 94 },
      { label: "Fri", pct: 91 },
    ],
  },
  analytics: {
    kpis: [
      { label: "Attributed Revenue", value: "$142,800", note: "Sample monthly" },
      { label: "Campaign ROI", value: "4.6x", note: "SMS + Dialer" },
      { label: "Top Channel", value: "WhatsApp", note: "38% of conversions" },
      { label: "Team Utilization", value: "89.5%", note: "Talk + Inbox active" },
    ],
    tableTitle: "Channel & Team Conversion Breakdown",
    headers: ["Channel / Team", "Leads", "Conversions", "Conv. Rate", "Revenue"],
    rows: [
      ["Bulk SMS + Dialer", "1,190", "312", "26.2%", "$64,200"],
      ["WhatsApp Inbox", "840", "218", "25.9%", "$42,100"],
      ["AI Voice Outbound", "620", "144", "23.2%", "$24,500"],
      ["Website Live Chat", "410", "82", "20.0%", "$12,000"],
    ],
    barTitle: "Monthly Revenue Growth (Sample)",
    bars: [
      { label: "Jul", pct: 48 },
      { label: "Aug", pct: 58 },
      { label: "Sep", pct: 70 },
      { label: "Oct", pct: 82 },
      { label: "Nov", pct: 95 },
    ],
  },
};

export function DashboardShowcaseSection() {
  const [activeTab, setActiveTab] = useState<TabId>("crm");
  const current = DASHBOARD_CONTENT[activeTab];

  return (
    <section
      id="dashboard-showcase"
      className="py-20 lg:py-28 bg-surface-muted border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wider text-navy-900 mb-4">
            Interactive Product Tour
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            Explore Every Workspace View
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Switch between modules below to inspect how SalesBoostify organizes
            leads, messages, campaigns, calls, QA, workforce, and analytics.
            <span className="block text-xs text-slate-500 mt-1">
              (All metrics shown are illustrative mock data for preview purposes.)
            </span>
          </p>
        </div>

        {/* Interactive Tab Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-navy-900 text-white shadow-md shadow-navy-900/15"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-electric-500/40 hover:text-electric-600"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Window */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-8 rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy-900/5 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="px-5 py-3.5 bg-navy-900 text-white flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide">
                {TABS.find((t) => t.id === activeTab)?.label}
              </span>
              <span className="text-[11px] font-mono text-brand-cyan-400">
                Illustrative Mock Data
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              {/* KPI Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {current.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl bg-surface-muted border border-slate-200/80 p-4"
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {kpi.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-navy-900">
                      {kpi.value}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-electric-600">
                      {kpi.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Table + Chart Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-3 bg-surface-muted border-b border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-900">
                      {current.tableTitle}
                    </span>
                    <span className="text-[11px] text-slate-400">Live View</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-white border-b border-slate-100 text-[11px] uppercase text-slate-400">
                        <tr>
                          {current.headers.map((h) => (
                            <th key={h} className="px-4 py-3 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {current.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-surface-muted/60">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0
                                    ? "font-semibold text-navy-900"
                                    : "text-slate-600"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-surface-muted p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-navy-900">
                      {current.barTitle}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Relative distribution (sample)
                    </p>
                  </div>
                  <div className="mt-6 flex items-end gap-3 h-40">
                    {current.bars.map((b) => (
                      <div
                        key={b.label}
                        className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                      >
                        <div
                          style={{ height: `${b.pct}%` }}
                          className="w-full rounded-t-xl bg-gradient-to-t from-electric-600 via-brand-purple-500 to-brand-cyan-400"
                        />
                        <span className="text-[11px] font-mono font-semibold text-slate-600">
                          {b.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
