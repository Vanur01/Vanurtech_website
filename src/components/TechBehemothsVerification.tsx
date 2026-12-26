"use client";

import { usePathname } from "next/navigation";

export default function TechBehemothsVerification() {
  const pathname = usePathname();

  if (pathname !== "/") {
    return null;
  }

  return (
    <a
      href="https://techbehemoths.com/company/vanurtech-media-pvt-ltd"
      target="_blank"
      rel="noopener"
      data-techbehemoths-verification
      className="inline-block mt-4"
    >
      <img
        src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
        alt="TechBehemoths Verification"
        className="h-10 w-auto max-w-[200px]"
      />
    </a>
  );
}