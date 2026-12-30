"use client";

import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import {
  INDIA_LOCATIONS,
  SERVICE_HUBS,
  locationPageSlug,
} from "@/lib/locationPages";

export function OdishaPillarContent() {
  const bhubaneswar = INDIA_LOCATIONS.find((l) => l.id === "bhubaneswar")!;

  return (
    <div className="bg-[#0B0011] text-white min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 mb-6">
          <MapPin size={16} className="text-purple-400" />
          <span className="eyebrow-label text-purple-300 !normal-case">Odisha · Eastern India</span>
        </div>
        <h1 className="type-display text-white max-w-4xl">Software Development Company in Odisha</h1>
        <p className="mt-6 text-lg text-purple-100/90 max-w-3xl leading-relaxed">
          Vanurtech is headquartered in Bhubaneswar. We build websites, mobile apps, CRM, ERP, custom SaaS, AI
          automation, and SEO programs for businesses across Odisha—Cuttack, Puri, Rourkela, and statewide—with the
          same team that serves national and international clients.
        </p>
        <p className="mt-4 text-sm text-purple-300/80">{bhubaneswar.localDetail}</p>

        <h2 className="type-h3 text-white mt-14 mb-6">Services in Bhubaneswar &amp; Odisha</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/${locationPageSlug(hub.slug, "bhubaneswar")}`}
              className="group rounded-2xl border border-purple-500/25 bg-purple-500/5 p-6 hover:border-purple-400 transition-colors"
            >
              <h3 className="text-lg font-bold text-white group-hover:text-purple-200">{hub.label}</h3>
              <p className="mt-2 text-sm text-purple-200/80">{hub.keywordStem} Bhubaneswar</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-purple-300">
                View page
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/locations/india" className="text-purple-300 hover:text-white font-medium text-sm">
            All India locations →
          </Link>
          <Link href="/contact?market=bhubaneswar" className="text-purple-300 hover:text-white font-medium text-sm">
            Book a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}

function motion(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />;
}