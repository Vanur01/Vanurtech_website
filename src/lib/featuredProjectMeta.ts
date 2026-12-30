export type FeaturedProjectMeta = {
  industry: string;
  services: string[];
  result: string;
};

const byTitle: Record<string, FeaturedProjectMeta> = {
  rentongo: {
    industry: "Mobility & rentals",
    services: ["Web development", "UX design"],
    result: "Streamlined online bookings and stronger rental inquiries.",
  },
  "saurashakti": {
    industry: "Renewable energy",
    services: ["Brand profile", "Web presence"],
    result: "Clearer service story for solar clients and partners.",
  },
};

const defaultMeta: FeaturedProjectMeta = {
  industry: "Business services",
  services: ["Web & software"],
  result: "A digital experience built to support leads and growth.",
};

export function getFeaturedProjectMeta(title: string): FeaturedProjectMeta {
  const normalized = title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const [key, meta] of Object.entries(byTitle)) {
    if (normalized.includes(key)) return meta;
  }
  return defaultMeta;
}