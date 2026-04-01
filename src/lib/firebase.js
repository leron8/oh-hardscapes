// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDF3a1J_frEy1oY3aIdxSGIOqHOuMHqiSc",
  authDomain: "hardscaping-lc.firebaseapp.com",
  databaseURL: "https://hardscaping-lc.firebaseio.com",
  projectId: "hardscaping-lc",
  storageBucket: "hardscaping-lc.appspot.com",
  messagingSenderId: "854330207769",
  appId: "1:854330207769:web:6614cef806ec57d0",
  measurementId: "G-S2RKPD9YEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// Only initialize analytics in browser environment
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;