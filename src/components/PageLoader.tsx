"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const MIN_VISIBLE_MS = 1200;
const FADE_OUT_MS = 400;

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const started = performance.now();
    let raf = 0;
    let hideTimer = 0;
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(100);
      setExiting(true);
      hideTimer = window.setTimeout(() => setVisible(false), FADE_OUT_MS);
    };

    const tick = () => {
      if (done) return;
      const elapsed = performance.now() - started;
      const loadRatio =
        document.readyState === "complete"
          ? 1
          : document.readyState === "interactive"
            ? 0.72
            : 0.35;
      const timeRatio = Math.min(1, elapsed / MIN_VISIBLE_MS);
      setProgress(Math.min(100, Math.round(Math.max(loadRatio, timeRatio) * 100)));

      if (document.readyState === "complete" && elapsed >= MIN_VISIBLE_MS) {
        finish();
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const onLoad = () => window.requestAnimationFrame(tick);

    if (document.readyState === "complete") {
      raf = window.requestAnimationFrame(tick);
    } else {
      window.addEventListener("load", onLoad, { once: true });
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      done = true;
      window.cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] flex items-center justify-center bg-[#0A0012] ${exiting ? "page-loader-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading site"
    >
      <div className="relative flex flex-col items-center">
        <div className="page-loader-spinner relative mb-8 flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <span className="page-loader-ring page-loader-ring-outer" aria-hidden />
          <span className="page-loader-ring page-loader-ring-inner" aria-hidden />
          <div className="relative z-10 h-16 w-16 sm:h-20 sm:w-20">
            <Image
              src="/images/logo-1.png"
              alt=""
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>
        </div>

        <div className="w-56 sm:w-64">
          <div className="h-1 overflow-hidden rounded-full bg-purple-900/40">
            <div
              className="page-loader-progress h-full rounded-full bg-linear-to-r from-purple-500 via-pink-500 to-purple-600"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-center text-sm font-medium text-purple-300/90">{progress}%</p>
        </div>
      </div>
    </div>
  );
}