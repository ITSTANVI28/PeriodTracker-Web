import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Download, Sparkles } from 'lucide-react';
import { ApkRelease, Lang } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface FeaturesAndWhatsNewProps {
  lang: Lang;
  activeApk?: ApkRelease;
  onApkClick?: () => void;
}

const TONE_STYLES = {
  primary: 'bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]',
  tertiary: 'bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)]',
  amber: 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300',
  violet: 'bg-purple-100 text-purple-900 dark:bg-purple-500/20 dark:text-purple-300',
};

export const FeaturesAndWhatsNew: React.FC<FeaturesAndWhatsNewProps> = ({
  lang,
  activeApk,
  onApkClick,
}) => {
  const whatsNew = LANDING_COPY[lang].whatsNew;
  const features = LANDING_COPY[lang].features;
  const apkUrl = activeApk?.apkUrl || APP_URLS.directApk;

  const spotlightCards = features.items.slice(0, 4);

  return (
    <>
      {/* What's New in Release v1.0.0 */}
      <section id="whats-new" className="py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-12 space-y-3"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              {whatsNew.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[var(--m3-on-surface)]">
              {whatsNew.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{whatsNew.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {spotlightCards.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="liquid-glass-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${TONE_STYLES[card.tone]}`}>
                      <span className="material-symbols-rounded text-2xl">{card.icon}</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${TONE_STYLES[card.tone]}`}>
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg font-display text-[var(--m3-on-surface)] mb-2">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)] leading-relaxed mb-4">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--m3-outline)] space-y-1.5">
                  {card.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs font-semibold text-[var(--m3-on-surface)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--m3-primary)] shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Highlight Banner */}
          <div className="mt-10 rounded-3xl bg-[#181214] text-[#EDE0E2] p-6 sm:p-10 border border-[#FFB1C5]/25 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8F1F4C] text-[#FFD9E2] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                {whatsNew.bannerBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
                {whatsNew.bannerTitle}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{whatsNew.bannerBody}</p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={apkUrl}
                download
                onClick={onApkClick}
                className="px-6 py-3.5 rounded-2xl bg-[#FFB1C5] text-[#65002E] font-extrabold text-xs sm:text-sm flex items-center gap-2 hover:opacity-95 m3-pressable"
              >
                <Download className="w-4 h-4" />
                <span>{whatsNew.bannerCta}</span>
              </a>
              <a
                href="#faq"
                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/15 m3-pressable"
              >
                {whatsNew.bannerFaqCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 8-Card Features Grid (Single unique #features section) */}
      <section id="features" className="py-16 sm:py-24 bg-[var(--m3-surface-low)] border-t border-[var(--m3-outline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] text-xs font-extrabold uppercase tracking-widest">
              {features.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-[var(--m3-on-surface)]">
              {features.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{features.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.items.map((feat, idx) => (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.08 }}
                className="rounded-3xl p-6 bg-[var(--m3-surface)] border border-[var(--m3-outline)] hover:border-[var(--m3-primary)]/45 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform ${TONE_STYLES[feat.tone]}`}
                    >
                      <span className="material-symbols-rounded text-2xl">{feat.icon}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-[var(--m3-on-surface-muted)]">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-[var(--m3-on-surface)] mb-2 group-hover:text-[var(--m3-primary)] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--m3-on-surface-muted)] leading-relaxed mb-4">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--m3-outline)] space-y-1.5">
                  {feat.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[var(--m3-on-surface)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--m3-primary)] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
