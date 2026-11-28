"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Languages, ArrowRightLeft, Eye, Sparkles } from "lucide-react";

export function MultilingualSection() {
  const [showOriginalCustomer, setShowOriginalCustomer] = useState(true);
  const [showOriginalAgent, setShowOriginalAgent] = useState(false);

  return (
    <section id="multilingual" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cyan-50 border border-brand-cyan-500/20 text-xs font-bold uppercase tracking-wider text-brand-cyan-600 mb-4">
              <Languages className="w-3.5 h-3.5" />
              <span>Multilingual AI Communication</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight leading-tight">
              Speak Every Customer&apos;s Language.
            </h2>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Your agents don&apos;t need to speak dozens of languages to deliver
              native-quality support. SalesBoostify translates incoming messages
              into your agent&apos;s preferred language and delivers replies back
              in the customer&apos;s language—automatically.
            </p>

            {/* 4-Step Visual Flow */}
            <div className="mt-7 space-y-2.5">
              {[
                { step: "1", text: "Hindi customer message received in Inbox" },
                { step: "2", text: "Instant English translation shown to agent" },
                { step: "3", text: "Agent replies naturally in English" },
                { step: "4", text: "Customer receives accurate Hindi translation" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-surface-muted border border-slate-200/80"
                >
                  <span className="w-6 h-6 rounded-lg bg-navy-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <span className="text-sm font-medium text-navy-900">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Realistic Chat Interface */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200 bg-surface-muted shadow-xl shadow-navy-900/5 overflow-hidden">
              {/* Chat Header with Language Selectors */}
              <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-electric-50 border border-electric-100 flex items-center justify-center text-xs font-bold text-electric-600">
                    RK
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      Rajesh Kumar
                    </p>
                    <p className="text-[11px] text-slate-500">
                      WhatsApp • Real-Time AI Translation Active
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-surface-muted border border-slate-200 font-semibold text-navy-900">
                    Customer: Hindi (हिन्दी)
                  </span>
                  <ArrowRightLeft className="w-3.5 h-3.5 text-electric-600" />
                  <span className="px-2.5 py-1 rounded-lg bg-electric-50 border border-electric-100 font-semibold text-electric-600">
                    Agent: English
                  </span>
                </div>
              </div>

              {/* Conversation Body */}
              <div className="p-4 sm:p-6 space-y-5">
                {/* Customer Message (Hindi -> English) */}
                <div className="max-w-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-500">
                      Customer (Hindi) → Agent View (English)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setShowOriginalCustomer(!showOriginalCustomer)
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-electric-600 hover:underline cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      <span>
                        {showOriginalCustomer
                          ? "Hide Original Hindi"
                          : "Show Original Hindi"}
                      </span>
                    </button>
                  </div>

                  <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 p-4 shadow-xs space-y-2.5">
                    {showOriginalCustomer && (
                      <div className="pb-2.5 border-b border-slate-100">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                          Original • Hindi
                        </span>
                        <p className="text-sm text-navy-900 font-medium">
                          नमस्ते, मैंने अभी आपका प्लान देखा है। क्या मुझे 15
                          एजेंट्स के लिए डेमो और कीमत की जानकारी मिल सकती है?
                        </p>
                      </div>
                    )}
                    <div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-electric-600 mb-1">
                        <Sparkles className="w-3 h-3" />
                        Translated to English for Agent
                      </span>
                      <p className="text-sm text-slate-700">
                        &ldquo;Hello, I just viewed your plan. Can I get a demo
                        and pricing details for 15 agents?&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Agent Reply (English -> Hindi) */}
                <div className="max-w-lg ml-auto space-y-2">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowOriginalAgent(!showOriginalAgent)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-purple-600 hover:underline cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      <span>
                        {showOriginalAgent
                          ? "Hide Hindi Delivery"
                          : "Show Hindi Delivery"}
                      </span>
                    </button>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Agent Reply (English) → Customer View (Hindi)
                    </span>
                  </div>

                  <div className="rounded-2xl rounded-tr-sm bg-navy-900 text-white p-4 shadow-md space-y-2.5">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-brand-cyan-400 mb-1">
                        Agent Typed • English
                      </span>
                      <p className="text-sm text-slate-100">
                        &ldquo;Yes, of course! I can schedule a 15-seat demo for
                        you today at 4:00 PM and share our Growth plan
                        details.&rdquo;
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-navy-800">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                        <Sparkles className="w-3 h-3" />
                        Delivered to Customer in Hindi
                      </span>
                      <p className="text-sm text-white font-medium">
                        {showOriginalAgent
                          ? "जी बिल्कुल! मैं आज शाम 4:00 बजे आपके लिए 15 एजेंट्स का डेमो शेड्यूल कर सकता हूँ और ग्रोथ प्लान की जानकारी साझा कर सकता हूँ।"
                          : "जी बिल्कुल! मैं आज शाम 4:00 बजे आपके लिए 15 एजेंट्स का डेमो शेड्यूल कर सकता हूँ और ग्रोथ प्लान की जानकारी साझा कर सकता हूँ।"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
