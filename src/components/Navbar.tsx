"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import {
  productMegaHrefs,
  productMegaMenu,
  serviceMegaHrefs,
  serviceMegaMenu,
  type NavMegaItem,
} from "@/data/navigation";
import { isGeoServicePathname } from "@/lib/locationPages";

function isPathActive(pathname: string, href: string, nested?: string[]) {
  if (href === "/") return pathname === "/";
  const paths = [href, ...(nested ?? [])];
  return paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function navLinkClass(active: boolean) {
  return active
    ? "text-purple-400 font-medium"
    : "text-white hover:text-purple-400 font-medium transition-colors duration-200";
}

function MegaDropdown({
  items,
  open,
  footerHref,
  footerLabel,
  secondaryFooterHref,
  secondaryFooterLabel,
  pathname,
  variant,
}: {
  items: NavMegaItem[];
  open: boolean;
  footerHref: string;
  footerLabel: string;
  secondaryFooterHref?: string;
  secondaryFooterLabel?: string;
  pathname: string;
  variant: "services" | "products";
}) {
  const gridClass =
    variant === "products"
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[min(92vw,42rem)] bg-[#0B0011]/98 backdrop-blur-md border border-purple-900/30 rounded-2xl shadow-xl overflow-hidden p-3 sm:p-4"
        >
          {variant === "products" && (
            <p className="text-xs sm:text-sm text-gray-400 px-2 pb-3 border-b border-white/5 mb-3">
              Ready-made software for solar, finance, WhatsApp support &amp; field teams.
            </p>
          )}
          <div className={`grid ${gridClass} gap-1`}>
            {items.map((item, i) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link
                    href={item.href}
                    className={`flex gap-3 rounded-xl p-3 transition-colors ${
                      active
                        ? "bg-purple-900/30 text-purple-300"
                        : "hover:bg-purple-900/20 text-white"
                    }`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-tight">{item.label}</span>
                      <span className="block text-xs text-gray-400 mt-0.5 leading-snug">{item.description}</span>
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 border-t border-white/5 pt-2 space-y-1">
            <Link
              href={footerHref}
              className="flex items-center justify-center gap-1 text-sm font-medium text-purple-300 hover:text-white py-2"
            >
              {footerLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {secondaryFooterHref && secondaryFooterLabel && (
              <Link
                href={secondaryFooterHref}
                className="flex items-center justify-center gap-1 text-sm font-medium text-purple-400/90 hover:text-white py-2"
              >
                {secondaryFooterLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const productsDropdownRef = useRef<HTMLDivElement>(null);

  const servicesActive =
    isPathActive(pathname, "/services", [
      ...serviceMegaHrefs,
      "/ui-ux-design-services-india",
      "/graphic-design-services-india",
      "/cyber-security-services-india",
    ]) || isGeoServicePathname(pathname);
  const productsActive = isPathActive(pathname, "/products", productMegaHrefs);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (productsDropdownRef.current && !productsDropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const headerShell = scrolled
    ? "bg-[#0B0011]/95 backdrop-blur-md shadow-lg border-b border-white/5"
    : "bg-[#0B0011]/40 backdrop-blur-sm";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed z-[2999] top-0 left-0 right-0 transition-all duration-300 ${headerShell}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-16" : "h-[72px]"
          }`}
        >
          <div className="shrink-0">
            <Link
              href="/"
              className="block rounded-md transition-transform duration-200 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2"
            >
              <Image
                src="/images/logo-1.png"
                alt="Vanurtech Media"
                width={112}
                height={112}
                priority
                className={`cursor-pointer object-contain w-auto transition-all duration-300 ${
                  scrolled ? "h-9" : "h-11"
                }`}
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-5 xl:gap-6 absolute left-1/2 transform -translate-x-1/2">
            <Link href="/" className={navLinkClass(isPathActive(pathname, "/"))}>
              Home
            </Link>
            <Link href="/about" className={navLinkClass(isPathActive(pathname, "/about"))}>
              About
            </Link>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <Link href="/services" className={navLinkClass(servicesActive)}>
                Services
              </Link>
              <MegaDropdown
                items={serviceMegaMenu}
                open={servicesOpen}
                footerHref="/services"
                footerLabel="View all services"
                secondaryFooterHref="/locations"
                secondaryFooterLabel="Locations we serve"
                pathname={pathname}
                variant="services"
              />
            </div>

            <div
              ref={productsDropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link href="/products" className={navLinkClass(productsActive)}>
                Products
              </Link>
              <MegaDropdown
                items={productMegaMenu}
                open={productsOpen}
                footerHref="/products"
                footerLabel="View all products"
                pathname={pathname}
                variant="products"
              />
            </div>

            <Link href="/blog" className={navLinkClass(isPathActive(pathname, "/blog"))}>
              Blog
            </Link>
            <Link href="/contact" className={navLinkClass(isPathActive(pathname, "/contact"))}>
              Contact Us
            </Link>
          </div>

          <div className="hidden lg:flex items-center shrink-0">
            <Link href="/contact">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-linear-to-r from-purple-600 to-purple-500 text-white px-5 py-2.5 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/30 transition-shadow duration-200 flex items-center space-x-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-300 focus-visible:outline-offset-2"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[3000] flex flex-col bg-[#0B0011] lg:hidden"
            style={{ paddingTop: scrolled ? "4rem" : "4.5rem" }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3">
              <div className="mx-auto max-w-lg space-y-1">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 text-base ${navLinkClass(isPathActive(pathname, "/"))}`}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 text-base ${navLinkClass(isPathActive(pathname, "/about"))}`}
                >
                  About
                </Link>

                <MobileAccordion
                  label="Services"
                  open={mobileServicesOpen}
                  setOpen={setMobileServicesOpen}
                  active={servicesActive}
                  items={serviceMegaMenu}
                  onNavigate={() => setIsOpen(false)}
                  pathname={pathname}
                />
                <MobileAccordion
                  label="Products"
                  open={mobileProductsOpen}
                  setOpen={setMobileProductsOpen}
                  active={productsActive}
                  items={productMegaMenu}
                  onNavigate={() => setIsOpen(false)}
                  pathname={pathname}
                  intro="Software products for solar, finance, WhatsApp & field ops."
                />

                <Link
                  href="/locations"
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 text-base ${navLinkClass(isPathActive(pathname, "/locations", ["/locations/india"]))}`}
                >
                  Locations
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 text-base ${navLinkClass(isPathActive(pathname, "/blog"))}`}
                >
                  Blog
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 text-base ${navLinkClass(isPathActive(pathname, "/contact"))}`}
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="shrink-0 border-t border-purple-900/30 bg-[#0B0011]/95 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link href="/contact" className="mx-auto block max-w-lg">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-purple-500 text-base font-semibold text-white"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

function MobileAccordion({
  label,
  open,
  setOpen,
  active,
  items,
  onNavigate,
  pathname,
  intro,
}: {
  label: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  active: boolean;
  items: NavMegaItem[];
  onNavigate: () => void;
  pathname: string;
  intro?: string;
}) {
  return (
    <div className="border-b border-purple-900/20 pb-1">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex min-h-12 w-full items-center justify-between rounded-xl px-3 py-2 text-base ${navLinkClass(active)}`}
      >
        {label}
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pl-1 space-y-1"
          >
            {intro && <p className="text-xs text-gray-500 px-2 py-1">{intro}</p>}
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`block min-h-11 rounded-lg px-3 py-2.5 text-sm ${
                  pathname === item.href ? "text-purple-400" : "text-gray-300 hover:text-white"
                }`}
              >
                <span className="font-medium">{item.label}</span>
                <span className="block text-xs text-gray-500">{item.description}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Navbar;