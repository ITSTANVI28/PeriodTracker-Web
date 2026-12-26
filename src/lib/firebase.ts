import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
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

export async function signInAdminWithGoogle(): Promise<User> {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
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
