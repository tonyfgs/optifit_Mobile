import { router } from "expo-router";
import { View } from "react-native";
import Button from "./ui/Button";

export default function GenerateProgramButton() {
  function goToAddScreen() {
    router.replace("/AddScreen");
  }

  return (
    <View>
      <Button onPress={goToAddScreen}>Générer un programme</Button>
    </View>
  );
}
