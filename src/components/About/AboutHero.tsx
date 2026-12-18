"use client";

import React from "react";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { Sparkles } from "lucide-react";
import { ABOUT_HERO_MARQUEE_IMAGES } from "@/lib/aboutImages";

export default function AboutHero() {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center overflow-hidden rounded-3xl px-4 sm:px-6 py-24 sm:py-0">
      <div className="relative z-20 w-full max-w-5xl text-start">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-3 py-2 backdrop-blur-md sm:mb-6 sm:px-4">
          <Sparkles size={14} className="text-purple-400" />
          <span className="text-xs font-medium tracking-wide text-purple-300 sm:text-sm">
            About Vanurtech Media Pvt. Ltd.
          </span>
        </div>
        <h1 className="text-balance text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
          Build Intelligent Digital Solutions That Solve{" "}
          <span className="bg-linear-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            Real Business Problems
          </span>
        </h1>
        <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-gray-300 sm:mt-8 sm:text-lg md:text-xl">
          At Vanurtech Media Pvt. Ltd., we help businesses transform their operations,
          sales, and growth using AI-powered custom software, CRM systems, and scalable
          digital solutions.
        </p>
      </div>

      <ThreeDMarquee
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        images={ABOUT_HERO_MARQUEE_IMAGES}
      />

      {/* Soft veil + light blur — readable text without hiding the marquee */}
      <div className="absolute inset-0 z-10 h-full w-full bg-black/62 backdrop-blur-[5px]" />
    </div>
  );
}