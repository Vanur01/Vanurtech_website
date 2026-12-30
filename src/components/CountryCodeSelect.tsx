"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { COUNTRIES, getCountryByLabel, type Country } from "@/constants/countries";
import { detectCountryLabelFromBrowser } from "@/lib/countryFlag";

const regionNames =
  typeof Intl !== "undefined" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;

function countryDisplayName(label: string): string {
  try {
    return regionNames?.of(label) ?? label;
  } catch {
    return label;
  }
}

function countryMatchesQuery(country: Country, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const dialDigits = country.code.replace(/\D/g, "");
  const queryDigits = query.replace(/\D/g, "");
  const name = countryDisplayName(country.label).toLowerCase();

  return (
    country.label.toLowerCase().includes(query) ||
    country.code.toLowerCase().includes(query) ||
    (queryDigits.length > 0 && dialDigits.includes(queryDigits)) ||
    name.includes(query)
  );
}

type CountryCodeSelectProps = {
  value: string;
  onChange: (label: string) => void;
  variant?: "rounded" | "section" | "underline";
  className?: string;
  /** Set country from browser locale/timezone once on mount */
  autoDetectCountry?: boolean;
};

export function CountryCodeSelect({
  value,
  onChange,
  variant = "rounded",
  className = "",
  autoDetectCountry = true,
}: CountryCodeSelectProps) {
  const selected = getCountryByLabel(value);
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () => COUNTRIES.filter((c) => countryMatchesQuery(c, search)),
    [search],
  );

  useEffect(() => {
    if (!autoDetectCountry) return;
    const detected = detectCountryLabelFromBrowser();
    if (detected && COUNTRIES.some((c) => c.label === detected)) {
      onChange(detected);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [isOpen]);

  const roundedButton =
    "flex h-full w-full items-center gap-2 bg-purple-900/10 border border-purple-500/10 rounded-2xl py-4 px-3 sm:px-4 text-white text-sm sm:text-base focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all";
  const roundedButtonSection =
    "flex h-full min-h-[52px] w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-3.5 text-sm text-white transition-[border-color,box-shadow] hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/35 focus-visible:border-purple-500/45";

  const underlineButton =
    "flex h-[42px] w-full items-center justify-between border-b border-white/30 bg-transparent px-1 pb-1 text-white outline-none transition-colors focus:border-purple-500";

  const isRoundedLike = variant === "rounded" || variant === "section";

  return (
    <div
      ref={rootRef}
      className={`relative shrink-0 ${isRoundedLike ? "w-[7.25rem] sm:w-[7.75rem]" : "w-[90px]"} ${className}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className={
          variant === "section"
            ? roundedButtonSection
            : variant === "rounded"
              ? roundedButton
              : underlineButton
        }
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="flex min-w-0 flex-1 items-center gap-1.5">
          {/* Flag CDN — emoji flags often render as "US" letters on Windows */}
          <img
            src={selected.flag}
            alt=""
            width={20}
            height={14}
            className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-white/10"
            loading="lazy"
            decoding="async"
          />
          <span className="truncate text-sm font-semibold tabular-nums tracking-tight">
            {selected.code}
          </span>
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={isRoundedLike ? 16 : 12}
          height={isRoundedLike ? 16 : 12}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 ${isRoundedLike ? "text-purple-400" : "text-white/60"}`}
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute left-0 top-[calc(100%+8px)] z-[100] w-[min(280px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-purple-500/20 bg-[#0B0011] shadow-2xl ${
              variant === "underline" ? "top-[calc(100%+4px)] border-purple-500/30 bg-[#14001f]" : ""
            }`}
            role="listbox"
          >
            <div className="border-b border-purple-500/20 p-2">
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-purple-400/80"
                />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search country or code"
                  className="w-full rounded-lg border border-purple-500/20 bg-purple-900/20 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-gray-500 focus:border-purple-500/40 focus:outline-none focus:ring-1 focus:ring-purple-500/40"
                  onKeyDown={(e) => e.stopPropagation()}
                />
              </div>
            </div>
            <ul className="custom-scrollbar max-h-52 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <li className="px-3 py-4 text-center text-sm text-gray-500">No matches</li>
              ) : (
                filtered.map((c) => (
                  <li
                    key={c.label}
                    role="option"
                    aria-selected={c.label === value}
                    onClick={() => {
                      onChange(c.label);
                      setIsOpen(false);
                    }}
                    className="flex cursor-pointer items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-purple-500/20 sm:p-3"
                  >
                    <img
                      src={c.flag}
                      alt=""
                      width={20}
                      height={14}
                      className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-white/10"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-white">
                        {c.code}{" "}
                        <span className="text-gray-400">({c.label})</span>
                      </span>
                      <span className="block truncate text-xs text-gray-500">
                        {countryDisplayName(c.label)}
                      </span>
                    </div>
                  </li>
                ))
              )}
              <li className="h-2 w-full shrink-0" aria-hidden="true" />
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}