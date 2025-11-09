// firebase.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBE1Y4snFgKuk-vDOqlslTfZzxfqp6Y8F4",
  authDomain: "fir-auth-ea717.firebaseapp.com",
  projectId: "fir-auth-ea717",
  storageBucket: "fir-auth-ea717.appspot.com",
  messagingSenderId: "414159861688",
  appId: "1:414159861688:web:dcbccc924cc71c78d9814d",
  measurementId: "G-NY7EYTRM4L"
};

// ✅ Initialize app only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ✅ Initialize Auth safely
let auth;
try {
  auth = getAuth(app);
} catch (e) {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

export { app, auth };

