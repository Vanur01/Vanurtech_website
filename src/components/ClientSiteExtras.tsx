"use client";

import dynamic from "next/dynamic";

const WhatsAppButton = dynamic(() => import("@/components/WhatsAppButton"), {
  ssr: false,
});
const FacebookPixel = dynamic(() => import("@/components/FacebookPixel"), {
  ssr: false,
});

export default function ClientSiteExtras() {
  return (
    <>
      <FacebookPixel />
      <WhatsAppButton />
    </>
  );
}