import React, { useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import EventCard from "../components/EventCard";
import Screen from "../components/Screen";
import { mockEvents } from "../data/mockEvents";
import { useFavorites } from "../favorites/FavoritesContext";
import { theme } from "../theme";

export default function FavoritesScreen({ navigation }: any) {
  const { favoriteIds } = useFavorites();

  const data = useMemo(() => {
    const ids = favoriteIds;
    return mockEvents.filter((e) => ids.has(e.id));
  }, [favoriteIds]);

  return (
    <Screen>
      <View style={{ paddingHorizontal: 16, paddingTop: 6 }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 22,
            fontWeight: "800",
            marginBottom: 12,
          }}
        >
          Favorites
        </Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 14, padding: 16, paddingBottom: 28 }}
        ListEmptyComponent={
          <Text style={{ color: theme.muted, paddingHorizontal: 16 }}>
            No favorites yet. Open an event and tap the heart.
          </Text>
        }
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() => navigation.navigate("PartyPage", { event: item })}
          />
        )}
      />
    </Screen>
  );
}
