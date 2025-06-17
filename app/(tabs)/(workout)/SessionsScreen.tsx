import SessionCardComponent from "@/components/SessionCardComponent";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useTrainingStore } from "@/stores/trainingStore";
import React from "react";
import { View } from "react-native";

export default function SessionsScreen() {
  const sessions = useTrainingStore((s) => s.selectedTraining)?.sessions;

  return sessions ? (
    <Screen className="gap-12">
      <Text size="3xl" position="center" weight="extrabold">
        Sessions
      </Text>
      <View className="flex-col gap-4">
        {sessions.map((session) => (
          <View key={session.id}>
            <SessionCardComponent session={session} />
          </View>
        ))}
      </View>
    </Screen>
  ) : null;
}
