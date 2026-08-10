import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAqCLeIElqAFKmRwWQVPj1yoTTv6vuTye4",
  authDomain: "feature-flag-hub.firebaseapp.com",
  projectId: "feature-flag-hub",
  storageBucket: "feature-flag-hub.firebasestorage.app",
  messagingSenderId: "125149589072",
  appId: "1:125149589072:web:9f86b5b8e91b218f036b55",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const githubProvider = new GithubAuthProvider();