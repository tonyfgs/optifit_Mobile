import BackButton from "@/components/BackButton";
import LinearProgressBar from "@/components/LinearProgressBar";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useTrainingStore } from "@/stores/training.store";
import { router } from "expo-router";
import React from "react";
import { ImageBackground, View } from "react-native";

export default function WorkoutScreen() {
  const exercice = useTrainingStore((s) => s.getCurrentExercice());

  return exercice != null ? (
    <ImageBackground
      className="h-full w-full"
      source={require("assets/images/backgroundWourkout.jpg")}
      blurRadius={3}
    >
      <Screen className="justify-between">
        <BackButton
          onPress={() => {
            router.replace("/SessionDetailScreen");
          }}
        />
        <View className="items-center gap-12">
          <Text size="4xl" weight="bold" color="white" position="center">
            {exercice.name}
          </Text>
          <Text className="italic" size="xl" color="white" position="center">
            {exercice.description_Template}
          </Text>
          <View className="items-center gap-4">
            <Text
              size="xl"
              color="white"
              position="center"
              className="border-2 border-white px-3 py-1 rounded-full"
            >
              {exercice.nbSets} x {exercice.nbReps} reps
            </Text>
            <Text
              size="xl"
              color="white"
              position="center"
              className="border-2 border-white px-3 py-1 rounded-full"
            >
              {exercice.restingTime}s de repos entre chaque série
            </Text>
          </View>
          <LinearProgressBar duration={exercice.restingTime} />
        </View>
      </Screen>
    </ImageBackground>
  ) : null;
}
