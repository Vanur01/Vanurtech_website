import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import {
  ALL_TARGET_LOCATIONS,
  INDIA_LOCATIONS,
  INTERNATIONAL_LOCATIONS,
  ODisha_PILLAR_SLUG,
  SERVICE_HUBS,
  locationPageSlug,
} from "@/lib/locationPages";

export const metadata: Metadata = {
  title: "Locations We Serve",
  description:
    "Vanurtech delivers website development, mobile apps, CRM, ERP, custom software, AI automation, and SEO across India and internationally.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <div className="bg-[#0B0011] text-white min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="type-display text-white">Where we deliver</h1>
        <p className="mt-6 text-lg text-purple-100/90 max-w-3xl">
          Headquarters in Bhubaneswar, Odisha, with client coverage across India and remote delivery for the US, UK,
          Canada, Australia, South Africa, Malaysia, and more.
        </p>

        <section className="mt-14">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="text-purple-400" size={20} />
            <h2 className="type-h2 text-white">India</h2>
          </div>
          <p className="text-purple-200/90 mb-4 text-sm">
            <Link href={`/${ODisha_PILLAR_SLUG}`} className="text-purple-300 hover:text-white underline">
              Software development in Odisha
            </Link>
            {" · "}
            <Link href="/locations/india" className="text-purple-300 hover:text-white underline">
              Browse all India service pages
            </Link>
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDIA_LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                href={`/${locationPageSlug(SERVICE_HUBS[0].slug, loc.id)}`}
                className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5 hover:border-purple-400 transition-colors group"
              >
                <h3 className="font-bold text-white">{loc.name}</h3>
                <p className="mt-2 text-sm text-purple-200/80">{loc.headlineSuffix}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-purple-300 font-medium">
                  Explore services
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <Globe2 className="text-purple-400" size={20} />
            <h2 className="type-h2 text-white">International</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INTERNATIONAL_LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                href={`/${locationPageSlug(SERVICE_HUBS[0].slug, loc.id)}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-purple-400/50 transition-colors group"
              >
                <h3 className="font-bold text-white">{loc.name}</h3>
                <p className="mt-2 text-sm text-purple-200/80">{loc.headlineSuffix}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-purple-300 font-medium">
                  View website development
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-purple-500/20 p-8 bg-purple-500/5">
          <h2 className="type-h3 text-white mb-4">Services by location</h2>
          <p className="text-sm text-purple-200/90 mb-6">
            Each region has dedicated pages for all core services ({ALL_TARGET_LOCATIONS.length} markets ×{" "}
            {SERVICE_HUBS.length} services).
          </p>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm text-purple-100">
            {SERVICE_HUBS.map((h) => (
              <li key={h.slug}>
                <Link href={`/${h.slug}`} className="hover:text-white transition-colors">
                  {h.label} — India overview
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}