import React from "react";
import { Star } from "lucide-react";
import { CLUTCH_PROFILE_URL, GOOGLE_REVIEWS_URL } from "@/data/clientLogos";

export default function ClientReviewBadges() {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 px-4">
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white hover:border-purple-500/40 hover:bg-white/10 transition-colors"
      >
        <span className="font-semibold">Google</span>
        <span className="flex items-center gap-0.5 text-yellow-400">
          <Star size={14} fill="currentColor" className="text-yellow-400" />
          <span className="text-white text-xs sm:text-sm">4.9 · Read reviews</span>
        </span>
      </a>
      <a
        href={CLUTCH_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:border-purple-500/40 hover:bg-white/10 transition-colors"
      >
        <span className="text-[#FF3D2E]">Clutch</span>
        <span className="font-normal text-gray-300">View our profile</span>
      </a>
    </div>
  );
}