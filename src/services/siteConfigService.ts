import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { APP_URLS } from '../data/landingContent';
import { getFirestoreDb } from '../lib/firebase';
import {
  ApkRelease,
  Lang,
  SiteOverrides,
  TicketCategory,
} from '../types';

export const DEFAULT_ACTIVE_APK: ApkRelease = {
  id: 'default-v1.0.0',
  version: 'v1.0.0',
  versionCode: 1,
  apkUrl: APP_URLS.directApk,
  sizeLabel: '~8.4 MB',
  minSdk: 'Android 7.0 (API 24)',
  targetSdk: 'Android 14 (API 34)',
  sha256: 'Verified R8 Signed Release',
  releaseDate: '2026-09-01',
  notes: 'Google Cloud Sync, Reboot-Proof Smart Alarms, Day Details Sheet & Signed Production APK.',
  highlights: [
    'Signed app-release.apk',
    'R8 / ProGuard Optimized',
    'Local SQLite + Optional Sync',
    'Min Android 7.0 (API 24)',
  ],
  published: true,
  isActive: true,
  updatedAt: '2026-09-01T00:00:00.000Z',
};

function todayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function loadPublicSiteData(): Promise<{
  overrides: SiteOverrides;
  activeApk: ApkRelease;
  fromCloud: boolean;
}> {
  try {
    const db = getFirestoreDb();
    let overrides: SiteOverrides = {};
    let activeApk: ApkRelease = DEFAULT_ACTIVE_APK;
    let fromCloud = false;

    const configSnap = await getDoc(doc(db, 'site_config', 'public'));
    if (configSnap.exists()) {
      overrides = configSnap.data() as SiteOverrides;
      fromCloud = true;
    }

    const releasesSnap = await getDocs(
      query(collection(db, 'apk_releases'), where('published', '==', true))
    );
    if (!releasesSnap.empty) {
      const list = releasesSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ApkRelease, 'id'>),
      }));
      const active =
        list.find((r) => r.isActive) ||
        list.sort((a, b) => (b.versionCode || 0) - (a.versionCode || 0))[0];
      if (active) {
        activeApk = active;
        fromCloud = true;
      }
    }

    return { overrides, activeApk, fromCloud };
  } catch {
    // Graceful fallback to static defaults when offline or rules are pending setup
    return {
      overrides: {},
      activeApk: DEFAULT_ACTIVE_APK,
      fromCloud: false,
    };
  }
}

export async function trackPageView(lang: Lang): Promise<void> {
  try {
    const key = todayDateKey();
    const sessionFlag = `cyclesync_viewed_${key}`;
    if (sessionStorage.getItem(sessionFlag)) return;
    sessionStorage.setItem(sessionFlag, '1');

    const db = getFirestoreDb();
    const langField = lang === 'hi' ? 'lang_hi' : lang === 'mr' ? 'lang_mr' : 'lang_en';
    await setDoc(
      doc(db, 'analytics_daily', key),
      {
        date: key,
        views: increment(1),
        [langField]: increment(1),
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking analytics
  }
}

export async function trackApkDownloadClick(lang: Lang): Promise<void> {
  try {
    const key = todayDateKey();
    const db = getFirestoreDb();
    const langField = lang === 'hi' ? 'lang_hi' : lang === 'mr' ? 'lang_mr' : 'lang_en';
    await setDoc(
      doc(db, 'analytics_daily', key),
      {
        date: key,
        apkClicks: increment(1),
        [langField]: increment(1),
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch {
    // Non-blocking analytics
  }
}

export async function submitPublicFeedbackTicket(payload: {
  category: TicketCategory;
  title: string;
  description: string;
  steps?: string;
  contact?: string;
  lang: Lang;
  githubIssueUrl?: string;
}): Promise<{ savedToCloud: boolean; ticketId?: string }> {
  try {
    const db = getFirestoreDb();
    const now = new Date().toISOString();
    const ref = await addDoc(collection(db, 'feedback_tickets'), {
      category: payload.category,
      title: payload.title.trim().slice(0, 200),
      description: payload.description.trim().slice(0, 4000),
      steps: (payload.steps || '').trim().slice(0, 1000),
      contact: (payload.contact || '').trim().slice(0, 200),
      lang: payload.lang,
      status: 'new',
      githubIssueUrl: payload.githubIssueUrl || '',
      createdAt: now,
      updatedAt: now,
    });
    return { savedToCloud: true, ticketId: ref.id };
  } catch {
    return { savedToCloud: false };
  }
}
