import React, { useState } from 'react';
import { Globe, Loader2, Megaphone, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { DEVLOG_RELEASES, LANDING_COPY, ROADMAP_ITEMS } from '../../data/landingContent';
import { publishSiteOverrides, resetSiteOverrides } from '../../services/adminService';
import { DevLogItem, FaqItem, Lang, RoadmapItem, SiteOverrides } from '../../types';

interface ContentCmsTabProps {
  initialOverrides: SiteOverrides;
  actorEmail: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

export const ContentCmsTab: React.FC<ContentCmsTabProps> = ({
  initialOverrides,
  actorEmail,
  onRefresh,
  onNotify,
}) => {
  const [cmsLang, setCmsLang] = useState<Lang>('en');
  const [overrides, setOverrides] = useState<SiteOverrides>(() => ({
    announcement: initialOverrides.announcement || {
      enabled: false,
      badge: 'v1.0.0 LIVE',
      text: {
        en: 'CycleSync Android v1.0.0 is now live with Cloud Sync & Smart Alarms!',
        hi: 'CycleSync Android v1.0.0 अब क्लाउड सिंक और स्मार्ट अलार्म के साथ उपलब्ध है!',
        mr: 'CycleSync Android v1.0.0 आता क्लाऊड सिंक आणि स्मार्ट अलार्मसह उपलब्ध आहे!',
      },
      ctaLabel: { en: 'Download APK', hi: 'APK डाउनलोड करें', mr: 'APK डाउनलोड करा' },
      ctaHref: '#download',
    },
    heroReleasePill: initialOverrides.heroReleasePill || {},
    heroTitleLine1: initialOverrides.heroTitleLine1 || {},
    heroTitleHighlight: initialOverrides.heroTitleHighlight || {},
    heroSubtitle: initialOverrides.heroSubtitle || {},
    githubRepoUrl: initialOverrides.githubRepoUrl || 'https://github.com/ITSTANVI28/PeriodTracker',
    visibleSections: initialOverrides.visibleSections || {
      screens: true,
      features: true,
      calculator: true,
      pdfPreview: true,
      privacy: true,
      download: true,
      devLog: true,
      roadmap: true,
      faq: true,
      issues: true,
    },
    devLogItems: initialOverrides.devLogItems || DEVLOG_RELEASES,
    roadmapItems: initialOverrides.roadmapItems || ROADMAP_ITEMS,
    faqs: initialOverrides.faqs || {},
  }));

  const [saving, setSaving] = useState(false);

  const currentFaqs: FaqItem[] =
    overrides.faqs?.[cmsLang] || LANDING_COPY[cmsLang].faq.items;

  const updateFaq = (idx: number, field: 'q' | 'a', val: string) => {
    const next = [...currentFaqs];
    next[idx] = { ...next[idx], [field]: val };
    setOverrides((prev) => ({
      ...prev,
      faqs: { ...(prev.faqs || {}), [cmsLang]: next },
    }));
  };

  const addFaq = () => {
    const next = [...currentFaqs, { q: 'New Question', a: 'Answer here...' }];
    setOverrides((prev) => ({
      ...prev,
      faqs: { ...(prev.faqs || {}), [cmsLang]: next },
    }));
  };

  const removeFaq = (idx: number) => {
    const next = currentFaqs.filter((_, i) => i !== idx);
    setOverrides((prev) => ({
      ...prev,
      faqs: { ...(prev.faqs || {}), [cmsLang]: next },
    }));
  };

  const addDevLog = () => {
    const item: DevLogItem = {
      id: `dev-${Date.now()}`,
      version: 'v1.0.1',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      badge: 'UPDATE',
      tone: 'emerald',
      title: 'New Android Release Milestone',
      summary: 'Summary of improvements...',
      highlights: ['Improved cycle accuracy', 'Updated Material 3 tokens'],
      showApkLink: true,
    };
    setOverrides((prev) => ({
      ...prev,
      devLogItems: [item, ...(prev.devLogItems || DEVLOG_RELEASES)],
    }));
  };

  const addRoadmap = () => {
    const item: RoadmapItem = {
      id: `road-${Date.now()}`,
      title: 'New Planned Feature',
      category: 'Android App',
      description: 'Description of upcoming capability...',
      status: 'Planned',
      target: 'Upcoming Release',
      icon: 'auto_awesome',
    };
    setOverrides((prev) => ({
      ...prev,
      roadmapItems: [...(prev.roadmapItems || ROADMAP_ITEMS), item],
    }));
  };

  const handlePublish = async () => {
    setSaving(true);
    try {
      await publishSiteOverrides(
        overrides,
        actorEmail,
        `Published CMS update (lang=${cmsLang}, banner=${overrides.announcement?.enabled})`
      );
      await onRefresh();
      onNotify('Live Website CMS changes published!');
    } catch (err: any) {
      onNotify(`Publish failed: ${err?.message || 'Check Firestore permissions'}`);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Reset all live website overrides back to built-in code defaults?')) return;
    setSaving(true);
    try {
      await resetSiteOverrides(actorEmail);
      await onRefresh();
      onNotify('Website overrides reset to built-in defaults.');
    } catch (err: any) {
      onNotify(`Reset failed: ${err?.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="liquid-glass-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-[var(--m3-primary)]" />
            Editing Language:
          </span>
          <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--m3-surface-container)] text-xs font-bold">
            {([
              { id: 'en', label: 'EN' },
              { id: 'hi', label: 'हिन्दी' },
              { id: 'mr', label: 'मराठी' },
            ] as const).map((item) => (
              <button
                key={item.id}
                onClick={() => setCmsLang(item.id)}
                className={`px-3 py-1 rounded-full ${
                  cmsLang === item.id
                    ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                    : 'text-[var(--m3-on-surface-muted)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleReset}
            disabled={saving}
            className="px-4 py-2.5 rounded-xl bg-[var(--m3-surface-container)] text-xs font-bold flex items-center gap-1.5 m3-pressable"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={handlePublish}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-extrabold flex items-center gap-1.5 shadow-md m3-pressable"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Publish Live Changes</span>
          </button>
        </div>
      </div>

      {/* Announcement Banner + Hero Overrides */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcement Banner */}
        <div className="liquid-glass-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base font-display flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[var(--m3-primary)]" />
              <span>Top Announcement Banner</span>
            </h3>
            <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={!!overrides.announcement?.enabled}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    announcement: { ...prev.announcement!, enabled: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-[#B83B68]"
              />
              <span>Visible on Site</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold block mb-1">Badge Pill</label>
              <input
                value={overrides.announcement?.badge || ''}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    announcement: { ...prev.announcement!, badge: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">CTA Label ({cmsLang.toUpperCase()})</label>
              <input
                value={overrides.announcement?.ctaLabel?.[cmsLang] || ''}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    announcement: {
                      ...prev.announcement!,
                      ctaLabel: { ...prev.announcement!.ctaLabel, [cmsLang]: e.target.value },
                    },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Banner Message ({cmsLang.toUpperCase()})</label>
            <input
              value={overrides.announcement?.text?.[cmsLang] || ''}
              onChange={(e) =>
                setOverrides((prev) => ({
                  ...prev,
                  announcement: {
                    ...prev.announcement!,
                    text: { ...prev.announcement!.text, [cmsLang]: e.target.value },
                  },
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
            />
          </div>
        </div>

        {/* Hero Text Overrides */}
        <div className="liquid-glass-card rounded-3xl p-6 space-y-3">
          <h3 className="font-extrabold text-base font-display">
            Hero Section Copy ({cmsLang.toUpperCase()})
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold block mb-1">Headline Part 1</label>
              <input
                value={overrides.heroTitleLine1?.[cmsLang] ?? LANDING_COPY[cmsLang].hero.titleLine1}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    heroTitleLine1: { ...(prev.heroTitleLine1 || {}), [cmsLang]: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Headline Highlight</label>
              <input
                value={overrides.heroTitleHighlight?.[cmsLang] ?? LANDING_COPY[cmsLang].hero.titleHighlight}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    heroTitleHighlight: { ...(prev.heroTitleHighlight || {}), [cmsLang]: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Hero Release Pill ({cmsLang.toUpperCase()})</label>
            <input
              value={overrides.heroReleasePill?.[cmsLang] ?? LANDING_COPY[cmsLang].hero.releasePill}
              onChange={(e) =>
                setOverrides((prev) => ({
                  ...prev,
                  heroReleasePill: { ...(prev.heroReleasePill || {}), [cmsLang]: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
            />
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Hero Subtitle ({cmsLang.toUpperCase()})</label>
            <textarea
              rows={2}
              value={overrides.heroSubtitle?.[cmsLang] ?? LANDING_COPY[cmsLang].hero.subtitle}
              onChange={(e) =>
                setOverrides((prev) => ({
                  ...prev,
                  heroSubtitle: { ...(prev.heroSubtitle || {}), [cmsLang]: e.target.value },
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
            />
          </div>
        </div>
      </div>

      {/* Section Visibility Toggles */}
      <div className="liquid-glass-card rounded-3xl p-6 space-y-3">
        <h3 className="font-extrabold text-base font-display">Public Website Section Visibility</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs font-bold">
          {Object.entries(overrides.visibleSections || {}).map(([key, val]) => (
            <label
              key={key}
              className="p-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center justify-between cursor-pointer"
            >
              <span className="capitalize">{key}</span>
              <input
                type="checkbox"
                checked={val}
                onChange={(e) =>
                  setOverrides((prev) => ({
                    ...prev,
                    visibleSections: { ...prev.visibleSections!, [key]: e.target.checked },
                  }))
                }
                className="w-4 h-4 accent-[#B83B68]"
              />
            </label>
          ))}
        </div>
      </div>

      {/* FAQ Manager */}
      <div className="liquid-glass-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base font-display">
            FAQ Items ({cmsLang.toUpperCase()}) — {currentFaqs.length}
          </h3>
          <button
            onClick={addFaq}
            className="px-3.5 py-2 rounded-xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-bold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add FAQ
          </button>
        </div>

        <div className="space-y-3">
          {currentFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] space-y-2"
            >
              <div className="flex items-center gap-2">
                <input
                  value={faq.q}
                  onChange={(e) => updateFaq(idx, 'q', e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] text-xs font-bold"
                />
                <button
                  onClick={() => removeFaq(idx)}
                  className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl"
                  title="Remove FAQ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.a}
                onChange={(e) => updateFaq(idx, 'a', e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface)] border border-[var(--m3-outline)] text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Dev Log & Roadmap Quick Managers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="liquid-glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base font-display">Dev Log Timeline</h3>
            <button
              onClick={addDevLog}
              className="px-3 py-1.5 rounded-xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Entry
            </button>
          </div>
          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {(overrides.devLogItems || []).map((item, idx) => (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] space-y-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <input
                    value={item.version}
                    onChange={(e) => {
                      const next = [...(overrides.devLogItems || [])];
                      next[idx] = { ...next[idx], version: e.target.value };
                      setOverrides((prev) => ({ ...prev, devLogItems: next }));
                    }}
                    className="w-20 px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-bold"
                  />
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...(overrides.devLogItems || [])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setOverrides((prev) => ({ ...prev, devLogItems: next }));
                    }}
                    className="flex-1 px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-bold"
                  />
                  <button
                    onClick={() =>
                      setOverrides((prev) => ({
                        ...prev,
                        devLogItems: (prev.devLogItems || []).filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={item.summary}
                  onChange={(e) => {
                    const next = [...(overrides.devLogItems || [])];
                    next[idx] = { ...next[idx], summary: e.target.value };
                    setOverrides((prev) => ({ ...prev, devLogItems: next }));
                  }}
                  className="w-full px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="liquid-glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base font-display">Planned Android Roadmap</h3>
            <button
              onClick={addRoadmap}
              className="px-3 py-1.5 rounded-xl bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Item
            </button>
          </div>
          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {(overrides.roadmapItems || []).map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] space-y-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <input
                    value={item.title}
                    onChange={(e) => {
                      const next = [...(overrides.roadmapItems || [])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setOverrides((prev) => ({ ...prev, roadmapItems: next }));
                    }}
                    className="flex-1 px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-bold"
                  />
                  <select
                    value={item.status}
                    onChange={(e) => {
                      const next = [...(overrides.roadmapItems || [])];
                      next[idx] = {
                        ...next[idx],
                        status: e.target.value as RoadmapItem['status'],
                      };
                      setOverrides((prev) => ({ ...prev, roadmapItems: next }));
                    }}
                    className="px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)] font-bold"
                  >
                    <option value="In Progress">In Progress</option>
                    <option value="Coming Soon">Coming Soon</option>
                    <option value="Planned">Planned</option>
                  </select>
                  <button
                    onClick={() =>
                      setOverrides((prev) => ({
                        ...prev,
                        roadmapItems: (prev.roadmapItems || []).filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) => {
                    const next = [...(overrides.roadmapItems || [])];
                    next[idx] = { ...next[idx], description: e.target.value };
                    setOverrides((prev) => ({ ...prev, roadmapItems: next }));
                  }}
                  className="w-full px-2 py-1 rounded-lg bg-[var(--m3-surface)] border border-[var(--m3-outline)]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
