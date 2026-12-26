import React, { useState } from 'react';
import { CheckCircle2, Cpu, Download, QrCode, ShieldCheck, Star } from 'lucide-react';
import { ApkRelease, Lang } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface DownloadApkSectionProps {
  lang: Lang;
  activeApk?: ApkRelease;
  githubRepoUrl?: string;
  onApkClick?: () => void;
}

export const DownloadApkSection: React.FC<DownloadApkSectionProps> = ({
  lang,
  activeApk,
  githubRepoUrl,
  onApkClick,
}) => {
  const copy = LANDING_COPY[lang].download;
  const [qrFailed, setQrFailed] = useState(false);

  const apkUrl = activeApk?.apkUrl || APP_URLS.directApk;
  const version = activeApk?.version || 'v1.0.0';
  const sizeLabel = activeApk?.sizeLabel || '~8.4 MB';
  const minSdk = activeApk?.minSdk || 'Android 7.0 (API 24)';
  const targetSdk = activeApk?.targetSdk || 'Android 14 (API 34)';
  const highlights = activeApk?.highlights?.length
    ? activeApk.highlights
    : ['Signed app-release.apk', 'R8 / ProGuard Optimized', 'Local SQLite + Optional Sync', minSdk];

  return (
    <section id="download" className="py-16 sm:py-24 bg-[#181214] text-[#EDE0E2] border-t border-white/10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-[120px] opacity-25"
        style={{ background: 'radial-gradient(circle, #B83B68 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#8F1F4C]/50 text-[#FFB1C5] border border-[#FFB1C5]/30 text-xs font-extrabold uppercase tracking-widest">
            {copy.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-white">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-base text-white/75 leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-[#251D20] border border-[#FFB1C5]/25 p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-4 py-1.5 rounded-full bg-white text-[#181214] text-xs font-extrabold uppercase tracking-wider shadow-sm">
                  {copy.officialTag}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#8F1F4C]/60 text-[#FFB1C5] font-mono text-xs font-bold">
                  {version} Production
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#8F1F4C]/40 border border-[#FFB1C5]/30 flex items-center justify-center shrink-0">
                  <img
                    src="/ic_launcher-playstore-removebg-preview.png"
                    alt="CycleSync APK"
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">
                    {copy.releaseTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {activeApk?.notes || copy.releaseSummary}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FFB1C5]">
                  <Cpu className="w-4 h-4" />
                  <span>{copy.specsTitle}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {highlights.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-white/85">
                      {idx === 2 ? (
                        <ShieldCheck className="w-4 h-4 text-[#97D3D0] shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                {activeApk?.sha256 && (
                  <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-white/60 break-all">
                    SHA-256 / Signature: {activeApk.sha256}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <a
                href={apkUrl}
                download
                onClick={onApkClick}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FFB1C5] to-[#FF85A6] text-[#65002E] hover:opacity-95 font-extrabold text-sm sm:text-base shadow-xl flex items-center justify-center gap-2.5 m3-pressable"
              >
                <Download className="w-5 h-5" />
                <span>{`${copy.downloadBtn.split('(')[0].trim()} (${version} · ${sizeLabel})`}</span>
              </a>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-[#FFB1C5]">{copy.supportPrompt}</span>
                <a
                  href={githubRepoUrl || APP_URLS.githubRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold border border-white/15 m3-pressable"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{copy.starGithub}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-[#251D20] border border-[#FFB1C5]/25 p-6 sm:p-8 shadow-2xl flex flex-col items-center justify-between text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#8F1F4C]/40 border border-[#FFB1C5]/30 flex items-center justify-center text-[#FFB1C5]">
              <QrCode className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold font-display text-white">{copy.qrTitle}</h3>
              <p className="text-xs sm:text-sm text-white/70 max-w-xs mx-auto">{copy.qrSubtitle}</p>
            </div>

            <div className="p-4 rounded-3xl bg-white shadow-xl border-4 border-[#FFB1C5]/30 inline-block">
              {!qrFailed ? (
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=190x190&data=${encodeURIComponent(
                    apkUrl
                  )}&color=181214&bgcolor=ffffff`}
                  alt="Scan QR Code to Download CycleSync APK"
                  className="w-40 h-40 sm:w-44 sm:h-44 object-contain rounded-xl"
                  onError={() => setQrFailed(true)}
                />
              ) : (
                <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-xl bg-[#FFF8F8] text-[#181214] flex flex-col items-center justify-center p-3 text-center gap-2">
                  <QrCode className="w-10 h-10 text-[#B83B68]" />
                  <span className="text-[11px] font-bold">Scan / Tap Download APK</span>
                </div>
              )}
              <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-extrabold text-[#181214]">
                <img
                  src="/ic_launcher-playstore-removebg-preview.png"
                  alt="CycleSync"
                  className="w-3.5 h-3.5 object-contain"
                />
                <span>CycleSync {version}</span>
              </div>
            </div>

            <div className="w-full pt-4 border-t border-white/10">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFB1C5] bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{copy.androidSupport}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-[#251D20]/80 border border-white/10 p-6 sm:p-8 space-y-5">
          <h3 className="text-lg sm:text-xl font-extrabold font-display text-white text-center">
            {copy.installTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.installSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-xl bg-[#B83B68] text-white font-mono font-extrabold text-xs flex items-center justify-center shrink-0">
                  {s.step}
                </span>
                <div>
                  <h4 className="font-bold text-sm text-white">{s.title}</h4>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[11px] text-[#FFB1C5] uppercase font-extrabold tracking-wider block mb-1">
              {copy.specCards[0]?.label}
            </span>
            <span className="text-base sm:text-lg font-bold font-mono text-white">{version} Stable</span>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[11px] text-[#FFB1C5] uppercase font-extrabold tracking-wider block mb-1">
              {copy.specCards[1]?.label}
            </span>
            <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">{sizeLabel}</span>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[11px] text-[#FFB1C5] uppercase font-extrabold tracking-wider block mb-1">
              {copy.specCards[2]?.label}
            </span>
            <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">{targetSdk}</span>
          </div>
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-[11px] text-[#FFB1C5] uppercase font-extrabold tracking-wider block mb-1">
              {copy.specCards[3]?.label}
            </span>
            <span className="text-base sm:text-lg font-bold font-mono text-[#97D3D0]">
              {copy.specCards[3]?.value}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
