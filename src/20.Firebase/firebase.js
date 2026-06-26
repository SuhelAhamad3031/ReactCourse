import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyA7sgAavRLUmh1qyQCOMYYW3uuEyrfu1QE",
  authDomain: "reacyauth.firebaseapp.com",
  projectId: "reacyauth",
  storageBucket: "reacyauth.firebasestorage.app",
  messagingSenderId: "569507498686",
  appId: "1:569507498686:web:cd2feb821abba2e210acef"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)