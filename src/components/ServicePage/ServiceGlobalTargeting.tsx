"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { marketHrefForService, type ServiceHubSlug } from "@/lib/locationPages";

const TARGET_REGIONS = [
  { id: "usa", name: "USA", x: 265, y: 210 },
  { id: "can", name: "Canada", x: 195, y: 145 },
  { id: "uk", name: "UK", x: 460, y: 148 },
  { id: "aus", name: "Australia", x: 780, y: 380 },
  { id: "zaf", name: "South Africa", x: 520, y: 400 },
  { id: "mys", name: "Malaysia", x: 720, y: 290 },
  { id: "ind", name: "India (HQ)", x: 670, y: 258 },
];

const HUB = TARGET_REGIONS.find((r) => r.id === "ind")!;

export function ServiceGlobalTargeting({ serviceHubSlug }: { serviceHubSlug?: ServiceHubSlug }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative w-full bg-[#0A0014] overflow-hidden flex flex-col items-center pt-10 sm:pt-16 pb-8 font-sans border-t border-purple-900/20">
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto mb-6 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-8">
          <Sparkles size={16} className="text-purple-400" />
          <span className="eyebrow-label text-purple-300 !normal-case tracking-wide">Global delivery</span>
        </div>
        <h2 className="type-h2 text-white mb-6">
          Delivering digital work{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-500 to-purple-600">
            across regions
          </span>
        </h2>
        <p className="text-body-muted prose-width mx-auto">
          India HQ with remote delivery for the US, Canada, UK, Australia, South Africa, Malaysia, and more.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {TARGET_REGIONS.map((r) => (
            <Link
              key={r.id}
              href={marketHrefForService(serviceHubSlug, r.id)}
              className="min-h-11 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm font-semibold text-purple-100 hover:bg-purple-500/20 hover:text-white transition-colors"
            >
              {r.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative w-full max-w-[1000px] h-[220px] sm:h-[360px] mx-auto opacity-90 border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid meet">
          {mounted &&
            TARGET_REGIONS.filter((r) => r.id !== "ind").map((region, i) => {
              const cx = (HUB.x + region.x) / 2;
              const cy = Math.min(HUB.y, region.y) - 120;
              const d = `M ${HUB.x} ${HUB.y} Q ${cx} ${cy} ${region.x} ${region.y}`;
              return (
                <motion.path
                  key={region.id}
                  d={d}
                  fill="none"
                  stroke="rgba(168,85,247,0.5)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: i * 0.15 }}
                />
              );
            })}
          <circle cx={HUB.x} cy={HUB.y} r="6" fill="#ec4899" />
        </svg>
      </div>
    </section>
  );
}