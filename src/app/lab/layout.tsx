import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'ডিজিটাল ল্যাব — The Lab',
  description:
    'An open laboratory of things I am learning, testing, and researching — from AI-assisted development and CSS architecture to language design and Bengali computing.',
  path: '/lab',
});

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
