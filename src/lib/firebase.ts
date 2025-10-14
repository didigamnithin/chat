import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDKs8WPBWMrqx3pH2QtjPZcKqy8zLF-C2o",
  authDomain: "echochat-18b27.firebaseapp.com",
  projectId: "echochat-18b27",
  storageBucket: "echochat-18b27.firebasestorage.app",
  messagingSenderId: "226866190964",
  appId: "1:226866190964:web:44c5f479bb4b061fdb8f21",
  measurementId: "G-FX1RZB0QVD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();