"use client";
import React from "react";
import { HeroParallax } from "../ui/hero-parallax";

import { CTAModal } from "../CTAModal";

export function HeroSection({ onConsultClick }: { onConsultClick?: () => void }) {
  return (
    <>
      <HeroParallax products={products} onConsultClick={onConsultClick} />
    </>
  );
}

export const products = [
  // First row (hero-parallax slice 0–5)
  {
    title: "Running Notations",
    link: "https://runningnotations.in/",
    thumbnail: "/images/prjtImages/prj7.png",
  },
  {
    title: "O.M.S. School",
    link: "https://omsschool.in/",
    thumbnail: "/images/prjtImages/prj9.png",
  },
  {
    title: "Jiana Infrahomes",
    link: "https://jianainfrahomes.com/",
    thumbnail: "/images/prjtImages/prj10.png",
  },
  {
    title: "AgroLite",
    link: "https://agrolite.in/",
    thumbnail: "/images/prjtImages/prj11.png",
  },
  {
    title: "DesignSkp",
    link: "https://designskp.com/",
    thumbnail: "/images/prjtImages/prj6.png",
  },
  // Second row — home screenshots
  {
    title: "Cayana Infratech",
    link: "https://www.cayana.co.in/",
    thumbnail: "/images/home/Screenshot 2026-12-26 132853.png",
  },
  {
    title: "Dwelling Home",
    link: "https://dwellinghome.in/",
    thumbnail: "/images/home/Screenshot 2026-12-26 132938.png",
  },
  {
    title: "Glassforce",
    link: "https://glassforce.in/",
    thumbnail: "/images/home/Screenshot 2026-12-26 133103.png",
  },
  {
    title: "AssetMach",
    link: "https://www.assetmach.com/",
    thumbnail: "/images/home/Screenshot 2026-12-26 133908.png",
  },
];
