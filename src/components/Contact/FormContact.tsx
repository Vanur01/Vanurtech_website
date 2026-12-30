"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CountryCodeSelect } from "@/components/CountryCodeSelect";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getCountryByLabel } from "@/constants/countries";
import { serviceMegaMenu } from "@/data/navigation";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { FormSelect } from "@/components/ui/form-select";
import { ContactInfoCards, ContactSidebar } from "@/components/Contact/ContactInfoCards";

const WEB3FORMS_KEY = "c523f882-5e4e-4327-ade4-29b6b02162bf";

const TIMELINE_OPTIONS = [
  { value: "", label: "Not sure yet" },
  { value: "asap", label: "ASAP / urgent" },
  { value: "1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1 – 3 months" },
  { value: "3-plus", label: "3+ months / flexible" },
];

const SERVICE_OPTIONS = [
  ...serviceMegaMenu.map((s) => ({ value: s.label, label: s.label })),
  { value: "Other", label: "Other / not sure yet" },
];

const MARKET_TO_COUNTRY: Record<string, string> = {
  india: "IN",
  bhubaneswar: "IN",
  "delhi-ncr": "IN",
  noida: "IN",
  gurgaon: "IN",
  usa: "US",
  uk: "GB",
  canada: "CA",
  australia: "AU",
  "south-africa": "ZA",
  malaysia: "MY",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-2 text-sm text-red-300">
      <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{message}</span>
    </p>
  );
}

function FieldLabel({
  htmlFor,
  children,
  optional,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-400"
    >
      {children}
      {optional ? (
        <span className="ml-1.5 font-normal normal-case tracking-normal text-gray-500">(optional)</span>
      ) : (
        <span className="ml-0.5 text-purple-400" aria-hidden>
          *
        </span>
      )}
    </label>
  );
}

function fieldClass(errors: Record<string, string>, field: string, extra?: string) {
  return cn(
    "w-full rounded-xl border bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-gray-500",
    "transition-[border-color,box-shadow,background-color] focus:outline-none focus:ring-2 focus:ring-purple-500/35 focus:border-purple-500/45",
    errors[field] ? "border-red-400/70" : "border-white/10 hover:border-white/20",
    extra,
  );
}

export default function FormContact() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const serviceFromQuery = searchParams.get("service") ?? "";
  const marketFromQuery = searchParams.get("market") ?? "";
  const initialCountry = MARKET_TO_COUNTRY[marketFromQuery.toLowerCase()] ?? "IN";
  const [countryLabel, setCountryLabel] = useState(initialCountry);
  const selectedCountry = getCountryByLabel(countryLabel);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: serviceFromQuery,
    company: "",
    timeline: "",
    message: "",
    consent: false,
    botcheck: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  React.useEffect(() => {
    if (serviceFromQuery) {
      setFormData((prev) => ({ ...prev, service: serviceFromQuery }));
    }
  }, [serviceFromQuery]);

  React.useEffect(() => {
    const mapped = MARKET_TO_COUNTRY[marketFromQuery.toLowerCase()];
    if (mapped) setCountryLabel(mapped);
  }, [marketFromQuery]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Please enter your name.";
    if (!formData.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, "");
    if (!cleanPhone) {
      next.phone = "Please enter your phone number.";
    } else if (!/^[0-9]{7,12}$/.test(cleanPhone)) {
      next.phone = "Enter the number without the country code (7–12 digits).";
    }
    if (!formData.service) next.service = "Please choose a service.";
    if (!formData.message.trim()) next.message = "Please tell us a little about your project.";
    if (!formData.consent) next.consent = "Please agree to our privacy policy before submitting.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;
    if (!validate()) return;

    const fullPhone = `${selectedCountry.code}${formData.phone.replace(/[\s\-()]/g, "")}`;
    const timelineLabel =
      TIMELINE_OPTIONS.find((t) => t.value === formData.timeline)?.label ?? "Not sure yet";

    setIsSubmitting(true);

    try {
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: "New contact form — Vanurtech",
        from_name: "Vanurtech Website",
        name: formData.name.trim(),
        email: formData.email.trim(),
        replyto: formData.email.trim(),
        phone: fullPhone,
        country_code: selectedCountry.code,
        country: selectedCountry.label,
        service: formData.service,
        company: formData.company.trim() || "Not provided",
        timeline: timelineLabel,
        message: formData.message.trim(),
        privacy_consent: "Yes",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || "Submission failed");
      }

      if (typeof window !== "undefined") {
        sessionStorage.setItem("vanur-contact-thanks", "1");
      }
      router.push("/thank-you");
    } catch (err) {
      console.error(err);
      showNotification(
        "error",
        "We could not send your request right now. Please try again or message us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="px-4 pb-16 pt-2 sm:px-6 md:px-8"
      style={{ backgroundColor: "#0A0012" }}
      aria-labelledby="contact-form-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,320px)] lg:items-start lg:gap-12 xl:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-white/[0.09] bg-[#0c0014]/50 p-6 sm:p-8 md:p-9"
        >
          <div className="mb-8 border-b border-white/[0.06] pb-6 sm:mb-9">
            <h2
              id="contact-form-heading"
              className="text-xl font-bold text-white sm:text-2xl"
            >
              Request a free consultation
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500">
              Fields marked with <span className="text-purple-400">*</span> are required.
            </p>
          </div>

          <AnimatePresence>
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
                  notification.type === "success"
                    ? "bg-green-500/10 border-green-500/20 text-green-400"
                    : "bg-red-500/10 border-red-500/20 text-red-300"
                }`}
              >
                {notification.type === "success" ? (
                  <CheckCircle className="w-5 h-5 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 shrink-0" />
                )}
                <p className="text-sm font-medium">{notification.message}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <input
              type="text"
              name="botcheck"
              value={formData.botcheck}
              onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
            />

            <div className="space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300/80">
                Your details
              </p>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
                <div>
                  <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Priya Sharma"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                    }}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass(errors, "name")}
                  />
                  <FieldError id="contact-name-error" message={errors.name} />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    enterKeyHint="next"
                    spellCheck={false}
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors((p) => ({ ...p, email: "" }));
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass(errors, "email")}
                  />
                  <FieldError id="contact-email-error" message={errors.email} />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="contact-phone">Phone</FieldLabel>
                <div className="flex gap-2 sm:gap-3">
                  <CountryCodeSelect
                    value={countryLabel}
                    onChange={setCountryLabel}
                    variant="section"
                    autoDetectCountry={!marketFromQuery}
                  />
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    enterKeyHint="next"
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
                    }}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={fieldClass(errors, "phone", "flex-1 min-h-[52px]")}
                  />
                </div>
                <FieldError id="contact-phone-error" message={errors.phone} />
              </div>
            </div>

            <div className="space-y-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-300/80">
                Project
              </p>

              <div>
                <FieldLabel htmlFor="contact-service">Service</FieldLabel>
                <FormSelect
                  id="contact-service"
                  value={formData.service}
                  placeholder="Select a service"
                  options={SERVICE_OPTIONS}
                  hasError={!!errors.service}
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? "contact-service-error" : undefined}
                  onChange={(service) => {
                    setFormData({ ...formData, service });
                    if (errors.service) setErrors((p) => ({ ...p, service: "" }));
                  }}
                />
                <FieldError id="contact-service-error" message={errors.service} />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
                <div>
                  <FieldLabel htmlFor="contact-company" optional>
                    Company / brand
                  </FieldLabel>
                  <input
                    id="contact-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    enterKeyHint="next"
                    placeholder="Your business name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className={fieldClass(errors, "company")}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-timeline" optional>
                    When do you want to start?
                  </FieldLabel>
                  <FormSelect
                    id="contact-timeline"
                    value={formData.timeline}
                    options={TIMELINE_OPTIONS}
                    onChange={(timeline) => setFormData({ ...formData, timeline })}
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <textarea
                  id="contact-message"
                  name="message"
                  autoComplete="off"
                  enterKeyHint="done"
                  placeholder="Tell us about goals, timeline, or anything we should know…"
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors((p) => ({ ...p, message: "" }));
                  }}
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={fieldClass(errors, "message", "min-h-[140px] resize-y")}
                />
                <FieldError id="contact-message-error" message={errors.message} />
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => {
                    setFormData({ ...formData, consent: e.target.checked });
                    if (errors.consent) setErrors((p) => ({ ...p, consent: "" }));
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-transparent text-purple-500 focus:ring-purple-500/40"
                />
                <span className="text-sm leading-relaxed text-gray-400">
                  I agree that Vanurtech may contact me about this request and process my details as described in
                  the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-medium text-purple-300 underline-offset-2 hover:text-white hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <FieldError id="contact-consent-error" message={errors.consent} />
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                className="w-full justify-center gap-2 py-4 text-base sm:w-auto sm:min-w-[280px]"
              >
                {!isSubmitting && (
                  <>
                    Request Free Consultation
                    <Send size={18} className="shrink-0" aria-hidden />
                  </>
                )}
                {isSubmitting && "Sending request…"}
              </Button>

              <div className="mt-5 space-y-3">
                <p className="text-xs leading-relaxed text-gray-500">
                  Everything you enter above (name, email, phone with country code, service, company,
                  timeline, and message) is sent in one submission to our team inbox.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                  <div className="flex items-center gap-2 text-sm text-emerald-400/90">
                    <Check size={16} aria-hidden />
                    <span>We usually reply within one business day</span>
                  </div>
                  <a
                    href={getWhatsAppUrl("Hi! I’d like to discuss a project with Vanurtech.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#25D366] underline-offset-2 hover:text-[#20bd5a] hover:underline"
                  >
                    Or chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </form>
        </motion.div>

        <aside className="hidden lg:block lg:sticky lg:top-24">
          <ContactSidebar />
        </aside>

        <div className="lg:hidden">
          <ContactInfoCards />
        </div>
      </div>
    </section>
  );
}