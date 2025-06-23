import Button from "@/components/ui/Button";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useSession } from "@/ctx";
import { router } from "expo-router";
import React from "react";
import { View } from "react-native";

export default function ProfileScreen() {
  const { signOut } = useSession();

  const disconnect = () => {
    signOut();
    router.replace("/log-in");
  };

  const goToQuiz = () => {
    router.replace("/quiz");
  };

  return (
    <Screen className="items-center gap-12">
      <Text size="3xl" weight="extrabold" position="center">
        Profil
      </Text>
      <View className="gap-4">
        <Button onPress={goToQuiz}>Relancer le quiz</Button>
        <Button onPress={disconnect}>Se déconnecter</Button>
      </View>
    </Screen>
  );
}
