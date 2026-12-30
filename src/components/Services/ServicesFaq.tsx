"use client";

import React, { useState } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";
import { SERVICES_PAGE_FAQS } from "@/data/servicesFaq";

export default function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SERVICES_PAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section
      id="services-page-faq"
      className="border-t border-white/10 py-14 sm:py-16 md:py-20"
      style={{ backgroundColor: "#0A0012" }}
      aria-labelledby="services-faq-heading"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center sm:mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2 backdrop-blur-md sm:mb-6">
            <CircleHelp size={16} className="text-purple-400" aria-hidden />
            <span className="text-xs font-medium tracking-wide text-purple-300 sm:text-sm">
              Questions &amp; answers
            </span>
          </div>
          <h2
            id="services-faq-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-base">
            Services, timelines, pricing, and how to get started with Vanurtech.
          </p>
        </header>

        <div className="space-y-3">
          {SERVICES_PAGE_FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]"
              >
                <button
                  type="button"
                  id={`services-faq-q-${index}`}
                  aria-expanded={open}
                  aria-controls={`services-faq-a-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-white transition-colors hover:bg-white/[0.04]"
                >
                  <span className="text-base leading-snug sm:text-[1.0625rem]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-purple-300 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                <div
                  id={`services-faq-a-${index}`}
                  role="region"
                  aria-labelledby={`services-faq-q-${index}`}
                  hidden={!open}
                  className="px-5 pb-4 text-sm leading-relaxed text-gray-400 sm:text-[0.9375rem]"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}