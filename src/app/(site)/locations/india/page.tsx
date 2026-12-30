import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  INDIA_LOCATIONS,
  ODisha_PILLAR_SLUG,
  SERVICE_HUBS,
  locationPageSlug,
} from "@/lib/locationPages";

export const metadata: Metadata = {
  title: "IT & Software Services Across India",
  description:
    "Location pages for website development, mobile apps, CRM, ERP, SaaS, AI automation, and SEO in Bhubaneswar, Delhi NCR, Noida, and Gurgaon.",
  alternates: { canonical: "/locations/india" },
};

export default function LocationsIndiaPage() {
  return (
    <div className="bg-[#0B0011] text-white min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/locations" className="text-sm text-purple-300 hover:text-white">
          ← All locations
        </Link>
        <h1 className="type-display text-white mt-6">India service locations</h1>
        <p className="mt-4 text-purple-100/90 max-w-2xl">
          Choose your city or region, then pick a service. National coverage remains on each{" "}
          <span className="text-purple-200">*-company-india</span> hub page.
        </p>
        <p className="mt-4">
          <Link href={`/${ODisha_PILLAR_SLUG}`} className="text-purple-300 hover:text-white font-medium text-sm">
            Odisha / Bhubaneswar software company pillar page →
          </Link>
        </p>

        {INDIA_LOCATIONS.map((loc) => (
          <section key={loc.id} className="mt-14 border-t border-white/10 pt-10">
            <h2 className="type-h2 text-white">{loc.name}</h2>
            <p className="mt-2 text-sm text-purple-200/80 max-w-2xl">{loc.localDetail}</p>
            <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SERVICE_HUBS.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/${locationPageSlug(hub.slug, loc.id)}`}
                    className="flex items-center justify-between rounded-xl border border-purple-500/20 bg-purple-500/5 px-4 py-3 text-sm font-medium text-purple-100 hover:border-purple-400 hover:text-white transition-colors group"
                  >
                    {hub.label}
                    <ArrowRight className="h-4 w-4 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}