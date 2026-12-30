"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const cardClass =
  "group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0014]/60 p-5 transition duration-300 hover:border-white/[0.14] hover:bg-[#100018]/80";

const contactLinkClass =
  "inline-flex items-center py-0.5 text-sm leading-snug transition hover:text-white";

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-purple-500/20 bg-purple-500/10 text-purple-300">
      {children}
    </div>
  );
}

function PhoneCard({ compact }: { compact?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cardClass}
    >
      <IconBadge>
        <Phone className="h-4 w-4" aria-hidden />
      </IconBadge>
      <h3 className="text-sm font-semibold text-white">Phone</h3>
      {!compact && (
        <p className="mt-1 text-xs leading-snug text-gray-500">Mon–Sat, 10 AM – 7 PM IST</p>
      )}
      <div className="mt-2 flex flex-col gap-0.5">
        <a href="tel:+917978874959" className={`${contactLinkClass} font-medium text-purple-200`}>
          +91 79788 74959
        </a>
        <a href="tel:+917077004890" className={`${contactLinkClass} font-medium text-purple-200`}>
          +91 70770 04890
        </a>
      </div>
    </motion.article>
  );
}

function EmailCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 }}
      className={cardClass}
    >
      <IconBadge>
        <Mail className="h-4 w-4" aria-hidden />
      </IconBadge>
      <h3 className="text-sm font-semibold text-white">Email</h3>
      <div className="mt-2 flex flex-col gap-0.5">
        <a
          href="mailto:info@vanurmedia.com"
          className={`${contactLinkClass} break-all text-gray-400 hover:text-purple-200`}
        >
          info@vanurmedia.com
        </a>
        <a
          href="mailto:vanurtechmedia@gmail.com"
          className={`${contactLinkClass} break-all text-gray-400 hover:text-purple-200`}
        >
          vanurtechmedia@gmail.com
        </a>
      </div>
    </motion.article>
  );
}

function OfficeCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={cardClass}
    >
      <IconBadge>
        <MapPin className="h-4 w-4" aria-hidden />
      </IconBadge>
      <h3 className="text-sm font-semibold text-white">Office</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-400">
        Plot No. 376, Cuttack Road, Jharapada,
        <br />
        Bhubaneswar, Odisha 751006
      </p>
      <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
        <Clock className="h-3.5 w-3.5 shrink-0 text-purple-400/70" aria-hidden />
        IST (UTC+5:30)
      </p>
    </motion.article>
  );
}

export function ContactSidebar() {
  return (
    <div className="space-y-4" aria-label="Contact details">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-[#25D366]/25 bg-[#25D366]/08 p-5"
      >
        <p className="text-sm font-semibold text-white">Prefer WhatsApp?</p>
        <p className="mt-1 text-xs leading-relaxed text-gray-400">
          Message us directly — same team, faster for quick questions.
        </p>
        <a
          href={getWhatsAppUrl("Hi! I’d like to discuss a project with Vanurtech.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-white transition hover:bg-[#20bd5a]"
        >
          Open WhatsApp
        </a>
      </motion.div>

      <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-purple-300/80">
          What happens next
        </p>
        <ol className="mt-3 space-y-2.5 text-sm text-gray-400">
          <li className="flex gap-2">
            <span className="font-semibold text-purple-300/90">1.</span>
            We read your note within one business day.
          </li>
          <li className="flex gap-2">
            <span className="font-semibold text-purple-300/90">2.</span>
            A short call or WhatsApp to clarify scope.
          </li>
          <li className="flex gap-2">
            <span className="font-semibold text-purple-300/90">3.</span>
            Clear next steps — no pushy sales pitch.
          </li>
        </ol>
      </div>

      <PhoneCard compact />
      <EmailCard />
      <OfficeCard />
    </div>
  );
}

export function ContactInfoCards() {
  return (
    <section className="mt-10 lg:mt-0" aria-labelledby="contact-info-heading">
      <h2
        id="contact-info-heading"
        className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-purple-300/90 lg:hidden"
      >
        Other ways to reach us
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
        <PhoneCard />
        <EmailCard />
        <OfficeCard />
      </div>
    </section>
  );
}