import type { Metadata } from 'next';
import Link from 'next/link';
import { Eye, PencilLine, Plus } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { formatArticleDate, getAdminArticles } from '@/lib/articles';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Writing — Admin',
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}

export default async function AdminWritingPage({ searchParams }: PageProps) {
  await requireAdmin();

  const [articles, params] = await Promise.all([getAdminArticles(), searchParams]);
  const published = articles.filter((article) => article.status === 'published').length;
  const drafts = articles.length - published;

  const notice =
    params.saved === '1'
      ? 'Article saved.'
      : params.deleted === '1'
        ? 'Article deleted.'
        : null;

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="section-label text-[var(--accent-bengali)]">CONTENT</p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Writing</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {published} published · {drafts} draft{articles.length === 1 ? '' : 's'}
          </p>
        </div>
        <Link
          href="/admin/writing/new"
          className="inline-flex items-center justify-center gap-2 rounded bg-[var(--accent-bengali)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-bengali-light)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New article
        </Link>
      </div>

      {notice && (
        <p
          role="status"
          className="mb-5 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          {notice}
        </p>
      )}

      {articles.length === 0 ? (
        <div className="rounded border border-dashed border-[var(--border)] bg-[var(--surface)] py-20 text-center">
          <PencilLine className="mx-auto mb-3 h-5 w-5 text-[var(--text-faint)]" aria-hidden="true" />
          <p className="text-sm font-medium text-[var(--text)]">No articles yet</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Create your first essay and publish it when you are ready.
          </p>
          <Link
            href="/admin/writing/new"
            className="mt-5 inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium transition-colors hover:border-[var(--accent-bengali)] hover:text-[var(--accent-bengali)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            New article
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded border border-[var(--border)] bg-[var(--surface)]">
          <div className="hidden grid-cols-[1fr_7rem_9rem_8rem] gap-4 border-b border-[var(--border)] bg-[var(--surface-2)] px-5 py-2.5 sm:grid">
            <span className="section-label">Article</span>
            <span className="section-label">Status</span>
            <span className="section-label">Updated</span>
            <span className="section-label text-right">Actions</span>
          </div>

          <ul className="divide-y divide-[var(--border)]">
            {articles.map((article) => (
              <li
                key={article.id}
                className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-[var(--surface-2)]/50 sm:grid-cols-[1fr_7rem_9rem_8rem] sm:items-center sm:gap-4"
              >
                <div className="min-w-0">
                  <Link
                    href={`/admin/writing/${article.id}`}
                    className="block truncate text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-bengali)]"
                  >
                    {article.titleEn}
                  </Link>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--text-faint)]">
                    /writing/{article.slug}
                  </p>
                </div>

                <div>
                  <span
                    className={`status-badge ${
                      article.status === 'published' ? 'status-live' : 'status-archived'
                    }`}
                  >
                    {article.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </div>

                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {formatArticleDate(article.updatedAt, 'en')}
                </p>

                <div className="flex items-center gap-3 sm:justify-end">
                  <Link
                    href={`/admin/writing/${article.id}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-bengali)] hover:underline"
                  >
                    <PencilLine className="h-3 w-3" aria-hidden="true" />
                    Edit
                  </Link>
                  {article.status === 'published' && (
                    <a
                      href={`/writing/${article.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                    >
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      View
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
