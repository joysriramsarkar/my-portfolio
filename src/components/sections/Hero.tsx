'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

interface HeroProps {
  language: 'bn' | 'en';
}

const nowBuilding = ['BanglaGan', 'Bangla Typing', 'POS', 'Chalao'];
const nowLearning = ['CSS / Responsive Design', 'Python', 'AI Mathematics'];
const nowExploring = ['Nilang', 'Alap', 'Onuron Ecosystem'];

export default function Hero({ language }: HeroProps) {
  const isBn = language === 'bn';
  const name = isBn ? 'জয়শ্রীরাম সরকার' : 'Joysriram Sarkar';

  const focusTags = [
    isBn ? 'AI-সহায়ক নির্মাতা' : 'AI-assisted builder',
    isBn ? 'বাংলা-প্রথম প্রযুক্তি' : 'Bengali-first technologist',
    isBn ? 'ওপেন-সোর্স গবেষক' : 'Open-source experimenter',
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-32 pb-16"
      aria-label="Introduction"
    >
      {/* Editorial backdrop: fine grid + soft accent glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 75% 60% at 55% 35%, black, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 55% 35%, black, transparent 78%)',
          }}
        />
        <div
          className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at center, var(--accent-bengali-bg), transparent 68%)',
          }}
        />
        <div
          className="absolute bottom-[-10%] left-[-12%] h-[380px] w-[380px] rounded-full blur-3xl opacity-40"
          style={{
            background: 'radial-gradient(circle at center, var(--accent-tech-bg), transparent 68%)',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.22fr_0.85fr] lg:gap-16">
          <div>
            {/* Status + name */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-7 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {isBn ? 'সহযোগিতার জন্য উন্মুক্ত' : 'Open to collaborations'}
                </span>
              </span>
              <span className="section-label text-[var(--accent-bengali)]">{name}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-4xl sm:text-5xl md:text-[3.6rem] font-bold text-[var(--text)] leading-[1.12] tracking-tight mb-6"
            >
              {isBn ? (
                <>
                  AI দিয়ে ডিজিটাল টুল{' '}
                  <span className="relative inline-block text-[var(--accent-bengali)]">
                    তৈরি করি
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full text-[var(--accent-bengali)]/35"
                      viewBox="0 0 240 12"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 8.5c38-5 78-6.6 118-5.4 38 1.1 79 3.6 116 2.2"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </>
              ) : (
                <>
                  I build digital tools{' '}
                  <span className="relative inline-block text-[var(--accent-bengali)]">
                    with AI,
                    <svg
                      className="absolute -bottom-1.5 left-0 w-full text-[var(--accent-bengali)]/35"
                      viewBox="0 0 240 12"
                      fill="none"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 8.5c38-5 78-6.6 118-5.4 38 1.1 79 3.6 116 2.2"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                  code and ideas
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="prose-editorial max-w-xl mb-8"
            >
              {isBn
                ? 'বাংলা ভাষা, software, open source ও প্রযুক্তি নিয়ে আমি বিভিন্ন ধরনের digital products তৈরি করছি — AI-সহায়ক development workflow ব্যবহার করে, ক্রমাগত engineering fundamentals গভীর করতে করতে।'
                : 'I work at the intersection of Bengali language, software, and open source — building digital products using AI-assisted workflows while continuously deepening engineering fundamentals.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="#work"
                className="group inline-flex items-center gap-2 bg-[var(--accent-bengali)] hover:bg-[var(--accent-bengali-light)] text-white text-sm font-medium px-5 py-2.5 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                {isBn ? 'কাজ দেখুন' : 'Explore my work'}
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="https://github.com/joysriramsarkar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] text-sm font-medium px-5 py-2.5 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                </svg>
                GitHub
              </a>
            </motion.div>

            {/* Focus tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              {focusTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.1em] text-[var(--text-faint)]"
                >
                  <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" aria-hidden="true" />
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Portrait — editorial framed card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mx-auto w-full max-w-[330px] lg:justify-self-end"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-sm border border-[var(--border-strong)]"
            />
            <div className="relative rounded-sm border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[0_24px_70px_-38px_rgba(0,0,0,0.45)]">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--surface-2)]">
                <Image
                  src="/profile.webp"
                  alt={isBn ? 'জয়শ্রীরাম সরকার — প্রতিকৃতি' : 'Joysriram Sarkar — Portrait'}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 330px, 330px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{name}</p>
                    <p className="mt-0.5 text-[9px] font-mono uppercase tracking-[0.16em] text-white/70">
                      {isBn ? 'নির্মাতা · শিক্ষার্থী · ওপেন সোর্স' : 'Builder · Learner · Open source'}
                    </p>
                  </div>
                  <span className="rounded-sm border border-white/25 bg-white/10 px-2 py-1 text-[9px] font-mono uppercase tracking-wider text-white/85 backdrop-blur-sm">
                    2019 →
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-1 pt-3 pb-0.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--text-faint)]">
                  <MapPin className="w-3 h-3" aria-hidden="true" />
                  {isBn ? 'শিলিগুড়ি, ভারত' : 'Siliguri, India'}
                </span>
                <span className="text-[10px] font-mono text-[var(--text-faint)]">28.6°N / 88.4°E</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* NOW status strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="section-label text-[var(--accent-bengali)]">
                {isBn ? 'এখন / বর্তমান ব্যস্ততা' : 'NOW / CURRENT FOCUS'}
              </span>
            </div>
            <Link
              href="/now"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
            >
              {isBn ? 'সম্পূর্ণ /now পেজ দেখুন →' : 'View full /now page →'}
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <p className="section-label mb-2 text-[var(--accent-bengali)]">
                {isBn ? 'তৈরি করছি' : 'BUILDING'}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {nowBuilding.join(' · ')}
              </p>
            </div>
            <div>
              <p className="section-label mb-2 text-[var(--accent-tech)]">
                {isBn ? 'শিখছি' : 'LEARNING'}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {nowLearning.join(' · ')}
              </p>
            </div>
            <div>
              <p className="section-label mb-2 text-[var(--text-faint)]">
                {isBn ? 'পরীক্ষা করছি' : 'EXPLORING'}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {nowExploring.join(' · ')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
