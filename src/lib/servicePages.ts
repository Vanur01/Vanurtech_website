export type RelatedService = { href: string; title: string; description: string };

export type ServicePageConfig = {
  slug: string;
  serviceLabel: string;
  ctaTitle: string;
  related: RelatedService[];
  faqs: { question: string; answer: string }[];
};

const defaultFaqs = (service: string): ServicePageConfig["faqs"] => [
  {
    question: `How long does a typical ${service} project take?`,
    answer:
      "Most projects run 4–12 weeks depending on scope, integrations, and approvals. We share a timeline after a short discovery call.",
  },
  {
    question: "Do you work with clients outside India?",
    answer:
      "Yes. We deliver remotely for the US, UK, Canada, Australia, South Africa, Malaysia, and other regions—with IST-friendly overlap for calls. See our location pages for India cities and international markets.",
  },
  {
    question: "Do you serve Bhubaneswar, Delhi NCR, Noida, and Gurgaon?",
    answer:
      "Yes—we are headquartered in Bhubaneswar and support Delhi NCR with onsite meetings when needed. Browse city-specific service pages from our locations directory.",
  },
  {
    question: "What do you need from us to get started?",
    answer:
      "A clear goal, point of contact, branding assets if available, and access to any systems we should integrate with. We handle the rest in phases.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Fixed-scope milestones or monthly retainers for ongoing work. You get a written estimate before development starts.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes—hosting guidance, fixes, monitoring, and feature iterations are available on support plans tailored to your stack.",
  },
];

export const SERVICE_PAGE_CONFIG: Record<string, ServicePageConfig> = {
  "website-development-company-india": {
    slug: "website-development-company-india",
    serviceLabel: "Website Development",
    ctaTitle: "Get a Website Quote",
    related: [
      {
        href: "/seo-services-india",
        title: "SEO Services",
        description: "Rank for buyer keywords and turn traffic into leads.",
      },
      {
        href: "/crm-development-company-india",
        title: "CRM Development",
        description: "Capture and follow up on every form submission.",
      },
      {
        href: "/ai-business-automation-india",
        title: "AI Automation",
        description: "Automate repetitive workflows after your site launches.",
      },
    ],
    faqs: defaultFaqs("website"),
  },
  "crm-development-company-india": {
    slug: "crm-development-company-india",
    serviceLabel: "CRM Development",
    ctaTitle: "Get a CRM Quote",
    related: [
      { href: "/website-development-company-india", title: "Website Development", description: "Feed leads into your CRM automatically." },
      { href: "/ai-business-automation-india", title: "AI Automation", description: "Score, route, and nurture leads with AI." },
      { href: "/saas-development-company-india", title: "Custom Software & SaaS", description: "Extend CRM into a full operations platform." },
    ],
    faqs: defaultFaqs("CRM"),
  },
  "mobile-app-development-company-india": {
    slug: "mobile-app-development-company-india",
    serviceLabel: "Mobile App Development",
    ctaTitle: "Get an App Quote",
    related: [
      { href: "/ui-ux-design-services-india", title: "UI/UX Design", description: "Prototype flows before build." },
      { href: "/saas-development-company-india", title: "Custom Software & SaaS", description: "Shared APIs for web and mobile." },
      { href: "/ai-business-automation-india", title: "AI Automation", description: "In-app assistants and automation." },
    ],
    faqs: defaultFaqs("mobile app"),
  },
  "seo-services-india": {
    slug: "seo-services-india",
    serviceLabel: "SEO Services",
    ctaTitle: "Get an SEO Plan",
    related: [
      { href: "/website-development-company-india", title: "Website Development", description: "Technical SEO baked into the build." },
      { href: "/crm-development-company-india", title: "CRM Development", description: "Track organic leads end to end." },
      { href: "/ai-business-automation-india", title: "AI Automation", description: "Automate reporting and content workflows." },
    ],
    faqs: defaultFaqs("SEO"),
  },
  "saas-development-company-india": {
    slug: "saas-development-company-india",
    serviceLabel: "Custom Software & SaaS",
    ctaTitle: "Get a Software Quote",
    related: [
      { href: "/crm-erp-development-company-india", title: "ERP Development", description: "Unify ops and product data." },
      { href: "/mobile-app-development-company-india", title: "Mobile Apps", description: "Companion apps for your users." },
      { href: "/ai-business-automation-india", title: "AI Automation", description: "Intelligent features inside your product." },
    ],
    faqs: defaultFaqs("SaaS"),
  },
  "crm-erp-development-company-india": {
    slug: "crm-erp-development-company-india",
    serviceLabel: "ERP Development",
    ctaTitle: "Get an ERP Quote",
    related: [
      { href: "/crm-development-company-india", title: "CRM Development", description: "Sales pipeline alongside ERP." },
      { href: "/saas-development-company-india", title: "Custom Software", description: "Custom modules and portals." },
      { href: "/ai-business-automation-india", title: "AI Automation", description: "Automate finance and ops tasks." },
    ],
    faqs: defaultFaqs("ERP"),
  },
  "ai-business-automation-india": {
    slug: "ai-business-automation-india",
    serviceLabel: "AI Automation",
    ctaTitle: "Get an AI Automation Quote",
    related: [
      { href: "/crm-development-company-india", title: "CRM Development", description: "AI-assisted follow-ups and routing." },
      { href: "/website-development-company-india", title: "Website Development", description: "Embed chatbots and lead capture." },
      { href: "/products/whatsapp-ai-chatbot", title: "WhatsApp AI Chatbot", description: "Productized WhatsApp automation." },
    ],
    faqs: defaultFaqs("AI automation"),
  },
};

export function getServicePageConfig(slug: string): ServicePageConfig {
  return (
    SERVICE_PAGE_CONFIG[slug] ?? {
      slug,
      serviceLabel: "Software & Digital",
      ctaTitle: "Request Free Consultation",
      related: [
        { href: "/website-development-company-india", title: "Website Development", description: "High-converting marketing sites." },
        { href: "/crm-development-company-india", title: "CRM Development", description: "Manage leads and customers." },
        { href: "/ai-business-automation-india", title: "AI Automation", description: "Reduce manual work with AI." },
      ],
      faqs: defaultFaqs("project"),
    }
  );
}