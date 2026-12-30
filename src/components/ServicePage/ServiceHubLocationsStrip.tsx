import Link from "next/link";
import {
  INDIA_LOCATIONS,
  INTERNATIONAL_LOCATIONS,
  locationPageSlug,
  type ServiceHubSlug,
} from "@/lib/locationPages";

export function ServiceHubLocationsStrip({ hubSlug }: { hubSlug: ServiceHubSlug }) {
  return (
    <section className="py-12 sm:py-14 bg-[#0B0011] border-t border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="eyebrow-label text-purple-400 mb-2">Locations</p>
        <h2 className="type-h2 text-white mb-3">Where we deliver this service</h2>
        <p className="text-sm text-purple-200/80 max-w-2xl mb-8">
          India hubs and international clients—each link opens a dedicated page for this service in that
          region.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">India</h3>
            <ul className="flex flex-wrap gap-2">
              {INDIA_LOCATIONS.map((loc) => (
                <li key={loc.id}>
                  <Link
                    href={`/${locationPageSlug(hubSlug, loc.id)}`}
                    className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-sm font-medium text-purple-100 hover:bg-purple-500/25 hover:text-white transition-colors"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-300 mb-3">International</h3>
            <ul className="flex flex-wrap gap-2">
              {INTERNATIONAL_LOCATIONS.map((loc) => (
                <li key={loc.id}>
                  <Link
                    href={`/${locationPageSlug(hubSlug, loc.id)}`}
                    className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-purple-100 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link
          href="/locations"
          className="mt-8 inline-flex text-sm font-semibold text-purple-300 hover:text-white transition-colors"
        >
          View all locations →
        </Link>
      </div>
    </section>
  );
}