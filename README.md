# 🔐 Firebase Google Auth with Expo (React Native)

A complete mobile app built with **React Native + Expo** that enables **Google Sign-In using Firebase Authentication**.  
The app demonstrates secure login logic with **email domain restriction**, allowing **only student accounts (`@student.uni-pr.edu`)** to access the platform.

---

## 🎯 Project Goal

The main goal of this project is to integrate **Firebase Authentication** with **Expo (React Native)** and implement a **domain-based access restriction** for users.  
It ensures that only authenticated students from a specific institution can sign in — all others are blocked with a visible “Access Denied” alert.

---

## 🚀 Features
- 🔑 **Google Sign-In** with Firebase Authentication  
- 🌍 Works seamlessly on **Expo Go (Android, iOS, and Web)**  
- 🚫 **Restricts access** to emails ending in `@student.uni-pr.edu`  
- 💾 **Persistent login** using AsyncStorage  
- 🎨 **Modern dark UI** with profile photo, email, and logout option  
- 🧭 **Cross-platform compatibility** (mobile & web)

---

## 🧩 Technologies Used
| Technology | Purpose |
|-------------|----------|
| **React Native (Expo SDK 54)** | Cross-platform mobile development |
| **Firebase v12** | Authentication & backend |
| **expo-auth-session** | Google OAuth 2.0 handling |
| **expo-web-browser** | Authentication redirection |
| **AsyncStorage** | Local session persistence |

---

## ⚙️ Installation & Setup
Follow these steps to set up and run the project locally 👇

```bash
# Clone this repository
git clone https://github.com/ermirmeziu/firebase-auth.git
cd firebase-auth

# Install all dependencies
npm install

# Start Expo server
npx expo start
