"use client";

import React from "react";
import { getServicePageConfig } from "@/lib/servicePages";
import { ServiceFaq } from "@/components/ServicePage/ServiceFaq";
import { RelatedServicesCards } from "@/components/ServicePage/RelatedServicesCards";
import ServiceCtaSection from "@/components/ServicePage/ServiceCtaSection";
import { ServiceHubLocationsStrip } from "@/components/ServicePage/ServiceHubLocationsStrip";
import { isServiceHubSlug } from "@/lib/locationPages";

export function ServicePageEnd({ slug }: { slug: string }) {
  const config = getServicePageConfig(slug);
  return (
    <>
      {isServiceHubSlug(slug) && <ServiceHubLocationsStrip hubSlug={slug} />}
      <RelatedServicesCards items={config.related} />
      <ServiceFaq items={config.faqs} />
      <ServiceCtaSection
        headline={config.ctaTitle}
        subline={`Tell us about your ${config.serviceLabel.toLowerCase()} project—we'll reply within one business day.`}
        preselectedService={config.serviceLabel}
      />
    </>
  );
}