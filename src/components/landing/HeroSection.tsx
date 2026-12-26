import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Cloud,
  Download,
  Github,
  Info,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
  ChevronRight,
} from 'lucide-react';
import { ApkRelease, Lang, SiteOverrides } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface HeroSectionProps {
  lang: Lang;
  onOpenPrivacy: () => void;
  activeApk?: ApkRelease;
  overrides?: SiteOverrides;
  onApkClick?: () => void;
}

export const OfflineBadge: React.FC<{
  title: string;
  tooltipTitle: string;
  tooltipBody: string;
  className?: string;
}> = ({ title, tooltipTitle, tooltipBody, className = '' }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div
        className="px-4 py-3.5 rounded-2xl bg-[var(--m3-tertiary-container)]/75 text-[var(--m3-tertiary)] border border-[var(--m3-tertiary)]/30 text-xs sm:text-sm font-bold flex items-center gap-2.5 cursor-help transition-all shadow-sm group"
        tabIndex={0}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        aria-label={title}
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
        <WifiOff className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap font-display">{title}</span>
        <Info className="w-3.5 h-3.5 opacity-75 shrink-0" />
      </div>

      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 bg-[#181214] text-[#EDE0E2] text-xs rounded-2xl p-4 shadow-2xl border border-[#FFB1C5]/30 z-40 pointer-events-none">
          <div className="flex items-center gap-1.5 font-bold text-[#FFB1C5] mb-1 font-display">
            <WifiOff className="w-3.5 h-3.5" />
            <span>{tooltipTitle}</span>
          </div>
          <p className="opacity-85 leading-relaxed">{tooltipBody}</p>
        </div>
      )}
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOpenPrivacy,
  activeApk,
  overrides,
  onApkClick,
}) => {
  const copy = LANDING_COPY[lang].hero;
  const apkUrl = activeApk?.apkUrl || APP_URLS.directApk;
  const githubUrl = overrides?.githubRepoUrl || APP_URLS.githubRepo;
  const releasePill = overrides?.heroReleasePill?.[lang] || copy.releasePill;
  const titleLine1 = overrides?.heroTitleLine1?.[lang] || copy.titleLine1;
  const titleHighlight = overrides?.heroTitleHighlight?.[lang] || copy.titleHighlight;
  const subtitle = overrides?.heroSubtitle?.[lang] || copy.subtitle;

  return (
    <section className="relative py-10 sm:py-16 lg:py-20 overflow-hidden">
      {/* Ambient Liquid Glass Aura Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-[110px] opacity-40"
        style={{ background: 'radial-gradient(circle, var(--m3-primary) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full blur-[110px] opacity-30"
        style={{ background: 'radial-gradient(circle, var(--m3-tertiary) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-7 space-y-5 text-center lg:text-left"
          >
            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                {releasePill}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold text-[var(--m3-on-surface)]">
                <Cloud className="w-3.5 h-3.5 text-sky-500" />
                {copy.pillCloud}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold text-[var(--m3-on-surface)]">
                <Bell className="w-3.5 h-3.5 text-amber-500" />
                {copy.pillAlarms}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold text-[var(--m3-on-surface)]">
                <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                {copy.pillAndroid}
              </span>

              <button
                onClick={onOpenPrivacy}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] text-xs font-bold hover:opacity-90 transition-opacity m3-pressable"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{copy.pillPrivate}</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[var(--m3-surface-low)]/80 text-[10px] font-extrabold uppercase">
                  {copy.policyChip}
                </span>
              </button>
            </div>

            {/* Hero Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-extrabold font-display tracking-tight leading-[1.1] text-[var(--m3-on-surface)]">
              {titleLine1}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B83B68] via-[#D8608B] to-[#2D6A68] dark:from-[#FFB1C5] dark:via-[#FF85A6] dark:to-[#97D3D0]">
                {titleHighlight}
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[var(--m3-on-surface-muted)] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {subtitle}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href={apkUrl}
                download
                onClick={onApkClick}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] font-extrabold text-sm sm:text-base shadow-xl hover:opacity-95 transition-all flex items-center justify-center gap-2.5 m3-pressable"
              >
                <Download className="w-5 h-5" />
                <span>
                  {activeApk ? `${copy.primaryCta.split('(')[0].trim()} (${activeApk.version} · ${activeApk.sizeLabel})` : copy.primaryCta}
                </span>
              </a>

              <a
                href="#screens"
                className="w-full sm:w-auto px-6 py-4 rounded-2xl liquid-glass-card font-bold text-sm sm:text-base hover:border-[var(--m3-primary)] transition-all flex items-center justify-center gap-2 m3-pressable"
              >
                <Smartphone className="w-4 h-4 text-[var(--m3-primary)]" />
                <span>{copy.secondaryCta}</span>
                <ChevronRight className="w-4 h-4 opacity-70" />
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-4 rounded-2xl border border-[var(--m3-outline)] bg-[var(--m3-surface-low)] font-bold text-sm sm:text-base text-[var(--m3-on-surface)] hover:border-[var(--m3-primary)] transition-all flex items-center justify-center gap-2 m3-pressable"
              >
                <Github className="w-4 h-4" />
                <span>{copy.githubCta}</span>
              </a>

              <OfflineBadge
                title={copy.offlineBadge}
                tooltipTitle={copy.offlineTooltipTitle}
                tooltipBody={copy.offlineTooltipBody}
                className="w-full sm:w-auto justify-center"
              />
            </div>

            <p className="text-xs font-semibold text-[var(--m3-on-surface-muted)]">{copy.subline}</p>

            {/* Bottom Trust Pills */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-[var(--m3-on-surface-muted)]">
                <Cloud className="w-3.5 h-3.5 text-sky-500" /> {copy.trustCloud}
              </span>
              <span className="text-[var(--m3-primary)]">•</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--m3-on-surface-muted)]">
                <Bell className="w-3.5 h-3.5 text-amber-500" /> {copy.trustAlarms}
              </span>
              <span className="text-[var(--m3-primary)]">•</span>
              <button
                onClick={onOpenPrivacy}
                className="inline-flex items-center gap-1.5 text-[var(--m3-on-surface-muted)] hover:text-[var(--m3-primary)] transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[var(--m3-primary)]" /> {copy.trustNoAccount}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Material 3 Expressive Android Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="absolute w-72 h-72 rounded-full bg-[var(--m3-primary)]/20 blur-[90px] animate-pulse-glow pointer-events-none" />

            <div className="relative w-full max-w-[300px] sm:max-w-[320px] rounded-[44px] bg-[#181214] p-2.5 shadow-2xl border-[5px] border-[#2C2326] animate-float z-10">
              {/* Inner Screen */}
              <div className="rounded-[34px] bg-[#FFF8F8] dark:bg-[#1E1619] text-[#201A1B] dark:text-[#EDE0E2] overflow-hidden flex flex-col">
                {/* Status Bar */}
                <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[10px] font-bold">
                  <span>9:41</span>
                  <div className="w-16 h-3.5 rounded-full bg-[#181214]" />
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    ● 5G
                  </span>
                </div>

                {/* App Header */}
                <div className="px-5 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src="/ic_launcher-playstore-removebg-preview.png"
                      alt="CycleSync"
                      className="w-6 h-6 object-contain"
                    />
                    <span className="font-display font-extrabold text-sm text-[#B83B68] dark:text-[#FFB1C5]">
                      CycleSync
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#BCECE9] dark:bg-[#0F4F4D] text-[#00201F] dark:text-[#BCECE9] text-[10px] font-bold">
                    High Confidence
                  </span>
                </div>

                {/* 360° Cycle Ring Hero Preview */}
                <div className="px-4 py-3 flex flex-col items-center">
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90">
                      {/* Track */}
                      <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(184,59,104,0.10)" strokeWidth="16" />
                      {/* Menstrual Arc */}
                      <circle
                        cx="90"
                        cy="90"
                        r="70"
                        fill="none"
                        stroke="#B83B68"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="78 440"
                        strokeDashoffset="0"
                      />
                      {/* Follicular Arc */}
                      <circle
                        cx="90"
                        cy="90"
                        r="70"
                        fill="none"
                        stroke="#2D6A68"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="115 440"
                        strokeDashoffset="-92"
                      />
                      {/* Ovulation Peak Arc */}
                      <circle
                        cx="90"
                        cy="90"
                        r="70"
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="34 440"
                        strokeDashoffset="-220"
                      />
                      {/* Luteal Arc */}
                      <circle
                        cx="90"
                        cy="90"
                        r="70"
                        fill="none"
                        stroke="#755660"
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray="140 440"
                        strokeDashoffset="-268"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#B83B68] dark:text-[#FFB1C5]">
                        Cycle Day 14
                      </span>
                      <span className="text-2xl font-black font-display leading-tight">12 Days</span>
                      <span className="text-[10px] opacity-70">until next period</span>
                    </div>
                  </div>
                </div>

                {/* Mini Cards Inside Phone */}
                <div className="px-4 pb-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 rounded-2xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15">
                      <span className="text-[9px] font-bold uppercase opacity-60 block">Ovulation</span>
                      <span className="text-xs font-extrabold text-amber-600 dark:text-amber-300">Peak Window</span>
                    </div>
                    <div className="p-2.5 rounded-2xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15">
                      <span className="text-[9px] font-bold uppercase opacity-60 block">Hydration</span>
                      <span className="text-xs font-extrabold text-[#2D6A68] dark:text-[#97D3D0]">6 / 8 Glasses</span>
                    </div>
                  </div>

                  {/* Quick Actions Row */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="py-2.5 px-3 rounded-2xl bg-[#B83B68] text-white text-center text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm">
                      <span className="material-symbols-rounded text-sm">water_drop</span>
                      Log Period
                    </div>
                    <div className="py-2.5 px-3 rounded-2xl bg-[#2D6A68] text-white text-center text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-sm">
                      <span className="material-symbols-rounded text-sm">clinical_notes</span>
                      PCOD Check
                    </div>
                  </div>

                  {/* Bottom Android Nav Indicator */}
                  <div className="pt-1 flex justify-around text-[9px] font-bold opacity-70 border-t border-[#B83B68]/10">
                    <span className="text-[#B83B68] dark:text-[#FFB1C5]">Home</span>
                    <span>Calendar</span>
                    <span>History</span>
                    <span>Settings</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
