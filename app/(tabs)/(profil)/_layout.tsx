import { Stack } from "expo-router";
import React from "react";

export default function RootoLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ProfileScreen" />
    </Stack>
  );
}
