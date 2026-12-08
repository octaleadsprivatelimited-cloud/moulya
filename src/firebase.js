import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCc7F33mNiAV2hf0Ej-m8pTGAnWv9RlXnI',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'moulya-infra.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'moulya-infra',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'moulya-infra.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '236096207533',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:236096207533:web:cf98f8a6c3731154b66424',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-RN2PR0PKKE',
};

const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const auth = getAuth(app);
export const db = getFirestore(app);
export const isFirebaseConfigured = true;
