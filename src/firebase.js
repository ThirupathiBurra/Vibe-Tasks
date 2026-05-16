import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "vibe-tasks-app-2026",
  appId: "1:52129367281:web:39593582ede35b3a961550",
  storageBucket: "vibe-tasks-app-2026.firebasestorage.app",
  apiKey: "AIzaSyBxwqInIxZyrAr7C9aXb59o9URePe0z0FY",
  authDomain: "vibe-tasks-app-2026.firebaseapp.com",
  messagingSenderId: "52129367281",
  projectNumber: "52129367281",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
