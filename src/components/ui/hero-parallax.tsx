"use client";
import React from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { hasValidLeadAccess, ProjectLeadModal } from "@/components/ProjectLeadModal";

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
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Direct scroll mapping (no spring lag) + eased keyframes for smoother handoff
  const translateX = useTransform(scrollYProgress, [0, 0.45, 1], [0, 380, 1000]);
  const translateXReverse = useTransform(scrollYProgress, [0, 0.45, 1], [0, -380, -1000]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [15, 8, 2, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [20, 10, 3, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.55, 1], [0.2, 0.5, 0.85, 1]);
  const translateY = useTransform(scrollYProgress, [0, 0.3, 0.65, 1], [-700, -280, 40, 200]);

  const headerOpacity = useTransform(scrollYProgress, [0, 0.2, 0.38], [1, 0.55, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.38], [0, -100]);
  const headerScale = useTransform(scrollYProgress, [0, 0.38], [1, 0.94]);
  const sectionFade = useTransform(scrollYProgress, [0.55, 0.95], [0, 1]);

  return (
    <div
      ref={ref}
      className="h-[200vh] sm:h-[220vh] md:h-[240vh] lg:h-[270vh] overflow-hidden antialiased relative flex flex-col self-auto perspective-[1000px] transform-3d"
    >
      <motion.div
        style={{ opacity: headerOpacity, y: headerY, scale: headerScale }}
        className="relative z-50 origin-center will-change-transform"
      >
        <Header onConsultClick={onConsultClick} />
      </motion.div>
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="relative z-20"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-12 xl:space-x-20 mb-6 sm:mb-8 md:mb-10 lg:mb-16 xl:mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-12 xl:space-x-20 mb-6 sm:mb-8 md:mb-10 lg:mb-16 xl:mb-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        style={{ opacity: sectionFade }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[70] h-[28vh] bg-linear-to-t from-[#0B0011] from-30% via-[#0B0011]/75 to-transparent"
      />
    </div>
  );
};

import { Rocket, PhoneCall, Briefcase } from "lucide-react";

export const Header = ({ onConsultClick }: { onConsultClick?: () => void }) => {
  const services = ["Web Design", "Mobile Apps", "CRM & Automation"];

  return (
    <div className="relative z-50 mx-auto flex min-h-[92dvh] w-full max-w-7xl items-center justify-center px-4 py-8 sm:min-h-screen sm:py-10 md:py-20">
      <div className="flex w-full max-w-lg flex-col items-center text-center sm:max-w-none">
        {/* Experience Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-3 py-2 backdrop-blur-sm sm:mb-8 sm:px-4"
        >
          <Rocket className="w-4 h-4 text-purple-400 animate-pulse shrink-0" />
          <span className="text-[10px] md:text-xs font-semibold text-purple-300 tracking-widest">
            10+ Years Experience | Innovating for Global Brands
          </span>
        </motion.div>

        {/* Services - Top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-6 md:mb-8"
        >
          {services.map((service, index) => (
            <motion.span
              key={service}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-purple-400 text-xs md:text-sm lg:text-base font-light tracking-wider uppercase"
            >
              {service}
              {index < services.length - 1 && (
                <span className="mx-2 md:mx-4 lg:mx-10 text-purple-600">•</span>
              )}
            </motion.span>
          ))}
        </motion.div>

        {/* VANUR Tech - Main Title responsive */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 sm:mb-8 md:mb-10 flex flex-col items-center justify-center gap-1 md:gap-2"
        >
          <div className="flex flex-col lg:flex-row items-center lg:items-baseline justify-center gap-1 md:gap-4">
            <div className="flex items-baseline gap-2 md:gap-3">
              <h1 className="text-[2rem] font-bold tracking-widest text-white sm:text-5xl md:text-6xl lg:text-5xl">
                VANUR
              </h1>
              <span className="text-[2rem] font-light text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-500 to-purple-600 sm:text-5xl md:text-6xl lg:text-5xl">
                TECH
              </span>
            </div>
            <span className="text-lg sm:text-xl lg:text-2xl font-light text-white/90 tracking-[0.4em] uppercase">
              Media
            </span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex w-full max-w-sm flex-col gap-3 pt-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 sm:pt-4"
        >
          <button
            type="button"
            onClick={onConsultClick}
            className="group relative flex w-full min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-pink-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] active:scale-95 sm:w-auto sm:px-8"
          >
            <PhoneCall className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
            Start a Project
          </button>
          <Link
            href="/work"
            className="flex w-full min-h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10 active:scale-95 sm:w-auto sm:px-8"
          >
            <Briefcase className="w-4 h-4" />
            View Our Work
          </Link>
        </motion.div>
      </div>
    </div>
  );
};


export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link?: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  const [leadOpen, setLeadOpen] = React.useState(false);

  const image = (
    <Image
      src={product.thumbnail}
      height="600"
      width="600"
      className="object-cover object-top-left absolute h-full w-full inset-0 rounded-xl"
      alt={product.title}
    />
  );

  const openLeadFirst = (event: React.MouseEvent) => {
    if (hasValidLeadAccess()) return;
    event.preventDefault();
    setLeadOpen(true);
  };

  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={product.title}
      className="group/product h-48 w-56 sm:h-56 sm:w-64 md:h-64 md:w-72 lg:h-80 lg:w-96 xl:h-96 xl:w-120 relative shrink-0 rounded-xl overflow-hidden"
    >
      {product.link ? (
        <Link
          href={product.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={openLeadFirst}
          className="block group-hover/product:shadow-2xl"
        >
          {image}
        </Link>
      ) : (
        <div className="block h-full w-full">{image}</div>
      )}
      <ProjectLeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        projectTitle={product.title}
        website={product.link}
      />
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none transition-opacity duration-200"></div>
      <h3 className="absolute bottom-2 left-2 md:bottom-4 md:left-4 opacity-0 group-hover/product:opacity-100 text-white text-xs sm:text-sm md:text-base font-medium transition-opacity duration-200">
        {product.title}
      </h3>
    </motion.div>
  );
};