import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'আমার সম্পর্কে — About',
  description:
    'The story of Joysriram Sarkar — a Bengali-first builder from Siliguri working across AI-assisted engineering, open source, and language technology.',
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
