import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  FileEdit,
  Inbox,
  LogOut,
  Moon,
  Package,
  RefreshCw,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { signOutAdmin, subscribeAuth, verifyUserIsAdmin } from '../../lib/firebase';
import {
  DEFAULT_ANDROID_UPDATE_CONFIG,
  fetchAdminRoles,
  fetchAllApkReleases,
  fetchAndroidUpdateConfig,
  fetchAuditLogs,
  fetchDailyAnalytics,
  fetchFeedbackTickets,
  fetchSiteOverrides,
} from '../../services/adminService';
import { DEFAULT_ACTIVE_APK } from '../../services/siteConfigService';
import {
  AdminTab,
  AndroidUpdateConfig,
  ApkRelease,
  AuditLogEntry,
  DailyAnalytics,
  FeedbackTicket,
  SiteOverrides,
  ThemeMode,
} from '../../types';
import { AdminLoginScreen } from './AdminLoginScreen';
import { AdminOverviewTab } from './AdminOverviewTab';
import { ApkReleasesTab } from './ApkReleasesTab';
import { AuditAndSettingsTab } from './AuditAndSettingsTab';
import { ContentCmsTab } from './ContentCmsTab';
import { FeedbackInboxTab } from './FeedbackInboxTab';

interface AdminPortalProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackToSite: () => void;
  onPublicDataChanged: () => Promise<void>;
}

const ADMIN_TABS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'releases', label: 'APK & Updates', icon: Package },
  { id: 'cms', label: 'Website CMS', icon: FileEdit },
  { id: 'inbox', label: 'Feedback Inbox', icon: Inbox },
  { id: 'audit', label: 'Security & Audit', icon: ShieldCheck },
];

export const AdminPortal: React.FC<AdminPortalProps> = ({
  theme,
  onToggleTheme,
  onBackToSite,
  onPublicDataChanged,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [deniedReason, setDeniedReason] = useState<string | undefined>(undefined);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loadingData, setLoadingData] = useState(false);
  const [dataWarning, setDataWarning] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const [releases, setReleases] = useState<ApkRelease[]>([DEFAULT_ACTIVE_APK]);
  const [androidConfig, setAndroidConfig] = useState<AndroidUpdateConfig>(
    DEFAULT_ANDROID_UPDATE_CONFIG
  );
  const [overrides, setOverrides] = useState<SiteOverrides>({});
  const [tickets, setTickets] = useState<FeedbackTicket[]>([]);
  const [analytics, setAnalytics] = useState<DailyAnalytics[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [adminRoles, setAdminRoles] = useState<
    Array<{ uid: string; email: string; role: string; active: boolean }>
  >([]);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  const refreshAllData = useCallback(async () => {
    setLoadingData(true);
    setDataWarning('');
    try {
      const [rels, upd, ovr, tix, stats, logs, roles] = await Promise.all([
        fetchAllApkReleases(),
        fetchAndroidUpdateConfig(),
        fetchSiteOverrides(),
        fetchFeedbackTickets(),
        fetchDailyAnalytics(14),
        fetchAuditLogs(),
        fetchAdminRoles(),
      ]);
      setReleases(rels);
      setAndroidConfig(upd);
      setOverrides(ovr);
      setTickets(tix);
      setAnalytics(stats);
      setAuditLogs(logs);
      setAdminRoles(roles);
      await onPublicDataChanged();
    } catch (err: any) {
      setDataWarning(
        err?.message ||
          'Could not read Firestore collections yet. Deploy firestore.rules to your Firebase project and refresh.'
      );
    } finally {
      setLoadingData(false);
    }
  }, [onPublicDataChanged]);

  useEffect(() => {
    const unsub = subscribeAuth(async (u) => {
      setUser(u);
      if (!u) {
        setIsAuthorized(false);
        setDeniedReason(undefined);
        setAuthChecking(false);
        return;
      }
      setAuthChecking(true);
      const check = await verifyUserIsAdmin(u);
      setIsAuthorized(check.isAdmin);
      setDeniedReason(check.isAdmin ? undefined : check.reason);
      setAuthChecking(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (isAuthorized) {
      refreshAllData();
    }
  }, [isAuthorized, refreshAllData]);

  if (!user || !isAuthorized) {
    return (
      <AdminLoginScreen
        currentUser={user}
        authChecking={authChecking}
        deniedReason={deniedReason}
        onBackToSite={onBackToSite}
      />
    );
  }

  const actorEmail = user.email || user.uid;

  return (
    <div className="min-h-screen bg-[var(--m3-surface)] text-[var(--m3-on-surface)] flex flex-col md:flex-row">
      {/* Desktop / Tablet Sidebar NavigationRail */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col justify-between p-5 border-r border-[var(--m3-outline)] bg-[var(--m3-surface-low)] shrink-0 sticky top-0 h-screen">
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-2">
            <img
              src="/ic_launcher-playstore-removebg-preview.png"
              alt="CycleSync"
              className="w-9 h-9 object-contain"
            />
            <div>
              <div className="font-extrabold font-display text-lg text-[var(--m3-primary)] leading-none">
                CycleSync
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--m3-on-surface-muted)]">
                Admin Console
              </span>
            </div>
          </div>

          <nav className="space-y-1.5">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full px-4 py-3 rounded-2xl text-xs font-extrabold flex items-center gap-3 transition-all m3-pressable ${
                    active
                      ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)] shadow-md'
                      : 'text-[var(--m3-on-surface-muted)] hover:bg-[var(--m3-surface-container)] hover:text-[var(--m3-on-surface)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.id === 'inbox' && tickets.filter((t) => t.status === 'new').length > 0 && (
                    <span className="ml-auto px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">
                      {tickets.filter((t) => t.status === 'new').length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 pt-4 border-t border-[var(--m3-outline)]">
          <div className="px-2 text-[11px] truncate text-[var(--m3-on-surface-muted)] font-semibold">
            Signed in: {actorEmail}
          </div>
          <button
            onClick={onBackToSite}
            className="w-full py-2.5 px-4 rounded-2xl bg-[var(--m3-surface-container)] text-xs font-bold flex items-center justify-center gap-2 m3-pressable"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Public Website</span>
          </button>
          <button
            onClick={() => signOutAdmin()}
            className="w-full py-2.5 px-4 rounded-2xl border border-[var(--m3-outline)] text-xs font-bold text-rose-500 flex items-center justify-center gap-2 m3-pressable"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-8">
        <header className="sticky top-0 z-30 liquid-glass-nav px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="md:hidden p-2 rounded-xl bg-[var(--m3-surface-container)]"
              title="Back to site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-base sm:text-xl font-extrabold font-display">
              {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={refreshAllData}
              disabled={loadingData}
              className="px-3.5 py-2 rounded-full bg-[var(--m3-surface-container)] text-xs font-bold flex items-center gap-1.5 m3-pressable"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-full bg-[var(--m3-surface-container)] flex items-center justify-center m3-pressable"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => signOutAdmin()}
              className="md:hidden p-2 rounded-full bg-rose-500/10 text-rose-500"
              aria-label="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-5">
          {toastMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toastMsg}</span>
            </div>
          )}

          {dataWarning && (
            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-900 dark:text-amber-200 text-xs space-y-1">
              <div className="font-extrabold">Firestore Rules / Connection Notice</div>
              <div>{dataWarning}</div>
            </div>
          )}

          {activeTab === 'overview' && (
            <AdminOverviewTab
              analytics={analytics}
              releases={releases}
              tickets={tickets}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'releases' && (
            <ApkReleasesTab
              releases={releases}
              androidConfig={androidConfig}
              actorEmail={actorEmail}
              onRefresh={refreshAllData}
              onNotify={notify}
            />
          )}

          {activeTab === 'cms' && (
            <ContentCmsTab
              initialOverrides={overrides}
              actorEmail={actorEmail}
              onRefresh={refreshAllData}
              onNotify={notify}
            />
          )}

          {activeTab === 'inbox' && (
            <FeedbackInboxTab
              tickets={tickets}
              actorEmail={actorEmail}
              onRefresh={refreshAllData}
              onNotify={notify}
            />
          )}

          {activeTab === 'audit' && (
            <AuditAndSettingsTab
              auditLogs={auditLogs}
              adminRoles={adminRoles}
              overrides={overrides}
              releases={releases}
              actorEmail={actorEmail}
              onRefresh={refreshAllData}
              onNotify={notify}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 liquid-glass-nav border-t border-[var(--m3-outline)] border-b-0 px-2 py-2 flex justify-around">
        {ADMIN_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold ${
                active ? 'text-[var(--m3-primary)]' : 'text-[var(--m3-on-surface-muted)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default AdminPortal;
