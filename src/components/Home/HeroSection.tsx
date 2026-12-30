"use client";

import React from "react";
import dynamic from "next/dynamic";

const HeroParallax = dynamic(
  () => import("../ui/hero-parallax").then((m) => m.HeroParallax),
  {
    ssr: true,
    loading: () => (
      <div className="flex min-h-[92dvh] items-center justify-center sm:min-h-screen" aria-hidden>
        <div className="h-12 w-12 animate-pulse rounded-full bg-purple-500/20" />
      </div>
    ),
  },
);

export function HeroSection({ onConsultClick }: { onConsultClick?: () => void }) {
  return <HeroParallax products={products} onConsultClick={onConsultClick} />;
}

export const products = [
  {
    title: "Running Notations",
    link: "https://runningnotations.in/",
    thumbnail: "/images/prjtImages/prj7.webp",
  },
  {
    title: "O.M.S. School",
    link: "https://omsschool.in/",
    thumbnail: "/images/prjtImages/prj9.webp",
  },
  {
    title: "Jiana Infrahomes",
    link: "https://jianainfrahomes.com/",
    thumbnail: "/images/prjtImages/prj10.webp",
  },
  {
    title: "AgroLite",
    link: "https://agrolite.in/",
    thumbnail: "/images/prjtImages/prj11.webp",
  },
  {
    title: "DesignSkp",
    link: "https://designskp.com/",
    thumbnail: "/images/prjtImages/prj6.webp",
  },
  {
    title: "Cayana Infratech",
    link: "https://www.cayana.co.in/",
    thumbnail: "/images/home/cayana-home.webp",
  },
  {
    title: "Dwelling Home",
    link: "https://dwellinghome.in/",
    thumbnail: "/images/home/dwelling-home.webp",
  },
  {
    title: "Glassforce",
    link: "https://glassforce.in/",
    thumbnail: "/images/home/glassforce-home.webp",
  },
  {
    title: "AssetMach",
    link: "https://www.assetmach.com/",
    thumbnail: "/images/home/assetmach-home.webp",
  },
];