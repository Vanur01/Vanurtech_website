import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Smartphone,
  Layers,
  Building2,
  Bot,
  Search,
  Code2,
  Briefcase,
  Sun,
  GraduationCap,
  Activity,
  MapPin,
  MessageSquare,
  Wallet,
  Users,
} from "lucide-react";

export type NavMegaItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

/** Seven core services (UI-06) */
export const serviceMegaMenu: NavMegaItem[] = [
  {
    href: "/website-development-company-india",
    label: "Website Development",
    description: "Fast, SEO-ready sites built to generate leads.",
    icon: Globe,
  },
  {
    href: "/mobile-app-development-company-india",
    label: "Mobile App Development",
    description: "iOS, Android & cross-platform apps that scale.",
    icon: Smartphone,
  },
  {
    href: "/crm-development-company-india",
    label: "CRM Development",
    description: "Pipelines and follow-ups tailored to your sales team.",
    icon: Layers,
  },
  {
    href: "/crm-erp-development-company-india",
    label: "ERP Development",
    description: "Finance, inventory & ops in one connected system.",
    icon: Building2,
  },
  {
    href: "/ai-business-automation-india",
    label: "AI Automation",
    description: "Bots and workflows that cut repetitive work.",
    icon: Bot,
  },
  {
    href: "/seo-services-india",
    label: "SEO Services",
    description: "Rank for buyer keywords and convert traffic.",
    icon: Search,
  },
  {
    href: "/saas-development-company-india",
    label: "Custom Software & SaaS",
    description: "Portals and platforms shaped around your process.",
    icon: Code2,
  },
];

export const industryMenu: NavMegaItem[] = [
  {
    href: "/small-medium-business-solutions-india",
    label: "Small & Medium Business",
    description: "ERP, billing & growth tools for SMEs.",
    icon: Briefcase,
  },
  {
    href: "/real-estate-solutions-india",
    label: "Real Estate",
    description: "Lead tracking and agent performance dashboards.",
    icon: Building2,
  },
  {
    href: "/solar-renewable-solutions-india",
    label: "Solar & Renewable",
    description: "Install tracking and field reporting for installers.",
    icon: Sun,
  },
  {
    href: "/education-institute-solutions-india",
    label: "Education & Institutes",
    description: "Enrollment, fees & learning portals.",
    icon: GraduationCap,
  },
  {
    href: "/healthcare-clinic-solutions-india",
    label: "Healthcare & Clinics",
    description: "Scheduling and patient follow-up systems.",
    icon: Activity,
  },
  {
    href: "/travel-hospitality-solutions-india",
    label: "Travel & Hospitality",
    description: "Bookings and itinerary management online.",
    icon: MapPin,
  },
];

export const productMegaMenu: NavMegaItem[] = [
  {
    href: "/products/solar-management-software",
    label: "Solar Management Software",
    description: "Monitor plants, loans & field teams in one dashboard.",
    icon: Sun,
  },
  {
    href: "/products/finance-management-software",
    label: "Finance Management Software",
    description: "GST billing, ledgers & cash flow visibility.",
    icon: Wallet,
  },
  {
    href: "/products/whatsapp-ai-chatbot",
    label: "WhatsApp AI Chatbot",
    description: "24/7 automated replies and lead capture on WhatsApp.",
    icon: MessageSquare,
  },
  {
    href: "/products/hrms-field-tracking-software",
    label: "HRMS & Field Tracking",
    description: "Attendance, live maps & expenses for field staff.",
    icon: Users,
  },
];

export const serviceMegaHrefs = serviceMegaMenu.map((s) => s.href);
export const industryHrefs = industryMenu.map((i) => i.href);
export const productMegaHrefs = productMegaMenu.map((p) => p.href);