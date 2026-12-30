"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type FormSelectOption = { value: string; label: string };

type FormSelectProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: FormSelectOption[];
  placeholder?: string;
  hasError?: boolean;
  className?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

export function FormSelect({
  id: idProp,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  hasError,
  className,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedby,
}: FormSelectProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const selected = options.find((o) => o.value === value);
  const displayLabel = selected?.label ?? placeholder;

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedby}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex w-full items-center justify-between gap-3 rounded-xl border bg-white/[0.04] px-4 py-3.5 text-left text-sm transition-[border-color,box-shadow]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/35 focus-visible:border-purple-500/45",
          hasError ? "border-red-400/70" : "border-white/10 hover:border-white/20",
          !selected ? "text-gray-500" : "text-white",
        )}
      >
        <span className="min-w-0 truncate">{displayLabel}</span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-purple-300/80 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            role="listbox"
            aria-labelledby={id}
            className="custom-scrollbar absolute left-0 top-[calc(100%+6px)] z-[80] max-h-64 w-full overflow-y-auto rounded-xl border border-purple-500/25 bg-[#12001c] p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.55)]"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value || "__empty"} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                      isSelected
                        ? "bg-purple-500/20 text-white"
                        : "text-gray-300 hover:bg-white/[0.06] hover:text-white",
                    )}
                  >
                    <span className="min-w-0">{opt.label}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-purple-300" aria-hidden />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}