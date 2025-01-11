import { Slot } from "expo-router";
import "../global.css";
import { GluestackUIProvider } from "./components/ui/gluestack-ui-provider";
import React from "react";
import NavBar from "@/app/components/NavBar";

export default function RootLayout() {
  return (
    <GluestackUIProvider>
      <NavBar />
      <Slot />
    </GluestackUIProvider>
  );
}
