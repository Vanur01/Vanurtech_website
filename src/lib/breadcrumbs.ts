import {
  industryMenu,
  productMegaMenu,
  serviceMegaMenu,
} from "@/data/navigation";
import { getHubMeta, getLocationPageBySlug, ODisha_PILLAR_SLUG } from "@/lib/locationPages";

export type BreadcrumbItem = {
  href?: string;
  label: string;
};

const extraServiceLabels: Record<string, string> = {
  "/ui-ux-design-services-india": "UI/UX Design",
  "/graphic-design-services-india": "Graphic Design",
  "/cyber-security-services-india": "Cyber Security",
};

const labelByPath: Record<string, string> = {
  "/about": "About",
  "/contact": "Contact",
  "/blog": "Blog",
  "/services": "Services",
  "/products": "Products",
  "/work": "Our Work",
  "/projects": "Projects",
  "/privacy-policy": "Privacy Policy",
  "/terms": "Terms",
  "/locations": "Locations",
  "/locations/india": "India",
  [`/${ODisha_PILLAR_SLUG}`]: "Software in Odisha",
};

for (const s of serviceMegaMenu) labelByPath[s.href] = s.label;
for (const i of industryMenu) labelByPath[i.href] = i.label;
for (const p of productMegaMenu) labelByPath[p.href] = p.label;
Object.assign(labelByPath, extraServiceLabels);

const industrySet = new Set(industryMenu.map((i) => i.href));
const serviceSet = new Set([
  ...serviceMegaMenu.map((s) => s.href),
  ...Object.keys(extraServiceLabels),
]);

export function getBreadcrumbs(pathname: string): BreadcrumbItem[] | null {
  if (!pathname || pathname === "/") return null;

  const crumbs: BreadcrumbItem[] = [{ href: "/", label: "Home" }];

  if (pathname.startsWith("/blog/") && pathname.length > 6) {
    const slug = pathname.slice("/blog/".length);
    const title = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    crumbs.push({ href: "/blog", label: "Blog" });
    crumbs.push({ label: title });
    return crumbs;
  }

  const geoPage = getLocationPageBySlug(pathname);
  if (geoPage?.type === "service-location") {
    const hub = getHubMeta(geoPage.hubSlug);
    crumbs.push({ href: "/services", label: "Services" });
    crumbs.push({ href: `/${geoPage.hubSlug}`, label: hub.label });
    crumbs.push({ label: geoPage.location.name });
    return crumbs;
  }
  if (geoPage?.type === "odisha-pillar") {
    crumbs.push({ href: "/locations", label: "Locations" });
    crumbs.push({ href: "/locations/india", label: "India" });
    crumbs.push({ label: "Odisha" });
    return crumbs;
  }

  const label = labelByPath[pathname];
  if (!label) return null;

  if (serviceSet.has(pathname)) {
    crumbs.push({ href: "/services", label: "Services" });
    crumbs.push({ label });
    return crumbs;
  }

  if (industrySet.has(pathname)) {
    crumbs.push({ label });
    return crumbs;
  }

  if (pathname.startsWith("/products/")) {
    crumbs.push({ href: "/products", label: "Products" });
    crumbs.push({ label });
    return crumbs;
  }

  if (pathname === "/services" || pathname === "/products" || pathname === "/blog") {
    crumbs.push({ label });
    return crumbs;
  }

  if (pathname === "/about" || pathname === "/contact" || pathname === "/work" || pathname === "/projects") {
    crumbs.push({ label });
    return crumbs;
  }

  if (pathname === "/privacy-policy" || pathname === "/terms") {
    crumbs.push({ label });
    return crumbs;
  }

  return null;
}