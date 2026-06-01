// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBKdze7Jg6875hZiHSlvSgzafQYzipbqO4",
  authDomain: "tog-ram.firebaseapp.com",
  projectId: "tog-ram",
  storageBucket: "tog-ram.firebasestorage.app",
  messagingSenderId: "810432353514",
  appId: "1:810432353514:web:a93cc0201f67e72a00f393",
  measurementId: "G-ESS0VV9MDT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);