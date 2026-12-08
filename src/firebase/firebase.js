
import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyDJ5NAuUv0tmasau3NrosHkNSwFfxrJY1g",
  authDomain: "cicd-4455f.firebaseapp.com",
  projectId: "cicd-4455f",
  storageBucket: "cicd-4455f.firebasestorage.app",
  messagingSenderId: "857416682924",
  appId: "1:857416682924:web:8e0244b4068a906392be09",
  measurementId: "G-3TW7ED74T7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Google Authentication Provider
export const googleProvider = new GoogleAuthProvider();

// Ask Google to show account selection
googleProvider.setCustomParameters({
  prompt: "select_account"
});

export default app;
