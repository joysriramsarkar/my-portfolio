import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedArticleBySlug, getPublishedArticles } from '@/lib/articles';
import ArticleView from './ArticleView';

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) return {};

  const title = article.titleEn;
  const desc = article.excerptEn;
  const url = `https://www.joysriram.com/writing/${article.slug}`;

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: {
        bn: `${url}?lang=bn`,
        en: `${url}?lang=en`,
      },
    },
    openGraph: {
      title: `${title} | Joysriram Sarkar`,
      description: desc,
      url,
      type: 'article',
      publishedTime: article.publishedAt ?? undefined,
      authors: ['Joysriram Sarkar'],
      locale: 'bn_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Joysriram Sarkar`,
      description: desc,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) notFound();

  return <ArticleView article={article} />;
}
