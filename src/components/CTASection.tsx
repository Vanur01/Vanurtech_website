"use client";

import React, { useState } from "react";
import {
  Phone,
  CheckCircle,
  XCircle,
  Sparkles,
  ArrowRight,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ctaApi } from "@/api";
import { motion, AnimatePresence } from "framer-motion";
import { getCountryByLabel } from "@/constants/countries";
import { CountryCodeSelect } from "@/components/CountryCodeSelect";

type CTASectionProps = {
  headline?: string;
  subline?: string;
  preselectedService?: string;
};

export default function CTASection({
  headline = "Ready for a free consultation?",
  subline = "Tell us your name and number—we'll call back with next steps for your web, CRM, or AI project.",
  preselectedService,
}: CTASectionProps = {}) {
  const router = useRouter();
  const [countryLabel, setCountryLabel] = useState("IN");
  const selectedCountry = getCountryByLabel(countryLabel);
  const [mobile, setMobile] = useState("");

  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showNotification("error", "Please enter your name");
      return;
    }

    const fullMobile = `${selectedCountry.code}${mobile}`;
    const cleanMobile = fullMobile.replace(/[\s\-()]/g, "");
    if (!/^\+?[0-9]{7,15}$/.test(cleanMobile)) {
      showNotification("error", "Please enter a valid mobile number");
      return;
    }

    setIsSubmitting(true);

    try {
      // ✅ Web3Forms — send email notification
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "c523f882-5e4e-4327-ade4-29b6b02162bf",
          subject: "New CTA Section Consultation Request",
          name: name.trim(),
          phone: cleanMobile,
          message: `CTA Section submission\nName: ${name.trim()}\nPhone: ${cleanMobile}`,
        }),
      });

      // ✅ Save to backend
      const response = await ctaApi.submitCTA({
        mobile: cleanMobile,
        message: name.trim(), // Sending name in the message field
      });

      if (response.success) {
        setMobile("");
        setName("");
        const thanksUrl = preselectedService
          ? `/thank-you?service=${encodeURIComponent(preselectedService)}`
          : "/thank-you";
        router.push(thanksUrl);
      }
    } catch (error: any) {
      console.error("CTA submission error:", error);
      showNotification("error", error.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="consultation" className="relative mt-0 mb-6 w-full bg-[#0B0011] px-4 pt-8 md:pt-10 pb-10 sm:pb-14 md:pb-20">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-1/4 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-4 right-4 z-[3999]"
          >
            <div
              className={`flex items-center gap-3 rounded-2xl px-6 py-4 shadow-2xl backdrop-blur-xl border border-purple-500/20 ${notification.type === "success"
                ? "bg-purple-500/10 border-purple-500/20 text-purple-200"
                : "bg-red-500/10 border-red-500/20 text-red-400"
                }`}
            >
              {notification.type === "success" ? (
                <CheckCircle className="w-6 h-6" />
              ) : (
                <XCircle className="w-6 h-6" />
              )}
              <p className="text-sm font-medium pr-4">{notification.message}</p>
              <button
                onClick={() => setNotification(null)}
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Content Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-5 sm:mb-6 tracking-wider">
              <Sparkles className="w-3 h-3" />
              Upgrade Your Business
            </div>

            <h2 className="type-h2 text-white leading-tight mb-4 sm:mb-6 max-w-xl">
              {headline}
            </h2>

            <p className="text-body-muted text-base sm:text-lg max-w-xl leading-relaxed prose-width">
              {subline}
            </p>
          </motion.div>

          {/* Form Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Form Glow */}
            <div className="absolute inset-0 bg-purple-500/10 blur-3xl -z-10" />

            <div className="rounded-2xl sm:rounded-3xl border border-purple-500/20 bg-purple-950/30 backdrop-blur-md p-5 sm:p-8 md:p-10 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Name Input */}
                <div className="relative group">
                  <div className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-purple-400 group-focus-within:text-pink-400 transition-colors">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-purple-900/20 border border-purple-500/20 rounded-xl sm:rounded-2xl py-3.5 sm:py-4 pl-12 sm:pl-14 pr-4 sm:pr-5 text-white text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder:text-gray-500"
                  />
                </div>

                {/* Mobile Number Input */}
                <div className="flex gap-2 sm:gap-3">
                  <CountryCodeSelect value={countryLabel} onChange={setCountryLabel} variant="section" />
                  <div className="relative group flex-1">
                    <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-purple-400 group-focus-within:text-pink-400 transition-colors">
                      <Phone size={18} />
                    </div>
                    <input
                      type="tel"
                      placeholder="Mobile Number"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                      className="w-full bg-purple-900/20 border border-purple-500/20 rounded-xl sm:rounded-2xl py-3.5 sm:py-4 pl-10 sm:pl-12 pr-4 sm:pr-5 text-white text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all placeholder:text-gray-500"
                    />
                  </div>
                </div>

                <div className="flex justify-center pt-2 sm:pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-12 py-3.5 sm:py-4 bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl sm:rounded-2xl text-white font-extrabold text-sm sm:text-lg transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:scale-95"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span className="tracking-wide">Request Free Consultation</span>
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </div>
                <p className="text-center text-sm text-gray-400 pt-1">
                  {preselectedService ? (
                    <>
                      <a
                        href={`/contact?service=${encodeURIComponent(preselectedService)}`}
                        className="font-semibold text-purple-300 hover:text-white hover:underline"
                      >
                        Send a detailed brief
                      </a>
                      <span className="mx-2 text-gray-600">·</span>
                    </>
                  ) : null}
                  Prefer WhatsApp?{" "}
                  <a
                    href={getWhatsAppUrl("Hi Vanurtech — I'd like a quick consultation.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#25D366] hover:underline"
                  >
                    Chat with us
                  </a>
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
