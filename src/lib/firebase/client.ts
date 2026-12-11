"use client";

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

// NEXT_PUBLIC_ qiymatlari brauzerga ochiq bo'ladi — bu Firebase web konfiguratsiyasi uchun
// normal holat. Maxfiy ma'lumotlar (service account) faqat serverda saqlanadi.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseConfigured = Boolean(config.apiKey && config.projectId && config.authDomain);
export const storageConfigured = firebaseConfigured && Boolean(config.storageBucket);

let app: FirebaseApp | null = null;

function getClientApp(): FirebaseApp {
  if (!firebaseConfigured) {
    throw new Error("Firebase sozlanmagan: .env faylida NEXT_PUBLIC_FIREBASE_* qiymatlarini to'ldiring.");
  }
  if (!app) app = getApps().length ? getApp() : initializeApp(config);
  return app;
}

export function auth(): Auth {
  return getAuth(getClientApp());
}
export function db(): Firestore {
  return getFirestore(getClientApp());
}
export function storage(): FirebaseStorage {
  return getStorage(getClientApp());
}
