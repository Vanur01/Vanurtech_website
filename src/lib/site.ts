/** Canonical production origin (www). Use for sitemaps, redirects, and absolute URLs. */
export const SITE_URL = 'https://www.vanurmedia.com';

/** Indexable static routes (no trailing slash). Geo spokes added in sitemap.ts. Blog slugs there too. */
export const INDEXABLE_ROUTES: string[] = [
  '',
  '/about',
  '/services',
  '/work',
  '/contact',
  '/blog',
  '/products',
  '/privacy-policy',
  '/terms',
  '/website-development-company-india',
  '/mobile-app-development-company-india',
  '/saas-development-company-india',
  '/crm-erp-development-company-india',
  '/crm-development-company-india',
  '/ai-business-automation-india',
  '/seo-services-india',
  '/ui-ux-design-services-india',
  '/graphic-design-services-india',
  '/cyber-security-services-india',
  '/healthcare-clinic-solutions-india',
  '/education-institute-solutions-india',
  '/travel-hospitality-solutions-india',
  '/solar-renewable-solutions-india',
  '/small-medium-business-solutions-india',
  '/real-estate-solutions-india',
  '/products/whatsapp-ai-chatbot',
  '/products/finance-management-software',
  '/products/hrms-field-tracking-software',
  '/products/solar-management-software',
  '/locations',
  '/locations/india',
];

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return SITE_URL;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}