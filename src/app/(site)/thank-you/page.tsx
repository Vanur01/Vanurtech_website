import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | Vanurtech Media Pvt. Ltd.",
  description: "We received your consultation request and will be in touch shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center px-4 py-24"
      style={{ backgroundColor: "#0A0012" }}
    >
      <div className="max-w-lg w-full text-center rounded-3xl border border-purple-900/50 bg-purple-950/20 p-8 sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-400 mb-6" aria-hidden />
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">Thank you — we got your request</h1>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
          Our team will review your details and reach out within one business day (IST). If you entered your
          email, our system can send you a confirmation when auto-reply is enabled.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white hover:bg-purple-500 transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-purple-500/40 px-6 py-3 text-sm font-semibold text-purple-200 hover:border-purple-400 transition-colors"
          >
            View our work
          </Link>
        </div>
      </div>
    </div>
  );
}