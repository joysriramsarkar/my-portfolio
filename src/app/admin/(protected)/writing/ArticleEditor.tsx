'use client';

import { useActionState, useRef, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft,
  Bold,
  Eye,
  Heading2,
  Link2,
  List,
  Loader2,
  Save,
  Trash2,
} from 'lucide-react';
import type { ArticleRecord } from '@/lib/articles';
import { deleteArticleAction, saveArticleAction, type ArticleFormState } from '../../actions';

interface ArticleEditorProps {
  mode: 'new' | 'edit';
  article?: ArticleRecord;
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

function countWords(value: string): number {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

const initialState: ArticleFormState = {};

export default function ArticleEditor({ mode, article }: ArticleEditorProps) {
  const [state, formAction, pending] = useActionState(saveArticleAction, initialState);

  const [language, setLanguage] = useState<'bn' | 'en'>('bn');
  const [view, setView] = useState<'write' | 'preview'>('write');
  const [status, setStatus] = useState<'draft' | 'published'>(article?.status ?? 'draft');

  const [titleEn, setTitleEn] = useState(article?.titleEn ?? '');
  const [slug, setSlug] = useState(article?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(article?.slug));
  const [contentBn, setContentBn] = useState(article?.contentBn ?? '');
  const [contentEn, setContentEn] = useState(article?.contentEn ?? '');

  const bnRef = useRef<HTMLTextAreaElement>(null);
  const enRef = useRef<HTMLTextAreaElement>(null);

  const activeContent = language === 'bn' ? contentBn : contentEn;
  const words = countWords(activeContent);
  const minutes = Math.max(1, Math.ceil(words / (language === 'bn' ? 140 : 200)));
  const isPublished = status === 'published';

  function handleTitleEnChange(value: string) {
    setTitleEn(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function wrapSelection(before: string, after: string, fallback: string) {
    const element = language === 'bn' ? bnRef.current : enRef.current;
    if (!element) return;

    const value = activeContent;
    const start = element.selectionStart ?? value.length;
    const end = element.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || fallback;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);

    if (language === 'bn') setContentBn(next);
    else setContentEn(next);

    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  const inputClass =
    'w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--accent-bengali)]';
  const labelClass = 'mb-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--text-faint)]';

  return (
    <div>
      <form action={formAction}>
        {article && <input type="hidden" name="id" value={article.id} />}

        {/* Header */}
        <div className="mb-8">
          <Link
            href="/admin/writing"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All articles
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="section-label text-[var(--accent-bengali)]">
                {mode === 'new' ? 'NEW ARTICLE' : 'EDIT ARTICLE'}
              </p>
              <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                {titleEn || (mode === 'new' ? 'Untitled article' : article?.titleEn)}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {article?.status === 'published' && (
                <a
                  href={`/writing/${article.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  View live
                </a>
              )}
              <Link
                href="/admin/writing"
                className="rounded px-3 py-2 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 rounded bg-[var(--accent-bengali)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-bengali-light)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {isPublished ? 'Save & publish' : 'Save draft'}
              </button>
            </div>
          </div>
        </div>

        {state.error && (
          <p
            role="alert"
            className="mb-6 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
          >
            {state.error}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_290px]">
          {/* Main column */}
          <div className="space-y-6">
            <section className="rounded border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="titleEn" className={labelClass}>
                    Title — English (required)
                  </label>
                  <input
                    id="titleEn"
                    name="titleEn"
                    value={titleEn}
                    onChange={(event) => handleTitleEnChange(event.target.value)}
                    required
                    className={`${inputClass} text-base font-medium`}
                    placeholder="How I build software with AI"
                  />
                </div>

                <div>
                  <label htmlFor="titleBn" className={labelClass}>
                    Title — বাংলা
                  </label>
                  <input
                    id="titleBn"
                    name="titleBn"
                    defaultValue={article?.titleBn ?? ''}
                    className={`${inputClass} font-hind`}
                    placeholder="আমি কীভাবে AI ব্যবহার করে সফটওয়্যার বানাই"
                  />
                  <p className="mt-1 text-[10px] text-[var(--text-faint)]">
                    খালি রাখলে ইংরেজি শিরোনাম ব্যবহার হবে।
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="excerptEn" className={labelClass}>
                      Excerpt — English
                    </label>
                    <textarea
                      id="excerptEn"
                      name="excerptEn"
                      defaultValue={article?.excerptEn ?? ''}
                      rows={3}
                      className={inputClass}
                      placeholder="A short summary shown in the writing list and search results."
                    />
                  </div>
                  <div>
                    <label htmlFor="excerptBn" className={labelClass}>
                      Excerpt — বাংলা
                    </label>
                    <textarea
                      id="excerptBn"
                      name="excerptBn"
                      defaultValue={article?.excerptBn ?? ''}
                      rows={3}
                      className={`${inputClass} font-hind`}
                      placeholder="সংক্ষিপ্ত সারাংশ"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Content editor */}
            <section className="overflow-hidden rounded border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
                <div className="flex items-center gap-1" role="group" aria-label="Content language">
                  <button
                    type="button"
                    onClick={() => setLanguage('bn')}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                      language === 'bn'
                        ? 'bg-[var(--accent-bengali)] text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                      language === 'en'
                        ? 'bg-[var(--accent-bengali)] text-white'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    English
                  </button>
                </div>

                <div className="flex items-center gap-1" role="group" aria-label="Editor view">
                  <button
                    type="button"
                    onClick={() => setView('write')}
                    className={`rounded px-2.5 py-1 text-xs transition-colors ${
                      view === 'write'
                        ? 'bg-[var(--surface-2)] font-medium text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('preview')}
                    className={`rounded px-2.5 py-1 text-xs transition-colors ${
                      view === 'preview'
                        ? 'bg-[var(--surface-2)] font-medium text-[var(--text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    Preview
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                <button
                  type="button"
                  onClick={() => wrapSelection('## ', '', 'Heading')}
                  className="rounded p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  aria-label="Insert heading"
                  title="Heading"
                >
                  <Heading2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => wrapSelection('**', '**', 'bold text')}
                  className="rounded p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  aria-label="Insert bold text"
                  title="Bold"
                >
                  <Bold className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => wrapSelection('[', '](https://)', 'link text')}
                  className="rounded p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  aria-label="Insert link"
                  title="Link"
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => wrapSelection('- ', '', 'list item')}
                  className="rounded p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                  aria-label="Insert list item"
                  title="List"
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="ml-auto font-mono text-[10px] text-[var(--text-faint)]">
                  {words} words · ~{minutes} min read
                </span>
              </div>

              <div className={view === 'write' ? 'block' : 'hidden'}>
                <label htmlFor="contentBn" className="sr-only">
                  Bengali content
                </label>
                <textarea
                  ref={bnRef}
                  id="contentBn"
                  name="contentBn"
                  value={contentBn}
                  onChange={(event) => setContentBn(event.target.value)}
                  rows={20}
                  className={`block w-full resize-y bg-[var(--bg)] px-4 py-4 font-hind text-sm leading-relaxed text-[var(--text)] outline-none ${
                    language === 'bn' ? '' : 'hidden'
                  }`}
                  placeholder="এখানে বাংলা লেখা লিখুন… Markdown সমর্থিত।"
                />
                <label htmlFor="contentEn" className="sr-only">
                  English content
                </label>
                <textarea
                  ref={enRef}
                  id="contentEn"
                  name="contentEn"
                  value={contentEn}
                  onChange={(event) => setContentEn(event.target.value)}
                  rows={20}
                  className={`block w-full resize-y bg-[var(--bg)] px-4 py-4 text-sm leading-relaxed text-[var(--text)] outline-none ${
                    language === 'en' ? '' : 'hidden'
                  }`}
                  placeholder="Write in English… Markdown is supported."
                />
              </div>

              {view === 'preview' && (
                <div className="article-body min-h-[36rem] px-4 py-5 sm:px-6">
                  {activeContent.trim() ? (
                    <ReactMarkdown>{activeContent}</ReactMarkdown>
                  ) : (
                    <p className="text-sm text-[var(--text-faint)]">Nothing to preview yet.</p>
                  )}
                </div>
              )}

              <div className="border-t border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[10px] text-[var(--text-faint)]">
                Markdown: <code className="font-mono">## Heading</code> ·{' '}
                <code className="font-mono">**bold**</code> ·{' '}
                <code className="font-mono">- list</code> ·{' '}
                <code className="font-mono">[link](https://)</code> ·{' '}
                <code className="font-mono">![image](url)</code>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <section className="rounded border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="section-label mb-3">Publishing</p>
              <div className="space-y-2">
                <label className="flex cursor-pointer items-start gap-2 rounded border border-[var(--border)] p-2.5 transition-colors has-[:checked]:border-[var(--accent-bengali)] has-[:checked]:bg-[var(--accent-bengali-bg)]">
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={status === 'draft'}
                    onChange={() => setStatus('draft')}
                    className="mt-0.5 accent-[var(--accent-bengali)]"
                  />
                  <span>
                    <span className="block text-xs font-medium text-[var(--text)]">Draft</span>
                    <span className="block text-[10px] text-[var(--text-muted)]">
                      Visible only inside the admin.
                    </span>
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-2 rounded border border-[var(--border)] p-2.5 transition-colors has-[:checked]:border-[var(--accent-bengali)] has-[:checked]:bg-[var(--accent-bengali-bg)]">
                  <input
                    type="radio"
                    name="status"
                    value="published"
                    checked={status === 'published'}
                    onChange={() => setStatus('published')}
                    className="mt-0.5 accent-[var(--accent-bengali)]"
                  />
                  <span>
                    <span className="block text-xs font-medium text-[var(--text)]">Published</span>
                    <span className="block text-[10px] text-[var(--text-muted)]">
                      Live on /writing immediately.
                    </span>
                  </span>
                </label>
              </div>
            </section>

            <section className="rounded border border-[var(--border)] bg-[var(--surface)] p-5">
              <label htmlFor="slug" className="section-label mb-2 block">
                Slug
              </label>
              <input
                id="slug"
                name="slug"
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugTouched(true);
                }}
                required
                className={`${inputClass} font-mono text-xs`}
                placeholder="my-article-slug"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <p className="truncate font-mono text-[10px] text-[var(--text-faint)]">
                  /writing/{slug || '…'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSlug(slugify(titleEn));
                    setSlugTouched(true);
                  }}
                  className="shrink-0 text-[10px] font-medium text-[var(--accent-bengali)] hover:underline"
                >
                  From title
                </button>
              </div>
            </section>

            <section className="rounded border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="section-label mb-3">Category</p>
              <div className="space-y-3">
                <div>
                  <label htmlFor="category" className={labelClass}>
                    English
                  </label>
                  <input
                    id="category"
                    name="category"
                    defaultValue={article?.category ?? 'Engineering'}
                    className={`${inputClass} text-xs`}
                  />
                </div>
                <div>
                  <label htmlFor="categoryBn" className={labelClass}>
                    বাংলা
                  </label>
                  <input
                    id="categoryBn"
                    name="categoryBn"
                    defaultValue={article?.categoryBn ?? 'ইঞ্জিনিয়ারিং'}
                    className={`${inputClass} font-hind text-xs`}
                  />
                </div>
              </div>
            </section>

            {mode === 'edit' && article && (
              <section className="rounded border border-red-200 bg-red-50/60 p-5 dark:border-red-900/60 dark:bg-red-950/20">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-red-700 dark:text-red-300">
                  Danger zone
                </p>
                <p className="mb-3 text-[11px] leading-relaxed text-red-700/80 dark:text-red-300/80">
                  Deleting is permanent. The public URL will stop working immediately.
                </p>
                <button
                  type="submit"
                  formAction={deleteArticleAction}
                  onClick={(event) => {
                    if (!window.confirm('Delete this article permanently?')) {
                      event.preventDefault();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-red-300 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 dark:border-red-800 dark:bg-transparent dark:text-red-300 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Delete article
                </button>
              </section>
            )}
          </aside>
        </div>
      </form>
    </div>
  );
}
