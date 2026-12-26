import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  Auth,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import appletConfig from '../../firebase-applet-config.json';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || appletConfig.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || appletConfig.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || appletConfig.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || appletConfig.storageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || appletConfig.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || appletConfig.appId,
};

export const ADMIN_BOOTSTRAP_EMAILS = ['pranavsp2810@gmail.com'];

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedStorage: FirebaseStorage | null = null;

export function getFirebaseApp(): FirebaseApp {
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }
  return cachedApp;
}

export function getFirebaseAuth(): Auth {
  if (!cachedAuth) {
    cachedAuth = getAuth(getFirebaseApp());
  }
  return cachedAuth;
}

export function getFirestoreDb(): Firestore {
  if (!cachedDb) {
    cachedDb = getFirestore(getFirebaseApp());
  }
  return cachedDb;
}

export function getFirebaseStorage(): FirebaseStorage {
  if (!cachedStorage) {
    cachedStorage = getStorage(getFirebaseApp());
  }
  return cachedStorage;
}

export function getFirebaseProjectId(): string {
  return firebaseConfig.projectId;
}

export function getFirebaseAuthorizedDomainsUrl(): string {
  return `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;
}

export interface AuthErrorInfo {
  code: string;
  message: string;
  isUnauthorizedDomain: boolean;
  hostname: string;
}

export function formatFirebaseAuthError(err: any): AuthErrorInfo {
  const code = String(err?.code || '');
  const rawMsg = String(err?.message || 'Authentication failed.');
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '';

  if (code === 'auth/unauthorized-domain' || rawMsg.includes('auth/unauthorized-domain')) {
    return {
      code: 'auth/unauthorized-domain',
      isUnauthorizedDomain: true,
      hostname,
      message: `Domain "${hostname}" is not authorized in Firebase Console yet.`,
    };
  }
  if (code === 'auth/popup-blocked') {
    return {
      code,
      isUnauthorizedDomain: false,
      hostname,
      message: 'Login popup was blocked by your browser. Try "Mobile Redirect Sign-In" below.',
    };
  }
  if (code === 'auth/popup-closed-by-user') {
    return {
      code,
      isUnauthorizedDomain: false,
      hostname,
      message: 'Google Sign-In popup was closed before finishing.',
    };
  }
  return {
    code,
    isUnauthorizedDomain: false,
    hostname,
    message: rawMsg,
  };
}

export async function signInAdminWithGoogle(useRedirect: boolean = false): Promise<User | null> {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  if (useRedirect) {
    await signInWithRedirect(auth, provider);
    return null;
  }

  try {
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  } catch (err: any) {
    if (
      err?.code === 'auth/popup-blocked' ||
      err?.code === 'auth/operation-not-supported-in-this-environment'
    ) {
      await signInWithRedirect(auth, provider);
      return null;
    }
    throw err;
  }
}

export async function checkAdminRedirectResult(): Promise<User | null> {
  try {
    const res = await getRedirectResult(getFirebaseAuth());
    return res?.user || null;
  } catch (err) {
    throw err;
  }
}

export async function signInAdminWithEmailPassword(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(getFirebaseAuth(), email.trim(), password);
  return cred.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(getFirebaseAuth());
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  return onAuthStateChanged(getFirebaseAuth(), cb);
}

export async function verifyUserIsAdmin(user: User | null): Promise<{
  isAdmin: boolean;
  role: string;
  reason?: string;
}> {
  if (!user) return { isAdmin: false, role: 'none', reason: 'Not signed in' };

  const email = (user.email || '').toLowerCase();
  if (user.emailVerified && ADMIN_BOOTSTRAP_EMAILS.includes(email)) {
    return { isAdmin: true, role: 'owner' };
  }

  try {
    const db = getFirestoreDb();
    const roleSnap = await getDoc(doc(db, 'admin_roles', user.uid));
    if (roleSnap.exists()) {
      const data = roleSnap.data();
      if (data?.active !== false) {
        return { isAdmin: true, role: String(data?.role || 'admin') };
      }
    }
    return {
      isAdmin: false,
      role: 'unauthorized',
      reason: `Account ${user.email || user.uid} is not in the CycleSync Admin allowlist.`,
    };
  } catch (err: any) {
    return {
      isAdmin: false,
      role: 'error',
      reason: err?.message || 'Unable to verify admin_roles in Firestore.',
    };
  }
}
