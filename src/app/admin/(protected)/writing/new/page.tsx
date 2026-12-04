import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/auth';
import ArticleEditor from '../ArticleEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'New article — Admin',
  robots: { index: false, follow: false },
};

export default async function NewArticlePage() {
  await requireAdmin();
  return <ArticleEditor mode="new" />;
}
