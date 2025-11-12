import * as AuthSession from "expo-auth-session";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Alert, Button, Image, Platform, StyleSheet, Text, View } from "react-native";
import { auth } from "../../firebase";

WebBrowser.maybeCompleteAuthSession();

export default function Index() {
  const [userInfo, setUserInfo] = useState<any>(null);

  // Debug redirect URI — optional
  console.log("👉 Redirect URI:", AuthSession.makeRedirectUri());

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: "414159861688-pl0r3aqe8hb4fonmkgs56ai8fq2krq3u.apps.googleusercontent.com",
    iosClientId: "414159861688-pl0r3aqe8hb4fonmkgs56ai8fq2krq3u.apps.googleusercontent.com",
    webClientId: "414159861688-pl0r3aqe8hb4fonmkgs56ai8fq2krq3u.apps.googleusercontent.com",
    responseType: "id_token",
    scopes: ["openid", "profile", "email"],
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);

      signInWithCredential(auth, credential)
        .then((result) => {
          const user = result.user;

          if (!user.email || !user.email.endsWith("@student.uni-pr.edu")) {
            if (Platform.OS === "web") {
              window.alert("🚫 Access Denied: Only student emails are allowed!");
            } else {
              Alert.alert(
                "🚫 Access Denied",
                "Only student emails ending with @student.uni-pr.edu are allowed."
              );
            }

            setTimeout(() => {
              auth.signOut();
              setUserInfo(null);
            }, 1000);

            return;
          }

          setUserInfo(user);
          console.log("✅ Signed in as:", user.displayName);
        })
        .catch((error) => {
          console.error("❌ Sign-in failed:", error);
          Alert.alert("Error", "Sign-in failed. Please try again later.");
        });
    }
  }, [response]);

  return (
    <View style={styles.container}>
      {userInfo ? (
        <>
          <Image source={{ uri: userInfo.photoURL }} style={styles.avatar} />
          <Text style={styles.welcome}>Welcome, {userInfo.displayName} 👋</Text>
          <Text style={styles.email}>{userInfo.email}</Text>
          <Button
            title="Logout"
            color="#e63946"
            onPress={() => auth.signOut().then(() => setUserInfo(null))}
          />
        </>
      ) : (
        <>
          <Text style={styles.title}>🎓 Firebase Student Login</Text>
          <Button
            title="Sign in with Google"
            color="#007aff"
            disabled={!request}
            onPress={() => promptAsync()}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1117", 
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: "#f0f6fc",
    marginBottom: 20,
  },
  welcome: {
    fontSize: 20,
    fontWeight: "500",
    color: "#58a6ff",
    marginBottom: 10,
  },
  email: {
    color: "#8b949e",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#58a6ff",
  },
});
