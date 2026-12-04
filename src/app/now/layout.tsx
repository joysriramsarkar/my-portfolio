import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'এখন — Now',
  description:
    'A living snapshot of what Joysriram Sarkar is building, learning, and exploring right now — projects, tools, and current focus areas.',
  path: '/now',
});

export default function NowLayout({ children }: { children: React.ReactNode }) {
  return children;
}
