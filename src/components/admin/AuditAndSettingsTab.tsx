import React, { useState } from 'react';
import { Download, History, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { ADMIN_BOOTSTRAP_EMAILS } from '../../lib/firebase';
import { removeAdminRole, saveAdminRole } from '../../services/adminService';
import { ApkRelease, AuditLogEntry, SiteOverrides } from '../../types';

interface AuditAndSettingsTabProps {
  auditLogs: AuditLogEntry[];
  adminRoles: Array<{ uid: string; email: string; role: string; active: boolean }>;
  overrides: SiteOverrides;
  releases: ApkRelease[];
  actorEmail: string;
  onRefresh: () => Promise<void>;
  onNotify: (msg: string) => void;
}

export const AuditAndSettingsTab: React.FC<AuditAndSettingsTabProps> = ({
  auditLogs,
  adminRoles,
  overrides,
  releases,
  actorEmail,
  onRefresh,
  onNotify,
}) => {
  const [newUid, setNewUid] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('editor');

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUid.trim() || !newEmail.trim()) return;
    try {
      await saveAdminRole(newUid, newEmail, newRole, actorEmail);
      setNewUid('');
      setNewEmail('');
      await onRefresh();
      onNotify(`Added admin role for ${newEmail}`);
    } catch (err: any) {
      onNotify(`Failed to add admin: ${err?.message}`);
    }
  };

  const handleRevoke = async (uid: string) => {
    if (!confirm(`Revoke admin access for UID ${uid}?`)) return;
    try {
      await removeAdminRole(uid, actorEmail);
      await onRefresh();
      onNotify('Admin role removed.');
    } catch (err: any) {
      onNotify(`Failed to revoke: ${err?.message}`);
    }
  };

  const handleDownloadJsonSnapshot = () => {
    const payload = { exportedAt: new Date().toISOString(), overrides, releases };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cyclesync_site_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Admin Allowlist */}
        <div className="lg:col-span-6 liquid-glass-card rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--m3-primary)]" />
            <span>Authorized Admins</span>
          </h3>

          <div className="space-y-2 text-xs">
            {ADMIN_BOOTSTRAP_EMAILS.map((email) => (
              <div
                key={email}
                className="p-3 rounded-2xl bg-[var(--m3-tertiary-container)]/50 border border-[var(--m3-tertiary)]/25 flex items-center justify-between"
              >
                <span className="font-bold">{email}</span>
                <span className="px-2 py-0.5 rounded-full bg-white/80 dark:bg-black/30 text-[10px] font-extrabold">
                  BOOTSTRAP OWNER
                </span>
              </div>
            ))}

            {adminRoles.map((r) => (
              <div
                key={r.uid}
                className="p-3 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="font-bold truncate">{r.email || r.uid}</div>
                  <div className="text-[10px] font-mono text-[var(--m3-on-surface-muted)] truncate">
                    UID: {r.uid} • Role: {r.role}
                  </div>
                </div>
                <button
                  onClick={() => handleRevoke(r.uid)}
                  className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-500/10 shrink-0"
                  title="Revoke"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleGrantAdmin} className="pt-3 border-t border-[var(--m3-outline)] space-y-2.5">
            <div className="text-xs font-bold">Grant Admin Access by Firebase UID</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                required
                value={newUid}
                onChange={(e) => setNewUid(e.target.value)}
                placeholder="Firebase Auth UID"
                className="px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-mono"
              />
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="admin@example.com"
                className="px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] text-xs font-bold"
              >
                <option value="admin">Admin</option>
                <option value="editor">CMS Editor</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[var(--m3-primary)] text-[var(--m3-on-primary)] text-xs font-extrabold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Admin
              </button>
            </div>
          </form>
        </div>

        {/* Backup & Snapshot */}
        <div className="lg:col-span-6 liquid-glass-card rounded-3xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-lg font-extrabold font-display">Site Configuration Backup</h3>
            <p className="text-xs text-[var(--m3-on-surface-muted)] leading-relaxed">
              Download a JSON snapshot of all published CMS overrides, FAQ edits, Dev Log entries, Roadmap items, and APK release records stored in Firestore.
            </p>
          </div>

          <button
            onClick={handleDownloadJsonSnapshot}
            className="w-full py-3.5 rounded-2xl bg-[var(--m3-tertiary)] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 m3-pressable"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Site CMS & Releases (JSON)</span>
          </button>
        </div>
      </div>

      {/* Audit Log */}
      <div className="liquid-glass-card rounded-3xl p-6 space-y-4">
        <h3 className="text-lg font-extrabold font-display flex items-center gap-2">
          <History className="w-5 h-5 text-[var(--m3-primary)]" />
          <span>Admin Audit Trail ({auditLogs.length})</span>
        </h3>

        {auditLogs.length === 0 ? (
          <p className="text-xs text-[var(--m3-on-surface-muted)]">No admin actions recorded yet.</p>
        ) : (
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-[var(--m3-surface-low)] border border-[var(--m3-outline)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)] font-mono text-[10px] font-bold">
                      {log.action}
                    </span>
                    <span className="font-bold">{log.summary}</span>
                  </div>
                  <div className="text-[11px] text-[var(--m3-on-surface-muted)]">
                    By {log.actorEmail} • Target: {log.target}
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[var(--m3-on-surface-muted)] shrink-0">
                  {new Date(log.timestamp).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
