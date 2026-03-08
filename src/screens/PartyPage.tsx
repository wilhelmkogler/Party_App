import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

import Screen from "../components/Screen";
import { useFavorites } from "../favorites/FavoritesContext";
import { theme } from "../theme";

function formatPrice(priceEur: number | null) {
  if (priceEur === null) return "FREE";
  return `€${priceEur}`;
}

export default function PartyPage({ route, navigation }: any) {
  const event = route?.params?.event;
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!event) {
    return (
      <Screen>
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
          }}
        >
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: "800" }}>
            No event found.
          </Text>
        </View>
      </Screen>
    );
  }

  const fav = isFavorite(event.id);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* HERO IMAGE */}
        <View
          style={{
            margin: 12,
            borderRadius: 24,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.12)",
            backgroundColor: "rgba(20,20,20,0.55)",
          }}
        >
          <View style={{ position: "relative" }}>
            <Image
              source={{ uri: event.imageUrl }}
              style={{
                width: "100%",
                height: 280,
              }}
              resizeMode="cover"
            />

            {/* overlay */}
            <View
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.22)",
              }}
            />

            {/* top buttons */}
            <View
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                right: 14,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Pressable
                onPress={() => navigation.goBack()}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: "rgba(20,20,20,0.65)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.12)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="arrow-back" size={20} color={theme.text} />
              </Pressable>

              <Pressable
                onPress={() => toggleFavorite(event.id)}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: "rgba(20,20,20,0.65)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.12)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons
                  name={fav ? "heart" : "heart-outline"}
                  size={22}
                  color={fav ? theme.danger : theme.text}
                />
              </Pressable>
            </View>

            {/* bottom badges */}
            <View
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                bottom: 14,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  backgroundColor: "rgba(20,20,20,0.72)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.12)",
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{ color: theme.text, fontWeight: "800", fontSize: 12 }}
                >
                  {event.category}
                </Text>
              </View>

              <View
                style={{
                  backgroundColor: theme.primary,
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{ color: "white", fontWeight: "900", fontSize: 12 }}
                >
                  {formatPrice(event.priceEur)}
                </Text>
              </View>
            </View>
          </View>

          {/* CONTENT */}
          <View style={{ padding: 16 }}>
            <Text
              style={{
                color: theme.text,
                fontSize: 24,
                fontWeight: "900",
                marginBottom: 10,
              }}
            >
              {event.title}
            </Text>

            <View style={{ gap: 10, marginBottom: 18 }}>
              <Text style={{ color: theme.muted, fontSize: 15 }}>
                📍 {event.location} • {event.city}
              </Text>

              <Text style={{ color: theme.muted, fontSize: 15 }}>
                🕒 {new Date(event.startsAt).toLocaleString()}
              </Text>
            </View>

            {/* info cards */}
            <View style={{ flexDirection: "row", gap: 12, marginBottom: 18 }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: 14,
                }}
              >
                <Text
                  style={{
                    color: theme.muted,
                    fontSize: 12,
                    fontWeight: "800",
                  }}
                >
                  CATEGORY
                </Text>
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 15,
                    fontWeight: "900",
                    marginTop: 6,
                  }}
                >
                  {event.category}
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: 14,
                }}
              >
                <Text
                  style={{
                    color: theme.muted,
                    fontSize: 12,
                    fontWeight: "800",
                  }}
                >
                  PRICE
                </Text>
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 15,
                    fontWeight: "900",
                    marginTop: 6,
                  }}
                >
                  {formatPrice(event.priceEur)}
                </Text>
              </View>
            </View>

            {/* description mock */}
            <View
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: 14,
                marginBottom: 18,
              }}
            >
              <Text
                style={{
                  color: theme.text,
                  fontSize: 16,
                  fontWeight: "900",
                  marginBottom: 8,
                }}
              >
                About this party
              </Text>

              <Text style={{ color: theme.muted, lineHeight: 22 }}>
                This is a mock party page for now. Later we can show the host,
                attendee count, exact address, lineup, ticket info, and backend
                data here.
              </Text>
            </View>

            {/* actions */}
            <View style={{ gap: 12 }}>
              <Pressable
                onPress={() => {}}
                style={{
                  backgroundColor: theme.primary,
                  paddingVertical: 15,
                  borderRadius: 16,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ color: "white", fontWeight: "900", fontSize: 15 }}
                >
                  Going
                </Text>
              </Pressable>

              <Pressable
                onPress={() => toggleFavorite(event.id)}
                style={{
                  backgroundColor: "rgba(20,20,20,0.55)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.14)",
                  paddingVertical: 15,
                  borderRadius: 16,
                  alignItems: "center",
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <Ionicons
                  name={fav ? "heart" : "heart-outline"}
                  size={18}
                  color={fav ? theme.danger : theme.text}
                />
                <Text
                  style={{ color: theme.text, fontWeight: "900", fontSize: 15 }}
                >
                  {fav ? "Remove from favorites" : "Add to favorites"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
