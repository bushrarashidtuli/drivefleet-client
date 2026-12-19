
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth, googleProvider } from "../firebase.js";

const API_URL = "http://localhost:5000";

// Create backend HTTPOnly JWT session
const createBackendSession = async (user) => {
  const idToken = await user.getIdToken();

  const response = await fetch(`${API_URL}/api/auth/session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ idToken }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create backend session.");
  }

  return data;
};

// Register
export const registerUser = async (name, email, password, photoURL) => {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  await updateProfile(result.user, {
    displayName: name,
    photoURL: photoURL,
  });

  return result.user;
};

// Email login
export const loginUser = async (email, password) => {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  await createBackendSession(result.user);

  return result.user;
};

// Google login
export const googleLogin = async () => {
  const result = await signInWithPopup(auth, googleProvider);

  await createBackendSession(result.user);

  return result.user;
};

// Logout
export const logoutUser = async () => {
  try {
    const response = await fetch(`${API_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Failed to end backend session.");
    }
  } finally {
    await signOut(auth);
  }
};
