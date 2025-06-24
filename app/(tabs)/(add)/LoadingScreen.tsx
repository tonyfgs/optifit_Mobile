import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { useSession } from "@/ctx";
import { TrainingServiceRef, UserServiceRef } from "@/services/service.ref";
import { useTrainingStore } from "@/stores/training.store";
import { ResizeMode, Video } from "expo-av";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";

export default function LoadingScreen() {
  const { session, signIn } = useSession();
  const trainingService = TrainingServiceRef;
  const userService = UserServiceRef;
  const saveTraining = useTrainingStore().setTraining;

  useEffect(() => {
    let isActive = true;

    const generate = async () => {
      try {
        if (!session) {
          router.replace("/log-in");
          return;
        }

        const program = await trainingService.generateTraining(session);
        console.log(program);
        if (!isActive) return;

        if (!program) {
          router.replace("/AddScreen");
          return;
        }

        saveTraining(program);
        session.program = program.id;
        await userService.updateUser({ ...session });
        signIn(session);
        router.replace("/IAReturnScreen");
      } catch (err) {
        // console.error("Erreur lors de la génération du programme :", err);
        if (isActive) router.replace("/IAReturnScreen");
      }
    };

    generate();

    return () => {
      isActive = false;
    };
  }, [session]);

  return (
    <Screen className="justify-center items-center gap-12 bg-white">
      <Video
        source={require("@/assets/gifs/loading.mp4")}
        rate={1.0}
        volume={1.0}
        isMuted
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
        isLooping
        style={{ width: 150, height: 150, backgroundColor: "black" }}
      />
      <View className="items-center gap-4">
        <Text size="3xl" position="center" weight="extrabold">
          Génération en cours ...
        </Text>
        <Text className="italic" position="center">
          Pas d'inquiétude, cela peut prendre jusqu'à une minute !
        </Text>
      </View>
    </Screen>
  );
}
