"use client";

import React, { useState } from "react";
import Partners from "@/components/Partners";
import { CTAModal } from "@/components/CTAModal";
import { HeroSection } from "./components/HeroSection";
import { ProblemSection } from "./components/ProblemSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { BenefitsSection } from "./components/BenefitsSection";
import { WhyChooseUsSection } from "./components/WhyChooseUsSection";
import { ServiceGlobalTargeting } from "@/components/ServicePage/ServiceGlobalTargeting";
import { ServicePageEnd } from "@/components/ServicePage/ServicePageEnd";

export default function MobileAppServiceContent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const onConsultClick = () => setIsModalOpen(true);

  return (
    <div className="bg-[#0B0011] text-white min-h-screen">
      <HeroSection onConsultClick={onConsultClick} />
      <ProblemSection />
      <FeaturesSection />
      <BenefitsSection />
      <ServiceGlobalTargeting serviceHubSlug="mobile-app-development-company-india" />
      <WhyChooseUsSection onConsultClick={onConsultClick} />
      <div className="py-12 bg-white/2">
        <Partners />
      </div>
      <ServicePageEnd slug="mobile-app-development-company-india" />
      <CTAModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <div className="h-20 bg-[#0B0011]" />
    </div>
  );
}