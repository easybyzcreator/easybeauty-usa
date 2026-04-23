// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqSw1WJ15jfVmaFJNdm-5CF7UJlbFUkWY",
  authDomain: "easy-beauty---hair.firebaseapp.com",
  projectId: "easy-beauty---hair",
  storageBucket: "easy-beauty---hair.firebasestorage.app",
  messagingSenderId: "180342698945",
  appId: "1:180342698945:web:e3b74dd42b7c0480d8b540",
  measurementId: "G-W3H4WYZD7X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
