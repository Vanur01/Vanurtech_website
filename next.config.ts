import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@heroicons/react",
      "date-fns",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'backend.vanurmedia.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'aceternity.com',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.aceternity.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'vanurmedia.com' }],
        destination: 'https://www.vanurmedia.com/:path*',
        permanent: true,
      },
      {
        source: '/projects',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/projects/:path*',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/blog/whygoogleisntfindingyourwebsiteandhowtofixit',
        destination: '/blog/website-not-showing-on-google',
        permanent: true,
      },
      {
        source: '/blog/whyeverybusinessneedsaprofessionalwebsitedesigncompanyinindia',
        destination: '/blog/website-design-company-odisha',
        permanent: true,
      },
      {
        source: '/blog/whymobileoptimizationmattersforyourwebsite',
        destination: '/blog/mobile-friendly-website-why-it-matters',
        permanent: true,
      },
      {
        source: '/blog/the10bestitandsoftwarecompaniesinbhubaneswarin2026',
        destination: '/blog/it-software-companies-in-bhubaneswar',
        permanent: true,
      },
      {
        source: '/blog/roleofautomationinmodernitsolutions',
        destination: '/blog/business-automation-guide',
        permanent: true,
      },
      {
        source: '/blog/howfastloadingwebsitesincreasesales',
        destination: '/blog/website-speed-and-sales',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
};

export default nextConfig;