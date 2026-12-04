"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { COUNTRIES } from "@/constants/countries";

const API_BASE = "https://vanurtech-backend-admin-2-8vsl.onrender.com";
const LEAD_TOKEN_KEY = "leadToken";
const LEAD_EXPIRY_KEY = "leadTokenExpiry";
const ONE_DAY = 24 * 60 * 60 * 1000;

export function hasValidLeadAccess(): boolean {
  if (typeof window === "undefined") return false;

  const token = localStorage.getItem(LEAD_TOKEN_KEY);
  const expiry = localStorage.getItem(LEAD_EXPIRY_KEY);

  if (!token || !expiry) return false;

  if (Date.now() > Number(expiry)) {
    localStorage.removeItem(LEAD_TOKEN_KEY);
    localStorage.removeItem(LEAD_EXPIRY_KEY);
    return false;
  }

  return true;
}

function rememberLead(token?: string) {
  localStorage.setItem(LEAD_TOKEN_KEY, token || "lead-submitted");
  localStorage.setItem(LEAD_EXPIRY_KEY, String(Date.now() + ONE_DAY));
}

export function ProjectLeadModal({
  open,
  onClose,
  projectTitle,
  website,
  description,
  successMessage = "Thank you for your interest. Our team will contact you as soon as possible.",
}: {
  open: boolean;
  onClose: () => void;
  projectTitle: string;
  website?: string;
  description?: string;
  successMessage?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryLabel, setCountryLabel] = useState("IN");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  const selectedCountry = COUNTRIES.find((c) => c.label === countryLabel) || COUNTRIES[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setFormError("");
  }, [open]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!name.trim()) {
      setFormError("Name is required");
      return;
    }

    const fullMobile = `${selectedCountry.code}${phone}`;
    const cleanMobile = fullMobile.replace(/[\s\-()]/g, "");

    if (!/^\+?[0-9]{7,15}$/.test(cleanMobile)) {
      setFormError("Please enter a valid phone number");
      return;
    }

    try {
      setLoading(true);

      let emailed = false;
      try {
        const webRes = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: "c523f882-5e4e-4327-ade4-29b6b02162bf",
            subject: "New Project Lead Submission",
            name: name.trim(),
            phone: cleanMobile,
            project: projectTitle,
            website: website || "",
            message: `Project Lead\nName: ${name.trim()}\nPhone: ${cleanMobile}\nProject: ${projectTitle}\nWebsite: ${website || ""}`,
          }),
        });
        emailed = webRes.ok;
      } catch (web3Err) {
        console.error("Web3Forms error:", web3Err);
      }

      let saved = false;
      try {
        const res = await fetch(`${API_BASE}/api/v1/lead`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, phone: cleanMobile }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          saved = true;
          rememberLead(data.token);
        }
      } catch (leadErr) {
        console.error("Lead API error:", leadErr);
      }

      if (!saved && !emailed) {
        setFormError("Something went wrong. Please try again.");
        return;
      }

      if (!saved) {
        rememberLead();
      }

      setName("");
      setPhone("");
      setSubmitted(true);
    } catch {
      setFormError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[4000] flex items-center justify-center bg-black/70 p-4"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="w-full max-w-md rounded-2xl bg-[#14001f] p-8 shadow-[0_0_40px_rgba(168,85,247,0.3)]">
        {submitted ? (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-bold text-white">Thank you</h2>
            <p className="text-base leading-relaxed text-white/80">
              {successMessage}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-purple-600 py-3 font-semibold text-white transition-colors hover:bg-purple-500"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Enter your details</h2>
              <p className="mt-2 text-sm text-white/60">
                {description || `Share your name and number to view ${projectTitle}.`}
              </p>
            </div>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full border-b border-white/30 bg-transparent py-2 text-white outline-none transition-colors focus:border-purple-500"
            />

            <div className="flex items-end gap-3">
              <div className="relative w-[90px] shrink-0" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex h-[42px] w-full items-center justify-between border-b border-white/30 bg-transparent px-1 pb-1 text-white outline-none transition-colors focus:border-purple-500"
                >
                  <img src={selectedCountry.flag} alt="" className="h-auto w-5 shrink-0 rounded-[2px] object-cover" />
                  <span className="text-sm font-medium">{selectedCountry.code}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 shrink-0 text-white/60"><path d="m6 9 6 6 6-6" /></svg>
                </button>
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="custom-scrollbar absolute left-0 top-[calc(100%+4px)] z-[100] max-h-48 w-[160px] overflow-y-auto rounded-xl border border-purple-500/30 bg-[#14001f] p-2 shadow-2xl"
                    >
                      {COUNTRIES.map((c) => (
                        <li
                          key={c.label}
                          onClick={() => {
                            setCountryLabel(c.label);
                            setIsDropdownOpen(false);
                          }}
                          className="flex cursor-pointer items-center gap-3 rounded-lg p-2 transition-colors hover:bg-purple-500/20"
                        >
                          <img src={c.flag} alt="" className="h-auto w-6 rounded-[2px] object-cover" />
                          <span className="text-sm font-medium text-white">{c.code} ({c.label})</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                type="tel"
                className="h-[42px] w-full flex-1 border-b border-white/30 bg-transparent px-1 pb-1 text-white outline-none transition-colors focus:border-purple-500"
              />
            </div>

            {formError && (
              <div className="flex w-full items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                <span>✖</span> {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-purple-600 py-3 font-semibold text-white transition-colors hover:bg-purple-500 disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full text-sm text-white/60 transition-colors hover:text-white"
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
