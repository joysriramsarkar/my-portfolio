import type { Article as PrismaArticle } from '@/generated/prisma/client';
import { articles as seedArticles } from '@/data/writing';
import { getPrismaClient } from './prisma';

export type ArticleStatus = 'draft' | 'published';

export interface ArticleRecord {
  id: string;
  slug: string;
  status: ArticleStatus;
  titleEn: string;
  titleBn: string;
  excerptEn: string;
  excerptBn: string;
  contentEn: string;
  contentBn: string;
  category: string;
  categoryBn: string;
  readTimeEn: string | null;
  readTimeBn: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

function toRecord(row: PrismaArticle): ArticleRecord {  return {
    id: row.id,
    slug: row.slug,
    status: row.status === 'published' ? 'published' : 'draft',
    titleEn: row.titleEn,
    titleBn: row.titleBn,
    excerptEn: row.excerptEn,
    excerptBn: row.excerptBn,
    contentEn: row.contentEn,
    contentBn: row.contentBn,
    category: row.category,
    categoryBn: row.categoryBn,
    readTimeEn: row.readTimeEn,
    readTimeBn: row.readTimeBn,
    publishedAt: row.publishedAt ? row.publishedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

/** Neon can need a moment to wake from suspension; retry transient reads. */
async function withDbRetry<T>(operation: () => Promise<T>, attempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

/** Preview builds may not have database credentials; fall back quietly. */
function databaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/**
 * Static content is used as a read-only fallback if the database is
 * unreachable (e.g. a preview build without DATABASE_URL).
 */
function fallbackRecords(): ArticleRecord[] {
  return seedArticles.map((article) => ({
    id: `seed-${article.slug}`,
    slug: article.slug,
    status: 'published',
    titleEn: article.titleEn,
    titleBn: article.titleBn,
    excerptEn: article.excerptEn,
    excerptBn: article.excerptBn,
    contentEn: article.contentEn.join('\n\n'),
    contentBn: article.contentBn.join('\n\n'),
    category: article.category,
    categoryBn: article.categoryBn,
    readTimeEn: article.readTimeEn,
    readTimeBn: article.readTimeBn,
    publishedAt: new Date(article.date).toISOString(),
    createdAt: new Date(article.date).toISOString(),
    updatedAt: new Date(article.date).toISOString(),
  }));
}

export async function getPublishedArticles(): Promise<ArticleRecord[]> {
  if (!databaseConfigured()) return fallbackRecords();

  try {
    const rows = await withDbRetry(() =>
      getPrismaClient().article.findMany({
        where: { status: 'published' },
        orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      })
    );
    return rows.map(toRecord);
  } catch (error) {
    console.error('Could not load articles from PostgreSQL; using static fallback.', error);
    return fallbackRecords();
  }
}

export async function getPublishedArticleBySlug(slug: string): Promise<ArticleRecord | null> {
  if (!databaseConfigured()) {
    return fallbackRecords().find((article) => article.slug === slug) ?? null;
  }

  try {
    const row = await withDbRetry(() =>
      getPrismaClient().article.findFirst({
        where: { slug, status: 'published' },
      })
    );
    return row ? toRecord(row) : null;
  } catch (error) {
    console.error('Could not load article from PostgreSQL; using static fallback.', error);
    return fallbackRecords().find((article) => article.slug === slug) ?? null;
  }
}

export async function getAdminArticles(): Promise<ArticleRecord[]> {
  if (!databaseConfigured()) {
    throw new Error('DATABASE_URL is not configured. Add it to your environment variables.');
  }

  const rows = await withDbRetry(() =>
    getPrismaClient().article.findMany({
      orderBy: [{ updatedAt: 'desc' }],
    })
  );
  return rows.map(toRecord);
}

export async function getAdminArticleById(id: string): Promise<ArticleRecord | null> {
  if (!databaseConfigured()) {
    throw new Error('DATABASE_URL is not configured. Add it to your environment variables.');
  }

  const row = await withDbRetry(() => getPrismaClient().article.findUnique({ where: { id } }));
  return row ? toRecord(row) : null;
}

export function estimateReadTime(content: string, language: 'bn' | 'en'): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const perMinute = language === 'bn' ? 140 : 200;
  const minutes = Math.max(1, Math.ceil(words / perMinute));
  return language === 'bn' ? `${minutes} মিনিট পড়ার সময়` : `${minutes} min read`;
}

export function formatArticleDate(value: string | null, language: 'bn' | 'en'): string {
  if (!value) return language === 'bn' ? 'খসড়া' : 'Draft';
  return new Date(value).toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: language === 'bn' ? 'long' : 'short',
    year: 'numeric',
  });
}
