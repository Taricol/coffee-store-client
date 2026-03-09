// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBa1nCw87JUWLEQDp9eneQzudkfhBO6PGk",
  authDomain: "coffee-store-app-b8f23.firebaseapp.com",
  projectId: "coffee-store-app-b8f23",
  storageBucket: "coffee-store-app-b8f23.firebasestorage.app",
  messagingSenderId: "147113824514",
  appId: "1:147113824514:web:5da659d7ab060d7f37b21b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);