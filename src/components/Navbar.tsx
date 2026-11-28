"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { DynamicIcon, getAccentClasses } from "./DynamicIcon";
import {
  PRODUCTS_MEGA_MENU,
  SOLUTIONS_MEGA_MENU,
  CHANNELS_MEGA_MENU,
  MegaMenuColumn,
  ModalIntent,
} from "@/data/landing-data";

interface NavbarProps {
  onOpenModal: (intent: ModalIntent) => void;
}

type ActiveMenu = "products" | "solutions" | "channels" | null;

const MEGA_MENU_MAP: Record<Exclude<ActiveMenu, null>, MegaMenuColumn[]> = {
  products: PRODUCTS_MEGA_MENU,
  solutions: SOLUTIONS_MEGA_MENU,
  channels: CHANNELS_MEGA_MENU,
};

export function Navbar({ onOpenModal }: NavbarProps) {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<ActiveMenu>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setActiveMenu(null)}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
          : "bg-white/85 backdrop-blur-md border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={closeAll}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-lg"
        >
          <Logo size="md" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {(["products", "solutions", "channels"] as const).map((key) => {
            const label = key.charAt(0).toUpperCase() + key.slice(1);
            const isOpen = activeMenu === key;
            return (
              <button
                key={key}
                type="button"
                onMouseEnter={() => setActiveMenu(key)}
                onClick={() => setActiveMenu(isOpen ? null : key)}
                aria-expanded={isOpen}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isOpen
                    ? "text-electric-600 bg-electric-50"
                    : "text-navy-900 hover:text-electric-600 hover:bg-surface-muted"
                }`}
              >
                <span>{label}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}

          <a
            href="#workforce"
            onMouseEnter={() => setActiveMenu(null)}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-navy-900 hover:text-electric-600 hover:bg-surface-muted transition-colors"
          >
            Workforce
          </a>
          <a
            href="#faq"
            onMouseEnter={() => setActiveMenu(null)}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-navy-900 hover:text-electric-600 hover:bg-surface-muted transition-colors"
          >
            Resources
          </a>
          <a
            href="#pricing"
            onMouseEnter={() => setActiveMenu(null)}
            className="px-3.5 py-2 rounded-lg text-sm font-semibold text-navy-900 hover:text-electric-600 hover:bg-surface-muted transition-colors"
          >
            Pricing
          </a>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal("login")}
            className="px-3.5 py-2 rounded-xl text-sm font-semibold text-navy-900 hover:bg-surface-muted transition-colors cursor-pointer"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onOpenModal("demo")}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-navy-900 border border-slate-200 bg-white hover:border-electric-500/40 hover:bg-surface-muted transition-all cursor-pointer"
          >
            Book a Demo
          </button>
          <button
            type="button"
            onClick={() => onOpenModal("trial")}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 shadow-sm shadow-electric-600/20 transition-all cursor-pointer"
          >
            Start Free Trial
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden p-2 rounded-xl text-navy-900 hover:bg-surface-muted transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
              <div
                className={`grid gap-8 ${
                  MEGA_MENU_MAP[activeMenu].length === 3
                    ? "grid-cols-3"
                    : "grid-cols-2"
                }`}
              >
                {MEGA_MENU_MAP[activeMenu].map((col) => (
                  <div key={col.heading}>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      {col.heading}
                    </p>
                    <div className="space-y-1.5">
                      {col.items.map((item) => {
                        const acc = getAccentClasses(item.accent);
                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            onClick={closeAll}
                            className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface-muted transition-colors"
                          >
                            <div
                              className={`mt-0.5 p-2 rounded-lg border ${acc.bg} ${acc.text} ${acc.border} shrink-0`}
                            >
                              <DynamicIcon name={item.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-navy-900 group-hover:text-electric-600 transition-colors">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-brand-purple-100 text-brand-purple-600">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {item.description}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>
                  <strong className="text-navy-900">SalesBoostify</strong> — One Platform. Every Lead. More Sales.
                </span>
                <a
                  href="#products"
                  onClick={closeAll}
                  className="inline-flex items-center gap-1 font-semibold text-electric-600 hover:underline"
                >
                  Explore all 12 products <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
              {(["products", "solutions", "channels"] as const).map((key) => {
                const label = key.charAt(0).toUpperCase() + key.slice(1);
                const open = mobileAccordion === key;
                return (
                  <div key={key} className="border-b border-slate-100 pb-2">
                    <button
                      type="button"
                      onClick={() => setMobileAccordion(open ? null : key)}
                      className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-navy-900 cursor-pointer"
                    >
                      <span>{label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="pl-2 pb-2 space-y-2">
                        {MEGA_MENU_MAP[key].map((col) => (
                          <div key={col.heading} className="space-y-1">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 pt-1">
                              {col.heading}
                            </p>
                            {col.items.map((item) => (
                              <a
                                key={item.title}
                                href={item.href}
                                onClick={closeAll}
                                className="block py-1.5 text-sm text-slate-700 hover:text-electric-600"
                              >
                                {item.title}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <a
                href="#workforce"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-navy-900 border-b border-slate-100"
              >
                Workforce
              </a>
              <a
                href="#faq"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-navy-900 border-b border-slate-100"
              >
                Resources
              </a>
              <a
                href="#pricing"
                onClick={closeAll}
                className="block py-2.5 text-sm font-semibold text-navy-900 border-b border-slate-100"
              >
                Pricing
              </a>

              <div className="pt-3 grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    onOpenModal("login");
                  }}
                  className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-navy-900 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    onOpenModal("demo");
                  }}
                  className="w-full py-2.5 rounded-xl border border-electric-600/30 bg-electric-50 text-sm font-semibold text-electric-600 cursor-pointer"
                >
                  Book a Demo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    onOpenModal("trial");
                  }}
                  className="w-full py-2.5 rounded-xl bg-electric-600 text-sm font-semibold text-white cursor-pointer"
                >
                  Start Free Trial
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
