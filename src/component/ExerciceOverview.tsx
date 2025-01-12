
import React from "react";
import {View, TouchableOpacity, ImageBackground, ImageBase} from "react-native";
import { AntDesign } from "@expo/vector-icons"; // Assure-toi d'avoir installé les icônes
import { Text } from "@/app/src/components/ui/text";

export default function ExerciceOverview() {
    const exercise = {
        name: "Jumping Jacks",
        time: "00:30",
        kcal: 5,
        sets: 3,
        difficulty: "Medium",
        imageUri: "https://random-image-pepebigotes.vercel.app/api/random-image",
    };


    const image = {uri: exercise.imageUri};
    return (
        <View className="h-auto">
            <ImageBackground
                source={image}
                imageStyle={{ borderRadius: 15 }}
                className="rounded-xl flex-1"  // Ajoutez flex-1 ici pour que l'ImageBackground prenne toute la hauteur disponible
            >
                <View className="flex-row p-80 ">
                    <Text className="font-extrabold text-black">{exercise.time}</Text>
                    <Text className="text-black">{exercise.kcal} kcal</Text>
                </View>

                <View className="flex-row">
                    <Text className="text-black">{exercise.name}</Text>
                    <Text className="text-black">{exercise.sets} Sets</Text>
                    <Text className="text-black">{exercise.difficulty} Difficulty</Text>
                </View>

                <View className="flex items-end">
                    <TouchableOpacity
                        onPress={() => console.log("Play exercise started")}
                    >
                        <AntDesign name="play" size={50} color="orange"/>
                    </TouchableOpacity>
                </View>


            </ImageBackground>
        </View>
    );

}