import { initializeApp, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Default configuration for development
const defaultConfig = {
  apiKey: "AIzaSyCdgFzH8Y1WOxIpCVjiKG6Bl4naqfEzEcY",
  authDomain: "ai-fusion-613e3.firebaseapp.com",
  projectId: "ai-fusion-613e3",
  storageBucket: "ai-fusion-613e3.firebasestorage.app",
  messagingSenderId: "273735781613",
  appId: "1:273735781613:web:cdd10f843c53988430d0e4",
  measurementId: "G-DJH3E08THR"
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || defaultConfig.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || defaultConfig.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || defaultConfig.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || defaultConfig.storageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || defaultConfig.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || defaultConfig.appId,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || defaultConfig.measurementId
};

let app: FirebaseApp;

try {
  app = initializeApp(firebaseConfig);
} catch (error: any) {
  if (!/already exists/.test(error.message)) {
    console.error('Firebase initialization error:', error.message);
  }
}

export const db = getFirestore(app);

export const handleFirebaseError = (error: any): string => {
  // Log the complete error object for debugging
  console.error('Firebase Error Details:', {
    error,
    code: error?.code,
    message: error?.message,
    stack: error?.stack
  });

  // Check if error is a string
  if (typeof error === 'string') {
    return error;
  }

  // Check if error is an Error instance
  if (error instanceof Error) {
    return error.message;
  }

  // Handle missing or invalid error object
  if (!error || typeof error !== 'object') {
    return 'An unexpected error occurred. Please try again.';
  }

  // Handle specific Firebase error codes
  switch (error.code) {
    case 'permission-denied':
      return 'Unable to save data. Please try again later or contact support.';
    case 'not-found':
      return 'The requested resource was not found.';
    case 'already-exists':
      return 'This record already exists.';
    case 'failed-precondition':
      return 'Operation failed. Please ensure all required fields are filled.';
    case 'unavailable':
      return 'Service temporarily unavailable. Please try again later.';
    case 'resource-exhausted':
      return 'Too many requests. Please try again later.';
    case 'cancelled':
      return 'Operation was cancelled. Please try again.';
    case 'data-loss':
      return 'Critical error: Data loss occurred. Please contact support.';
    case 'unauthenticated':
      return 'Authentication required. Please try again.';
    default:
      // If we have a message in the error object, use it
      if (error.message) {
        return error.message;
      }
      // Final fallback
      return 'An unexpected error occurred. Please try again.';
  }
};