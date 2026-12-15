'use server';

import { Prisma } from '@/generated/prisma/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { estimateReadTime } from '@/lib/articles';
import { clearSession, isAdmin } from '@/lib/auth';
import { getPrismaClient } from '@/lib/prisma';

export interface ArticleFormState {
  error?: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function logoutAction(): Promise<void> {
  await clearSession();
  redirect('/admin/login');
}

const articleSchema = z.object({
  titleEn: z.string().trim().min(1, 'English title is required.'),
  titleBn: z.string().trim().optional(),
  slug: z
    .string()
    .trim()
    .min(1, 'Slug is required.')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug may only contain lowercase letters, numbers and hyphens.'),
  excerptEn: z.string().trim().optional(),
  excerptBn: z.string().trim().optional(),
  contentEn: z.string().optional(),
  contentBn: z.string().optional(),
  category: z.string().trim().min(1, 'Category is required.'),
  categoryBn: z.string().trim().optional(),
});

export async function saveArticleAction(
  _prevState: ArticleFormState,
  formData: FormData
): Promise<ArticleFormState> {
  if (!(await isAdmin())) {
    return { error: 'Your session has expired. Please sign in again.' };
  }

  const id = String(formData.get('id') ?? '').trim();
  const rawStatus = String(formData.get('status') ?? 'draft');
  const status = rawStatus === 'published' ? 'published' : 'draft';

  const parsed = articleSchema.safeParse({
    titleEn: formData.get('titleEn'),
    titleBn: formData.get('titleBn'),
    slug: formData.get('slug') || slugify(String(formData.get('titleEn') ?? '')),
    excerptEn: formData.get('excerptEn'),
    excerptBn: formData.get('excerptBn'),
    contentEn: formData.get('contentEn'),
    contentBn: formData.get('contentBn'),
    category: formData.get('category') || 'Engineering',
    categoryBn: formData.get('categoryBn'),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? 'Please check the form fields.' };
  }

  const input = parsed.data;
  const titleBn = input.titleBn ?? '';
  const excerptEn = input.excerptEn ?? '';
  const excerptBn = input.excerptBn ?? '';
  const contentEn = input.contentEn ?? '';
  const contentBn = input.contentBn ?? '';
  const category = input.category;
  const categoryBn = input.categoryBn || category;

  if (!contentEn.trim() && !contentBn.trim()) {
    return { error: 'Write some content before saving.' };
  }

  try {
    if (id) {
      const existing = await getPrismaClient().article.findUnique({ where: { id } });
      if (!existing) {
        return { error: 'This article no longer exists.' };
      }

      await getPrismaClient().article.update({
        where: { id },
        data: {
          slug: input.slug,
          status,
          titleEn: input.titleEn,
          titleBn,
          excerptEn,
          excerptBn,
          contentEn,
          contentBn,
          category,
          categoryBn,
          readTimeEn: contentEn.trim() ? estimateReadTime(contentEn, 'en') : null,
          readTimeBn: contentBn.trim() ? estimateReadTime(contentBn, 'bn') : null,
          publishedAt:
            status === 'published' ? existing.publishedAt ?? new Date() : null,
        },
      });
    } else {
      await getPrismaClient().article.create({
        data: {
          slug: input.slug,
          status,
          titleEn: input.titleEn,
          titleBn,
          excerptEn,
          excerptBn,
          contentEn,
          contentBn,
          category,
          categoryBn,
          readTimeEn: contentEn.trim() ? estimateReadTime(contentEn, 'en') : null,
          readTimeBn: contentBn.trim() ? estimateReadTime(contentBn, 'bn') : null,
          publishedAt: status === 'published' ? new Date() : null,
        },
      });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return { error: 'This slug is already used by another article. Choose a different slug.' };
    }
    console.error('Failed to save article', error);
    return { error: 'Could not save the article. Please try again.' };
  }

  revalidatePath('/writing');
  revalidatePath(`/writing/${input.slug}`);
  revalidatePath('/admin/writing');
  redirect('/admin/writing?saved=1');
}

export async function deleteArticleAction(formData: FormData): Promise<void> {
  if (!(await isAdmin())) {
    redirect('/admin/login');
  }

  const id = String(formData.get('id') ?? '').trim();
  if (!id) {
    redirect('/admin/writing');
  }

  const article = await getPrismaClient().article.findUnique({ where: { id } });
  if (!article) {
    redirect('/admin/writing');
  }

  await getPrismaClient().article.delete({ where: { id } });

  revalidatePath('/writing');
  revalidatePath(`/writing/${article.slug}`);
  revalidatePath('/admin/writing');
  redirect('/admin/writing?deleted=1');
}
