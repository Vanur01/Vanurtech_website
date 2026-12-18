"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Zap, Target } from "lucide-react";
import {
  ABOUT_MISSION_PUZZLE_FOCAL,
  ABOUT_MISSION_PUZZLE_IMAGES,
  ABOUT_VISION_PUZZLE_FOCAL,
  ABOUT_VISION_PUZZLE_IMAGES,
} from "@/lib/aboutImages";

const imgSrc = (path: string) => (path.includes(" ") ? encodeURI(path) : path);

const PuzzleAssembly = ({
  images,
  focalPoints,
  color = "purple",
}: {
  images: readonly string[];
  focalPoints: readonly [string, string, string];
  color?: "purple" | "blue";
}) => {
  const colorClasses =
    color === "purple"
      ? "from-purple-600/40 to-pink-600/40 border-purple-500/30 shadow-purple-500/10"
      : "from-blue-600/40 to-emerald-600/40 border-blue-500/30 shadow-blue-500/10";

  return (
    <div className="relative flex h-[260px] w-[260px] items-center justify-center sm:h-[380px] sm:w-[380px] md:h-[500px] md:w-[500px]">
      <div
        className={`absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 blur-[120px] -z-10 ${
          color === "purple" ? "bg-purple-500/[0.05]" : "bg-blue-500/[0.05]"
        }`}
      />

      <div className="relative h-full w-full">
        <motion.div
          initial={{ x: -100, y: -100, opacity: 0, rotate: -20, scale: 0.5 }}
          whileInView={{ x: 0, y: 0, opacity: 1, rotate: 45, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 40, damping: 10, delay: 0.1 }}
          className="absolute top-[10%] left-[25%] z-20 h-1/2 w-1/2 rotate-45 overflow-hidden rounded-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <motion.img
            animate={{ scale: [1.08, 1.14, 1.08] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            src={imgSrc(images[0])}
            alt="Mission and vision highlight"
            className="h-full w-full -rotate-45 object-cover"
            style={{ objectPosition: focalPoints[0] }}
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-purple-500/10 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ x: -150, y: 50, opacity: 0, rotate: -40 }}
          whileInView={{ x: 0, y: 0, opacity: 1, rotate: 45 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.3 }}
          className="absolute top-[40%] left-[5%] z-10 h-[35%] w-[35%] rotate-45 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-3xl"
        >
          <img
            src={imgSrc(images[1])}
            alt="Mission and vision detail"
            className="h-full w-full -rotate-45 scale-[1.02] object-cover opacity-90 transition-opacity hover:opacity-100"
            style={{ objectPosition: focalPoints[1] }}
          />
        </motion.div>

        <motion.div
          initial={{ x: 150, y: -50, opacity: 0, rotate: 40 }}
          whileInView={{ x: 0, y: 0, opacity: 1, rotate: 45 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.5 }}
          className="absolute top-[15%] right-[5%] z-10 h-[35%] w-[35%] rotate-45 overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-3xl"
        >
          <img
            src={imgSrc(images[2])}
            alt="Mission and vision detail"
            className="h-full w-full -rotate-45 scale-[1.02] object-cover opacity-90 transition-opacity hover:opacity-100"
            style={{ objectPosition: focalPoints[2] }}
          />
        </motion.div>

        <motion.div
          initial={{ x: 100, y: 150, opacity: 0, scale: 0.5 }}
          whileInView={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 45 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 40, damping: 12, delay: 0.7 }}
          className={`absolute bottom-[10%] right-[20%] z-30 flex h-[28%] w-[28%] rotate-45 items-center justify-center rounded-lg border border-white/20 bg-linear-to-br ${colorClasses} shadow-[0_0_30px_rgba(168,85,247,0.3)] backdrop-blur-xl`}
        >
          <div className="-rotate-45">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {color === "purple" ? (
                <Zap size={24} className="text-white" />
              ) : (
                <Target size={24} className="text-white" />
              )}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 1.2, type: "spring" }}
          className="absolute top-1/2 left-1/2 z-40 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center border-2 border-white/30 bg-[#0A0012] shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          <div className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
        </motion.div>
      </div>
    </div>
  );
};

export default function MissionSection() {
  return (
    <div
      className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-14 sm:py-20 md:px-8 md:py-28"
      style={{ backgroundColor: "#0A0012" }}
    >
      <div className="relative z-10 w-full max-w-7xl space-y-20 md:space-y-32">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2 backdrop-blur-md"
            >
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-xs font-medium tracking-wide text-purple-300 sm:text-sm">
                Our Mission
              </span>
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
                Our Mission Simplifying Business Through{" "}
                <span className="bg-linear-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Technology
                </span>
              </h2>
              <div className="space-y-6 text-lg font-light leading-relaxed text-gray-400 md:text-xl">
                <p>
                  Our mission is to{" "}
                  <span className="font-medium text-white">empower businesses</span> with
                  smart, scalable, and easy-to-use software solutions that simplify
                  operations and drive growth.
                </p>
                <p>
                  We aim to{" "}
                  <span className="font-medium text-white">bridge the gap</span> between
                  business challenges and technology by creating solutions that are
                  powerful, practical, and user-friendly.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-1 justify-center lg:justify-end">
            <PuzzleAssembly
              images={ABOUT_MISSION_PUZZLE_IMAGES}
              focalPoints={ABOUT_MISSION_PUZZLE_FOCAL}
              color="purple"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          <div className="order-2 flex flex-1 justify-center lg:order-1 lg:justify-start">
            <PuzzleAssembly
              images={ABOUT_VISION_PUZZLE_IMAGES}
              focalPoints={ABOUT_VISION_PUZZLE_FOCAL}
              color="purple"
            />
          </div>
          <div className="order-1 flex-1 text-center lg:order-2 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2 backdrop-blur-md"
            >
              <Target size={16} className="text-purple-400" />
              <span className="text-xs font-medium tracking-wide text-purple-300 sm:text-sm">
                Our Vision
              </span>
            </motion.div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
                Our Vision Becoming a{" "}
                <span className="bg-linear-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Global AI Solution Provider
                </span>
              </h2>
              <div className="space-y-6 text-lg font-light leading-relaxed text-gray-400 md:text-xl">
                <p>
                  We envision becoming a{" "}
                  <span className="font-medium text-white">global leader</span> in
                  AI-powered business solutions, helping organizations across{" "}
                  <span className="text-white">India, USA, UK, and Canada</span> transform
                  their operations through innovation and technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}