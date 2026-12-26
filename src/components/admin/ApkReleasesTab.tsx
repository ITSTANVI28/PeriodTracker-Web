import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Loader2,
  Plus,
  QrCode,
  Smartphone,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  activateApkRelease,
  deleteApkRelease,
  saveAndroidUpdateConfig,
  saveApkRelease,
  uploadApkToStorage,
} from '../../services/adminService';
import { AndroidUpdateConfig, ApkRelease, Lang } from '../../types';

interface ApkReleasesTabProps {
  releases: ApkRelease[];
  androidConfig: AndroidUpdateConfig;
  actorEmail: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

export const ApkReleasesTab: React.FC<ApkReleasesTabProps> = ({
  releases,
  androidConfig,
  actorEmail,
  onRefresh,
  onNotify,
}) => {
  const [editingId, setEditingId] = useState<string>('');
  const [version, setVersion] = useState('v1.0.1');
  const [versionCode, setVersionCode] = useState(2);
  const [apkUrl, setApkUrl] = useState(releases[0]?.apkUrl || '');
  const [sizeLabel, setSizeLabel] = useState('~8.4 MB');
  const [minSdk, setMinSdk] = useState('Android 7.0 (API 24)');
  const [targetSdk, setTargetSdk] = useState('Android 14 (API 34)');
  const [sha256, setSha256] = useState('');
  const [releaseDate, setReleaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [highlightsText, setHighlightsText] = useState(
    'Signed app-release.apk\nR8 / ProGuard Optimized\nLocal SQLite + Optional Sync\nMin Android 7.0 (API 24)'
  );
  const [published, setPublished] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadPct, setUploadPct] = useState<number | null>(null);

  const [manifest, setManifest] = useState<AndroidUpdateConfig>(androidConfig);
  const [manifestLang, setManifestLang] = useState<Lang>('en');
  const [savingManifest, setSavingManifest] = useState(false);

  const startEdit = (rel: ApkRelease) => {
    setEditingId(rel.id);
    setVersion(rel.version);
    setVersionCode(rel.versionCode);
    setApkUrl(rel.apkUrl);
    setSizeLabel(rel.sizeLabel);
    setMinSdk(rel.minSdk);
    setTargetSdk(rel.targetSdk);
    setSha256(rel.sha256 || '');
    setReleaseDate(rel.releaseDate);
    setNotes(rel.notes);
    setHighlightsText((rel.highlights || []).join('\n'));
    setPublished(rel.published);
    setIsActive(rel.isActive);
  };

  const resetForm = () => {
    setEditingId('');
    setVersion('v1.0.1');
    setVersionCode((releases[0]?.versionCode || 1) + 1);
    setNotes('');
    setSha256('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadPct(1);
    try {
      const url = await uploadApkToStorage(file, (pct) => setUploadPct(pct));
      setApkUrl(url);
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      setSizeLabel(`~${mb} MB`);
      onNotify('APK uploaded to Firebase Storage!');
    } catch (err: any) {
      onNotify(`Storage upload failed: ${err?.message || 'Check Storage rules'}`);
    } finally {
      setUploadPct(null);
    }
  };

  const handleSaveRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apkUrl.trim() || !version.trim()) return;
    setSaving(true);
    try {
      await saveApkRelease(
        {
          id: editingId || `rel-${version.replace(/[^a-zA-Z0-9.-]/g, '')}-${Date.now()}`,
          version: version.trim(),
          versionCode: Number(versionCode) || 1,
          apkUrl: apkUrl.trim(),
          sizeLabel: sizeLabel.trim(),
          minSdk: minSdk.trim(),
          targetSdk: targetSdk.trim(),
          sha256: sha256.trim(),
          releaseDate,
          notes: notes.trim(),
          highlights: highlightsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          published,
          isActive,
        },
        actorEmail
      );
      await onRefresh();
      resetForm();
      onNotify(`Saved release ${version}!`);
    } catch (err: any) {
      onNotify(`Failed to save release: ${err?.message || 'Check Firestore rules'}`);
    } finally {
      setSaving(false);
    }
  };

  const handleActivate = async (rel: ApkRelease) => {
    try {
      await activateApkRelease(rel, actorEmail);
      await onRefresh();
      onNotify(`${rel.version} is now the active public APK download!`);
    } catch (err: any) {
      onNotify(`Failed to activate: ${err?.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this APK release record?')) return;
    try {
      await deleteApkRelease(id, actorEmail);
      await onRefresh();
      onNotify('Release deleted.');
    } catch (err: any) {
      onNotify(`Delete failed: ${err?.message}`);
    }
  };

  const handleSaveManifest = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingManifest(true);
    try {
      await saveAndroidUpdateConfig(manifest, actorEmail);
      await onRefresh();
      onNotify('Android In-App Update Manifest published!');
    } catch (err: any) {
      onNotify(`Manifest save failed: ${err?.message}`);
    } finally {
      setSavingManifest(false);
    }
  };

  const activeRel = releases.find((r) => r.isActive) || releases[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Release Editor Form */}
        <form
          onSubmit={handleSaveRelease}
          className="xl:col-span-7 liquid-glass-card rounded-3xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
              <Plus className="w-5 h-5 text-[var(--m3-primary)]" />
              <span>{editingId ? `Edit Release (${version})` : 'Publish New APK Release'}</span>
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-bold text-[var(--m3-primary)] hover:underline"
              >
                + New Release
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold block mb-1">Version Tag *</label>
              <input
                required
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="v1.0.1"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Version Code *</label>
              <input
                type="number"
                required
                min={1}
                value={versionCode}
                onChange={(e) => setVersionCode(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Release Date</label>
              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold">Signed APK Download URL *</label>
              <label className="text-xs font-bold text-[var(--m3-primary)] hover:underline cursor-pointer flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadPct !== null ? `Uploading ${uploadPct}%` : 'Upload .apk to Storage'}</span>
                <input type="file" accept=".apk" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
            <input
              type="url"
              required
              value={apkUrl}
              onChange={(e) => setApkUrl(e.target.value)}
              placeholder="https://github.com/ITSTANVI28/PeriodTracker/releases/download/..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-mono outline-none focus:border-[var(--m3-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold block mb-1">Size Label</label>
              <input
                value={sizeLabel}
                onChange={(e) => setSizeLabel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Min Android SDK</label>
              <input
                value={minSdk}
                onChange={(e) => setMinSdk(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
            <div>
              <label className="text-xs font-bold block mb-1">Target SDK</label>
              <input
                value={targetSdk}
                onChange={(e) => setTargetSdk(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">SHA-256 Checksum / Signature Label</label>
            <input
              value={sha256}
              onChange={(e) => setSha256(e.target.value)}
              placeholder="Optional SHA-256 digest for user verification"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-mono outline-none focus:border-[var(--m3-primary)]"
            />
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Release Notes Summary</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What changed in this Android release..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs outline-none focus:border-[var(--m3-primary)]"
            />
          </div>

          <div>
            <label className="text-xs font-bold block mb-1">Bullet Highlights (one per line)</label>
            <textarea
              rows={3}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-mono outline-none focus:border-[var(--m3-primary)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-bold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 accent-[#B83B68]"
              />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 accent-[#B83B68]"
              />
              <span>Set as Active Public Download</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 rounded-2xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-md m3-pressable disabled:opacity-60"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{saving ? 'Saving Release...' : 'Save & Publish Release'}</span>
          </button>
        </form>

        {/* Active QR Preview & Releases List */}
        <div className="xl:col-span-5 space-y-5">
          {activeRel && (
            <div className="liquid-glass-card rounded-3xl p-6 flex items-center gap-5">
              <div className="p-2.5 rounded-2xl bg-white border border-[var(--m3-outline)] shrink-0">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(
                    activeRel.apkUrl
                  )}`}
                  alt="Active APK QR"
                  className="w-24 h-24 object-contain"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                  <QrCode className="w-3 h-3" /> ACTIVE PUBLIC APK
                </span>
                <h4 className="font-extrabold text-lg font-display">{activeRel.version}</h4>
                <p className="text-xs text-[var(--m3-on-surface-muted)] truncate">{activeRel.apkUrl}</p>
                <a
                  href={activeRel.apkUrl}
                  download
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--m3-primary)] hover:underline pt-1"
                >
                  <Download className="w-3.5 h-3.5" /> Test Download ({activeRel.sizeLabel})
                </a>
              </div>
            </div>
          )}

          <div className="liquid-glass-card rounded-3xl p-6 space-y-3">
            <h3 className="font-extrabold text-base font-display">Saved Releases ({releases.length})</h3>
            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {releases.map((rel) => (
                <div
                  key={rel.id}
                  className="p-3.5 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm">{rel.version}</span>
                      {rel.isActive && (
                        <span className="px-2 py-0.5 rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] text-[10px] font-extrabold">
                          ACTIVE
                        </span>
                      )}
                      {!rel.published && (
                        <span className="px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-[10px] font-bold">
                          DRAFT
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[var(--m3-on-surface-muted)]">
                      {rel.releaseDate} • {rel.sizeLabel} • Code {rel.versionCode}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {!rel.isActive && (
                      <button
                        onClick={() => handleActivate(rel)}
                        className="p-2 rounded-xl bg-[var(--m3-tertiary-container)] text-[var(--m3-tertiary)] hover:opacity-90"
                        title="Set as Active Public Download"
                      >
                        <Star className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => startEdit(rel)}
                      className="px-3 py-1.5 rounded-xl bg-[var(--m3-surface-container)] text-xs font-bold"
                    >
                      Edit
                    </button>
                    {rel.id !== 'default-v1.0.0' && (
                      <button
                        onClick={() => handleDelete(rel.id)}
                        className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Android In-App Update Manifest Control */}
      <form
        onSubmit={handleSaveManifest}
        className="liquid-glass-card rounded-3xl p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[var(--m3-tertiary)]" />
              <span>Android Lifetime Update Checker Manifest</span>
            </h3>
            <p className="text-xs text-[var(--m3-on-surface-muted)]">
              Stored at <code className="font-mono">app_config/android_update</code> for live Android app version checks.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--m3-surface-container)] text-xs font-bold">
            {(['en', 'hi', 'mr'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setManifestLang(l)}
                className={`px-3 py-1 rounded-full uppercase ${
                  manifestLang === l
                    ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                    : 'text-[var(--m3-on-surface-muted)]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="text-xs font-bold block mb-1">Latest Version</label>
            <input
              value={manifest.latestVersion}
              onChange={(e) => setManifest({ ...manifest, latestVersion: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">Latest Version Code</label>
            <input
              type="number"
              value={manifest.latestVersionCode}
              onChange={(e) => setManifest({ ...manifest, latestVersionCode: Number(e.target.value) })}
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">Min Required Code</label>
            <input
              type="number"
              value={manifest.minRequiredVersionCode}
              onChange={(e) =>
                setManifest({ ...manifest, minRequiredVersionCode: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">Direct Update APK URL</label>
            <input
              value={manifest.apkUrl}
              onChange={(e) => setManifest({ ...manifest, apkUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold block mb-1">Update Dialog Title ({manifestLang.toUpperCase()})</label>
            <input
              value={manifest.title[manifestLang]}
              onChange={(e) =>
                setManifest({
                  ...manifest,
                  title: { ...manifest.title, [manifestLang]: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold block mb-1">Update Dialog Message ({manifestLang.toUpperCase()})</label>
            <input
              value={manifest.message[manifestLang]}
              onChange={(e) =>
                setManifest({
                  ...manifest,
                  message: { ...manifest.message, [manifestLang]: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-5 text-xs font-bold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={manifest.forceUpdate}
                onChange={(e) => setManifest({ ...manifest, forceUpdate: e.target.checked })}
                className="w-4 h-4 accent-[#B83B68]"
              />
              <span>Force Update Prompt</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={manifest.maintenanceMode}
                onChange={(e) => setManifest({ ...manifest, maintenanceMode: e.target.checked })}
                className="w-4 h-4 accent-[#B83B68]"
              />
              <span>Cloud Maintenance Notice</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={savingManifest}
            className="px-5 py-2.5 rounded-xl bg-[var(--m3-tertiary)] text-white text-xs font-extrabold flex items-center gap-2 m3-pressable"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{savingManifest ? 'Publishing...' : 'Publish Android Manifest'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
