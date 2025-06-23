import Button from "@/components/ui/Button";
import Screen from "@/components/ui/Screen";
import Text from "@/components/ui/Text";
import { router } from "expo-router";
import React from "react";
import { ImageBackground, View } from "react-native";

export default function AddScreen() {
  function generate() {
    router.push("/LoadingScreen");
  }

  return (
    <ImageBackground
      source={require("assets/images/TrainingPresentation.png")}
      className="flex-1 justify-center items-center"
      imageStyle={{ resizeMode: "cover" }}
      blurRadius={2}
    >
      <Screen className="justify-center items-center gap-8">
        <View className="gap-8">
          <Text size="5xl" position="center" color="white">
            Générez un programme avec notre IA !
          </Text>
          <Text size="3xl" weight="bold" position="center" color="white">
            Souhaitez-vous commencer ?
          </Text>
          <Text color="red" position="center" weight="bold">
            Attention ! Si vous possédez déjà un programme, celui-ci sera
            remplacé par le nouveau.
          </Text>
        </View>
        <View>
          <Button
            onPress={generate}
            className="justify-center"
            afterIcon="play"
          >
            Commencer
          </Button>
        </View>
      </Screen>
    </ImageBackground>
  );
}
