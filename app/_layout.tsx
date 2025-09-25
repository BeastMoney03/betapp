import { Stack } from "expo-router";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProfileProvider } from "@/contexts/profileContext";

export default function Rootlayout() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="main" />
        </Stack>
      </ProfileProvider>
    </AuthProvider>
  );
}
