import React, { useState } from 'react';
import { Download, Menu, Moon, Sparkles, Sun, X, Globe, ChevronRight } from 'lucide-react';
import { Lang, ThemeMode } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenGuide: () => void;
  apkUrl?: string;
  apkVersion?: string;
  onApkClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  onOpenGuide,
  apkUrl = APP_URLS.directApk,
  apkVersion = 'v1.0.0',
  onApkClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = LANDING_COPY[lang].nav;

  const navLinks = [
    { href: '#screens', label: copy.screens },
    { href: '#features', label: copy.features },
    { href: '#calculator', label: copy.calculator },
    { href: '#privacy', label: copy.privacy },
    { href: '#download', label: copy.download, highlight: true },
    { href: '#devlog', label: copy.devLog },
    { href: '#faq', label: copy.faq },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full liquid-glass-nav transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-2xl bg-[var(--m3-primary-container)] border border-[var(--m3-outline)] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <img
              src="/ic_launcher-playstore-removebg-preview.png"
              alt="CycleSync Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-extrabold font-display tracking-tight text-[var(--m3-primary)]">
              {copy.brand}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--m3-on-surface-muted)]">
              {copy.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links (>= 1280px) */}
        <div className="hidden xl:flex items-center gap-5 text-sm font-semibold text-[var(--m3-on-surface-muted)]">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap transition-colors hover:text-[var(--m3-primary)] ${
                item.highlight ? 'font-extrabold text-[var(--m3-primary)]' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <div className="hidden lg:flex items-center bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] rounded-full p-1 text-xs font-bold shadow-xs">
            {([
              { id: 'en', label: 'EN' },
              { id: 'hi', label: 'हिन्दी' },
              { id: 'mr', label: 'मराठी' },
            ] as const).map((item) => (
              <button
                key={item.id}
                onClick={() => onChangeLang(item.id)}
                className={`px-2.5 py-1 rounded-full transition-all m3-pressable ${
                  lang === item.id
                    ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)] shadow-xs'
                    : 'text-[var(--m3-on-surface-muted)] hover:text-[var(--m3-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center justify-center text-[var(--m3-on-surface)] hover:text-[var(--m3-primary)] transition-colors m3-pressable shadow-xs"
            aria-label="Toggle Light/Dark theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Interactive Guide Trigger */}
          <button
            onClick={onOpenGuide}
            className="hidden 2xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-bold hover:opacity-90 transition-all m3-pressable"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{copy.guideBtn}</span>
          </button>

          {/* Primary APK CTA */}
          <a
            href={apkUrl}
            download
            onClick={onApkClick}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs sm:text-sm font-extrabold shadow-md hover:opacity-95 transition-all m3-pressable whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{copy.downloadCta} ({apkVersion})</span>
          </a>
        </div>

        {/* Mobile & Tablet Controls (< 1280px) */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="md:hidden w-9 h-9 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center justify-center text-[var(--m3-on-surface)] m3-pressable"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-[var(--m3-on-surface)] hover:text-[var(--m3-primary)] m3-pressable"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[var(--m3-primary)]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-down Drawer (< 1280px, matching xl:hidden) */}
      {mobileMenuOpen && (
        <div className="xl:hidden liquid-glass-card rounded-none border-x-0 border-t-0 px-4 sm:px-6 py-5 space-y-4 shadow-2xl animate-in slide-in-from-top duration-200">
          {/* Language Picker */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--m3-surface-container)] border border-[var(--m3-outline)]">
            <span className="text-xs font-bold flex items-center gap-1.5 text-[var(--m3-on-surface)]">
              <Globe className="w-4 h-4 text-[var(--m3-primary)]" />
              {copy.languageLabel}:
            </span>
            <div className="flex items-center gap-1 bg-[var(--m3-surface-low)] p-1 rounded-full border border-[var(--m3-outline)] text-xs font-bold">
              {([
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'mr', label: 'मराठी' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onChangeLang(item.id)}
                  className={`px-3 py-1 rounded-full transition-all m3-pressable ${
                    lang === item.id
                      ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                      : 'text-[var(--m3-on-surface-muted)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tour Guide Button */}
          <button
            onClick={() => {
              onOpenGuide();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-bold m3-pressable"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>{copy.guideBtn}</span>
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Navigation Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`p-3 rounded-2xl border border-[var(--m3-outline)] flex items-center justify-between transition-colors ${
                  item.highlight
                    ? 'bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]'
                    : 'bg-[var(--m3-surface-low)] text-[var(--m3-on-surface)] hover:text-[var(--m3-primary)]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            ))}
          </div>

          {/* Direct Download APK Button */}
          <a
            href={apkUrl}
            download
            onClick={() => {
              onApkClick?.();
              setMobileMenuOpen(false);
            }}
            className="w-full py-3.5 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-sm font-extrabold flex items-center justify-center gap-2 shadow-lg m3-pressable"
          >
            <Download className="w-4 h-4" />
            <span>{copy.downloadCta} ({apkVersion})</span>
          </a>
        </div>
      )}
    </nav>
  );
};
