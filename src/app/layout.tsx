import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleTag from "@/components/GoogleTag";
import PageLoader from "@/components/PageLoader";
import MobileStickyBar from "@/components/MobileStickyBar";
import { SITE_URL } from "@/lib/site";




const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
});

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AI-Powered Custom Software, CRM & SaaS Development Company | Vanurtech Media Pvt. Ltd.",
    template: "%s | Vanurtech Media Pvt. Ltd."
  },
  description: "Vanurtech Media Pvt. Ltd.: Leading AI-powered software development company in India. We automate SMEs with custom CRM, SaaS & mobile apps. Scale faster now!",
  keywords: [
    // "digital marketing agency",
    "web development",
    "mobile app development",
    "SEO services",
    "custom software development",
    "UI/UX design",
    "e-commerce solutions",
    "cloud services",
    "digital transformation",
    "Vanurtech Media Pvt. Ltd."
  ],
  authors: [{ name: "Vanurtech Media Pvt. Ltd.", url: SITE_URL }],
  creator: "Vanurtech Media Pvt. Ltd.",
  publisher: "Vanurtech Media Pvt. Ltd.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Vanurtech Media Pvt. Ltd.",
    title: "Vanurtech Media Pvt. Ltd. | AI-Powered Custom Software, CRM & SaaS Development Company",
    description: "Vanurtech Media Pvt. Ltd.: Leading AI-powered software development company in India. We automate SMEs with custom CRM, SaaS & mobile apps. Scale faster now!",
    images: [
      {
        url: "/images/logo-1.png",
        width: 1200,
        height: 630,
        alt: "Vanurtech Media Pvt. Ltd. - Digital Solutions",
      }
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    site: "@vanurmedia",
    creator: "@vanurmedia",
    title: "Vanurtech Media Pvt. Ltd. | AI-Powered Custom Software, CRM & SaaS Development Company",
    description: "Vanurtech Media Pvt. Ltd.: Leading AI-powered software development company in India. We automate SMEs with custom CRM, SaaS & mobile apps. Scale faster now!",
    images: ["/images/logo-1.png"],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      // { url: "/icon.svg", type: "image/svg+xml" },
      // { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      // { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    // apple: [
    //   { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    // ],
  },

  manifest: "/manifest.json",

  // Verification
  verification: {
    google: "your-google-verification-code", // TODO: Replace with actual Google Search Console verification code
  },

  // Category
  category: "technology",
};

// Viewport Configuration
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0011' }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vanurtech Media Pvt. Ltd.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-1.png`,
    description: "Leading AI-powered software development company in India specializing in custom software, CRM, SaaS, and mobile applications.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No. 376, Cuttack Road, Jharapada",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751006",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: ["English"]
    },
    sameAs: [
      "https://facebook.com/vanurmedia",
      "https://twitter.com/vanurmedia",
      "https://linkedin.com/company/vanurmedia",
      "https://instagram.com/vanurmedia"
    ],
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "Gurgaon" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "South Africa" },
      { "@type": "Country", name: "Malaysia" },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vanurtech Media Pvt. Ltd.",
    url: SITE_URL,
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://vanurtech-backend-admin-2-8vsl.onrender.com" />

        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://vanurtech-backend-admin-2-8vsl.onrender.com" />

        {/* Google Analytics 4 + Google Ads (single gtag load) */}
        <GoogleTag />
      </head>
      <body
        className={`${montserrat.variable} antialiased pb-[4.25rem] lg:pb-0`}
      >
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <PageLoader />
        <header>
          <Navbar />
        </header>

        <main id="main-content" role="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
