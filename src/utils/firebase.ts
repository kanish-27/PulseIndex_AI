import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics, isSupported } from 'firebase/analytics';
import type { Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

let app: any = null;
let db: any = null;
let auth: any = null;
let storage: any = null;
let analytics: Analytics | null = null;
let isInitialized = false;

try {
  const apiKey = firebaseConfig.apiKey;
  if (!apiKey || apiKey === 'YOUR_FIREBASE_API_KEY' || apiKey.startsWith('your_')) {
    throw new Error('Firebase API key is not configured or is a placeholder.');
  }

  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
  isInitialized = true;

  if (typeof window !== 'undefined') {
    isSupported().then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    });
  }
} catch (e) {
  console.warn("⚠️ Firebase Initialization bypassed/failed. App will run in local/offline MongoDB mode.", e);
}

export { db, auth, storage, analytics, isInitialized };
export default app;
