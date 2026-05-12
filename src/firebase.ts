import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDBkkoQyLWALK472Fih8pDh90hmWSscaAQ",
  authDomain: "foodies-fantasia-af91a.firebaseapp.com",
  projectId: "foodies-fantasia-af91a",
  storageBucket: "foodies-fantasia-af91a.firebasestorage.app",
  messagingSenderId: "179885929196",
  appId: "1:179885929196:web:19121aa9133a509f6a6bc9",
  measurementId: "G-7YRT7W3JHG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);