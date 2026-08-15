import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, push } from 'firebase/database';
import { getFirestore, collection, doc, setDoc, getDoc, updateDoc, serverTimestamp, onSnapshot, query, orderBy, limit, addDoc } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, signInWithPopup, updateProfile } from 'firebase/auth';

// Project P2 - Team Surya Firebase Configuration
const firebaseConfig = {
 apiKey: "AIzaSyARr4r-lcFbhkDjCfl9WQls4QQCu3kToTA",
  authDomain: "p2solar.firebaseapp.com",
  databaseURL: "https://p2solar-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "p2solar",
  storageBucket: "p2solar.firebasestorage.app",
  messagingSenderId: "640251655318",
  appId: "1:640251655318:web:6ddf996b561a1072dafeb7",
  measurementId: "G-MR9G6E0PPM"
};

// Initialize Firebase App
let app;
let rtdb;
let db;
let auth;

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  // RTDB is optional - only init if databaseURL resolves
  try {
    rtdb = getDatabase(app);
  } catch (e) {
    console.warn("Realtime Database init notice:", e.message);
    rtdb = null;
  }
} catch (error) {
  console.warn("Firebase initialization notice:", error.message);
}

export { 
  app, rtdb, db, auth, 
  GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, signInWithPopup, updateProfile,
  ref, onValue, set, push,
  collection, doc, setDoc, getDoc, updateDoc, serverTimestamp, onSnapshot, query, orderBy, limit, addDoc
};
