'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useLanguage } from '@/context/LanguageContext';

interface SiteHeaderProps {
  language?: 'bn' | 'en';
  onToggleLanguage?: () => void;
}

const navLinks = [
  { href: '/#work',       labelEn: 'Work',        labelBn: 'কাজ' },
  { href: '/projects',    labelEn: 'Projects',     labelBn: 'প্রজেক্ট' },
  { href: '/lab',         labelEn: 'Lab',          labelBn: 'ল্যাব' },
  { href: '/open-source', labelEn: 'Open Source',  labelBn: 'ওপেন সোর্স' },
  { href: '/about',       labelEn: 'About',        labelBn: 'আমার সম্পর্কে' },
  { href: '/writing',     labelEn: 'Writing',      labelBn: 'লেখা' },
] as const;

export default function SiteHeader({ language: propLang }: SiteHeaderProps = {}) {
  const { language: ctxLang, setLanguage } = useLanguage();
  const language = propLang ?? ctxLang;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isBn = language === 'bn';
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]'
          : 'bg-transparent'
      }`}
      aria-label="Site header"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
        {/* Logo / Wordmark */}
        <Link
          href="/"
          className="font-semibold text-[var(--text)] hover:text-[var(--accent-bengali)] transition-colors text-sm tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)] rounded"
        >
          {isBn ? 'জয়শ্রীরাম সরকার' : 'Joysriram Sarkar'}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden min-[900px]:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map(({ href, labelEn, labelBn }) => {
            const cleanHref = href.startsWith('/#') ? '/' : href;
            const isHashLink = href.startsWith('/#');
            const isActive = isHashLink
              ? pathname === '/'
              : pathname === href || (cleanHref !== '/' && Boolean(pathname?.startsWith(cleanHref)));
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-1.5 rounded text-sm transition-colors after:absolute after:bottom-[1px] after:left-3 after:right-3 after:h-[2px] after:origin-left after:rounded-full after:bg-[var(--accent-bengali)] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[var(--accent-bengali)] font-medium after:scale-x-100'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] after:scale-x-0'
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]`}
              >
                {isBn ? labelBn : labelEn}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div
            role="group"
            aria-label={isBn ? 'ভাষা নির্বাচন' : 'Language selection'}
            className="flex items-center gap-0.5 rounded border border-[var(--border)] bg-[var(--surface)]/70 p-0.5 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              aria-pressed={isBn}
              className={`rounded-sm px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)] ${
                isBn
                  ? 'bg-[var(--accent-bengali)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={!isBn}
              className={`rounded-sm px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)] ${
                !isBn
                  ? 'bg-[var(--accent-bengali)] text-white'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark mode toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-bengali)] hover:text-[var(--accent-bengali)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="min-[900px]:hidden p-1.5 rounded text-[var(--text-muted)] hover:text-[var(--text)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="min-[900px]:hidden overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
          >
            <nav className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map(({ href, labelEn, labelBn }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent-bengali)] transition-colors border-b border-[var(--border)] last:border-0"
                >
                  {isBn ? labelBn : labelEn}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
