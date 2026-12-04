import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Personal Brand Studio runs its own `next dev` (NEXT_DIST_DIR=.next-preview)
  // to preview drafts, so a regular `npm run build` can run at the same time.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
