"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Partners from "@/components/Partners";
import { CTAModal } from "@/components/CTAModal";
import { ServiceGlobalTargeting } from "@/components/ServicePage/ServiceGlobalTargeting";
import { RelatedServicesCards } from "@/components/ServicePage/RelatedServicesCards";
import { ServiceFaq } from "@/components/ServicePage/ServiceFaq";
import ServiceCtaSection from "@/components/ServicePage/ServiceCtaSection";
import type { ServiceLocationPage } from "@/lib/locationPages";
import {
  getHubMeta,
  locationFaqs,
  primaryKeyword,
  relatedServicesInLocation,
  siblingServicesInLocation,
} from "@/lib/locationPages";
import { getServicePageConfig } from "@/lib/servicePages";

const VALUE_POINTS = [
  "Discovery call and written scope before build",
  "SEO-ready architecture where relevant",
  "Post-launch support and iteration retainers",
];

export function LocationServicePageContent({ page }: { page: ServiceLocationPage }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hub = getHubMeta(page.hubSlug);
  const config = getServicePageConfig(page.hubSlug);
  const keyword = primaryKeyword(page);
  const siblings = siblingServicesInLocation(page.location.id);
  const related = relatedServicesInLocation(page.hubSlug, page.location.id);
  const faqs = locationFaqs(page);

  const h1 =
    page.location.kind === "international"
      ? `${hub.label} for ${page.location.name}`
      : `${hub.label} in ${page.location.name}`;

  return (
    <div className="bg-[#0B0011] text-white min-h-screen">
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 mb-6"
          >
            <MapPin size={16} className="text-purple-400" />
            <span className="eyebrow-label text-purple-300 !normal-case">{page.location.headlineSuffix}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="type-display text-white max-w-4xl"
          >
            {h1}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-purple-100/90 max-w-3xl leading-relaxed"
          >
            {page.location.localDetail}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.12 }}
            className="mt-4 text-sm text-purple-300/80"
          >
            Primary focus: <span className="text-purple-200">{keyword}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-pink-600 px-8 py-3 font-semibold text-white hover:opacity-95 transition-opacity"
            >
              {config.ctaTitle}
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href={`/contact?market=${page.location.contactMarket}&service=${encodeURIComponent(hub.label)}`}
              className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 font-semibold text-purple-100 hover:bg-white/5 transition-colors"
            >
              Contact {page.location.name} team
            </Link>
          </motion.div>

          <Link
            href={`/${page.hubSlug}`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-purple-300 hover:text-white transition-colors"
          >
            <Sparkles className="h-4 w-4" />
            National India overview: {hub.label}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      <section className="py-12 border-t border-white/10 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="type-h3 text-white mb-6">How we deliver in {page.location.name}</h2>
          <ul className="grid sm:grid-cols-3 gap-4">
            {VALUE_POINTS.map((point) => (
              <li
                key={point}
                className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5 text-sm text-purple-100 leading-relaxed"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow-label text-purple-400 mb-2">More in {page.location.name}</p>
          <h2 className="type-h3 text-white mb-6">Other services we offer here</h2>
          <div className="flex flex-wrap gap-2">
            {siblings
              .filter((s) => s.href !== `/${page.slug}`)
              .map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-purple-100 hover:bg-purple-500/20 hover:text-white transition-colors"
                >
                  {s.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <ServiceGlobalTargeting serviceHubSlug={page.hubSlug} />

      <div className="py-12 bg-white/2">
        <Partners />
      </div>

      <RelatedServicesCards items={related} />
      <ServiceFaq items={faqs} />
      <ServiceCtaSection
        headline={config.ctaTitle}
        subline={`${page.location.name} — tell us about your ${hub.label.toLowerCase()} project; we reply within one business day.`}
        preselectedService={hub.label}
      />

      <CTAModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <div className="h-20 bg-[#0B0011]" />
    </div>
  );
}