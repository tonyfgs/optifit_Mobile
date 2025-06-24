import Text from "@/components/ui/Text";
import { ETarget } from "@/enums/enum.target";
import {
  getSessionDuration,
  getSessionReps,
  getSessionSets,
  getTargets,
  SessionDTO,
} from "@/services/dtos/dto.training";
import { useTrainingStore } from "@/stores/training.store";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  ImageBackground,
  TouchableOpacity,
  View,
  ViewProps,
} from "react-native";
import TargetChip from "./TargetChipComponent";

interface SessionCardComponentProps extends ViewProps {
  session: SessionDTO;
  pos: number;
  canStart?: boolean;
}

export default function SessionCardComponent({
  session,
  pos,
  canStart,
}: Readonly<SessionCardComponentProps>) {
  const setCurrentSession = useTrainingStore((s) => s.setCurrentSessionPos);

  function onPress() {
    if (canStart) {
      setCurrentSession(pos);
      router.push("/SessionDetailScreen");
    }
  }

  return (
    <View className={"rounded-2xl bg-black"}>
      <ImageBackground
        source={require("assets/images/Sigma-2.png")}
        blurRadius={3}
      >
        <View className="p-4 gap-4">
          <View className="flex-row gap-4">
            <Text className="text-white text-sm">
              {getSessionDuration(session.exercices)} min
            </Text>
            <Text className="text-white text-sm">
              {getSessionSets(session.exercices)} sets
            </Text>
            <Text className="text-white text-sm">
              {getSessionReps(session.exercices)} reps
            </Text>
          </View>
          <View className="flex-row justify-between">
            <View className="gap-4">
              <Text className="text-white" size="xl">
                {session.name}
              </Text>
              <View className="flex-row gap-2">
                {getTargets(session.exercices).map(
                  (target) =>
                    target && (
                      <TargetChip
                        key={target.toString()}
                        target={target as ETarget}
                      />
                    )
                )}
              </View>
            </View>
            {canStart ? (
              <TouchableOpacity className="rounded-full" onPress={onPress}>
                <AntDesign name="play" size={50} color="orange" />
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
