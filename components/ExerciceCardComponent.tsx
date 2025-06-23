import { ExerciceDTO } from "@/services/dtos/dto.training";
import { useTrainingStore } from "@/stores/training.store";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import TargetChip from "./TargetChipComponent";

interface Props {
  exercice: ExerciceDTO;
  pos: number;
  canStart?: boolean;
}

export default function ExerciceCard({
  exercice,
  pos,
  canStart,
}: Readonly<Props>) {
  const setCurrentExercice = useTrainingStore((s) => s.setCurrentExercicePos);

  function onStartExercice() {
    if (canStart) {
      setCurrentExercice(pos);
      router.replace("/WorkoutScreen");
    }
  }

  return (
    <View className="flex-row justify-between items-center gap-2 bg-gray-100 p-4 rounded-2xl">
      <View className="flex-row items-center gap-3">
        <Image
          source={require("assets/images/TrainingPresentation.png")}
          className="w-16 h-16 rounded-md"
        />
        <View className="gap-1">
          <Text className="font-bold text-xl text-black">
            {pos + 1}. {exercice.name}
          </Text>
          <View className="flex-row gap-1">
            <Ionicons name="time-outline" size={14} color="gray" />
            <Text className="text-gray-500 text-xs">
              {exercice.duration} min
            </Text>
          </View>
          <View className="flex-row">
            <TargetChip target={exercice.target_Template} />
          </View>
        </View>
      </View>
      {canStart ? (
        <TouchableOpacity onPress={onStartExercice}>
          <Ionicons name="play-circle" size={40} color="#ff7a00" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
