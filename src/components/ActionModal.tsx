"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, Sparkles, Calendar, LogIn, Building2 } from "lucide-react";
import { ModalIntent } from "@/data/landing-data";

interface ActionModalProps {
  intent: ModalIntent;
  onClose: () => void;
}

const MODAL_META: Record<
  Exclude<ModalIntent, null>,
  {
    title: string;
    subtitle: string;
    cta: string;
    badge: string;
    icon: React.ReactNode;
  }
> = {
  trial: {
    title: "Start Your Free Trial",
    subtitle:
      "Explore SalesBoostify CRM, Inbox, Bulk SMS, AI Calling, and Workforce in one workspace.",
    cta: "Create Trial Workspace",
    badge: "Interactive Preview",
    icon: <Sparkles className="w-5 h-5 text-electric-600" />,
  },
  demo: {
    title: "Book a Personalized Demo",
    subtitle:
      "See how SalesBoostify connects your campaigns, call center, AI QA, and team operations.",
    cta: "Request Demo Slot",
    badge: "Interactive Preview",
    icon: <Calendar className="w-5 h-5 text-brand-purple-600" />,
  },
  login: {
    title: "Sign in to SalesBoostify",
    subtitle:
      "Access your SalesBoostify workspace. This landing page uses a frontend preview modal.",
    cta: "Continue to Workspace",
    badge: "Workspace Login Preview",
    icon: <LogIn className="w-5 h-5 text-brand-cyan-600" />,
  },
  "contact-sales": {
    title: "Contact Enterprise Sales",
    subtitle:
      "Discuss custom seat volumes, dedicated onboarding, and tailored integrations.",
    cta: "Send Inquiry",
    badge: "Enterprise Inquiry",
    icon: <Building2 className="w-5 h-5 text-navy-900" />,
  },
};

export function ActionModal({ intent, onClose }: ActionModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (intent) {
      window.addEventListener("keydown", handleKey);
    }
    return () => window.removeEventListener("keydown", handleKey);
  }, [intent, onClose]);

  if (!intent) return null;
  const meta = MODAL_META[intent];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/50 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7"
        >
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-muted border border-slate-200 text-xs font-medium text-slate-600 mb-4">
                {meta.icon}
                <span>{meta.badge}</span>
              </div>

              <h3
                id="modal-title"
                className="text-xl font-bold text-navy-900 tracking-tight"
              >
                {meta.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {meta.subtitle}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-600"
                  />
                </div>

                {intent !== "login" && (
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Company Name
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Sales Corp"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-600"
                    />
                  </div>
                )}

                {intent === "login" && (
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Workspace Domain
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-electric-500/30 focus-within:border-electric-600">
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="your-team"
                        className="w-full px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
                      />
                      <span className="px-3 py-2.5 bg-surface-muted text-xs font-mono text-slate-500 border-l border-slate-200">
                        .salesboostify.com
                      </span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-electric-600 hover:bg-electric-500 text-white font-semibold text-sm shadow-sm shadow-electric-600/20 transition-all cursor-pointer"
                >
                  {meta.cta}
                </button>
              </form>

              <p className="mt-4 text-[11px] text-slate-400 text-center">
                Preview UI only — no data is transmitted or stored.
              </p>
            </>
          ) : (
            <div className="py-6 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Preview Request Recorded
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                This is a frontend landing page preview for{" "}
                <span className="font-semibold text-navy-900">
                  {email || "your workspace"}
                </span>
                . Connect your backend endpoint to enable live submissions.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-5 py-2 rounded-xl bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
              >
                Back to Page
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
