"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Users,
  MessageCircle,
  MessageSquareText,
  PhoneCall,
  Bot,
  ShieldCheck,
  BarChart3,
  AlertTriangle,
  Sparkles,
  Link2,
  Clock,
  CalendarDays,
  Wallet,
} from "lucide-react";

function FeatureBlock({
  id,
  badge,
  badgeColor,
  title,
  description,
  bullets,
  reverse = false,
  bgClass = "bg-white",
  children,
}: {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  bullets: string[];
  reverse?: boolean;
  bgClass?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-16 lg:py-24 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className={`lg:col-span-5 ${reverse ? "lg:order-2" : "lg:order-1"}`}
          >
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${badgeColor}`}
            >
              {badge}
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-900 tracking-tight leading-tight">
              {title}
            </h3>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-electric-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className={`lg:col-span-7 ${reverse ? "lg:order-1" : "lg:order-2"}`}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function FeatureHighlights() {
  return (
    <div className="divide-y divide-slate-100">
      {/* 1. CRM & Lead Management */}
      <FeatureBlock
        id="crm-highlight"
        badge="CRM & Lead Management"
        badgeColor="bg-electric-50 text-electric-600 border border-electric-100"
        title="Capture, Route, and Close Every Lead Without Friction"
        description="Manage lead capture, custom sales pipelines, automated lead assignment, rich customer profiles, scheduled follow-ups, and full conversion tracking from one clean workspace."
        bullets={[
          "Visual drag-ready pipeline stages from New Lead to Closed Won",
          "Rule-based lead assignment by territory, group, or agent availability",
          "Unified customer profile with call, SMS, and chat history",
          "Automated follow-up reminders and conversion attribution",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-surface-muted p-4 sm:p-5 shadow-lg shadow-navy-900/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-electric-600" />
              <span className="text-xs font-bold text-navy-900">
                Sales Pipeline • Q4 Inbound
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              Sample CRM Data
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                stage: "New Leads",
                count: "18",
                accent: "border-t-electric-600",
                cards: [
                  { name: "Riya Kapoor", src: "Bulk SMS Click", owner: "Assigned: Sam" },
                  { name: "Arjun Nair", src: "Web Live Chat", owner: "Assigned: Mia" },
                ],
              },
              {
                stage: "Follow-Up Scheduled",
                count: "11",
                accent: "border-t-brand-purple-600",
                cards: [
                  { name: "Elena Vance", src: "WhatsApp", owner: "Call Today 3:30 PM" },
                  { name: "Omar Farooq", src: "AI Voice Call", owner: "Proposal Sent" },
                ],
              },
              {
                stage: "Converted",
                count: "7",
                accent: "border-t-emerald-500",
                cards: [
                  { name: "Northstar Logistics", src: "Predictive Dialer", owner: "$14,200 Won" },
                  { name: "BrightEdu Academy", src: "RCS Campaign", owner: "$8,500 Won" },
                ],
              },
            ].map((col) => (
              <div
                key={col.stage}
                className={`rounded-xl bg-white border border-slate-200 border-t-4 ${col.accent} p-3 space-y-2.5`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy-900">
                    {col.stage}
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-surface-muted text-[10px] font-bold text-slate-600">
                    {col.count}
                  </span>
                </div>
                {col.cards.map((c) => (
                  <div
                    key={c.name}
                    className="p-2.5 rounded-lg bg-surface-muted border border-slate-100"
                  >
                    <p className="text-xs font-semibold text-navy-900">
                      {c.name}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{c.src}</p>
                    <p className="text-[10px] font-semibold text-electric-600 mt-1.5">
                      {c.owner}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </FeatureBlock>

      {/* 2. Omnichannel Communication */}
      <FeatureBlock
        id="omnichannel"
        reverse
        bgClass="bg-surface-muted/50"
        badge="Omnichannel Communication"
        badgeColor="bg-brand-cyan-50 text-brand-cyan-600 border border-brand-cyan-500/20"
        title="Every Customer Channel in One Unified Inbox"
        description="Meet customers wherever they reach out—WhatsApp, SMS, RCS, Instagram, Facebook Messenger, Telegram, Email, and Website Live Chat—without switching tabs."
        bullets={[
          "8 messaging channels unified in a single agent inbox",
          "Channel badges, SLA timers, and collision detection",
          "Quick replies, rich media templates, and CRM sidebar context",
          "Automatic thread assignment to the right team or specialist",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-lg shadow-navy-900/5">
          <div className="flex flex-wrap gap-1.5 pb-3.5 mb-4 border-b border-slate-100">
            {[
              "WhatsApp",
              "SMS",
              "RCS",
              "Instagram",
              "Messenger",
              "Telegram",
              "Email",
              "Live Chat",
            ].map((ch, idx) => (
              <span
                key={ch}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                  idx === 0
                    ? "bg-navy-900 text-white"
                    : "bg-surface-muted text-slate-600 border border-slate-200"
                }`}
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-5 space-y-2">
              {[
                { name: "Meera Joshi", ch: "WhatsApp", text: "Sharing my order ID now", active: true },
                { name: "Liam Brooks", ch: "Instagram", text: "Is the Growth plan annual?", active: false },
                { name: "Zara Khan", ch: "Live Chat", text: "Need a callback on pricing", active: false },
                { name: "TechMart", ch: "Email", text: "Re: Onboarding schedule", active: false },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`p-2.5 rounded-xl border text-left ${
                    item.active
                      ? "bg-electric-50 border-electric-200"
                      : "bg-surface-muted border-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-navy-900">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-semibold text-electric-600">
                      {item.ch}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="sm:col-span-7 rounded-xl bg-surface-muted border border-slate-200 p-3.5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-navy-900">
                      Meera Joshi • WhatsApp
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                    CRM Linked
                  </span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-slate-700 max-w-[85%]">
                  Hi! I clicked your SMS link and want to upgrade to 25 seats.
                </div>
                <div className="bg-electric-600 text-white rounded-xl p-2.5 text-xs ml-auto max-w-[85%]">
                  Welcome Meera! I&apos;ve pulled up your profile and can activate
                  that right away.
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                <span>Reply via WhatsApp, SMS, or Email...</span>
                <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-white font-semibold">
                  Send
                </span>
              </div>
            </div>
          </div>
        </div>
      </FeatureBlock>

      {/* 3. Bulk SMS & Lead Generation */}
      <FeatureBlock
        id="sms-highlight"
        badge="Bulk SMS & Lead Generation"
        badgeColor="bg-brand-purple-50 text-brand-purple-600 border border-brand-purple-100"
        title="Turn Every SMS Click Into an Automatic CRM Lead"
        description="Launch targeted bulk SMS campaigns with personalized tracking links. Monitor delivery reports and click analytics in real time as high-intent clicks auto-create CRM leads."
        bullets={[
          "Campaign builder with audience segmentation & personalization",
          "Real-time delivery reports and carrier status tracking",
          "Smart shortlinks with per-recipient click attribution",
          "Automatic CRM lead creation & instant call queue routing",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-surface-muted p-4 sm:p-5 shadow-lg shadow-navy-900/5 space-y-3.5">
          <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-brand-purple-50 text-brand-purple-600">
                <MessageSquareText className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-navy-900">
                  Campaign: Spring Upgrade Promo
                </p>
                <p className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                  <Link2 className="w-3 h-3" /> sb.fy/upgrade-26
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
              Delivered
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Delivered", val: "14,820", sub: "98.8% rate" },
              { label: "Link Clicks", val: "2,640", sub: "17.8% CTR" },
              { label: "CRM Leads Created", val: "1,190", sub: "Auto-tagged" },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-white border border-slate-200 p-3"
              >
                <p className="text-[11px] text-slate-500">{m.label}</p>
                <p className="text-lg font-extrabold text-navy-900 mt-0.5">
                  {m.val}
                </p>
                <p className="text-[10px] font-semibold text-brand-purple-600">
                  {m.sub}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-3.5">
            <p className="text-[11px] font-bold text-navy-900 mb-2">
              Recent Link-Click → CRM Lead Events
            </p>
            <div className="space-y-1.5 text-[11px]">
              {[
                { phone: "+91 98••• 4120", action: "Clicked sb.fy/upgrade-26", res: "Lead Created → Group A" },
                { phone: "+1 415 ••• 0184", action: "Clicked sb.fy/upgrade-26", res: "Assigned to Dialer" },
              ].map((ev) => (
                <div
                  key={ev.phone}
                  className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-surface-muted"
                >
                  <span className="font-mono text-navy-900">{ev.phone}</span>
                  <span className="text-slate-500 hidden sm:inline">{ev.action}</span>
                  <span className="font-semibold text-electric-600">{ev.res}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FeatureBlock>

      {/* 4. AI Calling & Dialer */}
      <FeatureBlock
        id="calling-highlight"
        reverse
        bgClass="bg-surface-muted/50"
        badge="AI Calling & Dialer"
        badgeColor="bg-electric-50 text-electric-600 border border-electric-100"
        title="Scale Outbound Conversations with AI Voice & Smart Dialers"
        description="Combine autonomous AI voice agents, predictive dialing, browser-based Web Dialer, Mobile Dialer, live call monitoring, and real-time agent performance tracking."
        bullets={[
          "AI voice agents for 24/7 lead qualification & reminders",
          "Predictive dialer pacing that connects live answered calls",
          "Browser Web Dialer & Mobile Dialer with one-click CRM sync",
          "Live call whisper, barge-in monitoring, and agent leaderboards",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-lg shadow-navy-900/5 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-navy-900 text-white p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-brand-cyan-400" />
                  <span className="text-xs font-bold">AI Voice Agent</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-navy-800 text-brand-cyan-400">
                  Live Call
                </span>
              </div>
              <p className="text-xs text-slate-300">
                &ldquo;Hi Rahul, I&apos;m calling from SalesBoostify regarding your
                demo request...&rdquo;
              </p>
              <div className="mt-3 flex items-center gap-1 h-5">
                {[30, 75, 45, 90, 60, 85, 50, 70, 95, 40, 65].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-full bg-brand-cyan-400"
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-surface-muted border border-slate-200 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-electric-600" />
                  <span className="text-xs font-bold text-navy-900">
                    Predictive Dialer
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-600">
                  12 Agents Active
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <div className="bg-white rounded-lg p-2 border border-slate-200">
                  <p className="text-[10px] text-slate-500">Avg Wait Time</p>
                  <p className="text-sm font-bold text-navy-900">4.2 sec</p>
                </div>
                <div className="bg-white rounded-lg p-2 border border-slate-200">
                  <p className="text-[10px] text-slate-500">Connect Rate</p>
                  <p className="text-sm font-bold text-electric-600">68.4%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-surface-muted border border-slate-200 p-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-navy-900">
              Web Dialer • Agent: Kabir S.
            </span>
            <span className="text-slate-500 hidden sm:inline">
              Recording &amp; Transcription On
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-semibold text-navy-900">
              Monitor Live
            </span>
          </div>
        </div>
      </FeatureBlock>

      {/* 5. AI Quality Assurance */}
      <FeatureBlock
        id="ai-qa"
        badge="AI Quality Assurance"
        badgeColor="bg-brand-purple-50 text-brand-purple-600 border border-brand-purple-100"
        title="Audit 100% of Calls and Chats Automatically with AI QA"
        description="Stop sampling just 2% of conversations. SalesBoostify AI QA scores every call and chat, flags policy violations, surfaces coaching suggestions, and streamlines team leader reviews."
        bullets={[
          "Automated quality scorecards for every voice call & chat",
          "Instant detection of script misses or policy violations",
          "Actionable AI coaching suggestions per agent",
          "Team leader review queue with timestamped transcript markers",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-surface-muted p-4 sm:p-5 shadow-lg shadow-navy-900/5 space-y-3">
          <div className="flex items-center justify-between bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-brand-purple-50 text-brand-purple-600">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-navy-900">
                  Call #SB-8821 • Agent: Neha T.
                </p>
                <p className="text-[11px] text-slate-500">
                  Reviewed by AI QA • Ready for Team Lead
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-extrabold text-emerald-600">
                92/100
              </span>
              <p className="text-[10px] text-slate-400">Quality Score</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2">
              <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>Policy &amp; Script Check</span>
              </p>
              <div className="text-[11px] space-y-1.5">
                <div className="flex justify-between text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                  <span>Greeting &amp; Verification</span>
                  <span className="font-bold">Passed</span>
                </div>
                <div className="flex justify-between text-amber-700 bg-amber-50 px-2 py-1 rounded">
                  <span>Disclosure Timing (01:42)</span>
                  <span className="font-bold">Flagged</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-2">
              <p className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-purple-600" />
                <span>AI Coaching Tip</span>
              </p>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                State the renewal terms before quoting pricing to improve first-call
                compliance and reduce follow-up questions.
              </p>
            </div>
          </div>
        </div>
      </FeatureBlock>

      {/* 6. Workforce Management */}
      <FeatureBlock
        id="workforce"
        reverse
        bgClass="bg-surface-muted/50"
        badge="Workforce Management"
        badgeColor="bg-electric-50 text-electric-600 border border-electric-100"
        title="Attendance, Breaks, Leave & Performance in One Place"
        description="Manage your sales and support workforce without separate HR spreadsheets. Track employee check-in/check-out, breaks, leave approvals, salary overviews, bonuses, and output."
        bullets={[
          "Daily check-in / check-out & shift adherence tracking",
          "Structured break timers and leave request approvals",
          "Transparent salary overview & performance-linked bonuses",
          "Unified view of attendance alongside sales productivity",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-lg shadow-navy-900/5 space-y-3.5">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-surface-muted border border-slate-200 p-3">
              <Clock className="w-4 h-4 text-electric-600 mb-1" />
              <p className="text-[11px] text-slate-500">Checked In</p>
              <p className="text-base font-extrabold text-navy-900">42 / 45</p>
            </div>
            <div className="rounded-xl bg-surface-muted border border-slate-200 p-3">
              <CalendarDays className="w-4 h-4 text-brand-purple-600 mb-1" />
              <p className="text-[11px] text-slate-500">Leave Requests</p>
              <p className="text-base font-extrabold text-navy-900">2 Pending</p>
            </div>
            <div className="rounded-xl bg-surface-muted border border-slate-200 p-3">
              <Wallet className="w-4 h-4 text-brand-cyan-600 mb-1" />
              <p className="text-[11px] text-slate-500">Bonus Pool</p>
              <p className="text-base font-extrabold text-navy-900">On Track</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-4 bg-surface-muted px-3 py-2 text-[10px] font-bold uppercase text-slate-500">
              <span>Employee</span>
              <span>Status</span>
              <span>Break</span>
              <span className="text-right">Score</span>
            </div>
            {[
              { name: "Priya Sharma", status: "Checked In • 08:58", brk: "12m", score: "96%" },
              { name: "Daniel Kim", status: "On Break", brk: "15m", score: "91%" },
              { name: "Rohan Das", status: "Checked In • 09:01", brk: "08m", score: "94%" },
            ].map((emp) => (
              <div
                key={emp.name}
                className="grid grid-cols-4 px-3 py-2.5 text-xs border-t border-slate-100 items-center"
              >
                <span className="font-semibold text-navy-900 truncate">
                  {emp.name}
                </span>
                <span className="text-[11px] text-slate-600 truncate">
                  {emp.status}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {emp.brk}
                </span>
                <span className="text-right font-bold text-emerald-600">
                  {emp.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FeatureBlock>

      {/* 7. Business Analytics */}
      <FeatureBlock
        id="analytics"
        badge="Business Analytics"
        badgeColor="bg-slate-100 text-navy-900 border border-slate-200"
        title="Complete Visibility Into Campaigns, Agents, and Revenue"
        description="Connect marketing spend to closed revenue. Monitor SMS campaign analytics, sales conversion funnels, agent productivity, messaging volume, and workforce performance."
        bullets={[
          "Campaign ROI & click-to-conversion funnel analytics",
          "Agent call volume, talk time, and conversion leaderboards",
          "Channel-by-channel messaging response & SLA reports",
          "Workforce attendance correlated with sales output",
        ]}
      >
        <div className="rounded-2xl border border-slate-200 bg-surface-muted p-4 sm:p-5 shadow-lg shadow-navy-900/5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-navy-900" />
              <span className="text-xs font-bold text-navy-900">
                Executive Performance Overview
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Illustrative Metrics
            </span>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-600">
                Weekly Lead-to-Sale Conversion Trend
              </span>
              <span className="text-xs font-bold text-emerald-600">
                +22.4% vs prior
              </span>
            </div>
            <div className="flex items-end gap-2.5 h-28 pt-2">
              {[
                { day: "Mon", h: 42 },
                { day: "Tue", h: 58 },
                { day: "Wed", h: 52 },
                { day: "Thu", h: 74 },
                { day: "Fri", h: 86 },
                { day: "Sat", h: 68 },
                { day: "Sun", h: 92 },
              ].map((bar) => (
                <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    style={{ height: `${bar.h}%` }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-electric-600 via-brand-purple-500 to-brand-cyan-400"
                  />
                  <span className="text-[10px] font-mono text-slate-500">
                    {bar.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <p className="text-[10px] text-slate-500">SMS Attribution</p>
              <p className="text-sm font-extrabold text-navy-900">4.6x ROI</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <p className="text-[10px] text-slate-500">Avg Response</p>
              <p className="text-sm font-extrabold text-electric-600">1m 12s</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <p className="text-[10px] text-slate-500">Team Attendance</p>
              <p className="text-sm font-extrabold text-emerald-600">95.2%</p>
            </div>
          </div>
        </div>
      </FeatureBlock>
    </div>
  );
}
