
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDERBRmH2fgS-0D6ejA0ewAgDAhJm17w6Q",
  authDomain: "drivefleet-5011d.firebaseapp.com",
  projectId: "drivefleet-5011d",
  storageBucket: "drivefleet-5011d.firebasestorage.app",
  messagingSenderId: "836108912335",
  appId: "1:836108912335:web:14d39be704d71991c999ba",
  measurementId: "G-2P77FXZJZG",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;




