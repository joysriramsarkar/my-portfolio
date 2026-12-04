'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { featuredProjects, type ProjectStatus } from '@/data/projects';

interface SelectedWorkProps {
  language: 'bn' | 'en';
}

const STATUS_LABELS: Record<ProjectStatus, { en: string; bn: string }> = {
  live:       { en: 'Live',       bn: 'লাইভ' },
  building:   { en: 'Building',   bn: 'নির্মাণাধীন' },
  experiment: { en: 'Experiment', bn: 'পরীক্ষামূলক' },
  paused:     { en: 'Paused',     bn: 'বিরতিতে' },
  archived:   { en: 'Archived',   bn: 'সংরক্ষিত' },
  idea:       { en: 'Idea',       bn: 'ধারণা' },
};

export default function SelectedWork({ language }: SelectedWorkProps) {
  const isBn = language === 'bn';

  return (
    <section id="work" className="border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="section-label mb-2 text-[var(--accent-bengali)]">01 / SELECTED WORK</p>
            <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">
              {isBn ? 'নির্বাচিত কাজ' : 'Selected Work'}
            </h2>
            <p className="mt-2 max-w-lg text-sm text-[var(--text-muted)]">
              {isBn
                ? 'বাংলা কম্পিউটিং, ওয়েব পণ্য ও ভাষা-পরীক্ষার কয়েকটি নির্বাচিত প্রকল্প।'
                : 'A curated set of Bengali computing tools, web products, and language experiments.'}
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
          >
            {isBn ? 'সব প্রজেক্ট দেখুন' : 'View all projects'}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Project list */}
        <div>
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div className="group relative grid grid-cols-[auto_1fr] items-start gap-4 border-t border-[var(--border)] px-3 py-6 transition-colors hover:bg-[var(--surface)] sm:grid-cols-[2.5rem_6rem_1fr_auto] sm:gap-6">
                {/* Hover accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[var(--accent-bengali)] transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Number */}
                <span className="project-number pt-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Thumbnail */}
                <div className="relative hidden h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--accent-bengali-bg)] sm:block">
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,var(--accent-bengali-bg),var(--surface-2))]"
                    >
                      <span className="font-mono text-xl font-bold text-[var(--accent-bengali)]">
                        {project.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent-bengali)]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="rounded after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bengali)]"
                      >
                        {isBn ? project.nameBn : project.name}
                      </Link>
                    </h3>
                    <span className={`status-badge status-${project.status}`}>
                      {isBn
                        ? STATUS_LABELS[project.status].bn
                        : STATUS_LABELS[project.status].en}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      {project.year}
                    </span>
                  </div>

                  <p className="mb-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
                    {isBn ? project.taglineBn : project.tagline}
                  </p>

                  {/* Highlights */}
                  {project.highlights && (
                    <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1">
                      {project.highlights.slice(0, 4).map((h) => (
                        <span key={h} className="section-label text-[var(--text-faint)]">
                          {h}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-faint)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.platforms?.map((p) => (
                      <span
                        key={p}
                        className="rounded bg-[var(--accent-tech-bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--accent-tech)]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="col-span-full flex flex-row items-center gap-4 pt-1 sm:col-span-1 sm:flex-col sm:items-end sm:gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative z-10 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-bengali)] transition-colors hover:underline"
                  >
                    {isBn ? 'কেস স্টাডি' : 'Case study'}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-1 text-xs text-[var(--text-faint)] transition-colors hover:text-[var(--text)]"
                        aria-label={`Open ${project.name} live site`}
                      >
                        Live
                        <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-1 text-xs text-[var(--text-faint)] transition-colors hover:text-[var(--text)]"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Last border */}
          <div className="border-t border-[var(--border)]" />
        </div>
      </div>
    </section>
  );
}
