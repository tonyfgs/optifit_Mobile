import {
  getSessionDuration,
  getSessionReps,
  getSessionSets,
  getTargets,
  SessionDTO,
} from "@/api/service/dto/dto.training";
import Text from "@/components/ui/Text";
import { ETarget } from "@/enum/enum.target";
import { useSessionStore } from "@/store/sessionStore";
import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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
}

export default function SessionCardComponent({
  session,
  className,
}: Readonly<SessionCardComponentProps>) {
  const router = useRouter();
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
                {getTargets(session.exercices).map((target) => (
                  <TargetChip
                    key={target.toString()}
                    target={target as ETarget}
                  />
                ))}
              </View>
            </View>

            <TouchableOpacity
              className="rounded-full"
              onPress={() => {
                useSessionStore.getState().setSession(session);
                router.push("/SessionDetailScreen");
              }}
            >
              <AntDesign name="play" size={50} color="orange" />
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}
