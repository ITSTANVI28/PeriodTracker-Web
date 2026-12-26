import React from 'react';
import { CheckCircle2, Lock, ShieldCheck, Smartphone, WifiOff, X, XCircle } from 'lucide-react';
import { Lang } from '../../types';
import { LANDING_COPY } from '../../data/landingContent';

interface PrivacySectionProps {
  lang: Lang;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({ lang }) => {
  const copy = LANDING_COPY[lang].privacy;

  return (
    <>
      {/* Engineered for Privacy Banner */}
      <section id="privacy" className="py-16 sm:py-24 bg-[#181214] text-[#EDE0E2] relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-25"
          style={{ background: 'radial-gradient(circle, #FFB1C5 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[#FFB1C5] text-xs font-extrabold uppercase tracking-widest block">
                {copy.eyebrow}
              </span>
              <h2 className="text-4xl sm:text-5xl font-black font-display italic tracking-tight leading-tight text-white">
                {copy.titleStart} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB1C5] via-[#FF85A6] to-[#97D3D0]">
                  {copy.titleHighlight}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">{copy.subtitle}</p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {copy.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#251D20] border border-[#FFB1C5]/20 hover:border-[#FFB1C5]/55 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#8F1F4C]/40 text-[#FFB1C5] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <span className="material-symbols-rounded text-2xl">{pillar.icon}</span>
                  </div>
                  <h3 className="font-bold text-base text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Apps vs CycleSync Table */}
      <section className="py-14 sm:py-20 bg-[#20191B] text-[#EDE0E2] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="inline-block px-4 py-1 rounded-full bg-[#8F1F4C]/50 text-[#FFB1C5] border border-[#FFB1C5]/30 text-xs font-extrabold uppercase tracking-widest">
              {copy.compBadge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white">{copy.compTitle}</h2>
            <p className="text-xs sm:text-base text-white/70">{copy.compSubtitle}</p>
          </div>

          <div className="flex sm:hidden items-center justify-between text-[11px] text-[#FFB1C5] mb-2.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <span className="font-bold">👉 {copy.swipeHint}</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
              Local-First
            </span>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-white/10 text-xs font-extrabold uppercase tracking-wider text-[#FFB1C5]">
                  <th className="py-4 px-5">{copy.colFeature}</th>
                  <th className="py-4 px-5 bg-red-500/10 text-red-300">{copy.colCommercial}</th>
                  <th className="py-4 px-5 bg-[#8F1F4C]/40 text-emerald-300 border-x border-t border-[#FFB1C5]/40">
                    {copy.colCycleSync}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {copy.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-4 px-5 font-semibold text-white">{row.feature}</td>
                    <td className="py-4 px-5 bg-red-500/5 text-red-300">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{row.commercial}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 bg-[#8F1F4C]/15 text-emerald-300 font-bold border-x border-[#FFB1C5]/30">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{row.cyclesync}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export const PrivacyModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[var(--m3-surface-low)] text-[var(--m3-on-surface)] w-full max-w-2xl rounded-3xl shadow-2xl border border-[var(--m3-outline)] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 bg-[#181214] text-[#EDE0E2] relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFB1C5]">
              Local-First Architecture
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
            Privacy & Data Ownership Guarantee
          </h3>
          <p className="text-xs sm:text-sm text-white/75 mt-1">
            CycleSync Android stores your cycle records locally on your device by default, with optional user-initiated cloud backup.
          </p>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[var(--m3-primary)]">
                <Lock className="w-4 h-4" />
                <span>Room / SQLite Database</span>
              </div>
              <p className="text-xs text-[var(--m3-on-surface-muted)]">
                Period dates, symptoms, notes, and PCOD screening scores live directly inside your Android device storage.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[var(--m3-primary)]">
                <WifiOff className="w-4 h-4" />
                <span>Works 100% Offline</span>
              </div>
              <p className="text-xs text-[var(--m3-on-surface-muted)]">
                Zero mandatory account or server connection. Predictions, PDFs, and reminders calculate locally.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[var(--m3-primary)]">
                <Smartphone className="w-4 h-4" />
                <span>Optional Firestore Backup</span>
              </div>
              <p className="text-xs text-[var(--m3-on-surface-muted)]">
                If you choose to sign in with Google inside Settings, your backup syncs securely for multi-device restore.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] space-y-1">
              <div className="flex items-center gap-2 font-bold text-[var(--m3-primary)]">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Ad SDKs</span>
              </div>
              <p className="text-xs text-[var(--m3-on-surface-muted)]">
                No ad networks, no third-party behavioral tracking, and no selling of reproductive health insights.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-[var(--m3-surface-container)] border-t border-[var(--m3-outline)] flex items-center justify-between">
          <span className="text-xs text-[var(--m3-on-surface-muted)] hidden sm:inline">
            Engineered with privacy first by Tanvi Yadav
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-extrabold m3-pressable"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
