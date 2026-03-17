import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const urls: Array<URL> = [
  // Backend existing URLs
  new URL('https://alkhbaz.totplatform.net/**'),
  new URL('http://alkhbaz.totplatform.net/**'),
  new URL('https://beta.alkhbaz.totplatform.net/**'),
  new URL('http://beta.alkhbaz.totplatform.net/**'),
  new URL('https://dev.alkhbaz.totplatform.net/**'),
  new URL('http://dev.alkhbaz.totplatform.net/**'),
  new URL('https://backend.demo.totplatform.net/**'),
  new URL('http://backend.demo.totplatform.net/**'),

  // Google services
  new URL('https://*.google.com/**'),
  new URL('http://*.google.com/**'),
  new URL('https://*.googletagmanager.com/**'),
  new URL('http://*.googletagmanager.com/**'),
  new URL('https://*.google-analytics.com/**'),
  new URL('http://*.google-analytics.com/**'),
  new URL('https://*.googleapis.com/**'),
  new URL('http://*.googleapis.com/**'),
  new URL('https://*.tiktok.com/**'),
  new URL('http://*.tiktok.com/**'),

  // Font-specific domains
  new URL('https://fonts.googleapis.com/**'),
  new URL('http://fonts.googleapis.com/**'),
  new URL('https://fonts.gstatic.com/**'),
  new URL('http://fonts.gstatic.com/**'),

  // Other common services
  new URL('https://*.facebook.com/**'),
  new URL('http://*.facebook.com/**'),
  new URL('https://*.clarity.ms/**'),
  new URL('http://*.clarity.ms/**'),
  new URL('https://*.bing.com/**'),
  new URL('http://*.bing.com/**'),

  // CDN services that might host fonts
  new URL('https://*.cloudflare.com/**'),
  new URL('http://*.cloudflare.com/**'),
  new URL('https://*.bootstrapcdn.com/**'),
  new URL('http://*.bootstrapcdn.com/**'),
];

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' https: 'unsafe-eval' blob:;
    style-src 'self' 'unsafe-inline' ${urls.map((u) => u.hostname).join(' ')};
    img-src 'self' ${urls.map((u) => u.hostname).join(' ')} blob: data:;
    media-src 'self' data: blob: ${urls.map((u) => u.hostname).join(' ')};
    font-src 'self' ${urls.map((u) => u.hostname).join(' ')} data: blob:;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'self';
    child-src 'self' https: ${urls.map((u) => u.hostname).join(' ')};
    frame-src 'self' https: ${urls.map((u) => u.hostname).join(' ')};
    connect-src 'self' https: ${urls.map((u) => u.hostname).join(' ')};
    upgrade-insecure-requests;
  `;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  output: 'standalone',
  transpilePackages: ['@tot/ui-test', '@tot/core-test', '@tot/shared'],
  compiler: {
    removeConsole: process.env.NODE_ENV !== 'development',
  },
  images: {
    minimumCacheTTL: 14400, // 4 hours
    qualities: [50, 75, 100],
    contentDispositionType: 'inline',
    contentSecurityPolicy: cspHeader.replace(/\s+/g, ' ').trim(),
    remotePatterns: urls.concat(
      process.env.NODE_ENV === 'development' ? [new URL('http://localhost:8110/**')] : [],
    ),
    // Device-based breakpoints (used for `layout="responsive"` or `layout="fill"`)
    deviceSizes: [
      // Mobile devices
      360, // Small mobile
      375, // iPhone SE, iPhone 6/7/8
      390, // iPhone 12/13/14 Pro
      414, // iPhone Plus models
      428, // iPhone Pro Max

      // Tablets
      768, // iPad Mini, iPad
      810, // iPad Portrait
      834, // iPad Pro 10.5"
      1024, // iPad Landscape, Small laptops

      // Laptops & Desktops
      1280, // HD Laptops
      1366, // Common laptop resolution
      1440, // Medium desktops
      1536, // Common desktop
      1600, // Large desktops
      1920, // Full HD
      2560, // 2K displays
      3840, // 4K displays
    ],

    // Image variants for each breakpoint (used for `layout="fixed"` or `layout="intrinsic"`)
    imageSizes: [
      // Small icons & thumbnails
      16, // Favicon sizes
      32, // Small icons
      64, // App icons

      // Mobile optimized
      100, // Small avatars
      150, // Medium mobile images
      200, // Card images mobile
      250, // Featured images mobile

      // Tablet optimized
      300, // Medium tablet images
      350, // Gallery images

      // Desktop optimized
      400, // Sidebar images
      500, // Content images
      600, // Hero images medium
      750, // Large content images
    ],
  },
  webpack: (config, { isServer, dev }) => {
    // Client-side chunk optimization
    if (!isServer && !dev) {
      config.optimization.splitChunks = {
        chunks: 'all',
        minSize: 20000, // 20KB minimum
        maxSize: 200 * 1024, // 200KB maximum
        cacheGroups: {
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true,
          },
          vendors: {
            test: /[\\/]node_modules[\\/]/,
            priority: -10,
          },
        },
      };
    }
    return config;
  },
  async headers() {
    /* 
    ------- Headers ref ---------
    https://nextjs.org/docs/app/api-reference/config/next-config-js/headers
    https://www.geeksforgeeks.org/nextjs/next-js-security-headers/
    */
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.STORE_FRONT_DOMAIN ?? '', // Set your origin
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, OPTIONS', // "GET, POST, PUT, DELETE, OPTIONS"
          },
          {
            key: 'Access-Control-Allow-Headers',
            value:
              'Content-Type, Authorization, x-mob-api, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
            //You can use SAMEORIGIN as a value also.
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\s+/g, ' ').trim(),
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Access-Control-Max-Age',
            value: '86400',
          },
          {
            key: 'Access-Control-Expose-Headers',
            value: 'X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, Retry-After',
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
