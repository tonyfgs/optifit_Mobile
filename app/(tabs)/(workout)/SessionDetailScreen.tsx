import BackButton from "@/components/BackButton";
import ExerciceCard from "@/components/ExerciceCardComponent";
import TargetChip from "@/components/TargetChipComponent";
import Screen from "@/components/ui/Screen";
import { ETarget } from "@/enums/enum.target";
import {
  getSessionDuration,
  getSessionReps,
  getSessionSets,
  getTargets,
} from "@/services/dtos/dto.training";
import { useTrainingStore } from "@/stores/training.store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";

const screenHeight = Dimensions.get("window").height;

function onBack() {
  router.replace("/SessionsScreen");
}

export default function SessionDetailScreen() {
  const session = useTrainingStore.getState().getCurrentSession();
  const setCurrentExercicePos = useTrainingStore(
    (state) => state.setCurrentExercicePos
  );

  const [isModalVisible, setModalVisible] = useState(false);

  function onStartExercice() {
    if (session) {
      setCurrentExercicePos(0);
      router.replace("/WorkoutScreen");
    }
  }

  return session ? (
    <ImageBackground
      source={require("assets/images/TrainingPresentation.png")}
      className="flex-1 justify-center items-center"
      imageStyle={{ resizeMode: "cover" }}
      blurRadius={2}
    >
      <Screen className="flex-1 justify-center">
        <BackButton onPress={onBack} className="border-[1px] border-white" />
        <View className="flex-1 justify-center items-center gap-12">
          <View className="gap-4">
            <Text className="text-white text-4xl font-extrabold text-center">
              {session?.name}
            </Text>
            <View className="flex-row justify-center items-center gap-4">
              {getTargets(session.exercices).map(
                (target) =>
                  target && (
                    <TargetChip
                      key={target.toString()}
                      target={target as ETarget}
                    />
                  )
              )}
            </View>
          </View>
          <View className="flex-row justify-center items-center gap-6">
            <View className="items-center gap-2">
              <Ionicons name="time-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl">
                {getSessionDuration(session?.exercices)} min
              </Text>
            </View>
            <View className="h-20 w-1 bg-white" />
            <View className="items-center gap-2">
              <Ionicons name="flame-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl">
                {getSessionReps(session.exercices)} Reps
              </Text>
            </View>
            <View className="h-20 w-1 bg-white" />
            <View className="items-center gap-2">
              <Ionicons name="barbell-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl">
                {getSessionSets(session.exercices)} Séries
              </Text>
            </View>
          </View>

          <View className="flex-row justify-center items-center gap-2">
            <TouchableOpacity
              className="bg-black/50 px-8 py-4 rounded-xl flex-row justify-center items-center gap-2"
              onPress={() => setModalVisible(true)}
            >
              <Text className="text-white">Détails</Text>
              <Ionicons name="document-text-outline" size={18} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onStartExercice}
              className="bg-orange-500 px-8 py-4 rounded-xl flex-row justify-center items-center gap-2"
            >
              <Text className="text-white font-bold">Lancer</Text>
              <Ionicons name="timer-outline" size={18} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        <Modal
          isVisible={isModalVisible}
          onBackdropPress={() => setModalVisible(false)}
          swipeDirection="down"
          onSwipeComplete={() => setModalVisible(false)}
          style={{
            justifyContent: "flex-end",
            margin: 0,
          }}
        >
          <View
            style={{
              height: screenHeight * 0.65,
              backgroundColor: "white",
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
            }}
          >
            <ScrollView className="gap-4">
              <Text className="text-center text-gray-700">
                Liste des exercices
              </Text>
              <View className="gap-2">
                {session.exercices.map((exercice, index) => (
                  <ExerciceCard
                    key={exercice.id}
                    exercice={exercice}
                    pos={index}
                    canStart
                  />
                ))}
              </View>
            </ScrollView>
          </View>
        </Modal>
      </Screen>
    </ImageBackground>
  ) : null;
}
