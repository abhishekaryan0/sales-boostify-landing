"use client";

import React, { useState } from "react";
import { ModalIntent } from "@/data/landing-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductsSection } from "@/components/ProductsSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { FeatureHighlights } from "@/components/FeatureHighlights";
import { MultilingualSection } from "@/components/MultilingualSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { WhySalesBoostifySection } from "@/components/WhySalesBoostifySection";
import { DashboardShowcaseSection } from "@/components/DashboardShowcaseSection";
import { PricingSection } from "@/components/PricingSection";
import { TrustAndTestimonialsSection } from "@/components/TrustAndTestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { ActionModal } from "@/components/ActionModal";

export default function HomePage() {
  const [modalIntent, setModalIntent] = useState<ModalIntent>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900">
      <Navbar onOpenModal={setModalIntent} />

      <main className="flex-1">
        <HeroSection onOpenModal={setModalIntent} />
        <ProductsSection />
        <WorkflowSection />
        <FeatureHighlights />
        <MultilingualSection />
        <SolutionsSection />
        <WhySalesBoostifySection />
        <DashboardShowcaseSection />
        <PricingSection onOpenModal={setModalIntent} />
        <TrustAndTestimonialsSection />
        <FaqSection />
        <FinalCtaSection onOpenModal={setModalIntent} />
      </main>

      <Footer onOpenModal={setModalIntent} />
      <ActionModal
        key={modalIntent ?? "closed"}
        intent={modalIntent}
        onClose={() => setModalIntent(null)}
      />
    </div>
  );
}
