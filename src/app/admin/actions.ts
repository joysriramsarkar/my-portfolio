'use server';

import { Prisma } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { estimateReadTime } from '@/lib/articles';
import { clearSession, createSession, isAdmin, verifyPassword } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export interface LoginState {
  error?: string;
}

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

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_SECRET) {
    return {
      error:
        'Admin access is not configured on this deployment. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET.',
    };
  }

  const password = String(formData.get('password') ?? '');

  if (!password) {
    return { error: 'পাসওয়ার্ড লিখুন।' };
  }
  if (!verifyPassword(password)) {
    return { error: 'পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।' };
  }

  await createSession();
  redirect('/admin/writing');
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
      const existing = await prisma.article.findUnique({ where: { id } });
      if (!existing) {
        return { error: 'This article no longer exists.' };
      }

      await prisma.article.update({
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
      await prisma.article.create({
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

  const article = await prisma.article.findUnique({ where: { id } });
  if (!article) {
    redirect('/admin/writing');
  }

  await prisma.article.delete({ where: { id } });

  revalidatePath('/writing');
  revalidatePath(`/writing/${article.slug}`);
  revalidatePath('/admin/writing');
  redirect('/admin/writing?deleted=1');
}
