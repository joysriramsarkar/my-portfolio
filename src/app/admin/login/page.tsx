import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, LockKeyhole } from 'lucide-react';
import { isAdmin } from '@/lib/auth';
import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin login',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) {
    redirect('/admin/writing');
  }

  const { error } = await searchParams;

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, black, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 45%, black, transparent 78%)',
        }}
      />

      <div className="relative w-full max-w-sm">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to site
        </Link>

        <div className="rounded border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_24px_70px_-45px_rgba(0,0,0,0.4)]">
          <div className="mb-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-bengali)]">
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
            </div>
            <p className="section-label text-[var(--accent-bengali)]">PRIVATE AREA</p>
            <h1 className="mt-1 text-xl font-bold text-[var(--text)]">Admin sign in</h1>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Sign in with the admin password to write and edit articles.
              <span className="mt-1 block">লেখা তৈরি ও সম্পাদনা করতে পাসওয়ার্ড দিন।</span>
            </p>
          </div>

          <LoginForm error={error} />
        </div>

        <p className="mt-4 text-center text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--text-faint)]">
          joysriram.com / admin
        </p>
      </div>
    </main>
  );
}
