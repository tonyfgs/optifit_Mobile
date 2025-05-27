import { ExerciceDTO } from "@/api/service/dto/dto.training";
import WorkoutPresentationComponent from "@/components/WorkoutPresentationComponent";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function WorkoutScreen() {
  const params = useLocalSearchParams();
  const [workout, setWorkout] = useState<ExerciceDTO | null>(null);

  useEffect(() => {
    if (typeof params.workout === "string") {
      try {
        const parsed = JSON.parse(params.workout);
        setWorkout(parsed);
      } catch (error) {}
    }
  }, []);

  if (!workout) {
    return (
      <Text style={{ padding: 20, margin: 30 }}>Aucune donnée reçue.</Text>
    );
  }

  return (
    <View>
      <WorkoutPresentationComponent workout={workout} />r
    </View>
  );
}
