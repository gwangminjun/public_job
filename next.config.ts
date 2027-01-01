import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Read with fs at runtime, which file tracing does not reliably detect.
  outputFileTracingIncludes: {
    '/api/portfolio/weekly{,/**}': ['./data/weekly/*.json'],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pokemontcg.io',
      },
    ],
  },
};

export default nextConfig;
