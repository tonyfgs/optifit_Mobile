import "../global.css";
import {GluestackUIProvider} from "@/app/components/ui/gluestack-ui-provider";
import React from "react";
import NavBar from "@/app/components/NavBar";

export default function RootLayout() {
    return (
        <GluestackUIProvider>
           <NavBar/>

        </GluestackUIProvider>
    );
}
