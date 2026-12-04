import Link from 'next/link';
import { ExternalLink, LogOut, Plus } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { logoutAction } from '../actions';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-[var(--surface-2)] text-[var(--text)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-5">
            <Link href="/admin/writing" className="text-sm font-semibold">
              Portfolio <span className="text-[var(--accent-bengali)]">Admin</span>
            </Link>
            <nav className="hidden items-center gap-1 text-xs sm:flex" aria-label="Admin navigation">
              <Link
                href="/admin/writing"
                className="rounded px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
              >
                Writing
              </Link>
              <Link
                href="/admin/writing/new"
                className="inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                New article
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              View site
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
              >
                <LogOut className="h-3 w-3" aria-hidden="true" />
                Logout
              </button>
            </form>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-6xl px-5 py-10 sm:px-8"
      >
        {children}
      </main>
    </div>
  );
}
