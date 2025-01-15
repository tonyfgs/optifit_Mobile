import { Slot, Stack} from "expo-router";

import {SafeAreaView, View} from "react-native";

export default function AuthLayout() {

    return (
        <Stack>
            <Stack.Screen name="code-send" options={{headerShown: false}}/>
            <Stack.Screen name="sign-in" options={{headerShown: false}}/>
            <Stack.Screen name="login" options={{headerShown: false}}/>
            <Stack.Screen name="reset-password" options={{headerShown: false}}/>
        </Stack>
    );
}
