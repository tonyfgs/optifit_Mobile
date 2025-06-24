import GenerateProgramButton from "@/components/GenerateProgramButton";
import SessionCardComponent from "@/components/SessionCardComponent";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useTrainingStore } from "@/stores/training.store";
import React from "react";
import { View } from "react-native";

export default function SessionsScreen() {
  const sessions = useTrainingStore((state) => state.training)?.sessions;

  return (
    <Screen className="gap-8">
      <Text size="3xl" position="center" weight="extrabold">
        Sessions
      </Text>
      {sessions != null ? (
        <View className="flex-col gap-4">
          {sessions.map((session, index) => (
            <View key={session.id}>
              <SessionCardComponent session={session} pos={index} canStart />
            </View>
          ))}
        </View>
      ) : (
        <View className="justify-center items-center h-full gap-4">
          <Text weight="bold" size="2xl">
            Aucune session trouvée...
          </Text>
          <GenerateProgramButton />
        </View>
      )}
    </Screen>
  );
}
