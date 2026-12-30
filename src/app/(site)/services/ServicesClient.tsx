"use client";
import React from "react";
import HeroServices from "@/components/Services/HeroServices";
import CTASection from "@/components/CTASection";
import Partners from "@/components/Partners";
import ServicesList from "@/components/Services/ServicesList";
import ServicesFaq from "@/components/Services/ServicesFaq";

const ServicesClient = () => {
  return (
    <div>
      <HeroServices />
      <ServicesList />
      <ServicesFaq />
      <CTASection />
      <Partners />
    </div>
  );
};

export default ServicesClient;
