import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCih9_2TMZsN4Ifq9usonTHq6ZFQYuLInY",
  authDomain: "nlo21-8dc74.firebaseapp.com",
  projectId: "nlo21-8dc74",
  storageBucket: "nlo21-8dc74.firebasestorage.app",
  messagingSenderId: "513260933657",
  appId: "1:513260933657:web:a36ab3c708993b7d8a5088",
  measurementId: "G-H3Y7MLMCDT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
