import Link from 'next/link';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { contactDetails, socialLinks } from '@/data/social';

interface SiteFooterProps {
  language: 'bn' | 'en';
}

const footerLinks = [
  { href: '/projects', labelEn: 'Projects', labelBn: 'প্রজেক্ট' },
  { href: '/lab', labelEn: 'Lab', labelBn: 'ল্যাব' },
  { href: '/about', labelEn: 'About', labelBn: 'আমার সম্পর্কে' },
  { href: '/writing', labelEn: 'Writing', labelBn: 'লেখা' },
  { href: '/open-source', labelEn: 'Open Source', labelBn: 'ওপেন সোর্স' },
  { href: '/now', labelEn: 'Now', labelBn: 'এখন' },
];

export default function SiteFooter({ language }: SiteFooterProps) {
  const isBn = language === 'bn';

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent-bengali)]"
            >
              {isBn ? 'জয়শ্রীরাম সরকার' : 'Joysriram Sarkar'}
            </Link>
            <p className="mt-2 max-w-[280px] text-xs leading-relaxed text-[var(--text-faint)]">
              {isBn
                ? 'AI-সহায়ক নির্মাতা · বাংলা-প্রথম প্রযুক্তি · ওপেন সোর্স'
                : 'AI-assisted builder · Bengali-first technology · Open source'}
            </p>
            <p className="mt-3 max-w-[300px] text-[11px] leading-relaxed text-[var(--text-faint)]">
              {isBn
                ? 'বাংলা ভাষা ও প্রযুক্তির সংযোগস্থলে ছোট ছোট টুল, পণ্য ও পরীক্ষা তৈরি করছি।'
                : 'Building small tools, products, and experiments at the intersection of Bengali language and technology.'}
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded border border-[var(--border)] text-[var(--text-faint)] transition-colors hover:border-[var(--accent-bengali)] hover:text-[var(--accent-bengali)]"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer navigation">
            <p className="section-label mb-4 text-[var(--text-faint)]">
              {isBn ? 'পরিভ্রমণ' : 'Navigate'}
            </p>
            <ul className="space-y-2.5">
              {footerLinks.map(({ href, labelEn, labelBn }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
                  >
                    {isBn ? labelBn : labelEn}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="section-label mb-4 text-[var(--text-faint)]">
              {isBn ? 'যোগাযোগ' : 'Get in touch'}
            </p>
            <a
              href={`mailto:${contactDetails.email}`}
              className="inline-flex items-start gap-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-bengali)]"
            >
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="break-all">{contactDetails.email}</span>
            </a>
            <p className="mt-3 inline-flex items-start gap-2 text-sm text-[var(--text-muted)]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {isBn ? contactDetails.locationBn : contactDetails.locationEn}
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--accent-bengali)] hover:text-[var(--accent-bengali)]"
            >
              {isBn ? 'বার্তা পাঠান' : 'Send a message'}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="section-label">
            {isBn
              ? '© ২০২৬ জয়শ্রীরাম সরকার। সর্বস্বত্ব সংরক্ষিত।'
              : '© 2026 Joysriram Sarkar. All rights reserved.'}
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/joysriramsarkar/my-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="section-label transition-colors hover:text-[var(--accent-bengali)]"
            >
              {isBn ? 'সোর্স কোড' : 'Source'}
            </a>
            <a
              href="#top"
              className="section-label inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-bengali)]"
            >
              {isBn ? 'উপরে ফিরুন' : 'Back to top'}
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
