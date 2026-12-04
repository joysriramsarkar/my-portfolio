'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, BookMarked, PenLine } from 'lucide-react';
import SiteHeader from '@/components/layout/Navbar';
import SiteFooter from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import type { ArticleRecord } from '@/lib/articles';

interface WritingListProps {
  articles: ArticleRecord[];
}

function formatDate(value: string | null, isBn: boolean): string {
  if (!value) return isBn ? 'খসড়া' : 'Draft';
  return new Date(value).toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: isBn ? 'long' : 'short',
    year: 'numeric',
  });
}

export default function WritingList({ articles }: WritingListProps) {
  const { language, isBn, toggleLanguage } = useLanguage();

  return (
    <div className={`min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col ${isBn ? 'font-hind-siliguri' : 'font-sans'}`}>
      <SiteHeader language={language} onToggleLanguage={toggleLanguage} />

      <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 pt-24 pb-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-bengali)] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          {isBn ? 'হোমে ফিরে যান' : 'Back to Home'}
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <BookMarked className="w-5 h-5 text-[var(--accent-bengali)]" aria-hidden="true" />
            <p className="section-label text-[var(--accent-bengali)]">ESSAYS &amp; TECHNICAL NOTES</p>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[var(--text)] tracking-tight mb-4">
            {isBn ? 'প্রযুক্তি ও চিন্তার নোট' : 'Writing & Technical Notes'}
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
            {isBn
              ? 'সফটওয়্যার আর্কিটেকচার, বাংলা কম্পিউটিংয়ের চ্যালেঞ্জ, AI-সহায়ক কোডিং এবং নতুন প্রজেক্ট তৈরির ব্যক্তিগত পর্যবেক্ষণ।'
              : 'Reflections on software architecture, Bengali Unicode challenges, AI-assisted execution, and lessons from shipping real projects.'}
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="rounded border border-dashed border-[var(--border)] py-20 text-center">
            <PenLine className="mx-auto mb-3 h-5 w-5 text-[var(--text-faint)]" aria-hidden="true" />
            <p className="text-sm text-[var(--text-muted)]">
              {isBn ? 'এখনো কোনো লেখা প্রকাশিত হয়নি।' : 'No essays have been published yet.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {articles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx, 6) * 0.05 }}
                className="group py-8"
              >
                <div className="mb-2 flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-faint)]">
                  <span className="section-label text-[var(--accent-tech)]">
                    {isBn ? article.categoryBn || article.category : article.category}
                  </span>
                  <span>•</span>
                  <span>{formatDate(article.publishedAt, isBn)}</span>
                  {(article.readTimeEn || article.readTimeBn) && (
                    <>
                      <span>•</span>
                      <span>{isBn ? article.readTimeBn || article.readTimeEn : article.readTimeEn}</span>
                    </>
                  )}
                </div>

                <h2 className="mb-3 text-xl sm:text-2xl font-bold text-[var(--text)] transition-colors group-hover:text-[var(--accent-bengali)]">
                  <Link
                    href={`/writing/${article.slug}?lang=${language}`}
                    className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
                  >
                    {isBn ? article.titleBn || article.titleEn : article.titleEn}
                  </Link>
                </h2>

                <p className="mb-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                  {isBn ? article.excerptBn || article.excerptEn : article.excerptEn}
                </p>

                <Link
                  href={`/writing/${article.slug}?lang=${language}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-bengali)] hover:underline"
                >
                  {isBn ? 'সম্পূর্ণ পড়ুন' : 'Read essay'}
                  <span aria-hidden="true">→</span>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </main>

      <SiteFooter language={language} />
    </div>
  );
}
