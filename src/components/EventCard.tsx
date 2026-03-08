import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import type { EventItem } from "../data/mockEvents";
import { useFavorites } from "../favorites/FavoritesContext";
import { theme } from "../theme";

function formatPrice(priceEur: number | null) {
  if (priceEur === null) return "FREE";
  return `€${priceEur}`;
}

export default function EventCard({
  event,
  onPress,
}: {
  event: EventItem;
  onPress: () => void;
}) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(event.id);

  return (
    <Pressable
      onPress={onPress}
      style={{
        borderRadius: 18,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: theme.border,
        backgroundColor: theme.card,
      }}
    >
      <ImageBackground
        source={{ uri: event.imageUrl }}
        style={{ height: 190, width: "100%" }}
        resizeMode="cover"
      >
        {/* dark overlay for readability */}
        <View
          style={[
            StyleSheet.absoluteFillObject,
            { backgroundColor: "rgba(0,0,0,0.35)" },
          ]}
        />

        {/* Top row: Category + Price + Heart */}
        <View
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            right: 12,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Category badge */}
          <View
            style={{
              backgroundColor: "rgba(18,24,36,0.85)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.10)",
              paddingVertical: 6,
              paddingHorizontal: 10,
              borderRadius: 999,
            }}
          >
            <Text
              style={{ color: theme.text, fontSize: 12, fontWeight: "700" }}
            >
              {event.category}
            </Text>
          </View>

          {/* Price + Heart */}
          <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: "rgba(124,92,255,0.90)",
                paddingVertical: 6,
                paddingHorizontal: 10,
                borderRadius: 999,
              }}
            >
              <Text style={{ color: "white", fontSize: 12, fontWeight: "800" }}>
                {formatPrice(event.priceEur)}
              </Text>
            </View>

            <Pressable
              onPress={(e) => {
                e.stopPropagation(); // don't navigate
                toggleFavorite(event.id);
              }}
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: "rgba(18,24,36,0.85)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.10)",
                alignItems: "center",
                justifyContent: "center",
              }}
              hitSlop={10}
            >
              <Ionicons
                name={fav ? "heart" : "heart-outline"}
                size={20}
                color={fav ? theme.danger : theme.text}
              />
            </Pressable>
          </View>
        </View>

        {/* Bottom info overlay */}
        <View
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 12,
            backgroundColor: "rgba(11,15,20,0.72)",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.10)",
            borderRadius: 16,
            padding: 12,
            gap: 6,
          }}
        >
          <Text
            style={{ color: theme.text, fontSize: 16, fontWeight: "800" }}
            numberOfLines={1}
          >
            {event.title}
          </Text>

          <Text style={{ color: theme.muted }} numberOfLines={1}>
            📍 {event.location} • {event.city}
          </Text>

          <Text style={{ color: theme.muted }} numberOfLines={1}>
            🕒 {new Date(event.startsAt).toLocaleString()}
          </Text>
        </View>
      </ImageBackground>
    </Pressable>
  );
}
