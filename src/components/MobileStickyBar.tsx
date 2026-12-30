"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 0 0 .92.92l4.458-1.495A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.714 9.714 0 0 1-4.95-1.35l-.355-.21-2.647.887.887-2.58-.231-.37A9.716 9.716 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
    </svg>
  );
}

export default function MobileStickyBar() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/thank-you") return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[2800] border-t border-purple-500/20 bg-[#0B0011]/95 backdrop-blur-md lg:hidden"
      role="navigation"
      aria-label="Quick contact"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-1 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <a
          href="tel:+917978874959"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-semibold text-gray-200 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
        >
          <Phone className="h-5 w-5 text-purple-300" aria-hidden />
          Call
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 text-[10px] font-semibold text-gray-200 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-400"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
          WhatsApp
        </a>
        <Link
          href="/contact"
          className="flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl bg-linear-to-r from-purple-600 to-purple-500 px-1 py-2 text-[10px] font-semibold text-white transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-300"
        >
          <span className="text-xs font-bold leading-tight">Get quote</span>
        </Link>
      </div>
    </div>
  );
}