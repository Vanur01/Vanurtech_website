"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { PhoneCall, MessageCircle } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { GOOGLE_REVIEWS_URL } from "@/data/clientLogos";

function useInViewOnce(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function useCountUp(target: number, start: boolean, durationMs = 1100) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const totalFrames = Math.max(1, Math.round(durationMs / 16));
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (frame >= totalFrames) {
        setValue(target);
        window.clearInterval(timer);
      }
    }, 16);
    return () => window.clearInterval(timer);
  }, [start, target, durationMs]);
  return value;
}

function StatFigure({
  target,
  suffix,
  label,
  className = "",
  children,
  animate,
}: {
  target: number;
  suffix: string;
  label: string;
  className?: string;
  children?: React.ReactNode;
  animate: boolean;
}) {
  const n = useCountUp(target, animate);
  return (
    <div className={`group card-surface p-5 sm:p-8 rounded-2xl border border-white/5 bg-white/2 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-300 ${className}`}>
      <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2 group-hover:scale-110 transition-transform origin-left tabular-nums">
        {animate ? `${n}${suffix}` : `${target}${suffix}`}
      </h3>
      <p className="text-purple-300 text-sm sm:text-lg">{label}</p>
      {children}
    </div>
  );
}

export default function ImpactStats({ onConsultClick }: { onConsultClick?: () => void }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(gridRef);
  const reduceMotion = useReducedMotion();
  const animate = inView && !reduceMotion;

  return (
    <section className="site-section relative overflow-hidden" style={{ backgroundColor: "#0B0011" }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-12 lg:mb-16">
          <div className="lg:col-span-5 space-y-6 sm:space-y-8 text-left">
            <h2 className="type-h1 text-white tracking-tight">
              Helping Businesses Solve{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-600">
                Real Operational Challenges
              </span>
            </h2>

            <p className="text-base sm:text-lg text-body-muted leading-relaxed prose-width">
              We build CRM, web, mobile, and AI automation that remove daily bottlenecks — not slide decks.
              Ten years in, focused on software that teams actually use.
            </p>

            <p className="text-sm text-purple-300/90 font-medium">300+ projects for 200+ businesses</p>

            <div className="flex flex-row flex-wrap items-center gap-3 sm:gap-4 pt-4">
              <Button type="button" onClick={onConsultClick} variant="primary" className="gap-2">
                <PhoneCall size={16} className="shrink-0" aria-hidden />
                Get a Quick Call Back
              </Button>
              <Link
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "gap-2")}
              >
                <MessageCircle size={16} className="shrink-0" aria-hidden />
                Chat on WhatsApp
              </Link>
            </div>
          </div>

          <div ref={gridRef} className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-6">
            <StatFigure target={300} suffix="+" label="Projects Delivered" animate={animate} />
            <StatFigure
              target={50}
              suffix="k+"
              label="Hours of Development"
              className="sm:mt-12"
              animate={animate}
            />
            <StatFigure target={99} suffix="%" label="Client Satisfaction" animate={animate}>
              <Link
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-[11px] sm:text-xs text-gray-500 hover:text-purple-300 transition-colors"
              >
                Based on client feedback · Read reviews
              </Link>
            </StatFigure>
            <StatFigure
              target={100}
              suffix="+"
              label="CRMs Delivered"
              className="sm:mt-12"
              animate={animate}
            />
          </div>
        </div>

        <p className="text-left text-xs text-gray-500 max-w-prose">
          *Project count, hours, CRM deliveries, and satisfaction figures are based on Vanurtech Media delivery records since 2014.
        </p>
      </div>
    </section>
  );
}