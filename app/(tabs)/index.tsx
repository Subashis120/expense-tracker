import AppGradient from "@/app/components/AppGradient";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Dashboard from "../components/dashboard/Dashboard";
import {
  markSignInModalSeen,
  shouldShowSignInModal,
} from "../config/firstLaunch";
import GoogleSignInScreen from "../signingoogle/GoogleSignInScreen";

export default function HomeScreen() {
  const [showSignIn, setShowSignIn] = useState(false);

  useEffect(() => {
    (async () => {
      const shouldShow = await shouldShowSignInModal();
      if (shouldShow) {
        setShowSignIn(true);
      }
    })();
  }, []);

  return (
    <>
      <GoogleSignInScreen
        visible={showSignIn}
        onClose={async () => {
          await markSignInModalSeen();
          setShowSignIn(false);
        }}
        onSuccess={async () => {
          await markSignInModalSeen();
          setShowSignIn(false);
          // enable backup
        }}
      />

      <AppGradient>
        <View style={{ flex: 1, padding: 15 }}>
          <Stack.Screen
            options={{
              title: "Monthly Expense Tracker",
              headerTransparent: false,
              headerStyle: {
                backgroundColor: "#acd8f8ff",
              },
              headerTitleStyle: {
                color: "#1F2937", // 👈 title font color
                fontWeight: "700", // optional
                fontSize: 18, // optional
              },
              headerTintColor: "#1F2937",
              statusBarStyle: "dark",
              headerShadowVisible: false, // remove bottom border
            }}
          />
          <Dashboard />
        </View>
      </AppGradient>
    </>
  );
}
