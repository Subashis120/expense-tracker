import * as AuthSession from "expo-auth-session";
import * as SecureStore from "expo-secure-store";
import React from "react";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const GOOGLE_CLIENT_ID =
  "181959817320-2snt33nn58glqa2q5tvu9aed809telsi.apps.googleusercontent.com";

const discovery = {
  authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
};

type Props = {
  visible: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function GoogleSignInModal({
  visible,
  onClose,
  onSuccess,
}: Props) {
  const signIn = async () => {
    const request = new AuthSession.AuthRequest({
      clientId: GOOGLE_CLIENT_ID,
      scopes: ["https://www.googleapis.com/auth/drive.appdata"],
      redirectUri: AuthSession.makeRedirectUri(),
      responseType: "token",
    });

    console.log(AuthSession.makeRedirectUri());

    const result = await request.promptAsync(discovery);

    console.log("sign in res: ", result);

    if (result.type === "success") {
      const token = result.authentication?.accessToken;

      if (token) {
        await SecureStore.setItemAsync("google_access_token", token);
        onSuccess?.();
        onClose(); // 👈 CLOSE MODAL AUTOMATICALLY
      }
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.sheet}>
          <Text style={styles.title}>Enable Backup</Text>

          <Text style={styles.subtitle}>
            Sign in with Google to securely back up and restore your data across
            devices.
          </Text>

          <TouchableOpacity style={styles.button} onPress={signIn}>
            <Text style={styles.buttonText}>Sign in with Google</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4285F4",
    paddingVertical: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});
