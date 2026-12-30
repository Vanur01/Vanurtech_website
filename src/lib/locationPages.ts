import { getServicePageConfig } from "@/lib/servicePages";
import type { RelatedService } from "@/lib/servicePages";
import { absoluteUrl } from "@/lib/site";

export type LocationKind = "india-city" | "india-region" | "international";

export type LocationDef = {
  id: string;
  name: string;
  kind: LocationKind;
  /** Schema.org areaServed label */
  areaServed: string;
  contactMarket: string;
  /** One-line local angle for heroes and meta */
  headlineSuffix: string;
  localDetail: string;
};

export const SERVICE_HUBS = [
  {
    slug: "website-development-company-india",
    label: "Website Development",
    keywordStem: "website development company",
  },
  {
    slug: "mobile-app-development-company-india",
    label: "Mobile App Development",
    keywordStem: "mobile app development company",
  },
  {
    slug: "saas-development-company-india",
    label: "Custom Software & SaaS",
    keywordStem: "custom software development company",
  },
  {
    slug: "crm-development-company-india",
    label: "CRM Development",
    keywordStem: "CRM development company",
  },
  {
    slug: "crm-erp-development-company-india",
    label: "ERP Development",
    keywordStem: "ERP development company",
  },
  {
    slug: "ai-business-automation-india",
    label: "AI Automation",
    keywordStem: "AI automation company",
  },
  {
    slug: "seo-services-india",
    label: "SEO Services",
    keywordStem: "SEO company",
  },
] as const;

export type ServiceHubSlug = (typeof SERVICE_HUBS)[number]["slug"];

export const INDIA_LOCATIONS: LocationDef[] = [
  {
    id: "bhubaneswar",
    name: "Bhubaneswar",
    kind: "india-city",
    areaServed: "Bhubaneswar, Odisha, India",
    contactMarket: "bhubaneswar",
    headlineSuffix: "Headquarters & delivery centre",
    localDetail:
      "We are based in Bhubaneswar (Odisha) with an in-house team for discovery, design, development, and support. Meet us at our office or start remotely—many Odisha and pan-India clients work with us fully online.",
  },
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    kind: "india-region",
    areaServed: "Delhi NCR, India",
    contactMarket: "delhi-ncr",
    headlineSuffix: "Onsite meetings & enterprise delivery",
    localDetail:
      "We support Delhi NCR businesses with onsite discovery when needed, plus the same dedicated offshore delivery team from our Bhubaneswar HQ. Ideal for startups and enterprises across NCR.",
  },
  {
    id: "noida",
    name: "Noida",
    kind: "india-city",
    areaServed: "Noida, Uttar Pradesh, India",
    contactMarket: "noida",
    headlineSuffix: "Software partner for Noida businesses",
    localDetail:
      "From Noida Sector hubs to growing SMBs, we build websites, apps, CRM/ERP, and AI workflows with clear milestones, IST-friendly communication, and optional NCR onsite visits.",
  },
  {
    id: "gurgaon",
    name: "Gurgaon",
    kind: "india-city",
    areaServed: "Gurgaon (Gurugram), Haryana, India",
    contactMarket: "gurgaon",
    headlineSuffix: "Built for Gurugram scale-ups",
    localDetail:
      "Gurgaon teams choose us for SaaS, integrations, and automation without compromising on code quality. Remote-first delivery with face-to-face sessions in the NCR when your roadmap needs it.",
  },
];

export const INTERNATIONAL_LOCATIONS: LocationDef[] = [
  {
    id: "usa",
    name: "USA",
    kind: "international",
    areaServed: "United States",
    contactMarket: "usa",
    headlineSuffix: "Offshore delivery for US companies",
    localDetail:
      "US-friendly overlap for stand-ups and demos. Fixed-scope quotes in USD, NDAs, and documentation your team can hand to internal stakeholders.",
  },
  {
    id: "uk",
    name: "United Kingdom",
    kind: "international",
    areaServed: "United Kingdom",
    contactMarket: "uk",
    headlineSuffix: "UK clients, India engineering",
    localDetail:
      "GDPR-aware builds, GBP invoicing options, and clear written specs—popular with UK agencies and SMBs outsourcing product work to a long-term partner.",
  },
  {
    id: "canada",
    name: "Canada",
    kind: "international",
    areaServed: "Canada",
    contactMarket: "canada",
    headlineSuffix: "Remote team for Canadian businesses",
    localDetail:
      "We work with Canadian founders and operators who want responsive communication, transparent sprints, and maintainable code—not a throw-over-the-wall vendor.",
  },
  {
    id: "australia",
    name: "Australia",
    kind: "international",
    areaServed: "Australia",
    contactMarket: "australia",
    headlineSuffix: "Australia–India delivery",
    localDetail:
      "Morning overlap with AEST business hours for check-ins. Websites, mobile apps, and custom platforms shipped with post-launch support.",
  },
  {
    id: "south-africa",
    name: "South Africa",
    kind: "international",
    areaServed: "South Africa",
    contactMarket: "south-africa",
    headlineSuffix: "Digital delivery for South Africa",
    localDetail:
      "CRM, ERP, and customer-facing apps for South African teams that need reliable delivery, English-first communication, and integration with your existing tools.",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    kind: "international",
    areaServed: "Malaysia",
    contactMarket: "malaysia",
    headlineSuffix: "Outsourced product & engineering",
    localDetail:
      "Malaysian businesses use Vanurtech for web, mobile, and automation projects with structured handoffs and documentation for internal IT teams.",
  },
];

export const ALL_TARGET_LOCATIONS: LocationDef[] = [...INDIA_LOCATIONS, ...INTERNATIONAL_LOCATIONS];

export const ODisha_PILLAR_SLUG = "software-development-company-odisha";

export function locationPageSlug(hubSlug: string, locationId: string): string {
  if (!hubSlug.endsWith("-india")) return `${hubSlug}-${locationId}`;
  return hubSlug.replace(/-india$/, `-${locationId}`);
}

export type ServiceLocationPage = {
  type: "service-location";
  slug: string;
  hubSlug: ServiceHubSlug;
  location: LocationDef;
};

export type OdishaPillarPage = {
  type: "odisha-pillar";
  slug: string;
};

export type LocationIndexKind = "all" | "india";

export type LocationPageRecord = ServiceLocationPage | OdishaPillarPage;

function buildServiceLocationPages(): ServiceLocationPage[] {
  const pages: ServiceLocationPage[] = [];
  for (const hub of SERVICE_HUBS) {
    for (const location of ALL_TARGET_LOCATIONS) {
      pages.push({
        type: "service-location",
        slug: locationPageSlug(hub.slug, location.id),
        hubSlug: hub.slug,
        location,
      });
    }
  }
  return pages;
}

const SERVICE_LOCATION_PAGES = buildServiceLocationPages();

const REGISTRY = new Map<string, LocationPageRecord>();
for (const p of SERVICE_LOCATION_PAGES) REGISTRY.set(p.slug, p);
REGISTRY.set(ODisha_PILLAR_SLUG, { type: "odisha-pillar", slug: ODisha_PILLAR_SLUG });

export function getLocationPageBySlug(slug: string | undefined): LocationPageRecord | undefined {
  if (!slug) return undefined;
  const key = slug.replace(/^\//, "");
  return REGISTRY.get(key);
}

export function getAllLocationPageSlugs(): string[] {
  return [...REGISTRY.keys()];
}

export function isKnownGeoSlug(slug: string): boolean {
  return REGISTRY.has(slug.replace(/^\//, ""));
}

/** True for /locations/*, Odisha pillar, and *-{locationId} service spokes (navbar / active states). */
export function isGeoServicePathname(pathname: string): boolean {
  if (!pathname || pathname === "/") return false;
  if (pathname.startsWith("/locations")) return true;
  if (pathname === `/${ODisha_PILLAR_SLUG}`) return true;
  return ALL_TARGET_LOCATIONS.some((loc) => pathname.endsWith(`-${loc.id}`));
}

export function isServiceHubSlug(slug: string): slug is ServiceHubSlug {
  return SERVICE_HUBS.some((h) => h.slug === slug);
}

const hubBySlug = Object.fromEntries(SERVICE_HUBS.map((h) => [h.slug, h])) as Record<
  ServiceHubSlug,
  (typeof SERVICE_HUBS)[number]
>;

export function getHubMeta(hubSlug: ServiceHubSlug) {
  return hubBySlug[hubSlug];
}

export function primaryKeyword(page: ServiceLocationPage): string {
  const hub = getHubMeta(page.hubSlug);
  if (page.location.kind === "international") {
    return `${hub.keywordStem} for ${page.location.name} businesses`;
  }
  return `${hub.keywordStem} ${page.location.name}`;
}

export function buildLocationMetadata(page: ServiceLocationPage) {
  const hub = getHubMeta(page.hubSlug);
  const keyword = primaryKeyword(page);
  const title =
    page.location.kind === "international"
      ? `${hub.label} for ${page.location.name} Clients`
      : `${hub.label} in ${page.location.name}`;
  const description = `${keyword}: ${page.location.localDetail.slice(0, 140)}… Pan-India team, transparent pricing. Request a free consultation.`;
  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title, description },
  };
}

export function locationFaqs(page: ServiceLocationPage) {
  const hub = getHubMeta(page.hubSlug);
  const config = getServicePageConfig(page.hubSlug);
  const local =
    page.location.kind === "international"
      ? [
          {
            question: `Do you have an office in ${page.location.name}?`,
            answer:
              "Our headquarters is in Bhubaneswar, Odisha, India. We deliver remotely for international clients with scheduled video calls, shared project boards, and documented handoffs—no need for a local office to get enterprise-grade work.",
          },
          {
            question: `What timezone overlap do you offer for ${page.location.name}?`,
            answer:
              "We align stand-ups and demos to overlap with your business hours where possible. Share your timezone in the contact form and we will propose a recurring slot before kickoff.",
          },
        ]
      : [
          {
            question: `Can we meet in person in ${page.location.name}?`,
            answer:
              page.location.id === "bhubaneswar"
                ? "Yes—visit our Bhubaneswar office for discovery workshops. We also serve clients fully remotely across Odisha and India."
                : `Yes for Delhi NCR and nearby cities—we arrange onsite sessions when scope benefits from face-to-face workshops. Day-to-day delivery remains from our Bhubaneswar centre.`,
          },
          {
            question: `Is pricing different for ${page.location.name} clients?`,
            answer:
              "Pricing follows project scope and timelines, not pin codes. You receive the same transparent estimates as our pan-India and international clients.",
          },
        ];

  return [
    ...local,
    {
      question: `Looking for all of India, not only ${page.location.name}?`,
      answer: `See our national ${hub.label.toLowerCase()} overview on the India service page—we linked it at the top of this page.`,
    },
    ...config.faqs.slice(0, 3),
  ];
}

export function relatedServicesInLocation(
  hubSlug: ServiceHubSlug,
  locationId: string,
): RelatedService[] {
  const config = getServicePageConfig(hubSlug);
  return config.related.map((item) => {
    const path = item.href?.replace(/^\//, "") ?? "";
    const relatedHub = SERVICE_HUBS.find((h) => path === h.slug);
    const href = relatedHub ? `/${locationPageSlug(relatedHub.slug, locationId)}` : item.href;
    return { ...item, href };
  });
}

export function siblingServicesInLocation(locationId: string): { href: string; title: string }[] {
  return SERVICE_HUBS.map((h) => ({
    href: `/${locationPageSlug(h.slug, locationId)}`,
    title: h.label,
  }));
}

/** Market id on ServiceGlobalTargeting map → location id for page URLs */
export const GLOBAL_TARGET_LOCATION_IDS: Record<string, string> = {
  usa: "usa",
  can: "canada",
  uk: "uk",
  aus: "australia",
  zaf: "south-africa",
  mys: "malaysia",
};

export function marketHrefForService(serviceHubSlug: ServiceHubSlug | undefined, marketKey: string): string {
  const locationId = GLOBAL_TARGET_LOCATION_IDS[marketKey];
  if (serviceHubSlug && locationId) {
    const slug = locationPageSlug(serviceHubSlug, locationId);
    if (REGISTRY.has(slug)) return `/${slug}`;
  }
  const marketQuery: Record<string, string> = {
    usa: "usa",
    can: "canada",
    uk: "uk",
    aus: "australia",
    zaf: "south-africa",
    mys: "malaysia",
    ind: "india",
  };
  return `/contact?market=${marketQuery[marketKey] ?? marketKey}`;
}

export function serviceJsonLd(page: ServiceLocationPage) {
  const hub = getHubMeta(page.hubSlug);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${hub.label} — ${page.location.name}`,
    url: absoluteUrl(`/${page.slug}`),
    description: page.location.localDetail,
    provider: {
      "@type": "Organization",
      name: "Vanurtech Media Pvt. Ltd.",
      url: absoluteUrl("/"),
    },
    areaServed: page.location.areaServed,
  };
}