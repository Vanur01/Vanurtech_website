import Link from "next/link";
import { GOOGLE_REVIEWS_URL } from "@/data/clientLogos";

/** UI-85: link rating claim to a public review source instead of an unsupported 5/5 line. */
export function ClientRatingProof({ label = "See client feedback on Google" }: { label?: string }) {
  return (
    <Link
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="text-sm text-purple-200 hover:text-white underline underline-offset-4 transition-colors"
    >
      {label}
    </Link>
  );
}