import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { ResizeMode, Video } from "expo-av";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";

export default function LoadingScreen() {
  function wait(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  useEffect(() => {
    async function generate() {
      await wait(5000);
      router.push("/IAReturnScreen");
    }
    generate();
  }, []);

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
