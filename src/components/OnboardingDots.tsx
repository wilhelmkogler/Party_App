// src/components/OnboardingDots.tsx
import React from "react";
import { View } from "react-native";
import { theme } from "../theme";

export default function OnboardingDots({
  total,
  activeIndex,
}: {
  total: number;
  activeIndex: number;
}) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}>
      {Array.from({ length: total }).map((_, i) => {
        const active = i === activeIndex;
        return (
          <View
            key={i}
            style={{
              width: active ? 18 : 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: active ? theme.primary : theme.border,
            }}
          />
        );
      })}
    </View>
  );
}
