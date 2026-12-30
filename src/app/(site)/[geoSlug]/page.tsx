import { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationServicePageContent } from "@/components/ServicePage/LocationServicePageContent";
import { OdishaPillarContent } from "@/components/ServicePage/OdishaPillarContent";
import {
  buildLocationMetadata,
  getAllLocationPageSlugs,
  getLocationPageBySlug,
  serviceJsonLd,
} from "@/lib/locationPages";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ geoSlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllLocationPageSlugs().map((geoSlug) => ({ geoSlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { geoSlug } = await params;
  const page = getLocationPageBySlug(geoSlug);
  if (!page) return {};
  if (page.type === "odisha-pillar") {
    const title = "Software Development Company in Odisha";
    const description =
      "Bhubaneswar-based software company serving Odisha with websites, apps, CRM, ERP, SaaS, AI automation, and SEO.";
    return {
      title,
      description,
      alternates: { canonical: `/${page.slug}` },
    };
  }
  return buildLocationMetadata(page);
}

export default async function GeoServicePage({ params }: Props) {
  const { geoSlug } = await params;
  const page = getLocationPageBySlug(geoSlug);
  if (!page) notFound();

  if (page.type === "odisha-pillar") {
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Vanurtech Media Pvt. Ltd. — Odisha",
      url: absoluteUrl(`/${page.slug}`),
      areaServed: "Odisha, India",
    };
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <OdishaPillarContent />
      </>
    );
  }

  const jsonLd = serviceJsonLd(page);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LocationServicePageContent page={page} />
    </>
  );
}