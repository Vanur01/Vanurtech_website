"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Smartphone,
  Code,
  Zap,
  Layers,
  Sparkles,
  Check,
} from "lucide-react";
import { CometCard } from "@/components/ui/comet-card";
import Link from "next/link";


export default function ServicesSection({ onConsultClick }: { onConsultClick?: () => void }) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      category: "Creative & Responsive",
      title: "Website Design & Development",
      link: "/website-development-company-india",
      icon: Code,
      features: [
        {
          title: "Custom Business Websites:",
          description:
            "high-converting websites designed for your business goals",
        },
        {
          title: "SEO & Performance Optimized:",
          description: "fast-loading, Google-friendly websites",
        },
        {
          title: "Lead Generation Focused:",
          description: "designed to convert visitors into customers",
        },
        {
          title: "Scalable & Secure:",
          description: "built with modern technologies for long-term growth",
        },
      ],
    },
    {
      id: 2,
      category: "Cross-Platform",
      title: "Mobile Application",
      link: "/mobile-app-development-company-india",
      icon: Smartphone,
      features: [
        {
          title: "Custom Mobile App Development:",
          description: "native iOS/Android & React Native solutions",
        },
        {
          title: "Figma Design for Mobile Applications:",
          description: "pixel-perfect UI/UX design and prototyping",
        },
        {
          title: "App Testing and Quality Assurance:",
          description: "comprehensive testing for optimal performance",
        },
        {
          title: "App Maintenance and Support:",
          description: "ongoing updates, bug fixes & feature enhancements",
        },
      ],
    },
    {
      id: 3,
      category: "Scale & Automation",
      title: "CRM & ERP Solutions",
      link: "/crm-erp-development-company-india",
      icon: Layers,
      features: [
        {
          title: "Custom CRM Development:",
          description: "tailored workflows to manage your unique business sales pipeline",
        },
        {
          title: "ERP System Integration:",
          description: "unify finance, HR, inventory & operations in one powerful platform",
        },
        {
          title: "Real-Time Dashboards:",
          description: "actionable insights and analytics to drive smarter business decisions",
        },
        {
          title: "Process Automation:",
          description: "intelligent tools to eliminate manual tasks and boost productivity",
        },
      ],
    },
    {
      id: 4,
      category: "Intelligence",
      title: "AI Automation",
      link: "/ai-business-automation-india",
      icon: Code,
      features: [
        {
          title: "Custom AI Growth Engines:",
          description: "intelligent automation building tailored to your specific business needs",
        },
        {
          title: "Workflow Streamlining:",
          description: "use high-end AI to eliminate repetitive tasks and save human hours",
        },
        {
          title: "Smart Interaction Bots:",
          description: "deploy next-gen AI calling and messaging for 24/7 global support",
        },
        {
          title: "Predictive Analytics:",
          description: "forecast market trends and optimize strategy with AI-driven data science",
        },
      ],
    },
    {
      id: 5,
      category: "Search Optimization",
      title: "SEO Services",
      link: "/seo-services-india",
      icon: Zap,
      features: [
        {
          title: "On-Page SEO:",
          description: "content, meta tags, and structure tuned for search",
        },
        {
          title: "Keyword Research:",
          description: "target terms your buyers actually use",
        },
        {
          title: "Technical SEO:",
          description: "speed, mobile usability, and crawl fixes",
        },
        {
          title: "Authority Building:",
          description: "ethical links and local visibility where you operate",
        },
      ],
    },
    {
      id: 6,
      category: "Engineering",
      title: "Custom Software Development",
      link: "/saas-development-company-india",
      icon: Layers,
      features: [
        {
          title: "Tailored Business Apps:",
          description: "software shaped around your workflows, not templates",
        },
        {
          title: "SaaS & Internal Tools:",
          description: "dashboards, portals, and platforms that scale",
        },
        {
          title: "API & Integrations:",
          description: "connect CRM, payments, and third-party systems",
        },
        {
          title: "Long-Term Support:",
          description: "maintenance, updates, and feature roadmaps",
        },
      ],
    },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 py-8 sm:py-10 md:py-12"
      style={{ backgroundColor: "#0A0012" }}
    >
      <div className="max-w-7xl w-full">
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-6">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-purple-300 text-xs sm:text-sm font-medium tracking-wide">
              Our Services
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-white tracking-tight">
            Software, Apps and AI Automation{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-500 to-purple-600">
              Built Around Your Business
            </span>
          </h2>

          <p className="text-gray-400 text-lg sm:text-xl max-w-3xl leading-relaxed">
            We design and build web, mobile, CRM, and AI systems for growing businesses that need reliable delivery—not buzzwords.
          </p>
        </div>

        {/* Services Grid - Alternating Layout */}
        <div className="space-y-4 sm:space-y-6">
          {/* Row 1: CRM & AI (priority offerings) */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            {/* Card 3 - CRM Solutions */}
            <CometCard className="w-full lg:w-[60%]">
              <Link href={services[2].link} className="block group">
                <div
                  className="min-h-[320px] sm:min-h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(3)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[2].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[2].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[2].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
                </div>
              </Link>
            </CometCard>

            {/* Card 4 - AI Automation */}
            <CometCard className="w-full lg:w-[40%]">
              <Link href={services[3].link} className="block group">
                <div
                  className="min-h-[320px] sm:min-h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(4)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[3].category}
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[3].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[3].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
                </div>
              </Link>
            </CometCard>
          </div>

          {/* Row 2: Website & mobile */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            {/* Card 1 - Website Design */}
            <CometCard className="w-full lg:w-1/2">
              <Link href={services[0].link} className="block group">
                <div
                  className="min-h-[380px] sm:min-h-[420px] lg:h-[480px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(1)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[0].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[0].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[0].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
                </div>
              </Link>
            </CometCard>

            {/* Card 2 - Mobile Application */}
            <CometCard className="w-full lg:w-1/2">
              <Link href={services[1].link} className="block group">
                <div
                  className="min-h-[380px] sm:min-h-[420px] lg:h-[480px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(2)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[1].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[1].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[1].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
                </div>
              </Link>
            </CometCard>
          </div>

          {/* Row 3: SEO & Custom Software */}
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            <CometCard className="w-full lg:w-1/2">
              <Link href={services[4].link} className="block group">
                <div
                  className="min-h-[320px] sm:min-h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(5)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[4].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[4].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[4].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl" />
                </div>
              </Link>
            </CometCard>

            <CometCard className="w-full lg:w-1/2">
              <Link href={services[5].link} className="block group">
                <div
                  className="min-h-[320px] sm:min-h-[360px] lg:h-[400px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 hover:-translate-y-1 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all duration-500 relative overflow-hidden"
                  onMouseEnter={() => setHoveredCard(6)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="mb-4 sm:mb-6">
                    <div className="text-purple-400 text-xs sm:text-sm mb-2">
                      {services[5].category}
                    </div>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 group-hover:text-purple-400 transition-colors">
                      {services[5].title}
                    </h3>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {services[5].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 sm:gap-3">
                        <Check className="text-purple-400 mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                        <div className="text-sm sm:text-base">
                          <span className="text-white font-semibold">
                            {feature.title}
                          </span>
                          <span className="text-gray-400">
                            {" "}
                            {feature.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <span className="relative z-10 inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>

                  <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl" />
                </div>
              </Link>
            </CometCard>
          </div>

          {/* CTA Card - Full Width */}
          <CometCard className="w-full">
            <div
              className="min-h-[160px] sm:h-[200px] rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/30 to-purple-900/10 p-4 sm:p-6 md:p-8 hover:border-purple-600 transition-all duration-500 group relative overflow-hidden flex flex-col items-center justify-center text-center"
              onMouseEnter={() => setHoveredCard(7)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <h4 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6">
                Ready to Transform Your Business?
              </h4>

              <button
                onClick={onConsultClick}
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-purple-600 text-white hover:bg-purple-500 transition-all duration-300 group-hover:scale-105 font-semibold text-sm sm:text-base"
              >
                <span>Get Started Today</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:rotate-45 transition-transform duration-300"
                />
              </button>

              <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 to-purple-500/0 group-hover:from-purple-500/10 group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
            </div>
          </CometCard>
        </div>
      </div>
    </div>
  );
}
