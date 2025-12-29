import * as SecureStore from "expo-secure-store";

const KEY = "has_seen_google_signin_modal";

export async function shouldShowSignInModal() {
  const value = await SecureStore.getItemAsync(KEY);
  return value !== "true";
}

export async function markSignInModalSeen() {
  await SecureStore.setItemAsync(KEY, "true");
}
