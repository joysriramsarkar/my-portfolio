import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'উইকিমিডিয়া অবদান — Contributions',
  description:
    'Live Wikimedia contributions across Bengali Wikipedia, Wikimedia Commons, Wikidata, and Bengali Wikisource — edits made in the open.',
  path: '/contributions',
});

export default function ContributionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
