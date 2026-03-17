import type { Metadata } from 'next';

const defaultMetadata: Metadata = {
  title: process.env.SITE_NAME ?? 'Totplatform',
  description:
    process.env.SITE_DESCRIPTION ??
    'TOT is a leading provider of integrated digital business solutions, committed to being your dedicated partner in the realm of digital transformation',
  keywords: [...((process.env.SITE_KEYWORDS?.split(',') ?? []) || '')],
  metadataBase: new URL(process.env.SITE_DOMAIN ?? 'https://totplatform.com'),
  alternates: {
    canonical: '/en',
    languages: {
      ar: '/ar',
      en: '/en',
    },
  },
  openGraph: {
    title: process.env.SITE_NAME ?? 'Totplatform',
    description:
      process.env.SITE_DESCRIPTION ??
      'TOT is a leading provider of integrated digital business solutions, committed to being your dedicated partner in the realm of digital transformation',
    type: 'website',
    locale: 'en_US',
    url: new URL(process.env.SITE_DOMAIN ?? 'https://totplatform.com'),
    siteName: process.env.SITE_NAME ?? 'Totplatform',
    images: [
      {
        url: 'https://totplatform.com/_next/static/media/logo.6671ab9f.svg',
        width: 400,
        height: 200,
        alt: process.env.SITE_NAME ?? 'Totplatform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: process.env.SITE_NAME ?? 'Totplatform',
    description:
      process.env.SITE_DESCRIPTION ??
      'TOT is a leading provider of integrated digital business solutions, committed to being your dedicated partner in the realm of digital transformation',
    images: [
      {
        url: 'https://totplatform.com/_next/static/media/logo.6671ab9f.svg',
        width: 400,
        height: 200,
        alt: process.env.SITE_NAME ?? 'Totplatform',
      },
    ],
  },
};

export const generateMetadata = async (
  metaProps: Metadata & { params?: Promise<{ locale: 'ar' | 'en' }> } = {},
): Promise<Metadata> => {
  return {
    ...defaultMetadata,
    ...metaProps,
  };
};

// export const generate = (
//   title?: string,
//   overrides: Partial<Metadata> = {}
// ): Metadata => {
//   return {
//     ...defaultMetadata,
//     ...overrides,
//     title: title ?? defaultMetadata.title,
//     openGraph: {
//       ...defaultMetadata.openGraph,
//       ...overrides.openGraph,
//       title: title ?? defaultMetadata.openGraph?.title,
//       siteName: title ?? defaultMetadata.openGraph?.siteName,
//     },
//     twitter: {
//       ...defaultMetadata.twitter,
//       ...overrides.twitter,
//       title: title ?? defaultMetadata.twitter?.title,
//     },
//   };
// };

// export const getMetaData = (metaProps: Metadata = {}): Metadata => ({
//   ...defaultMetadata,
//   ...metaProps,
// });
