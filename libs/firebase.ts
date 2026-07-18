// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtuAHYYSOiPQD793oU1i778B4CBRMNZRw",
  authDomain: "abron-6af1b.firebaseapp.com",
  projectId: "abron-6af1b",
  storageBucket: "abron-6af1b.firebasestorage.app",
  messagingSenderId: "1031858989043",
  appId: "1:1031858989043:web:57d407e69d4e8cf0ea9486",
  measurementId: "G-FGQ4QZB3PH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);