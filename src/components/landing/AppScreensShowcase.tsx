import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Download, Smartphone } from 'lucide-react';
import { Lang, ScreenPreviewId } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface AppScreensShowcaseProps {
  lang: Lang;
  apkUrl?: string;
  onApkClick?: () => void;
}

const SCREEN_ORDER: Array<{ id: ScreenPreviewId; icon: string }> = [
  { id: 'home', icon: 'donut_large' },
  { id: 'calendar', icon: 'calendar_month' },
  { id: 'pcod', icon: 'clinical_notes' },
  { id: 'wellness', icon: 'self_improvement' },
  { id: 'sync', icon: 'cloud_done' },
];

export const AppScreensShowcase: React.FC<AppScreensShowcaseProps> = ({
  lang,
  apkUrl = APP_URLS.directApk,
  onApkClick,
}) => {
  const [activeScreen, setActiveScreen] = useState<ScreenPreviewId>('home');
  const copy = LANDING_COPY[lang].screensSection;
  const activeTabInfo = copy.tabs[activeScreen];

  return (
    <section
      id="screens"
      className="py-16 sm:py-24 bg-[var(--m3-surface-container)]/60 border-y border-[var(--m3-outline)] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest">
            <Smartphone className="w-3.5 h-3.5" />
            {copy.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[var(--m3-on-surface)]">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{copy.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Screen Selector Tabs & Highlights */}
          <div className="lg:col-span-6 space-y-3.5">
            {SCREEN_ORDER.map((item) => {
              const tab = copy.tabs[item.id];
              const isSelected = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveScreen(item.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-3xl transition-all m3-pressable border ${
                    isSelected
                      ? 'liquid-glass-card border-[var(--m3-primary)] shadow-lg'
                      : 'bg-[var(--m3-surface-low)]/70 border-[var(--m3-outline)] hover:border-[var(--m3-primary)]/40 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                          : 'bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]'
                      }`}
                    >
                      <span className="material-symbols-rounded text-xl">{item.icon}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-bold text-base sm:text-lg font-display text-[var(--m3-on-surface)]">
                          {tab.label}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)]">
                          {tab.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)] mt-1">{tab.tagline}</p>

                      {isSelected && (
                        <div className="mt-3 pt-3 border-t border-[var(--m3-outline)] space-y-1.5">
                          {tab.highlights.map((hl, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[var(--m3-on-surface)]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--m3-primary)] shrink-0" />
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2">
              <a
                href={apkUrl}
                download
                onClick={onApkClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs sm:text-sm font-extrabold shadow-md hover:opacity-95 m3-pressable"
              >
                <Download className="w-4 h-4" />
                <span>{copy.ctaText}</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Android Device Bezel */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[330px] rounded-[46px] bg-[#181214] p-3 shadow-2xl border-[6px] border-[#2D2427]">
              <div className="rounded-[34px] bg-[#FFF8F8] dark:bg-[#1E1619] text-[#201A1B] dark:text-[#EDE0E2] h-[540px] overflow-hidden flex flex-col">
                {/* Status Bar */}
                <div className="px-6 pt-3 pb-2 flex items-center justify-between text-[10px] font-bold border-b border-[#B83B68]/10">
                  <span>CycleSync Android</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFD9E2] dark:bg-[#8F1F4C] text-[#3F001B] dark:text-[#FFD9E2]">
                    {activeTabInfo.badge}
                  </span>
                </div>

                {/* Animated Screen View */}
                <div className="flex-1 p-4 overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen}
                      initial={{ opacity: 0, x: 22 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -22 }}
                      transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
                      className="h-full flex flex-col justify-between space-y-3"
                    >
                      {activeScreen === 'home' && (
                        <>
                          <div className="p-3.5 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2">
                            <div className="flex justify-between items-center text-[11px] font-bold">
                              <span className="text-[#B83B68] dark:text-[#FFB1C5]">360° Cycle Ring</span>
                              <span className="text-[10px] opacity-65">Day 14 / 28</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <svg viewBox="0 0 100 100" className="w-20 h-20 shrink-0 -rotate-90">
                                <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(184,59,104,0.12)" strokeWidth="10" />
                                <circle cx="50" cy="50" r="38" fill="none" stroke="#B83B68" strokeWidth="10" strokeDasharray="48 240" />
                                <circle cx="50" cy="50" r="38" fill="none" stroke="#2D6A68" strokeWidth="10" strokeDasharray="75 240" strokeDashoffset="-54" />
                                <circle cx="50" cy="50" r="38" fill="none" stroke="#F59E0B" strokeWidth="10" strokeDasharray="24 240" strokeDashoffset="-136" />
                              </svg>
                              <div className="space-y-1 text-xs">
                                <div className="font-extrabold text-sm">Ovulation Day</div>
                                <div className="text-[11px] opacity-75">Fertile Window Active</div>
                                <div className="inline-block px-2 py-0.5 rounded-full bg-[#BCECE9] dark:bg-[#0F4F4D] text-[10px] font-bold">
                                  High Confidence
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Hormone Wave SVG */}
                          <div className="p-3.5 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2">
                            <div className="flex justify-between items-center text-[11px] font-bold">
                              <span>Hormone & Energy Wave</span>
                              <span className="text-[10px] text-[#2D6A68] dark:text-[#97D3D0]">Estrogen · LH · Prog</span>
                            </div>
                            <svg viewBox="0 0 260 90" className="w-full h-24">
                              <path
                                d="M0,72 C45,68 75,20 115,24 C150,28 190,46 260,72"
                                fill="none"
                                stroke="#2D6A68"
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                              <path
                                d="M0,76 C90,74 118,12 130,12 C142,12 162,74 260,76"
                                fill="none"
                                stroke="#F59E0B"
                                strokeWidth="2.5"
                                strokeDasharray="4 3"
                              />
                              <path
                                d="M0,78 C110,78 155,22 200,26 C225,28 242,60 260,76"
                                fill="none"
                                stroke="#B83B68"
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                              <line x1="130" y1="6" x2="130" y2="86" stroke="#B83B68" strokeWidth="1.5" strokeDasharray="3 3" />
                            </svg>
                          </div>

                          <div className="p-3 rounded-2xl bg-[#FFD9E2]/60 dark:bg-[#8F1F4C]/40 flex items-center justify-between text-xs font-bold">
                            <span>💧 Hydration Goal</span>
                            <span>6 / 8 Glasses (+ / -)</span>
                          </div>
                        </>
                      )}

                      {activeScreen === 'calendar' && (
                        <>
                          <div className="p-3 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2">
                            <div className="flex justify-between text-xs font-extrabold">
                              <span>August 2026</span>
                              <span className="text-[#B83B68] dark:text-[#FFB1C5]">Today</span>
                            </div>
                            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold">
                              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                                <span key={i} className="opacity-50">{d}</span>
                              ))}
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map((day) => {
                                const isPeriod = day >= 3 && day <= 7;
                                const isOv = day === 17;
                                const isFert = day >= 13 && day <= 18;
                                return (
                                  <span
                                    key={day}
                                    className={`py-1 rounded-lg ${
                                      isPeriod
                                        ? 'bg-[#B83B68] text-white'
                                        : isOv
                                        ? 'bg-amber-400 text-black'
                                        : isFert
                                        ? 'bg-amber-200/60 dark:bg-amber-500/20'
                                        : ''
                                    }`}
                                  >
                                    {day}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          {/* Bottom Sheet Preview */}
                          <div className="p-4 rounded-3xl bg-white dark:bg-[#251D20] border-2 border-[#B83B68]/30 shadow-lg space-y-2.5">
                            <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600 mx-auto" />
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-extrabold">Aug 17 · Day Details</span>
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-extrabold">
                                High Fertility
                              </span>
                            </div>
                            <p className="text-[11px] opacity-75">
                              Phase: Ovulation Peak · Logged: Mild Cramps, 7 Glasses Water
                            </p>
                            <div className="grid grid-cols-2 gap-2 pt-1 text-[10px] font-bold">
                              <div className="py-2 rounded-xl bg-[#B83B68] text-white text-center">Edit Flow</div>
                              <div className="py-2 rounded-xl bg-[#2D6A68] text-white text-center">Log Symptom</div>
                            </div>
                          </div>
                        </>
                      )}

                      {activeScreen === 'pcod' && (
                        <>
                          <div className="p-4 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 text-center space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#B83B68] dark:text-[#FFB1C5]">
                              PCOD Risk Gauge
                            </span>
                            <div className="mx-auto w-28 h-28 rounded-full border-[10px] border-emerald-500/25 border-t-emerald-500 flex flex-col items-center justify-center">
                              <span className="text-2xl font-black font-display">2 / 12</span>
                              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">LOW RISK</span>
                            </div>
                            <p className="text-[11px] opacity-75">
                              Based on cycle regularity, skin/hair trends & metabolic indicators.
                            </p>
                          </div>

                          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2 text-xs">
                            <div className="font-bold">Recent Clinical Screenings</div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-[#FFF8F8] dark:bg-[#181214]">
                              <span>Aug 2026</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">Low (2/12)</span>
                            </div>
                            <div className="flex justify-between items-center p-2 rounded-xl bg-[#FFF8F8] dark:bg-[#181214]">
                              <span>Jun 2026</span>
                              <span className="font-bold text-amber-600 dark:text-amber-400">Moderate (5/12)</span>
                            </div>
                          </div>
                        </>
                      )}

                      {activeScreen === 'wellness' && (
                        <>
                          <div className="p-3.5 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2">
                            <div className="flex justify-between items-center text-[11px] font-bold">
                              <span>Wellness Photo Guide</span>
                              <span className="px-2 py-0.5 rounded-full bg-[#FFD9E2] dark:bg-[#8F1F4C] text-[9px]">1 of 8</span>
                            </div>
                            <div className="p-3 rounded-2xl bg-gradient-to-br from-[#FFF0F4] to-[#E6F4F3] dark:from-[#2D2025] dark:to-[#182928] text-center space-y-1">
                              <span className="material-symbols-rounded text-4xl text-[#B83B68] dark:text-[#FFB1C5]">
                                self_improvement
                              </span>
                              <div className="text-xs font-extrabold">Child’s Pose (Balasana)</div>
                              <p className="text-[10px] opacity-75">Relieves pelvic & lower back cramps gently.</p>
                            </div>
                          </div>

                          <div className="p-4 rounded-3xl bg-[#181214] text-[#EDE0E2] text-center space-y-2">
                            <span className="text-[10px] uppercase tracking-widest text-[#FFB1C5] font-bold">
                              4-4-6 Breathing Orb
                            </span>
                            <div className="w-20 h-20 mx-auto rounded-full bg-[#B83B68]/30 border-2 border-[#FFB1C5] flex flex-col items-center justify-center">
                              <span className="text-sm font-black">Inhale</span>
                              <span className="text-[10px] opacity-75">4s · 4s · 6s</span>
                            </div>
                          </div>
                        </>
                      )}

                      {activeScreen === 'sync' && (
                        <>
                          <div className="p-3.5 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold">Cloud Backup Status</span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-extrabold">
                                OPTIONAL
                              </span>
                            </div>
                            <p className="text-[11px] opacity-75">
                              Local SQLite works offline forever. Sign in with Google anytime to sync with Firestore.
                            </p>
                          </div>

                          <div className="p-3.5 rounded-3xl bg-white dark:bg-[#251D20] border border-[#B83B68]/15 space-y-2 text-xs">
                            <div className="font-extrabold">Reboot-Proof Smart Alarms</div>
                            {['Period Alert (2d prior)', 'Ovulation Peak Alert', 'Daily Hydration 11:00 AM'].map((al, i) => (
                              <div key={i} className="flex items-center justify-between text-[11px] p-1.5 rounded-xl bg-[#FFF8F8] dark:bg-[#181214]">
                                <span>🔔 {al}</span>
                                <span className="text-emerald-600 font-bold">ON</span>
                              </div>
                            ))}
                          </div>

                          <div className="p-3 rounded-2xl bg-[#BCECE9]/60 dark:bg-[#0F4F4D] flex items-center justify-between text-xs font-bold">
                            <span>🔐 Biometric Fingerprint Lock</span>
                            <span>Enabled</span>
                          </div>
                        </>
                      )}

                      {/* Footer bar inside phone */}
                      <div className="py-2 rounded-2xl bg-[#B83B68]/10 dark:bg-[#FFB1C5]/10 text-center text-[10px] font-bold text-[#B83B68] dark:text-[#FFB1C5]">
                        CycleSync Material 3 Android UI
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
