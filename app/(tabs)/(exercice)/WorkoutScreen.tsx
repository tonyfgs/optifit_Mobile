import * as React from 'react';
import LinearTimer from 'react-native-linear-timer';
import {Button, Image, ImageBackground, SafeAreaView, Text, TouchableOpacity, View} from "react-native";
import Screen from "@/components/ui/Screen";
import {Background} from "@react-navigation/elements";
import {AntDesign} from "@expo/vector-icons";
import {router, useRouter} from "expo-router";
import WelcomeComponent from "@/components/WelcomeComponent";
import WorkoutPresentationComponent from "@/components/WorkoutPresentationComponent";


export default   function  WorkoutScreen() {

   const  router = useRouter();
    return (

            <View className=" h-full rounded-2xl ">
                <WorkoutPresentationComponent/>
            </View>
    )


}