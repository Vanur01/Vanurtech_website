"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export function HeroSection({ onConsultClick }: { onConsultClick?: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0A0012]">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Sharp Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* Animated Beams (Streaks) */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Vertical Streaks */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`v-${i}`}
              initial={{ top: "-20%", left: `${Math.random() * 100}%`, opacity: 0 }}
              animate={{
                top: ["-20%", "120%"],
                opacity: [0, 0.7, 0.7, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 8,
                ease: "linear",
              }}
              className={`absolute w-px h-32 bg-linear-to-b from-transparent ${i % 3 === 0 ? 'via-purple-500' : i % 3 === 1 ? 'via-cyan-500' : 'via-blue-500'} to-transparent blur-[1px] shadow-[0_0_8px_rgba(168,85,247,0.4)]`}
            />
          ))}
          {/* Horizontal Streaks */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`h-${i}`}
              initial={{ left: "-20%", top: `${Math.random() * 100}%`, opacity: 0 }}
              animate={{
                left: ["-20%", "120%"],
                opacity: [0, 0.7, 0.7, 0],
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 8,
                ease: "linear",
              }}
              className={`absolute h-px w-40 bg-linear-to-r from-transparent ${i % 2 === 0 ? 'via-pink-500' : 'via-indigo-500'} to-transparent blur-[1px] shadow-[0_0_8px_rgba(236,72,153,0.4)]`}
            />
          ))}
        </div>

        {/* Dynamic Glows */}
        <div className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-purple-600/10 blur-[130px] rounded-full animate-pulse" />
        <div className="absolute top-0 right-[20%] w-[500px] h-[500px] bg-pink-600/5 blur-[130px] rounded-full animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 backdrop-blur-md mb-8 max-w-max mx-auto lg:mx-0"
          >
            <Sparkles size={16} className="text-purple-400 shrink-0" />
            <span className="eyebrow-label text-purple-300 !normal-case tracking-wide">
              Leading Web Solutions in India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="type-h1 text-white mb-6"
          >
            Website Development <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-500 to-purple-600">
              Company in India
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-body-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-4 leading-relaxed prose-width px-2 sm:px-0"
          >
            We build SEO-optimized, fast, and high-converting websites for businesses. Get custom website development services in India for global clients.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-sm text-purple-200/90 mb-8 max-w-xl mx-auto lg:mx-0"
          >
            Trusted by 200+ businesses · 300+ projects delivered · Based in Bhubaneswar, serving clients worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 lg:px-0"
          >
            <button
              onClick={onConsultClick}
              className="w-full sm:w-auto px-5 sm:px-8 py-3 sm:py-4 bg-linear-to-r from-purple-600 to-pink-600 hover:scale-105 rounded-full text-white font-semibold text-sm sm:text-base transition-all duration-300 shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Get Started Today
              <ArrowRight size={20} />
            </button>
            <Link
              href="/work"
              className="w-full sm:w-auto px-5 sm:px-8 py-3 sm:py-4 bg-white/5 hover:bg-white/10 hover:border-white/30 border border-white/10 rounded-full text-white font-semibold text-sm sm:text-base transition-all duration-300 backdrop-blur-sm text-center whitespace-nowrap"
            >
              View Our Portfolio
            </Link>
          </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="rounded-3xl border border-purple-500/25 bg-purple-950/30 p-3 shadow-2xl shadow-purple-900/40">
              <Image
                src="https://res.cloudinary.com/dxmdcoca3/image/upload/v1775562475/blogs/images/1775562474662-Screenshot%202026-04-07%20171731.png"
                alt="Website project preview"
                width={640}
                height={400}
                className="rounded-2xl w-full h-auto object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
