"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Rocket, PhoneCall, Briefcase } from "lucide-react";
import { hasValidLeadAccess } from "@/components/ProjectLeadModal";

const ProjectLeadModal = dynamic(
  () =>
    import("@/components/ProjectLeadModal").then((m) => ({
      default: m.ProjectLeadModal,
    })),
  { ssr: false },
);

export const HeroParallax = ({
  products,
  onConsultClick,
}: {
  products: {
    title: string;
    link?: string;
    thumbnail: string;
  }[];
  onConsultClick?: () => void;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const ref = React.useRef(null);
  const [cardsReady, setCardsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setCardsReady(true);
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(enable, { timeout: 1800 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = window.setTimeout(enable, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const translateX = useTransform(scrollYProgress, [0, 0.45, 1], [0, 380, 1000]);
  const translateXReverse = useTransform(scrollYProgress, [0, 0.45, 1], [0, -380, -1000]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [12, 6, 2, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [14, 8, 2, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.55, 1], [0.2, 0.5, 0.85, 1]);
  const translateY = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], [-700, -280, 40, 200]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2, 0.38], [1, 0.55, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.38], [0, -100]);
  const sectionFade = useTransform(scrollYProgress, [0.55, 0.95], [0, 1]);

  return (
    <div
      ref={ref}
      className="h-[200vh] sm:h-[220vh] md:h-[240vh] lg:h-[260vh] overflow-hidden antialiased relative flex flex-col self-auto perspective-[1000px] transform-3d"
    >
      <motion.div
        style={{ opacity: headerOpacity, y: headerY }}
        className="relative z-50 origin-center"
      >
        <Header onConsultClick={onConsultClick} />
      </motion.div>
      {cardsReady ? (
        <motion.div
          style={{
            rotateX,
            rotateZ,
            translateY,
            opacity,
          }}
          className="relative z-20"
        >
          <div className="flex flex-row-reverse space-x-reverse space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-12 xl:space-x-20 mb-6 sm:mb-8 md:mb-10 lg:mb-16 xl:mb-20">
            {firstRow.map((product, index) => (
              <ProductCard
                product={product}
                translate={translateX}
                key={product.title}
                imagePriority={index === 0}
              />
            ))}
          </div>
          <div className="flex flex-row space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-12 xl:space-x-20 mb-6 sm:mb-8 md:mb-10 lg:mb-16 xl:mb-20">
            {secondRow.map((product) => (
              <ProductCard
                product={product}
                translate={translateXReverse}
                key={product.title}
                imagePriority={false}
              />
            ))}
          </div>
        </motion.div>
      ) : (
        <div className="relative z-20 min-h-[40vh]" aria-hidden />
      )}
      <motion.div
        aria-hidden
        style={{ opacity: sectionFade }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[70] h-[28vh] bg-linear-to-t from-[#0B0011] from-30% via-[#0B0011]/75 to-transparent"
      />
    </div>
  );
};

export const Header = ({ onConsultClick }: { onConsultClick?: () => void }) => {
  const services = ["Web Design", "Mobile Apps", "CRM & Automation"];

  return (
    <div className="relative z-50 mx-auto flex min-h-[92dvh] w-full max-w-7xl items-center justify-center px-4 py-8 sm:min-h-screen sm:py-10 md:py-20">
      <div className="flex w-full max-w-lg flex-col items-center text-center sm:max-w-none">
        <div className="hero-fade-in mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-3 py-2 sm:mb-8 sm:px-4">
          <Rocket className="h-4 w-4 shrink-0 text-purple-400" aria-hidden />
          <span className="text-[10px] font-semibold tracking-widest text-purple-300 md:text-xs">
            10+ Years Experience | Innovating for Global Brands
          </span>
        </div>

        <div className="hero-fade-in hero-fade-in-delay-1 mb-6 flex flex-wrap justify-center gap-2 md:mb-8 md:gap-4">
          {services.map((service, index) => (
            <span
              key={service}
              className="text-xs font-light uppercase tracking-wider text-purple-300 md:text-sm lg:text-base"
            >
              {service}
              {index < services.length - 1 && (
                <span className="mx-2 text-purple-600 md:mx-4 lg:mx-10">•</span>
              )}
            </span>
          ))}
        </div>

        <div className="hero-fade-in hero-fade-in-delay-2 mb-6 flex flex-col items-center justify-center gap-1 sm:mb-8 md:mb-10 md:gap-2">
          <div className="flex flex-col items-center justify-center gap-1 md:gap-4 lg:flex-row lg:items-baseline">
            <div className="flex items-baseline gap-2 md:gap-3">
              <h1 className="text-[2rem] font-bold tracking-widest text-white sm:text-5xl md:text-6xl lg:text-5xl">
                VANUR
              </h1>
              <span className="bg-linear-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-[2rem] font-light text-transparent sm:text-5xl md:text-6xl lg:text-5xl">
                TECH
              </span>
            </div>
            <span className="text-lg font-light uppercase tracking-[0.4em] text-white/90 sm:text-xl lg:text-2xl">
              Media
            </span>
          </div>
        </div>

        <div className="hero-fade-in hero-fade-in-delay-3 flex w-full max-w-sm flex-col gap-3 pt-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 sm:pt-4">
          <button
            type="button"
            onClick={onConsultClick}
            className="group relative flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-pink-600 px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto sm:px-8"
          >
            <PhoneCall className="h-4 w-4" aria-hidden />
            Start a Project
          </button>
          <Link
            href="/work"
            className="flex w-full min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 active:scale-95 sm:w-auto sm:px-8"
          >
            <Briefcase className="h-4 w-4" aria-hidden />
            View Our Work
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  imagePriority = false,
}: {
  product: {
    title: string;
    link?: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
  imagePriority?: boolean;
}) => {
  const [leadOpen, setLeadOpen] = useState(false);

  const image = (
    <Image
      src={product.thumbnail}
      height={600}
      width={600}
      sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 384px"
      className="absolute inset-0 h-full w-full rounded-xl object-cover object-top-left"
      alt={product.title}
      priority={imagePriority}
      loading={imagePriority ? undefined : "lazy"}
      decoding="async"
    />
  );

  const openLeadFirst = (event: React.MouseEvent) => {
    if (hasValidLeadAccess()) return;
    event.preventDefault();
    setLeadOpen(true);
  };

  return (
    <motion.div
      style={{ x: translate }}
      className="group/product relative h-48 w-56 shrink-0 overflow-hidden rounded-xl sm:h-56 sm:w-64 md:h-64 md:w-72 lg:h-80 lg:w-96 xl:h-96 xl:w-120 transition-transform duration-300 hover:-translate-y-3"
    >
      {product.link ? (
        <Link
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={openLeadFirst}
          className="block h-full w-full"
        >
          {image}
        </Link>
      ) : (
        <div className="block h-full w-full">{image}</div>
      )}
      {leadOpen ? (
        <ProjectLeadModal
          open={leadOpen}
          onClose={() => setLeadOpen(false)}
          projectTitle={product.title}
          website={product.link}
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-black opacity-0 transition-opacity duration-200 group-hover/product:opacity-80" />
      <h3 className="absolute bottom-2 left-2 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover/product:opacity-100 sm:text-sm md:bottom-4 md:left-4 md:text-base">
        {product.title}
      </h3>
    </motion.div>
  );
};