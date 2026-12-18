
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID
};

// Check missing configuration
export function getMissingConfig() {
  return Object.entries(firebaseConfig)
    .filter(([, value]) => {
      return !value || !String(value).trim();
    })
    .map(([key]) => {
      const envNames = {
        apiKey: "VITE_API_KEY",
        authDomain: "VITE_AUTH_DOMAIN",
        projectId: "VITE_PROJECT_ID",
        storageBucket: "VITE_STORAGE_BUCKET",
        messagingSenderId: "VITE_MESSAGING_SENDER_ID",
        appId: "VITE_APP_ID"
      };

      return envNames[key];
    });
}

const missingConfig = getMissingConfig();

let app = null;
let auth = null;
let db = null;

if (missingConfig.length === 0) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };
