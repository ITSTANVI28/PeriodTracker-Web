import React, { useState } from 'react';
import {
  Bug,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Github,
  Heart,
  Minus,
  Plus,
  Quote,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { ApkRelease, Lang, SiteOverrides } from '../../types';
import { APP_URLS, DEVLOG_RELEASES, LANDING_COPY, ROADMAP_ITEMS } from '../../data/landingContent';

interface DevLogAndCreatorSectionProps {
  lang: Lang;
  showDevLog?: boolean;
  showRoadmap?: boolean;
  overrides?: SiteOverrides;
  activeApk?: ApkRelease;
  onApkClick?: () => void;
}

export const DevLogAndCreatorSection: React.FC<DevLogAndCreatorSectionProps> = ({
  lang,
  showDevLog = true,
  showRoadmap = true,
  overrides,
  activeApk,
  onApkClick,
}) => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const devCopy = LANDING_COPY[lang].devLog;
  const noteCopy = LANDING_COPY[lang].creatorNote;

  const releases = overrides?.devLogItems?.length ? overrides.devLogItems : DEVLOG_RELEASES;
  const roadmap = overrides?.roadmapItems?.length ? overrides.roadmapItems : ROADMAP_ITEMS;
  const apkUrl = activeApk?.apkUrl || APP_URLS.directApk;
  const githubUrl = overrides?.githubRepoUrl || APP_URLS.githubRepo;

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {showDevLog && (
        <section id="devlog" className="py-16 sm:py-24 bg-[#20191B] text-[#EDE0E2] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-white/5 text-white text-xs font-extrabold uppercase tracking-widest">
                  <Terminal className="w-4 h-4 text-[#FFB1C5]" />
                  <span>{devCopy.pill}</span>
                </div>

                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#8F1F4C]/50 text-[#FFB1C5] text-xs font-bold mb-2">
                    {devCopy.craftedBy}
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white">
                    {devCopy.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-white/75 leading-relaxed">{devCopy.subtitle}</p>

                <div className="p-6 rounded-3xl bg-[#251D20] border border-[#FFB1C5]/25 space-y-4 shadow-xl">
                  <div className="flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B83B68] to-[#D8608B] text-white flex items-center justify-center text-lg font-extrabold font-display shrink-0">
                      TY
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-display">{devCopy.creatorName}</h3>
                      <p className="text-xs font-semibold text-[#FFB1C5] uppercase tracking-wider">
                        {devCopy.creatorRole}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-white/75 italic border-l-2 border-[#FFB1C5] pl-3">
                    {devCopy.creatorQuote}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {['Java 17', 'Android SDK 34', 'Room SQLite', 'Material 3', 'Biometric API'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#FFB1C5] text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-2xl bg-[#B83B68]/25 hover:bg-[#B83B68]/40 border border-[#FFB1C5]/35 text-white text-xs font-bold flex items-center justify-center gap-2 m3-pressable"
                  >
                    <Code2 className="w-4 h-4 text-[#FFB1C5]" />
                    <span>{devCopy.viewRepo}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative pl-6 sm:pl-8">
                <div className="absolute left-2 sm:left-3 top-3 bottom-3 w-0.5 border-l-2 border-dashed border-[#FFB1C5]/40" />

                <div className="space-y-6">
                  {releases.map((rel, index) => {
                    const isOpen = !!expandedCards[rel.id];
                    return (
                      <div key={rel.id} className="relative">
                        <div
                          className={`absolute -left-[22px] sm:-left-[27px] top-6 w-4 h-4 rounded-full ring-4 ring-[#20191B] flex items-center justify-center ${
                            index === 0 ? 'bg-[#FFB1C5]' : 'bg-[#B83B68]/80'
                          }`}
                        >
                          {index === 0 && <div className="w-1.5 h-1.5 rounded-full bg-[#181214] animate-ping" />}
                        </div>

                        <div className="p-5 sm:p-7 rounded-3xl bg-[#251D20] border border-white/10 hover:border-[#FFB1C5]/45 transition-all shadow-xl space-y-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-0.5 rounded-full bg-[#B83B68] text-white text-xs font-black">
                              {rel.version}
                            </span>
                            <span className="px-3 py-0.5 rounded-full bg-white/10 text-[#FFB1C5] text-xs font-bold">
                              {rel.date}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1">
                              {index === 0 && <Zap className="w-3 h-3" />}
                              {rel.badge}
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl font-bold font-display text-white">{rel.title}</h3>
                          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{rel.summary}</p>

                          {isOpen && (
                            <ul className="pt-3 border-t border-white/10 list-disc list-inside space-y-1.5 text-xs text-white/80">
                              {rel.highlights.map((hl, hIdx) => (
                                <li key={hIdx}>{hl}</li>
                              ))}
                            </ul>
                          )}

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                            <button
                              onClick={() => toggleCard(rel.id)}
                              className="text-xs font-bold text-[#FFB1C5] hover:underline flex items-center gap-1"
                            >
                              {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                              <span>{isOpen ? devCopy.readLess : devCopy.readMore}</span>
                            </button>

                            {rel.showApkLink && (
                              <a
                                href={apkUrl}
                                download
                                onClick={onApkClick}
                                className="text-xs font-bold text-white/80 hover:text-white flex items-center gap-1"
                              >
                                <span>{devCopy.downloadApkLink}</span>
                                <Download className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {showRoadmap && (
        <section id="planned-features" className="py-16 sm:py-24 bg-[var(--m3-surface)] border-t border-[var(--m3-outline)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest">
                <Rocket className="w-3.5 h-3.5" />
                {devCopy.roadmapBadge}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--m3-on-surface)]">
                {devCopy.roadmapTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{devCopy.roadmapSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {roadmap.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="liquid-glass-card rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-transform"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] flex items-center justify-center">
                        <span className="material-symbols-rounded text-2xl">{item.icon}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-extrabold inline-flex items-center gap-1.5 text-[var(--m3-primary)]">
                        {item.status === 'In Progress' ? (
                          <Sparkles className="w-3 h-3" />
                        ) : item.status === 'Coming Soon' ? (
                          <Clock className="w-3 h-3" />
                        ) : (
                          <Rocket className="w-3 h-3" />
                        )}
                        {item.status}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--m3-primary)] block">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold font-display text-[var(--m3-on-surface)] mt-0.5">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--m3-outline)] flex items-center justify-between text-xs font-bold text-[var(--m3-primary)]">
                    <span>{item.target}</span>
                    <span className="text-[var(--m3-on-surface-muted)] font-normal">Android APK</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 liquid-glass-card rounded-2xl p-6 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h4 className="font-bold text-sm text-[var(--m3-on-surface)]">{devCopy.suggestTitle}</h4>
                <p className="text-xs text-[var(--m3-on-surface-muted)]">{devCopy.suggestSubtitle}</p>
              </div>
              <a
                href="#issues"
                className="px-5 py-2.5 rounded-xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-extrabold flex items-center gap-1.5 shrink-0 m3-pressable"
              >
                <Bug className="w-4 h-4" />
                <span>{devCopy.suggestCta}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      <section id="team-note" className="py-16 sm:py-24 bg-[var(--m3-surface-container)]/55 border-t border-[var(--m3-outline)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="liquid-glass-card rounded-3xl p-6 sm:p-12 relative overflow-hidden">
            <Quote className="w-20 h-20 text-[var(--m3-primary)]/15 absolute top-6 right-8 pointer-events-none hidden sm:block" />

            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest mb-5">
              <Heart className="w-3.5 h-3.5 fill-current" />
              {noteCopy.badge}
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-[var(--m3-on-surface)] mb-5">
              {noteCopy.heading}
            </h3>

            <div className="space-y-4 text-sm sm:text-base text-[var(--m3-on-surface-muted)] leading-relaxed">
              <p className="font-bold text-[var(--m3-primary)] text-base sm:text-lg">{noteCopy.greeting}</p>
              {noteCopy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--m3-outline)] grid grid-cols-2 sm:grid-cols-4 gap-3">
              {noteCopy.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-center"
                >
                  <span className="material-symbols-rounded text-2xl text-[var(--m3-primary)] mb-1">
                    {pillar.icon}
                  </span>
                  <span className="text-xs font-bold text-[var(--m3-on-surface)] block">{pillar.title}</span>
                  <span className="text-[11px] text-[var(--m3-on-surface-muted)] block">{pillar.sub}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--m3-outline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#B83B68] to-[#2D6A68] text-white font-bold font-display flex items-center justify-center shrink-0">
                  TY
                </div>
                <div>
                  <h4 className="font-extrabold text-sm sm:text-base text-[var(--m3-on-surface)]">Tanvi Yadav</h4>
                  <p className="text-xs font-bold text-[var(--m3-primary)]">{noteCopy.roleLine}</p>
                  <p className="text-[11px] text-[var(--m3-on-surface-muted)]">{noteCopy.skillsLine}</p>
                </div>
              </div>

              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-full bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold text-[var(--m3-on-surface)] hover:border-[var(--m3-primary)] flex items-center gap-2 m3-pressable"
              >
                <Github className="w-4 h-4" />
                <span>{noteCopy.repoBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
