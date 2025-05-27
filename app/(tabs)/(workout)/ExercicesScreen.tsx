import { ExerciceDTO } from "@/api/service/dto/dto.training";
import { CatalogServiceRef } from "@/api/service/service.ref";
import WorkoutCardComponent from "@/components/WorkoutCardComponent";
import React, { useEffect, useState } from "react";
import { FlatList, SafeAreaView, Text, TouchableOpacity } from "react-native";

export default function ExercicesScreen() {
  const [exercices, setExercices] = useState<ExerciceDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const exerciceService = CatalogServiceRef;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await exerciceService.getAllExercices();
        setExercices(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Text className="text-white">Chargement...</Text>;
  }

  if (error) {
    return <Text className="text-red-500">Erreur : {error}</Text>;
  }

  return (
    <SafeAreaView>
      <FlatList
        data={exercices}
        keyExtractor={(item) => item.Id ?? ""}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-1 m-2">
            <WorkoutCardComponent exercise={item} background={"black"} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
