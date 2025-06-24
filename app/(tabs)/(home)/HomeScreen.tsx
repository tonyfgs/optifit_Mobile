import ActivitiesComponent from "@/components/ActivitiesComponent";
import CalendarComponent from "@/components/CalendarComponent";
import GenerateProgramButton from "@/components/GenerateProgramButton";
import SessionCardComponent from "@/components/SessionCardComponent";
import Screen from "@/components/ui/Screen";
import WelcomeComponent from "@/components/WelcomeComponent";
import { useSession } from "@/ctx";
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

  const session = useSession();

  useEffect(() => {
    const programId = session.session?.program;
    if (programId != null) {
      const fetchData = async () => {
        try {
          const fetchedTraining = await service.getTraining(programId);
          setTraining(fetchedTraining);
          if (fetchedTraining) saveTraining(fetchedTraining);
        } catch (err: any) {
          console.log(err);
        }
      };

      fetchData();
    }
  }, [session.session?.program]);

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
          {training != null ? (
            <SessionCardComponent
              session={training.sessions[0]}
              pos={0}
              canStart
            />
          ) : (
            <GenerateProgramButton />
          )}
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
