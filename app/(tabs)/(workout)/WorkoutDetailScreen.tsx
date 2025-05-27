import { ExerciceDTO } from "@/api/service/dto/dto.training";
import { TrainingServiceRef } from "@/api/service/service.ref";
import { useWorkoutStore } from "@/store/workoutStore";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";

const screenHeight = Dimensions.get("window").height;

export default function WorkoutScreen() {
  let session = useWorkoutStore((s) => s.selectedWorkout);
  const [isModalVisible, setModalVisible] = useState(false);
  const [totalDuration, setTotalDuration] = useState(0);
  const [totalReps, setTotalReps] = useState(0);
  const [exercices, setExercices] = useState<ExerciceDTO[] | undefined>();
  const trainingService = TrainingServiceRef;

  useEffect(() => {
    trainingService.getTraining("t1").then((x) => {
      if (x) {
        const sessionData = x.Sessions[0];
        if (!sessionData) return;

        let duration = 0;
        let reps = 0;

        setExercices(sessionData.Exercices);

        sessionData?.Exercices.forEach((ex) => {
          duration += ex.Duration;
          reps += ex.NbRep;
        });

        setTotalDuration(duration);
        setTotalReps(reps);
      }
    });
  }, []);

  return (
    <View className="flex-1 bg-black">
      <ImageBackground
        source={require("assets/images/TrainingPresentation.png")}
        className="flex-1 justify-between px-6 pb-10 pt-14"
        imageStyle={{ resizeMode: "cover" }}
      >
        <View className="flex-row justify-between">
          <TouchableOpacity className="bg-black/50 p-2 rounded-full">
            <Ionicons name="chevron-back" size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity className="bg-black/50 p-2 rounded-full">
            <Ionicons name="settings-outline" size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View className="flex-1 justify-end">
          <View className="items-center">
            <Text className="text-white text-4xl font-bold">
              {session?.Name}
            </Text>
          </View>

          <View className="flex-row justify-between mb-16 mt-16">
            <View className="items-center flex-1">
              <Ionicons name="time-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl mt-2">
                {totalDuration + " min"}
              </Text>
              <Text className="text-gray-300 text-lg">Time</Text>
            </View>

            <View className="h-20 w-1 bg-white mx-2" />

            <View className="items-center flex-1">
              <Ionicons name="flame-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl mt-2">240kcal</Text>
              <Text className="text-gray-300 text-lg">Calories</Text>
            </View>

            <View className="h-20 w-1 bg-white mx-2" />

            <View className="items-center flex-1">
              <Ionicons name="barbell-outline" size={36} color="white" />
              <Text className="text-white font-bold text-xl mt-2">
                {totalReps}
              </Text>
              <Text className="text-gray-300 text-lg">Sets</Text>
            </View>
          </View>
        </View>

        <View className="flex-row">
          <TouchableOpacity
            className="flex-1 bg-black/50 p-4 rounded-xl flex-row justify-center items-center"
            onPress={() => setModalVisible(true)}
          >
            <Text className="text-white mr-2">Details</Text>
            <Ionicons name="document-text-outline" size={18} color="white" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-1 bg-orange-500 p-4 rounded-xl flex-row justify-center items-center">
            <Text className="text-white font-bold mr-2">Start</Text>
            <Ionicons name="timer-outline" size={18} color="white" />
          </TouchableOpacity>
        </View>
      </ImageBackground>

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
          <ScrollView>
            <Text className="text-center text-gray-700 mb-4">
              Liste des exercices
            </Text>

            {exercices?.map((ex, index) => (
              <View
                key={ex.Id}
                className="flex-row bg-gray-100 rounded-xl items-center p-3 mb-4"
              >
                <Image
                  source={require("assets/images/TrainingPresentation.png")}
                  className="w-16 h-16 rounded-md mr-3"
                />
                <View className="flex-1">
                  <Text className="font-semibold text-black">
                    {index + 1}. {ex.Name}
                  </Text>
                  <View className="flex-row items-center mt-1">
                    <Ionicons name="time-outline" size={14} color="gray" />
                    <Text className="text-gray-500 text-xs ml-1">
                      {ex.Duration}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    //   router.push("/(tabs)/(exercice)/ExercicesScreen")
                  }}
                >
                  <Ionicons name="play-circle" size={30} color="#ff7a00" />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}
