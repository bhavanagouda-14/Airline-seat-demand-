// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBp7cxtJoz_Ni4uJjdJez5VXWU58m1_K5c",
  authDomain: "myfly-auth-65302.firebaseapp.com",
  projectId: "myfly-auth-65302",
  storageBucket: "myfly-auth-65302.firebasestorage.app",
  messagingSenderId: "405276662166",
  appId: "1:405276662166:web:3cc96fe6988e682a43e5b7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase Auth
export const auth = getAuth(app);
