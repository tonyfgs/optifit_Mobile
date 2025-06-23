import ActivitiesComponent from "@/components/ActivitiesComponent";
import CalendarComponent from "@/components/CalendarComponent";
import SessionCardComponent from "@/components/SessionCardComponent";
import Screen from "@/components/ui/Screen";
import WelcomeComponent from "@/components/WelcomeComponent";
import { TrainingDTO } from "@/services/dtos/dto.training";
import { TrainingServiceRef } from "@/services/service.ref";
import { useTrainingStore } from "@/stores/training.store";
import { Link } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function HomeScreen() {
  const [training, setTraining] = useState<TrainingDTO>();
  const service = TrainingServiceRef;
  const saveTraining = useTrainingStore().setTraining;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedTraining = await service.getTraining(
          "6abcb5cc-32fa-40b0-8799-2fb0a39106fd"
        );
        setTraining(fetchedTraining);
        if (fetchedTraining) saveTraining(fetchedTraining);
      } catch (err: any) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollView className="h-full ">
      <Screen className="gap-4">
        <View className="h-1/6 justify-center">
          <WelcomeComponent />
        </View>

        <View className="gap-2">
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-black">Métriques</Text>
            <Text className="text-orange-500 font-semibold">Voir +</Text>
          </View>
          <CalendarComponent />
        </View>

        <View className="gap-2">
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-black">Sessions</Text>
            <Link href={"/SessionsScreen"}>
              <Text className="text-orange-500 font-semibold">Voir +</Text>
            </Link>
          </View>
          {training ? (
            <SessionCardComponent
              session={training.sessions[0]}
              pos={0}
              canStart
            />
          ) : null}
        </View>

        <View className="gap-2">
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-black">Activités</Text>
            <Text className="text-orange-500 font-semibold">Voir +</Text>
          </View>
          <ActivitiesComponent />
        </View>
      </Screen>
    </ScrollView>
  );
}
