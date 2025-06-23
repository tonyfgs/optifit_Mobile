import { AntDesign, Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import { Animated, TouchableOpacity, View } from "react-native";
import Text from "./ui/Text";

interface Props {
  duration: number;
}

export default function LinearProgressBar({ duration }: Readonly<Props>) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const intervalRef = useRef<number | null>(null);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const elapsed = useRef(0);

  const startTimer = () => {
    setIsRunning(true);
    setIsPaused(false);

    const remaining = duration - elapsed.current;
    animationRef.current = Animated.timing(progress, {
      toValue: 1,
      duration: remaining * 1000,
      useNativeDriver: false,
    });
    animationRef.current.start(({ finished }) => {
      if (finished) {
        setIsRunning(false);
        setIsPaused(false);
        elapsed.current = 0;
      }
    });

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) {
          elapsed.current += 1;
          return prev - 1;
        } else {
          clearInterval(intervalRef.current!);
          return 0;
        }
      });
    }, 1000);
  };

  const pauseTimer = () => {
    setIsPaused(true);
    setIsRunning(false);
    animationRef.current?.stop();
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleToggle = () => {
    if (!isRunning && !isPaused) {
      progress.setValue(0);
      setTimeLeft(duration);
      elapsed.current = 0;
      startTimer();
    } else if (isRunning) {
      pauseTimer();
    } else if (isPaused) {
      startTimer();
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    animationRef.current?.stop();
    progress.setValue(0);
    setTimeLeft(duration);
    elapsed.current = 0;
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      animationRef.current?.stop();
    };
  }, []);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View className="w-full p-4 items-center gap-4">
      <Text position="center" color="white" size="5xl">
        {timeLeft}s
      </Text>
      <View className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
        <Animated.View
          style={{ width: progressWidth }}
          className="h-full bg-orange-400"
        />
      </View>

      <View className="flex-row items-center gap-8">
        <TouchableOpacity
          onPress={handleReset}
          disabled={elapsed.current === 0}
        >
          <Ionicons name="reload" color={"white"} size={44} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleToggle}>
          {isRunning ? (
            <AntDesign name="pausecircleo" color={"white"} size={50} />
          ) : (
            <AntDesign name="playcircleo" color={"white"} size={50} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
