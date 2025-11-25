// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCQFPHf8z9rjritHaCOFl1GuzrB4yFPtqY",
  authDomain: "finance-app-b8a0b.firebaseapp.com",
  projectId: "finance-app-b8a0b",
  storageBucket: "finance-app-b8a0b.firebasestorage.app",
  messagingSenderId: "808880637247",
  appId: "1:808880637247:web:6c23d81f7044c23fdcff8a",
  measurementId: "G-T9GVXK90K2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);

export default {app, auth};