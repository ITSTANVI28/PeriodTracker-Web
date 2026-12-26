import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Loader2, Megaphone } from 'lucide-react';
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
import {
  DEFAULT_ACTIVE_APK,
  loadPublicSiteData,
  trackApkDownloadClick,
  trackPageView,
} from './services/siteConfigService';
import { ApkRelease, Lang, SiteOverrides, ThemeMode } from './types';

const AdminPortal = lazy(() => import('./components/admin/AdminPortal'));

function isAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash.startsWith('#/admin') ||
    window.location.pathname.startsWith('/admin')
  );
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => isAdminLocation());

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

  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const [activeApk, setActiveApk] = useState<ApkRelease>(DEFAULT_ACTIVE_APK);

  const refreshPublicSite = useCallback(async () => {
    const data = await loadPublicSiteData();
    setOverrides(data.overrides);
    setActiveApk(data.activeApk);
  }, []);

  useEffect(() => {
    const onRouteChange = () => setIsAdminRoute(isAdminLocation());
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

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
    refreshPublicSite();
  }, [refreshPublicSite]);

  useEffect(() => {
    if (!isAdminRoute) {
      trackPageView(lang);
    }
  }, [isAdminRoute, lang]);

  useEffect(() => {
    if (isAdminRoute) return;
    try {
      const dontShow = localStorage.getItem('cyclesync_guide_dont_show');
      if (dontShow !== 'true') {
        const timer = setTimeout(() => setGuideModalOpen(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, [isAdminRoute]);

  const navigateToAdmin = () => {
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSite = () => {
    if (window.location.pathname.startsWith('/admin')) {
      window.history.pushState(null, '', '/');
    }
    window.location.hash = '';
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[var(--m3-surface)] text-[var(--m3-on-surface)] flex flex-col items-center justify-center gap-3 text-sm font-bold">
            <Loader2 className="w-7 h-7 animate-spin text-[var(--m3-primary)]" />
            <span>Loading CycleSync Admin Console...</span>
          </div>
        }
      >
        <AdminPortal
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onBackToSite={navigateToSite}
          onPublicDataChanged={refreshPublicSite}
        />
      </Suspense>
    );
  }

  const vis = {
    screens: true,
    features: true,
    calculator: true,
    pdfPreview: true,
    privacy: true,
    download: true,
    devLog: true,
    roadmap: true,
    faq: true,
    issues: true,
    ...(overrides.visibleSections || {}),
  };

  const announcement = overrides.announcement;
  const handleApkClick = () => {
    trackApkDownloadClick(lang);
  };

  return (
    <div className="min-h-screen bg-[var(--m3-surface)] text-[var(--m3-on-surface)] overflow-x-hidden transition-colors">
      {/* Live CMS Announcement Banner */}
      {announcement?.enabled && (
        <div className="bg-[var(--m3-primary)] text-[var(--m3-on-primary)] px-4 py-2 text-xs font-bold text-center flex flex-wrap items-center justify-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-extrabold inline-flex items-center gap-1">
            <Megaphone className="w-3 h-3" />
            {announcement.badge}
          </span>
          <span>{announcement.text?.[lang] || announcement.text?.en}</span>
          {announcement.ctaLabel?.[lang] && (
            <a
              href={announcement.ctaHref || '#download'}
              className="underline font-extrabold hover:opacity-90"
            >
              {announcement.ctaLabel[lang]} →
            </a>
          )}
        </div>
      )}

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenGuide={() => setGuideModalOpen(true)}
        apkUrl={activeApk.apkUrl}
        apkVersion={activeApk.version}
        onApkClick={handleApkClick}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
          activeApk={activeApk}
          overrides={overrides}
          onApkClick={handleApkClick}
        />
        {vis.screens && (
          <AppScreensShowcase lang={lang} apkUrl={activeApk.apkUrl} onApkClick={handleApkClick} />
        )}
        {vis.features && (
          <FeaturesAndWhatsNew lang={lang} activeApk={activeApk} onApkClick={handleApkClick} />
        )}
        {(vis.calculator || vis.pdfPreview) && (
          <TeaserDemosSection
            lang={lang}
            showCalculator={vis.calculator}
            showPdfPreview={vis.pdfPreview}
            apkUrl={activeApk.apkUrl}
            onApkClick={handleApkClick}
          />
        )}
        {vis.privacy && <PrivacySection lang={lang} />}
        {vis.download && (
          <DownloadApkSection
            lang={lang}
            activeApk={activeApk}
            githubRepoUrl={overrides.githubRepoUrl}
            onApkClick={handleApkClick}
          />
        )}
        {(vis.devLog || vis.roadmap) && (
          <DevLogAndCreatorSection
            lang={lang}
            showDevLog={vis.devLog}
            showRoadmap={vis.roadmap}
            overrides={overrides}
            activeApk={activeApk}
            onApkClick={handleApkClick}
          />
        )}
        {(vis.faq || vis.issues) && (
          <FaqAndSupportSection
            lang={lang}
            showFaq={vis.faq}
            showIssues={vis.issues}
            overrides={overrides}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        onOpenGuide={() => setGuideModalOpen(true)}
        apkUrl={activeApk.apkUrl}
        githubRepoUrl={overrides.githubRepoUrl}
        onApkClick={handleApkClick}
        onOpenAdmin={navigateToAdmin}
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
