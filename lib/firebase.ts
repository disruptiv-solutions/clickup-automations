import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const getFirebaseApp = (): FirebaseApp | null => {
  if (getApps().length === 0) {
    return initializeApp(firebaseConfig);
  }
  return getApps()[0] as FirebaseApp;
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

export const getApp = (): FirebaseApp | null => {
  if (!firebaseConfig.apiKey) return null;
  app = app ?? getFirebaseApp();
  return app;
};

export const getAuthInstance = (): Auth | null => {
  const firebaseApp = getApp();
  if (!firebaseApp) return null;
  auth = auth ?? getAuth(firebaseApp);
  return auth;
};

export const getFirestoreInstance = (): Firestore | null => {
  const firebaseApp = getApp();
  if (!firebaseApp) return null;
  firestore = firestore ?? getFirestore(firebaseApp);
  return firestore;
};
