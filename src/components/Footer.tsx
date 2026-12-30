import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import TechBehemothsVerification from "@/components/TechBehemothsVerification";
import FooterLocations from "@/components/FooterLocations";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="w-full py-12 px-4 sm:px-6 md:px-8 border-t border-purple-900/10"
      style={{ backgroundColor: "#0B0011" }}
    >
      <div
        className="max-w-7xl mx-auto rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden relative"
        style={{
          background: "linear-gradient(135deg, #6B21A8 0%, #4C1D95 100%)",
        }}
      >
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8 mb-10 sm:mb-12 relative z-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo-1.png"
                alt="Vanur Logo"
                width={50}
                height={50}
                className="brightness-0 invert"
              />
              <div>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  Vanurtech Media Pvt. Ltd.
                </h3>
                <p className="text-purple-100 text-sm font-medium tracking-wider uppercase">
                  Designing Digital Legacies
                </p>
              </div>
            </Link>
          </div>
          <div className="max-w-md">
            <p className="text-purple-100 text-base leading-relaxed opacity-90">
              Specializing in premium Website Development, Custom CRM, SaaS Solutions,
              and AI-driven Business Automation to scale your enterprise globally.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mb-12"></div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 relative z-10">
          {/* Contact Information Section */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-bold">Contact Us</h3>

            <div className="space-y-4">


              <div className="flex items-center gap-3 group">
                <Phone size={20} className="text-purple-300 shrink-0 group-hover:text-white transition-colors" />
                <a href="tel:+917077004890" className="text-purple-100 text-sm hover:text-white transition-colors">
                  +91-7077004890
                </a>
              </div>

              <div className="flex items-center gap-3 group">
                <Mail size={20} className="text-purple-300 shrink-0 group-hover:text-white transition-colors" />
                <a href="mailto:info@vanurmedia.com" className="text-purple-100 text-sm hover:text-white transition-colors">
                  info@vanurmedia.com
                </a>
              </div>

              <div className="flex items-start gap-3 group">
                <MapPin size={20} className="text-purple-300 shrink-0 mt-0.5 group-hover:text-white transition-colors" />
                <p className="text-purple-100 text-sm leading-relaxed">
                  Plot No. 376, Cuttack Road, Jharapada,
                  <br />
                  Bhubaneswar, Odisha 751006, India
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61551081436589", label: "Facebook" },
                { icon: Instagram, href: "https://www.instagram.com/vanur_media?igsh=M2JjYmF3YWNianVh", label: "Instagram" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/vanurmedia/", label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vanurtech on ${social.label}`}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white hover:text-purple-700 transition-all duration-300"
                >
                  <social.icon size={20} aria-hidden />
                </a>
              ))}
            </div>
            <TechBehemothsVerification />
          </div>

          {/* Company Section */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-bold">Company</h3>
            <ul className="space-y-4">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Services", href: "/services" },
                { name: "Portfolio", href: "/work" },
                { name: "Contact Us", href: "/contact" },
                { name: "Locations", href: "/locations" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-purple-100 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-300 group-hover:bg-white transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-white text-lg font-bold">Services</h3>
            <ul className="space-y-4">
              {[
                { name: "Website Development", href: "/website-development-company-india" },
                { name: "Mobile Apps", href: "/mobile-app-development-company-india" },
                { name: "CRM & ERP", href: "/crm-erp-development-company-india" },
                { name: "Custom Software & SaaS", href: "/saas-development-company-india" },
                { name: "SEO Services", href: "/seo-services-india" },
                { name: "AI Automation", href: "/ai-business-automation-india" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-purple-100 hover:text-white text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-300 group-hover:bg-white transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <FooterLocations />
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
          <p className="text-purple-100 text-xs">
            &copy; {currentYear} Vanurtech Media Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-purple-100">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}