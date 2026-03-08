// src/components/Screen.tsx
import React from "react";
import { ImageBackground, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const bg = require("../../assets/images/login-bg.png");

export default function Screen({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  return (
    <ImageBackground source={bg} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.01)" }}>
        <SafeAreaView style={[{ flex: 1 }, style]}>{children}</SafeAreaView>
      </View>
    </ImageBackground>
  );
}
