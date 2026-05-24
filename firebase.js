// Firebase Setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAq7XMGU_bsh5qO-G1-LTP1mPCMksdqcs",
  authDomain: "refah-1fc6c.firebaseapp.com",
  projectId: "refah-1fc6c",
  storageBucket: "refah-1fc6c.firebasestorage.app",
  messagingSenderId: "654302885488",
  appId: "1:654302885488:web:cba26afdc868cbeb28a6b5",
  measurementId: "G-XL96SZRYPG"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export {
  collection,
  addDoc,
  getDocs,
  serverTimestamp
};
