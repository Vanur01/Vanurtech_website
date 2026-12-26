"use client";

import Script from "next/script";

/** GA4 — primary gtag loader ID */
const GA4_ID = "G-GH630T0BFW";
/** Google Ads (existing); shares one gtag.js load with GA4 — no duplicate scripts */
const GOOGLE_ADS_ID = "AW-11516758165";

export default function GoogleTag() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script
        id="google-gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}');
            gtag('config', '${GOOGLE_ADS_ID}');
          `,
        }}
      />
    </>
  );
}