'use client';

import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { ArticleRecord } from '@/lib/articles';

function formatDate(value: string | null, isBn: boolean): string {
  if (!value) return isBn ? 'খসড়া' : 'Draft';
  return new Date(value).toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function ArticleView({ article }: { article: ArticleRecord }) {
  const { language, setLanguage } = useLanguage();
  const isBn = language === 'bn';
  const title = isBn ? article.titleBn || article.titleEn : article.titleEn;
  const excerpt = isBn ? article.excerptBn || article.excerptEn : article.excerptEn;
  const content = isBn ? article.contentBn || article.contentEn : article.contentEn;
  const category = isBn ? article.categoryBn || article.category : article.category;
  const readTime = isBn ? article.readTimeBn || article.readTimeEn : article.readTimeEn;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: isBn ? 'bn' : 'en',
    url: `https://www.joysriram.com/writing/${article.slug}`,
    author: {
      '@type': 'Person',
      name: 'Joysriram Sarkar',
      url: 'https://www.joysriram.com',
    },
    publisher: {
      '@type': 'Person',
      name: 'Joysriram Sarkar',
    },
  };

  return (
    <div
      className={`min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col ${
        isBn ? 'font-hind-siliguri' : 'font-sans'
      }`}
    >
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/95 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? 'সব লেখা' : 'All Writing'}
          </Link>
          <div
            role="group"
            aria-label={isBn ? 'ভাষা নির্বাচন' : 'Language selection'}
            className="flex items-center gap-0.5 rounded border border-[var(--border)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              aria-pressed={isBn}
              className={`rounded-sm px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.08em] transition-colors ${
                isBn ? 'bg-[var(--accent-bengali)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={!isBn}
              className={`rounded-sm px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.08em] transition-colors ${
                !isBn ? 'bg-[var(--accent-bengali)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />

        <header className="mb-10 border-b border-[var(--border)] pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-faint)]">
            <span className="section-label text-[var(--accent-tech)]">{category}</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {formatDate(article.publishedAt, isBn)}
            </span>
            {readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {readTime}
              </span>
            )}
          </div>

          <h1 className="mb-5 text-2xl font-bold leading-tight text-[var(--text)] sm:text-4xl">
            {title}
          </h1>

          <p className="text-base italic leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {excerpt}
          </p>
        </header>

        <div className="article-body">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-bengali)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? 'সব লেখার তালিকায় ফিরুন' : 'Back to all articles'}
          </Link>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-faint)]">
            <Tag className="h-3 w-3" aria-hidden="true" />
            www.joysriram.com/writing
          </span>
        </div>
      </main>
    </div>
  );
}
