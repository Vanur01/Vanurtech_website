"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";

const VISIBLE_MS = 1000;
const FADE_OUT_MS = 350;

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setIsLoading(false);
      return;
    }
    if (sessionStorage.getItem("vanur-intro-seen") === "1") {
      setIsLoading(false);
      return;
    }

    const hideTimer = window.setTimeout(() => {
      sessionStorage.setItem("vanur-intro-seen", "1");
      setIsLoading(false);
    }, VISIBLE_MS);
    return () => window.clearTimeout(hideTimer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_OUT_MS / 1000, ease: "easeOut" }}
          className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-none"
          style={{ backgroundColor: "rgba(10, 0, 18, 0.92)" }}
          aria-hidden
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative h-20 w-20 sm:h-24 sm:w-24"
          >
            <Image
              src="/images/logo-1.png"
              alt=""
              fill
              priority
              className="object-contain"
              sizes="96px"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}