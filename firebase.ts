import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  Auth,
  getAuth,
  getReactNativePersistence,
  initializeAuth
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBE1Y4snFgKuk-vDOqlslTfZzxfqp6Y8F4",
  authDomain: "fir-auth-ea717.firebaseapp.com",
  projectId: "fir-auth-ea717",
  storageBucket: "fir-auth-ea717.appspot.com",
  messagingSenderId: "414159861688",
  appId: "1:414159861688:web:dcbccc924cc71c78d9814d",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: Auth;

try {
  auth = getAuth(app);
} catch (e) {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
}

export { app, auth };

