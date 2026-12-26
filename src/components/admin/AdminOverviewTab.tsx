import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Download,
  Eye,
  Inbox,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { AdminTab, ApkRelease, DailyAnalytics, FeedbackTicket } from '../../types';

interface AdminOverviewTabProps {
  analytics: DailyAnalytics[];
  releases: ApkRelease[];
  tickets: FeedbackTicket[];
  onNavigateTab: (tab: AdminTab) => void;
}

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({
  analytics,
  releases,
  tickets,
  onNavigateTab,
}) => {
  const [rangeDays, setRangeDays] = useState<7 | 14>(14);

  const sliced = useMemo(() => analytics.slice(-rangeDays), [analytics, rangeDays]);

  const totals = useMemo(() => {
    return sliced.reduce(
      (acc, d) => ({
        views: acc.views + d.views,
        apkClicks: acc.apkClicks + d.apkClicks,
        en: acc.en + d.lang_en,
        hi: acc.hi + d.lang_hi,
        mr: acc.mr + d.lang_mr,
      }),
      { views: 0, apkClicks: 0, en: 0, hi: 0, mr: 0 }
    );
  }, [sliced]);

  const openTickets = useMemo(
    () => tickets.filter((t) => t.status === 'new' || t.status === 'in_review').length,
    [tickets]
  );

  const activeRelease = useMemo(
    () => releases.find((r) => r.isActive) || releases[0],
    [releases]
  );

  const maxDailyMetric = useMemo(() => {
    let maxVal = 5;
    sliced.forEach((d) => {
      if (d.views > maxVal) maxVal = d.views;
      if (d.apkClicks > maxVal) maxVal = d.apkClicks;
    });
    return maxVal;
  }, [sliced]);

  const totalLangHits = Math.max(1, totals.en + totals.hi + totals.mr);

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="liquid-glass-card rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--m3-on-surface-muted)]">
              APK Downloads ({rangeDays}d)
            </span>
            <div className="w-9 h-9 rounded-xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] flex items-center justify-center">
              <Download className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black font-display">{totals.apkClicks}</div>
          <button
            onClick={() => onNavigateTab('releases')}
            className="text-xs font-bold text-[var(--m3-primary)] hover:underline flex items-center gap-1"
          >
            <span>Manage APK Releases</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="liquid-glass-card rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--m3-on-surface-muted)]">
              Site Visits ({rangeDays}d)
            </span>
            <div className="w-9 h-9 rounded-xl bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black font-display">{totals.views}</div>
          <div className="text-xs text-[var(--m3-on-surface-muted)] font-medium">
            Privacy-safe aggregate counter (no PII)
          </div>
        </div>

        <div className="liquid-glass-card rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--m3-on-surface-muted)]">
              Open Support Tickets
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300 flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black font-display">{openTickets}</div>
          <button
            onClick={() => onNavigateTab('inbox')}
            className="text-xs font-bold text-[var(--m3-primary)] hover:underline flex items-center gap-1"
          >
            <span>Open Feedback Inbox ({tickets.length} total)</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="liquid-glass-card rounded-3xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--m3-on-surface-muted)]">
              Active Android Build
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300 flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black font-display">
            {activeRelease?.version || 'v1.0.0'}
          </div>
          <div className="text-xs text-[var(--m3-on-surface-muted)] font-medium">
            {activeRelease?.sizeLabel || '~8.4 MB'} • {activeRelease?.targetSdk || 'API 34'}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Downloads & Views Bar Chart */}
        <div className="lg:col-span-8 liquid-glass-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
                <Activity className="w-5 h-5 text-[var(--m3-primary)]" />
                <span>Traffic & APK Download Trend</span>
              </h3>
              <p className="text-xs text-[var(--m3-on-surface-muted)]">
                Daily aggregate visits vs. APK download clicks
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--m3-surface-container)] text-xs font-bold">
              {([7, 14] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setRangeDays(d)}
                  className={`px-3 py-1 rounded-full transition-all ${
                    rangeDays === d
                      ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                      : 'text-[var(--m3-on-surface-muted)]'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          {sliced.length === 0 ? (
            <div className="py-12 text-center text-xs text-[var(--m3-on-surface-muted)]">
              No analytics recorded yet. Daily views and APK download clicks appear here automatically.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-end gap-2 h-44 pt-4 border-b border-[var(--m3-outline)]">
                {sliced.map((day) => {
                  const viewPct = Math.round((day.views / maxDailyMetric) * 100);
                  const clickPct = Math.round((day.apkClicks / maxDailyMetric) * 100);
                  return (
                    <div
                      key={day.date}
                      className="flex-1 flex flex-col items-center justify-end gap-1 h-full group"
                      title={`${day.date}: ${day.views} visits, ${day.apkClicks} APK clicks`}
                    >
                      <div className="w-full flex items-end justify-center gap-1 flex-1">
                        <div
                          className="w-2.5 sm:w-3 rounded-t-lg bg-[var(--m3-tertiary)]/75 transition-all"
                          style={{ height: `${Math.max(4, viewPct)}%` }}
                        />
                        <div
                          className="w-2.5 sm:w-3 rounded-t-lg bg-[var(--m3-primary)] transition-all"
                          style={{ height: `${Math.max(4, clickPct)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-[var(--m3-on-surface-muted)] rotate-0 truncate max-w-full">
                        {day.date.slice(5)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-5 text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[var(--m3-tertiary)]/75 inline-block" />
                  Site Visits
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[var(--m3-primary)] inline-block" />
                  APK Download Clicks
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Language Split & Privacy Boundary */}
        <div className="lg:col-span-4 space-y-5">
          <div className="liquid-glass-card rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-extrabold font-display">Audience Language Split</h3>
            <div className="space-y-3 text-xs font-bold">
              {[
                { label: 'English (EN)', count: totals.en, color: 'bg-[var(--m3-primary)]' },
                { label: 'हिन्दी (HI)', count: totals.hi, color: 'bg-[var(--m3-tertiary)]' },
                { label: 'मराठी (MR)', count: totals.mr, color: 'bg-amber-500' },
              ].map((row) => {
                const pct = Math.round((row.count / totalLangHits) * 100);
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between">
                      <span>{row.label}</span>
                      <span>
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--m3-surface-container)] overflow-hidden">
                      <div className={`h-full ${row.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[var(--m3-tertiary-container)]/45 border border-[var(--m3-tertiary)]/25 space-y-2">
            <div className="flex items-center gap-2 font-extrabold text-xs text-[var(--m3-tertiary)]">
              <ShieldCheck className="w-4 h-4" />
              <span>Strict Privacy Boundary Active</span>
            </div>
            <p className="text-xs text-[var(--m3-on-surface-muted)] leading-relaxed">
              This portal manages website content, APK releases, and support tickets only. Personal user menstrual logs are never queried or exposed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
