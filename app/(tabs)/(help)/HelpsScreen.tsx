import {SafeAreaView, Text, View} from "react-native";
import React from "react";
import Error, {ProblemProps} from "@/app/(utility)/Error";
import NotFound from "@/components/error/NotFoundProblem";
import {NOT_FOUND} from "@/components/Errors";

export default function HelpsScreen() {
    return (
        <SafeAreaView>
            <View>
                <NotFound/>
            </View>
        </SafeAreaView>

    );
}