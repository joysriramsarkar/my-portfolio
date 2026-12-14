import type { Metadata } from 'next';

export const SITE_URL = 'https://www.joysriram.com';
const SITE_NAME = 'Joysriram Sarkar';

interface PageMetadataOptions {
  /** Page title without the site suffix. */
  title: string;
  description: string;
  /** Path starting with a slash, e.g. "/projects". */
  path: string;
  /** Optional type override — "article" for writing and case studies. */
  type?: 'website' | 'article';
}

/**
 * Builds consistent per-route metadata: canonical URL, bilingual alternates,
 * Open Graph and Twitter cards. Keeps every page's SEO in one shape.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: PageMetadataOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        bn: url,
        en: `${url}${url.includes('?') ? '&' : '?'}lang=en`,
      },
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: 'bn_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
