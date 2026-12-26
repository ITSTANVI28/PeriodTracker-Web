import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { APP_URLS } from '../data/landingContent';
import { getFirebaseStorage, getFirestoreDb } from '../lib/firebase';
import {
  AndroidUpdateConfig,
  ApkRelease,
  AuditLogEntry,
  DailyAnalytics,
  FeedbackTicket,
  SiteOverrides,
  TicketStatus,
} from '../types';
import { DEFAULT_ACTIVE_APK } from './siteConfigService';

export const DEFAULT_ANDROID_UPDATE_CONFIG: AndroidUpdateConfig = {
  latestVersion: 'v1.0.0',
  latestVersionCode: 1,
  minRequiredVersionCode: 1,
  apkUrl: APP_URLS.directApk,
  forceUpdate: false,
  maintenanceMode: false,
  title: {
    en: 'CycleSync v1.0.0 Update Available',
    hi: 'CycleSync v1.0.0 अपडेट उपलब्ध है',
    mr: 'CycleSync v1.0.0 अपडेट उपलब्ध आहे',
  },
  message: {
    en: 'Includes optional Firebase Cloud Sync, reboot-proof reminders, and stability improvements.',
    hi: 'वैकल्पिक क्लाउड सिंक, रीबूट-प्रूफ अलार्म और बेहतर स्थिरता के साथ।',
    mr: 'ऐच्छिक क्लाऊड सिंक, रीबूट-प्रूफ अलार्म आणि सुधारित कामगिरीसह.',
  },
  updatedAt: new Date().toISOString(),
};

export async function writeAuditLog(
  actorEmail: string,
  action: string,
  target: string,
  summary: string
): Promise<void> {
  try {
    const db = getFirestoreDb();
    await addDoc(collection(db, 'admin_audit_logs'), {
      actorEmail,
      action,
      target,
      summary,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.warn('Audit log write skipped:', err);
  }
}

export async function fetchAllApkReleases(): Promise<ApkRelease[]> {
  const db = getFirestoreDb();
  const snap = await getDocs(collection(db, 'apk_releases'));
  if (snap.empty) return [DEFAULT_ACTIVE_APK];
  return snap.docs
    .map((d) => ({ id: d.id, ...(d.data() as Omit<ApkRelease, 'id'>) }))
    .sort((a, b) => (b.versionCode || 0) - (a.versionCode || 0));
}

export async function saveApkRelease(
  release: Omit<ApkRelease, 'updatedAt'>,
  actorEmail: string
): Promise<void> {
  const db = getFirestoreDb();
  const now = new Date().toISOString();
  const docId = release.id || `release-${Date.now()}`;

  if (release.isActive) {
    const existing = await getDocs(collection(db, 'apk_releases'));
    const batch = writeBatch(db);
    existing.docs.forEach((d) => {
      if (d.id !== docId && d.data()?.isActive) {
        batch.update(d.ref, { isActive: false });
      }
    });
    batch.set(doc(db, 'apk_releases', docId), {
      ...release,
      id: docId,
      updatedAt: now,
    });
    await batch.commit();
  } else {
    await setDoc(doc(db, 'apk_releases', docId), {
      ...release,
      id: docId,
      updatedAt: now,
    });
  }

  await writeAuditLog(
    actorEmail,
    'SAVE_APK_RELEASE',
    docId,
    `Saved release ${release.version} (active=${release.isActive}, published=${release.published})`
  );
}

export async function activateApkRelease(release: ApkRelease, actorEmail: string): Promise<void> {
  await saveApkRelease({ ...release, isActive: true, published: true }, actorEmail);
}

export async function deleteApkRelease(releaseId: string, actorEmail: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, 'apk_releases', releaseId));
  await writeAuditLog(actorEmail, 'DELETE_APK_RELEASE', releaseId, `Deleted release ${releaseId}`);
}

export async function uploadApkToStorage(
  file: File,
  onProgress: (percent: number) => void
): Promise<string> {
  const storage = getFirebaseStorage();
  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `apk_releases/${Date.now()}_${cleanName}`);
  const task = uploadBytesResumable(storageRef, file, {
    contentType: 'application/vnd.android.package-archive',
  });

  return new Promise((resolve, reject) => {
    task.on(
      'state_changed',
      (snapshot) => {
        const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        onProgress(pct);
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        resolve(url);
      }
    );
  });
}

export async function fetchAndroidUpdateConfig(): Promise<AndroidUpdateConfig> {
  const db = getFirestoreDb();
  const snap = await getDoc(doc(db, 'app_config', 'android_update'));
  if (!snap.exists()) return DEFAULT_ANDROID_UPDATE_CONFIG;
  return {
    ...DEFAULT_ANDROID_UPDATE_CONFIG,
    ...(snap.data() as Partial<AndroidUpdateConfig>),
  };
}

export async function saveAndroidUpdateConfig(
  cfg: AndroidUpdateConfig,
  actorEmail: string
): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(doc(db, 'app_config', 'android_update'), {
    ...cfg,
    updatedAt: new Date().toISOString(),
  });
  await writeAuditLog(
    actorEmail,
    'UPDATE_ANDROID_MANIFEST',
    'app_config/android_update',
    `Set latest=${cfg.latestVersion} (code ${cfg.latestVersionCode}), minRequired=${cfg.minRequiredVersionCode}, force=${cfg.forceUpdate}`
  );
}

export async function fetchSiteOverrides(): Promise<SiteOverrides> {
  const db = getFirestoreDb();
  const snap = await getDoc(doc(db, 'site_config', 'public'));
  return snap.exists() ? (snap.data() as SiteOverrides) : {};
}

export async function publishSiteOverrides(
  overrides: SiteOverrides,
  actorEmail: string,
  summary: string
): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(doc(db, 'site_config', 'public'), {
    ...overrides,
    updatedAt: new Date().toISOString(),
  });
  await writeAuditLog(actorEmail, 'PUBLISH_SITE_CMS', 'site_config/public', summary);
}

export async function resetSiteOverrides(actorEmail: string): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(doc(db, 'site_config', 'public'), {
    updatedAt: new Date().toISOString(),
  });
  await writeAuditLog(actorEmail, 'RESET_SITE_CMS', 'site_config/public', 'Reset overrides to built-in defaults');
}

export async function fetchFeedbackTickets(): Promise<FeedbackTicket[]> {
  const db = getFirestoreDb();
  const snap = await getDocs(
    query(collection(db, 'feedback_tickets'), orderBy('createdAt', 'desc'), limit(200))
  );
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<FeedbackTicket, 'id'>),
  }));
}

export async function updateFeedbackTicket(
  ticketId: string,
  patch: { status?: TicketStatus; adminNotes?: string },
  actorEmail: string
): Promise<void> {
  const db = getFirestoreDb();
  await updateDoc(doc(db, 'feedback_tickets', ticketId), {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
  await writeAuditLog(
    actorEmail,
    'UPDATE_TICKET',
    ticketId,
    `Updated ticket ${ticketId} -> status=${patch.status || 'unchanged'}`
  );
}

export async function deleteFeedbackTicket(ticketId: string, actorEmail: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, 'feedback_tickets', ticketId));
  await writeAuditLog(actorEmail, 'DELETE_TICKET', ticketId, `Deleted ticket ${ticketId}`);
}

export async function fetchDailyAnalytics(days: number = 14): Promise<DailyAnalytics[]> {
  const db = getFirestoreDb();
  const snap = await getDocs(
    query(collection(db, 'analytics_daily'), orderBy('date', 'desc'), limit(days))
  );
  return snap.docs
    .map((d) => ({
      date: d.id,
      views: Number(d.data()?.views || 0),
      apkClicks: Number(d.data()?.apkClicks || 0),
      lang_en: Number(d.data()?.lang_en || 0),
      lang_hi: Number(d.data()?.lang_hi || 0),
      lang_mr: Number(d.data()?.lang_mr || 0),
    }))
    .reverse();
}

export async function fetchAuditLogs(): Promise<AuditLogEntry[]> {
  const db = getFirestoreDb();
  const snap = await getDocs(
    query(collection(db, 'admin_audit_logs'), orderBy('timestamp', 'desc'), limit(60))
  );
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<AuditLogEntry, 'id'>),
  }));
}

export async function fetchAdminRoles(): Promise<
  Array<{ uid: string; email: string; role: string; active: boolean }>
> {
  const db = getFirestoreDb();
  const snap = await getDocs(collection(db, 'admin_roles'));
  return snap.docs.map((d) => ({
    uid: d.id,
    email: String(d.data()?.email || ''),
    role: String(d.data()?.role || 'admin'),
    active: d.data()?.active !== false,
  }));
}

export async function saveAdminRole(
  uid: string,
  email: string,
  role: string,
  actorEmail: string
): Promise<void> {
  const db = getFirestoreDb();
  await setDoc(doc(db, 'admin_roles', uid.trim()), {
    email: email.trim().toLowerCase(),
    role: role.trim() || 'admin',
    active: true,
    updatedAt: new Date().toISOString(),
  });
  await writeAuditLog(actorEmail, 'GRANT_ADMIN_ROLE', uid, `Granted ${role} to ${email}`);
}

export async function removeAdminRole(uid: string, actorEmail: string): Promise<void> {
  const db = getFirestoreDb();
  await deleteDoc(doc(db, 'admin_roles', uid));
  await writeAuditLog(actorEmail, 'REVOKE_ADMIN_ROLE', uid, `Removed admin UID ${uid}`);
}
