import ExerciceCard from "@/components/ExerciceCardComponent";
import SessionCardComponent from "@/components/SessionCardComponent";
import Button from "@/components/ui/Button";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useTrainingStore } from "@/stores/training.store";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { ScrollView, View } from "react-native";

export default function IAReturnScreen() {
  const training = useTrainingStore((s) => s.training);

  function goBack() {
    router.replace("/AddScreen");
  }

  return training != null ? (
    <Screen className="gap-4 pb-0">
      <Text size="3xl" weight="extrabold" position="center">
        {training.name}
      </Text>
      <View className="flex-row gap-4 justify-center items-center">
        <View className="flex-row justify-center items-end gap-1">
          <Text size="5xl" position="center">
            {training.weekDuration}
          </Text>
          <Text size="xl" position="center">
            semaines
          </Text>
        </View>
        <View className="flex-row justify-center items-end gap-1">
          <Text size="5xl" position="center">
            {training.nbDays}
          </Text>
          <Text size="xl" position="center">
            jours
          </Text>
        </View>
      </View>
      <View className="self-center w-20 h-1 bg-orange-400" />
      <ScrollView>
        {training.sessions.map((session, index) => (
          <View key={session.id}>
            <SessionCardComponent session={session} pos={index} />
            {session.exercices.map((exercice, index) => (
              <ExerciceCard key={exercice.id} exercice={exercice} pos={index} />
            ))}
          </View>
        ))}
      </ScrollView>
      <View className="absolute right-4 bottom-4 z-10 flex-row justify-center items-center gap-4">
        <Button className="h-16 w-16 mb-4 bg-green-500">
          <AntDesign name={"check"} size={24} />
        </Button>
        <Button onPress={goBack} className="h-16 w-16 mb-4 bg-red-500">
          <AntDesign name={"close"} size={24} />
        </Button>
      </View>
    </Screen>
  ) : null;
}
