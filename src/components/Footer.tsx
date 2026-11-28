"use client";

import React from "react";
import { Logo } from "./Logo";
import { ModalIntent } from "@/data/landing-data";

interface FooterProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-10 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-navy-800">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="md" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              One Platform. Every Lead. More Sales. Unifying CRM, omnichannel
              communication, bulk SMS, AI calling, call center operations, AI QA,
              and workforce management.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                { name: "LinkedIn", href: "https://linkedin.com" },
                { name: "X / Twitter", href: "https://x.com" },
                { name: "YouTube", href: "https://youtube.com" },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-navy-900 border border-navy-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-electric-500/50 transition-colors"
                >
                  {soc.name}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#crm-highlight" className="hover:text-white transition-colors">
                  SalesBoostify CRM
                </a>
              </li>
              <li>
                <a href="#omnichannel" className="hover:text-white transition-colors">
                  Omnichannel Inbox
                </a>
              </li>
              <li>
                <a href="#sms-highlight" className="hover:text-white transition-colors">
                  Bulk SMS &amp; RCS
                </a>
              </li>
              <li>
                <a href="#calling-highlight" className="hover:text-white transition-colors">
                  AI Calling &amp; Dialers
                </a>
              </li>
              <li>
                <a href="#ai-qa" className="hover:text-white transition-colors">
                  AI Quality Assurance
                </a>
              </li>
              <li>
                <a href="#workforce" className="hover:text-white transition-colors">
                  Workforce Management
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  E-commerce &amp; Retail
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Real Estate
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  Financial Services
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">
                  BPO &amp; Call Centers
                </a>
              </li>
              <li>
                <a href="#multilingual" className="hover:text-white transition-colors">
                  Multilingual Support
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Platform Workflow
                </a>
              </li>
              <li>
                <a href="#dashboard-showcase" className="hover:text-white transition-colors">
                  Dashboard Preview
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("demo")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Book a Demo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal("contact-sales")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Sales
                </button>
              </li>
              <li>
                <a
                  href="mailto:Connect@salesboostify.com"
                  className="hover:text-white transition-colors"
                >
                  Connect@salesboostify.com
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 SalesBoostify.com. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
