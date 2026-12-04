import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'ভিজ্যুয়াল ডিজাইন ও গ্রাফিক্স',
  description:
    'A gallery of visual experiments and graphics — AI-assisted artwork, data visualisation concepts, and design studies by Joysriram Sarkar.',
  path: '/designs',
});

export default function DesignsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
