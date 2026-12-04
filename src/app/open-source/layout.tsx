import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'ওপেন সোর্স ও উন্মুক্ত অবদান',
  description:
    'Public repositories, Wikimedia contributions, and the Onuron ecosystem — open knowledge and community work by Joysriram Sarkar.',
  path: '/open-source',
});

export default function OpenSourceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
