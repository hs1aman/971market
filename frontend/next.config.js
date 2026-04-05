/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  
  // Image optimization for Cloudflare
  images: {
    unoptimized: true, // Cloudflare handles this
    domains: [
      'localhost',
      '971market.pages.dev',
      '971market.ae',
      'via.placeholder.com',
      'r2.example.com',
      'r2.971market.com',
    ],
  },
  
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
    NEXT_PUBLIC_SUPPORT_PHONE: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+971543116851',
    NEXT_PUBLIC_SUPPORT_WHATSAPP: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || '971543116851',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://971market.ae',
  },
  
  // Cloudflare Pages optimization
  output: process.env.CF_PAGES ? 'standalone' : undefined,
  
  // Experimental features
  experimental: {
    optimizePackageImports: ['react-icons'],
  },
  
  // Headers for Cloudflare
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
