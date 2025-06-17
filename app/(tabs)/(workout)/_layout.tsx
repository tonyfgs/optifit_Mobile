import { Stack } from "expo-router";
import React from "react";

export default function RootoLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName="SessionsScreen"
    >
      <Stack.Screen name="SessionsScreen" />
      <Stack.Screen name="SessionDetailScreen" />
      <Stack.Screen name="WorkoutScreen" />
    </Stack>
  );
}
