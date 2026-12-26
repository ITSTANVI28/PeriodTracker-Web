import React, { useState } from 'react';
import {
  Bug,
  ChevronUp,
  Download,
  Github,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { Lang } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface FooterProps {
  lang: Lang;
  onOpenPrivacy: () => void;
  onOpenGuide: () => void;
  apkUrl?: string;
  githubRepoUrl?: string;
  onApkClick?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenPrivacy,
  onOpenGuide,
  apkUrl = APP_URLS.directApk,
  githubRepoUrl = APP_URLS.githubRepo,
  onApkClick,
  onOpenAdmin,
}) => {
  const [quickOpen, setQuickOpen] = useState(false);
  const footerCopy = LANDING_COPY[lang].footer;
  const quickCopy = LANDING_COPY[lang].quickMenu;

  return (
    <>
      <footer className="bg-[#181214] text-[#EDE0E2] border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <img
                  src="/ic_launcher-playstore-removebg-preview.png"
                  alt="CycleSync"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-lg font-extrabold font-display text-white">CycleSync</span>
              </div>
              <p className="text-xs text-white/65">{footerCopy.credit}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-white/75">
              <a
                href={githubRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span>{footerCopy.sourceCode}</span>
              </a>
              <a href={apkUrl} download onClick={onApkClick} className="hover:text-white flex items-center gap-1.5">
                <Download className="w-4 h-4" />
                <span>{footerCopy.directApk}</span>
              </a>
              <button onClick={onOpenPrivacy} className="hover:text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{footerCopy.privacy}</span>
              </button>
              {onOpenAdmin && (
                <button
                  onClick={onOpenAdmin}
                  className="hover:text-[#FFB1C5] flex items-center gap-1.5 text-white/55"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Admin</span>
                </button>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-center text-xs text-white/45">
            © {new Date().getFullYear()} {footerCopy.copyright}
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-4 z-40">
        {quickOpen && (
          <div className="absolute bottom-full left-0 mb-3 w-64 rounded-3xl bg-[#251D20]/95 backdrop-blur-xl text-white border border-[#FFB1C5]/35 shadow-2xl p-3 space-y-1.5">
            <div className="flex items-center justify-between px-2 py-1.5 border-b border-white/10 text-xs font-extrabold text-[#FFB1C5]">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                {quickCopy.headerTitle}
              </span>
              <button onClick={() => setQuickOpen(false)} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href={apkUrl}
              download
              onClick={() => {
                onApkClick?.();
                setQuickOpen(false);
              }}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 hover:bg-[#B83B68]/30 text-xs transition-colors"
            >
              <Download className="w-4 h-4 text-[#FFB1C5]" />
              <div>
                <div className="font-bold">{quickCopy.downloadTitle}</div>
                <div className="text-[10px] text-white/60">{quickCopy.downloadSub}</div>
              </div>
            </a>

            <a
              href="#screens"
              onClick={() => setQuickOpen(false)}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 hover:bg-[#B83B68]/30 text-xs transition-colors"
            >
              <Smartphone className="w-4 h-4 text-[#97D3D0]" />
              <div>
                <div className="font-bold">{quickCopy.screensTitle}</div>
                <div className="text-[10px] text-white/60">{quickCopy.screensSub}</div>
              </div>
            </a>

            <button
              onClick={() => {
                onOpenPrivacy();
                setQuickOpen(false);
              }}
              className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 hover:bg-[#B83B68]/30 text-xs transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-bold">{quickCopy.privacyTitle}</div>
                <div className="text-[10px] text-white/60">{quickCopy.privacySub}</div>
              </div>
            </button>

            <button
              onClick={() => {
                onOpenGuide();
                setQuickOpen(false);
              }}
              className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 hover:bg-[#B83B68]/30 text-xs transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#FFB1C5]" />
              <div>
                <div className="font-bold">{quickCopy.guideTitle}</div>
                <div className="text-[10px] text-white/60">{quickCopy.guideSub}</div>
              </div>
            </button>

            <a
              href="#issues"
              onClick={() => setQuickOpen(false)}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-white/5 hover:bg-[#B83B68]/30 text-xs transition-colors"
            >
              <Bug className="w-4 h-4 text-amber-300" />
              <div>
                <div className="font-bold">{quickCopy.issueTitle}</div>
                <div className="text-[10px] text-white/60">{quickCopy.issueSub}</div>
              </div>
            </a>
          </div>
        )}

        <button
          onClick={() => setQuickOpen((prev) => !prev)}
          className="px-4 py-2.5 rounded-2xl bg-[#181214]/95 text-white border border-[#FFB1C5]/35 shadow-2xl flex items-center gap-2 text-xs font-bold backdrop-blur-md m3-pressable"
          aria-expanded={quickOpen}
        >
          <Zap className="w-4 h-4 text-[#FFB1C5]" />
          <span>{quickCopy.buttonLabel}</span>
          <ChevronUp className={`w-4 h-4 text-[#FFB1C5] transition-transform ${quickOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </>
  );
};
