import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'লেখা ও টেকনিক্যাল নোট — Writing',
  description:
    'Essays and working notes on software architecture, Bengali Unicode and grapheme handling, AI-assisted engineering, and lessons from shipping real products.',
  path: '/writing',
});

export default function WritingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
