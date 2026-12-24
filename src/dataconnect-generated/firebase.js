// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCW_9xYIqDwc04hrQ7jiJLsmBpoFDjOvZM",
  authDomain: "gdg-1-1d127.firebaseapp.com",
  projectId: "gdg-1-1d127",
  storageBucket: "gdg-1-1d127.firebasestorage.app",
  messagingSenderId: "720889513783",
  appId: "1:720889513783:web:5fef5804e8b87021ebfcb2",
  measurementId: "G-3N5X5GGXG2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);