import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'প্রজেক্ট আর্কাইভ — Projects',
  description:
    'Everything I have built, explored, and experimented with — Bengali computing tools, software products, developer utilities, and language-design experiments.',
  path: '/projects',
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
