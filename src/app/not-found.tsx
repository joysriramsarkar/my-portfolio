import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center px-5 sm:px-8 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 55% at 50% 50%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 55% at 50% 50%, black, transparent 75%)',
        }}
      />

      <div className="relative w-full max-w-xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 mb-8">
          <Compass className="w-3.5 h-3.5 text-[var(--accent-bengali)]" aria-hidden="true" />
          <span className="section-label text-[var(--text-muted)]">404 / NOT FOUND</span>
        </div>

        <p className="font-mono text-6xl sm:text-8xl font-bold text-[var(--accent-bengali)] leading-none mb-6">
          404
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold mb-3">
          এই পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-8">
          The page you are looking for may have moved, or the link is incomplete.
          <span className="block mt-1">আপনি যে পৃষ্ঠাটি খুঁজছেন সেটি সরানো হয়েছে অথবা লিংকটি ভুল।</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[var(--accent-bengali)] hover:bg-[var(--accent-bengali-light)] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            হোমে ফিরে যান / Back home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] text-sm font-medium px-5 py-2.5 rounded transition-colors"
          >
            প্রজেক্ট দেখুন / Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
