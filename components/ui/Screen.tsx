import React from "react";
import { ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default React.forwardRef<any, ViewProps>(
  ({ className, children, ...props }, ref): React.ReactElement => {
    return (
      <SafeAreaView
        className={"h-full p-4" + " " + className}
        {...ref}
        {...props}
      >
        {children}
      </SafeAreaView>
    );
  }
);
