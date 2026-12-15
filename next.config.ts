import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    // Old Abinandana URLs keep working.
    return [
      { source: '/projects/:slug', destination: '/property/:slug', permanent: true },
      { source: '/completed-projects/:slug', destination: '/property/:slug', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // Home hero film frames: same week-long cache, so a second visit starts instantly.
        source: '/video/frames/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      {
        // Page-hero clips: cache for a week so repeat visits don't re-download them.
        source: '/video/:file(.*-hero\\.mp4)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
