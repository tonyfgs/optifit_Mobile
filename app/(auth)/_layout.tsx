import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack initialRouteName="log-in">
      <Stack.Screen name="log-in" options={{ headerShown: false }} />
      <Stack.Screen name="sign-in" options={{ headerShown: false }} />
      <Stack.Screen name="reset-password" options={{ headerShown: false }} />
      <Stack.Screen
        name="reset-password-with-email"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
