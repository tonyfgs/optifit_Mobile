import LinearProgressBar from "@/components/LinearProgressBar";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useExerciceStore } from "@/stores/exerciceStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { ImageBackground, TouchableOpacity, View } from "react-native";

export default function WorkoutScreen() {
  const exercice = useExerciceStore().selectedExercice;

  return exercice != null ? (
    <ImageBackground
      className="h-full w-full"
      source={require("assets/images/backgroundWourkout.jpg")}
      blurRadius={3}
    >
      <Screen className="justify-between">
        <TouchableOpacity
          className="self-start justify-self-start place-self-start"
          onPress={() => {
            router.replace("/SessionDetailScreen");
          }}
        >
          <Ionicons
            name="chevron-back-circle-outline"
            size={50}
            color="white"
          />
        </TouchableOpacity>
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
              {exercice.restingTime} s de repos entre chaque série
            </Text>
          </View>
          <LinearProgressBar duration={exercice.duration} />
        </View>
      </Screen>
    </ImageBackground>
  ) : null;
}
