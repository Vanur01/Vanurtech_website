"use client";

import React from "react";
import Link from "next/link";
import {
  INDIA_LOCATIONS,
  INTERNATIONAL_LOCATIONS,
  locationPageSlug,
  SERVICE_HUBS,
} from "@/lib/locationPages";

const PREVIEW_COUNT = 3;
const entryHref = (locationId: string) =>
  `/${locationPageSlug(SERVICE_HUBS[0].slug, locationId)}`;

function LocationLink({ name, href }: { name: string; href: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-purple-100 hover:text-white text-sm transition-colors flex items-center gap-2 group"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-300 group-hover:bg-white transition-colors shrink-0" />
        {name}
      </Link>
    </li>
  );
}

export default function FooterLocations() {
  const indiaPreview = INDIA_LOCATIONS.slice(0, PREVIEW_COUNT);
  const intlPreview = INTERNATIONAL_LOCATIONS.slice(0, PREVIEW_COUNT);

  return (
    <div className="space-y-5">
      <h3 className="text-white text-lg font-bold">Where we work</h3>

      <div className="space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-200/90 mb-2">India</p>
          <ul className="space-y-3">
            {indiaPreview.map((loc) => (
              <LocationLink key={loc.id} name={loc.name} href={entryHref(loc.id)} />
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-200/90 mb-2">
            International
          </p>
          <ul className="space-y-3">
            {intlPreview.map((loc) => (
              <LocationLink key={loc.id} name={loc.name} href={entryHref(loc.id)} />
            ))}
          </ul>
        </div>
      </div>

      <Link
        href="/locations"
        className="text-purple-100 hover:text-white text-sm transition-colors flex items-center gap-2 group font-semibold"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-300 group-hover:bg-white transition-colors shrink-0" />
        View all locations
      </Link>
    </div>
  );
}