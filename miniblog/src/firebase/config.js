// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firebase";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDk3XTVY9wLIh3qrH3fzU4ybACq56RHgVY",
  authDomain: "miniblog-555ad.firebaseapp.com",
  projectId: "miniblog-555ad",
  storageBucket: "miniblog-555ad.firebasestorage.app",
  messagingSenderId: "658730141764",
  appId: "1:658730141764:web:4f2d90887236694f5f5411"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };