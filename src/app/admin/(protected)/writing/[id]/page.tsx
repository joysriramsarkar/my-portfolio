import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { getAdminArticleById } from '@/lib/articles';
import ArticleEditor from '../ArticleEditor';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Edit article — Admin',
  robots: { index: false, follow: false },
};

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await requireAdmin();
  const article = await getAdminArticleById(id);

  if (!article) {
    notFound();
  }

  return <ArticleEditor mode="edit" article={article} />;
}
