"use client";

import React from "react";
import { motion } from "framer-motion";

const imgSrc = (path: string) => (path.includes(" ") ? encodeURI(path) : path);

/** Full-bleed photo block for Our Story / Who We Are — fills the frame. */
export function AboutFeaturePhoto({
  src,
  alt,
  className = "",
  objectPosition = "center",
}: {
  src: string;
  alt: string;
  className?: string;
  /** e.g. "50% 30%" — keeps full team visible in wide crops */
  objectPosition?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`group relative ${className}`}
    >
      <div className="absolute -inset-px rounded-[2.5rem] bg-linear-to-r from-purple-500 via-pink-500 to-purple-500 opacity-100 blur-[1px]" />
      <div className="relative overflow-hidden rounded-[2.4rem] bg-[#0A0012]">
        <img
          src={imgSrc(src)}
          alt={alt}
          className="h-[280px] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03] sm:h-[380px] md:h-[500px] lg:h-[550px]"
          style={{ objectPosition }}
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0A0012]/75 via-transparent to-transparent" />
      </div>
    </motion.div>
  );
}