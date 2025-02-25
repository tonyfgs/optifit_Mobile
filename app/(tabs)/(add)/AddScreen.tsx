import {SafeAreaView, View, Text} from "react-native";
import React from "react";
import InternalError from "@/components/error/InternalErrorProblem";

export default function AddScreen() {
    return (
        <SafeAreaView>
            <View>
                <InternalError/>
            </View>
        </SafeAreaView>
    );
}

//<Text className="m-7 font-extrabold">Welcome to Add Screen </Text>
//                 <Text>We will do it soon</Text>