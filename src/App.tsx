import React, { useEffect, useState } from 'react';
import { GuideModal } from './components/GuideModal';
import { Navbar } from './components/landing/Navbar';
import { HeroSection } from './components/landing/HeroSection';
import { AppScreensShowcase } from './components/landing/AppScreensShowcase';
import { FeaturesAndWhatsNew } from './components/landing/FeaturesAndWhatsNew';
import { TeaserDemosSection } from './components/landing/TeaserDemosSection';
import { PrivacyModal, PrivacySection } from './components/landing/PrivacySection';
import { DownloadApkSection } from './components/landing/DownloadApkSection';
import { DevLogAndCreatorSection } from './components/landing/DevLogAndCreatorSection';
import { FaqAndSupportSection } from './components/landing/FaqAndSupportSection';
import { Footer } from './components/landing/Footer';
import { Lang, ThemeMode } from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('cyclesync_web_lang');
      if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
    } catch {}
    return 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      if (localStorage.getItem('cyclesync_web_theme') === 'dark') return 'dark';
    } catch {}
    return 'light';
  });

  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [guideModalOpen, setGuideModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('cyclesync_web_theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('cyclesync_web_lang', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    try {
      const dontShow = localStorage.getItem('cyclesync_guide_dont_show');
      if (dontShow !== 'true') {
        const timer = setTimeout(() => setGuideModalOpen(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-[var(--m3-surface)] text-[var(--m3-on-surface)] overflow-x-hidden transition-colors">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenGuide={() => setGuideModalOpen(true)}
      />

      <main>
        <HeroSection lang={lang} onOpenPrivacy={() => setPrivacyModalOpen(true)} />
        <AppScreensShowcase lang={lang} />
        <FeaturesAndWhatsNew lang={lang} />
        <TeaserDemosSection lang={lang} />
        <PrivacySection lang={lang} />
        <DownloadApkSection lang={lang} />
        <DevLogAndCreatorSection lang={lang} />
        <FaqAndSupportSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        onOpenGuide={() => setGuideModalOpen(true)}
      />

      <PrivacyModal isOpen={privacyModalOpen} onClose={() => setPrivacyModalOpen(false)} />

      <GuideModal
        isOpen={guideModalOpen}
        onClose={() => setGuideModalOpen(false)}
        selectedLang={lang}
        onLanguageChange={setLang}
      />
    </div>
  );
}
