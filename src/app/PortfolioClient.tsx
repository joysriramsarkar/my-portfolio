'use client';

// Layout
import SiteHeader from '@/components/layout/Navbar';
import SiteFooter from '@/components/layout/Footer';

// Sections
import Hero from '@/components/sections/Hero';
import SelectedWork from '@/components/sections/FeaturedProjects';
import HowIBuild from '@/components/sections/HowIBuild';
import LabTeaser from '@/components/sections/LabTeaser';
import OpenSourceStrip from '@/components/sections/OpenSourceStrip';
import BuildLogStrip from '@/components/sections/BuildLogStrip';
import AboutTeaser from '@/components/sections/AboutTeaser';
import WritingTeaser from '@/components/sections/WritingTeaser';
import Contact from '@/components/sections/Contact';
import { useLanguage } from '@/context/LanguageContext';

export default function PortfolioClient() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div
      className={`min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col ${
        language === 'bn' ? 'font-hind-siliguri' : 'font-sans'
      }`}
    >
      {/* 1. Header / Navbar */}
      <SiteHeader language={language} onToggleLanguage={toggleLanguage} />

      <main id="main-content" className="flex-1">
        {/* 2. Hero */}
        <Hero language={language} />

        {/* 3. Selected Work (01 / SELECTED WORK) */}
        <SelectedWork language={language} />

        {/* 4. How I Build (02 / HOW I BUILD) */}
        <HowIBuild language={language} />

        {/* 5. The Lab (03 / THE LAB) */}
        <LabTeaser language={language} />

        {/* 6. Open Source (04 / OPEN SOURCE) */}
        <OpenSourceStrip language={language} />

        {/* 7. Build Log (05 / BUILD LOG) */}
        <BuildLogStrip language={language} />

        {/* 8. About Teaser (06 / ABOUT) */}
        <AboutTeaser language={language} />

        {/* 9. Writing Teaser (07 / WRITING) */}
        <WritingTeaser language={language} />

        {/* 10. Contact (08 / CONTACT) */}
        <Contact language={language} />
      </main>

      {/* 11. Footer */}
      <SiteFooter language={language} />
    </div>
  );
}
