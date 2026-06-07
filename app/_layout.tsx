import "../global.css";

import { useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function RootLayout() {
  // Create the client once per app session.
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#0B1120" },
            headerTintColor: "#F8FAFC",
            headerTitleStyle: { fontWeight: "600" },
            contentStyle: { backgroundColor: "#0B1120" },
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ title: "Register QR" }} />
          <Stack.Screen name="verify" options={{ title: "Verify QR" }} />
        </Stack>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
