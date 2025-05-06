// firebase.tsx - Complete Fix
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-bQEagVCcr0wIk6lUKoDjJ-3x7ExaYYk",
  authDomain: "uploaded-files-fa507.firebaseapp.com",
  databaseURL: "https://uploaded-files-fa507-default-rtdb.firebaseio.com",
  projectId: "uploaded-files-fa507",
  storageBucket: "uploaded-files-fa507.appspot.com",
  messagingSenderId: "376877016093",
  appId: "1:376877016093:web:4d9b06758795a1992052f4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const firestore = getFirestore(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Enable local persistence for authentication
(async () => {
  try {
    await setPersistence(auth, browserLocalPersistence);
    console.log("Firebase auth persistence set successfully");
  } catch (error) {
    console.error("Auth persistence error:", error);
  }
})();

// For debugging purposes, log the auth configuration
console.log("Firebase auth initialized with config:", {
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId
});
