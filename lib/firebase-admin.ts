import { getApps, initializeApp, cert, type App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const getFirebaseAdminApp = (): App => {
  if (getApps().length > 0) {
    return getApps()[0] as App;
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountJson) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT environment variable is not set");
  }

  const serviceAccount = JSON.parse(serviceAccountJson);
  return initializeApp({
    credential: cert(serviceAccount),
  });
};

export const getAdminFirestore = () => {
  const app = getFirebaseAdminApp();
  return getFirestore(app);
};
