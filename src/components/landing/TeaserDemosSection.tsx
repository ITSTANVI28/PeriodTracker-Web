import React, { useMemo, useState } from 'react';
import { Calculator, Download, FileText, Sparkles } from 'lucide-react';
import { CycleCalcResult, Lang } from '../../types';
import { APP_URLS, LANDING_COPY } from '../../data/landingContent';

interface TeaserDemosSectionProps {
  lang: Lang;
  showCalculator?: boolean;
  showPdfPreview?: boolean;
  apkUrl?: string;
  onApkClick?: () => void;
}

function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toLocalDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computePrediction(lastPeriodStr: string, cycleDays: number, lang: Lang): CycleCalcResult {
  const locale = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-US';
  const formatD = (d: Date) =>
    d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let start = parseLocalDate(lastPeriodStr);
  if (isNaN(start.getTime())) start = new Date(today.getTime() - 14 * 86400000);

  let next = new Date(start);
  next.setDate(start.getDate() + cycleDays);

  // Advance if calculated next date is already in the past
  while (next.getTime() < today.getTime()) {
    start = new Date(next);
    next = new Date(start);
    next.setDate(start.getDate() + cycleDays);
  }

  const ovulation = new Date(next);
  ovulation.setDate(next.getDate() - 14);

  const fertileStart = new Date(ovulation);
  fertileStart.setDate(ovulation.getDate() - 5);

  const fertileEnd = new Date(ovulation);
  fertileEnd.setDate(ovulation.getDate() + 1);

  const daysRemaining = Math.max(0, Math.ceil((next.getTime() - today.getTime()) / 86400000));

  let currentPhase = 'Luteal';
  if (today.getTime() >= start.getTime() && today.getTime() < start.getTime() + 5 * 86400000) {
    currentPhase = 'Menstrual';
  } else if (today.getTime() === ovulation.getTime()) {
    currentPhase = 'Ovulation Peak';
  } else if (today >= fertileStart && today <= fertileEnd) {
    currentPhase = 'Fertile Window';
  } else if (today < ovulation) {
    currentPhase = 'Follicular';
  }

  return {
    nextDate: formatD(next),
    ovulationDate: formatD(ovulation),
    fertileStart: formatD(fertileStart),
    fertileEnd: formatD(fertileEnd),
    daysRemaining,
    currentPhase,
  };
}

export const TeaserDemosSection: React.FC<TeaserDemosSectionProps> = ({
  lang,
  showCalculator = true,
  showPdfPreview = true,
  apkUrl = APP_URLS.directApk,
  onApkClick,
}) => {
  const calcCopy = LANDING_COPY[lang].calculator;
  const pdfCopy = LANDING_COPY[lang].pdfPreview;

  const defaultLastPeriod = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 14);
    return toLocalDateStr(d);
  }, []);

  const [lastPeriod, setLastPeriod] = useState(defaultLastPeriod);
  const [cycleDays, setCycleDays] = useState(28);
  const calcResult = useMemo(
    () => computePrediction(lastPeriod, cycleDays, lang),
    [lastPeriod, cycleDays, lang]
  );

  const handleDownloadSamplePdf = async () => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    doc.setFillColor(184, 59, 104);
    doc.rect(0, 0, 210, 26, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text('CYCLESYNC — CLINICAL HEALTH SUMMARY', 14, 16);

    doc.setTextColor(32, 26, 27);
    doc.setFontSize(12);
    doc.text('PATIENT SUMMARY (SAMPLE PREVIEW)', 14, 38);

    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text('Patient Identifier: Anonymous #PT-9042', 14, 47);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 54);
    doc.text('Android Build: CycleSync v1.0.0 Stable (Signed Release APK)', 14, 61);
    doc.text('Creator: Tanvi Yadav (Full-Stack Developer)', 14, 68);

    doc.setDrawColor(184, 59, 104);
    doc.line(14, 74, 196, 74);

    doc.setFontSize(12);
    doc.setTextColor(32, 26, 27);
    doc.text('CYCLE METRICS & SCREENING', 14, 85);
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text(`• Average Cycle Duration: ${cycleDays} Days`, 18, 95);
    doc.text(`• Last Logged Period Start: ${lastPeriod}`, 18, 102);
    doc.text(`• Next Predicted Period: ${calcResult.nextDate}`, 18, 109);
    doc.text('• PCOD/PCOS Screening Score: 2/12 (LOW RISK)', 18, 116);

    doc.line(14, 124, 196, 124);
    doc.setFontSize(12);
    doc.setTextColor(32, 26, 27);
    doc.text('RECENT SYMPTOMS (SAMPLE)', 14, 135);
    doc.setFontSize(9.5);
    doc.text('Date          Cramps     Acne    Mood        Hydration', 18, 145);
    doc.text('Day 1         Mild       None    Calm        2.5 L', 18, 153);
    doc.text('Day 2         Moderate   Mild    Fatigued    3.0 L', 18, 160);
    doc.text('Day 3         None       None    Energetic   2.8 L', 18, 167);

    doc.setFontSize(8);
    doc.setTextColor(130, 130, 130);
    doc.text(
      'Generated locally by CycleSync • https://github.com/ITSTANVI28/PeriodTracker',
      14,
      280
    );

    doc.save('CycleSync_Sample_Clinical_Report.pdf');
  };

  return (
    <>
      {/* Interactive Cycle Predictor Teaser */}
      {showCalculator && (
      <section id="calculator" className="py-16 sm:py-24 bg-[var(--m3-surface)] border-t border-[var(--m3-outline)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest">
              <Calculator className="w-3.5 h-3.5" />
              {calcCopy.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--m3-on-surface)]">
              {calcCopy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{calcCopy.subtitle}</p>
          </div>

          <div className="liquid-glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Inputs */}
            <div className="md:col-span-6 space-y-6">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[var(--m3-on-surface)] mb-2">
                  {calcCopy.lastPeriodLabel}
                </label>
                <input
                  type="date"
                  value={lastPeriod}
                  onChange={(e) => setLastPeriod(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-sm font-bold text-[var(--m3-on-surface)] focus:border-[var(--m3-primary)] outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--m3-on-surface)]">
                    {calcCopy.cycleLengthLabel}
                  </label>
                  <span className="px-3 py-0.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] font-mono text-xs font-extrabold">
                    {cycleDays} {calcCopy.daysUnit}
                  </span>
                </div>
                <input
                  type="range"
                  min="21"
                  max="35"
                  value={cycleDays}
                  onChange={(e) => setCycleDays(Number(e.target.value))}
                  className="w-full accent-[#B83B68] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-semibold text-[var(--m3-on-surface-muted)] mt-1">
                  <span>{calcCopy.shortLabel}</span>
                  <span>{calcCopy.avgLabel}</span>
                  <span>{calcCopy.longLabel}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[var(--m3-tertiary-container)]/50 text-[var(--m3-tertiary)] text-xs font-bold flex items-center justify-between">
                <span>{calcCopy.phaseLabel}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--m3-surface-low)] font-extrabold">
                  {calcResult.currentPhase}
                </span>
              </div>
            </div>

            {/* Output Card */}
            <div className="md:col-span-6 rounded-3xl bg-[#181214] text-[#EDE0E2] p-6 sm:p-7 border border-[#FFB1C5]/25 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-[#FFB1C5] uppercase tracking-wider">
                  {calcCopy.resultHeader}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#B83B68] text-white text-[11px] font-extrabold">
                  {calcResult.daysRemaining} {calcCopy.daysAwaySuffix}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-bold text-[#FFB1C5] uppercase block mb-1">
                    {calcCopy.nextPeriodLabel}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-white">{calcResult.nextDate}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] font-bold text-amber-300 uppercase block mb-1">
                    {calcCopy.ovulationLabel}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold text-white">{calcResult.ovulationDate}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-[10px] font-bold text-[#97D3D0] uppercase block mb-1">
                  {calcCopy.fertileLabel}
                </span>
                <span className="text-sm font-bold text-white">
                  {calcResult.fertileStart} — {calcResult.fertileEnd}
                </span>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2.5">
                <p className="text-xs text-white/70 text-center">{calcCopy.teaserPrompt}</p>
                <a
                  href={apkUrl}
                  download
                  onClick={onApkClick}
                  className="w-full py-3 rounded-2xl bg-[#FFB1C5] text-[#65002E] font-extrabold text-xs flex items-center justify-center gap-2 hover:opacity-95 m3-pressable"
                >
                  <Download className="w-4 h-4" />
                  <span>{calcCopy.teaserCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Doctor-Ready Sample PDF Preview */}
      {showPdfPreview && (
      <section id="pdf-report" className="py-16 sm:py-24 bg-[var(--m3-surface-low)] border-t border-[var(--m3-outline)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-extrabold uppercase tracking-widest">
              <FileText className="w-3.5 h-3.5" />
              {pdfCopy.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[var(--m3-on-surface)]">
              {pdfCopy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--m3-on-surface-muted)]">{pdfCopy.subtitle}</p>
          </div>

          <div className="liquid-glass-card rounded-3xl p-5 sm:p-8 space-y-5">
            <div className="rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] p-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest opacity-80 block">
                  {pdfCopy.docBadge}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold font-display">{pdfCopy.docTitle}</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-mono font-bold">
                {pdfCopy.formatPill}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)]">
                <span className="text-[10px] opacity-60 uppercase block">{pdfCopy.patientId}</span>
                <span className="font-bold">#PT-9042</span>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)]">
                <span className="text-[10px] opacity-60 uppercase block">{pdfCopy.avgCycle}</span>
                <span className="font-bold">
                  {cycleDays} {calcCopy.daysUnit}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)]">
                <span className="text-[10px] opacity-60 uppercase block">{pdfCopy.exportDate}</span>
                <span className="font-bold">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--m3-surface)] border border-[var(--m3-outline)]">
                <span className="text-[10px] opacity-60 uppercase block">{pdfCopy.pcodScore}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {pdfCopy.lowRiskVal} (2/12)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[var(--m3-outline)]">
              <table className="w-full text-left border-collapse text-xs min-w-[360px]">
                <thead className="bg-[var(--m3-surface-container)] font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Day</th>
                    <th className="p-3">Cramps</th>
                    <th className="p-3">Acne</th>
                    <th className="p-3">Mood</th>
                    <th className="p-3">Water</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--m3-outline)]">
                  <tr>
                    <td className="p-3">Day 1</td>
                    <td className="p-3">Mild</td>
                    <td className="p-3">None</td>
                    <td className="p-3">Calm</td>
                    <td className="p-3">2.5 L</td>
                  </tr>
                  <tr>
                    <td className="p-3">Day 2</td>
                    <td className="p-3">Moderate</td>
                    <td className="p-3">Mild</td>
                    <td className="p-3">Fatigued</td>
                    <td className="p-3">3.0 L</td>
                  </tr>
                  <tr>
                    <td className="p-3">Day 3</td>
                    <td className="p-3">None</td>
                    <td className="p-3">None</td>
                    <td className="p-3">Energetic</td>
                    <td className="p-3">2.8 L</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--m3-tertiary-container)]/45 border border-[var(--m3-tertiary)]/25 text-xs">
              <span className="font-bold uppercase text-[10px] text-[var(--m3-tertiary)] block">
                {pdfCopy.remarksTitle}
              </span>
              <p className="text-[var(--m3-on-surface)] mt-0.5">{pdfCopy.remarksBody}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--m3-on-surface-muted)] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[var(--m3-primary)]" />
                {pdfCopy.engineNote}
              </span>
              <button
                onClick={handleDownloadSamplePdf}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md m3-pressable"
              >
                <FileText className="w-4 h-4" />
                <span>{pdfCopy.downloadBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
};
