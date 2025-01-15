import React from "react";
import {Stack} from "expo-router";

export default function RootoLayout() {
    return (
        <Stack screenOptions={{
            headerShown: false,
            presentation: "modal",
        }}>
            <Stack.Screen name="ExerciceScreen" />
        </Stack>

    );

}