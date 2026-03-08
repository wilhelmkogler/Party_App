import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import EventCard from "../components/EventCard";
import Screen from "../components/Screen";
import { mockEvents } from "../data/mockEvents";
import { theme } from "../theme";

type Category = "All" | "Club" | "House Party" | "Festival";

const categories: Category[] = ["All", "Club", "House Party", "Festival"];

export default function BrowseScreen({ navigation }: any) {
  const [q, setQ] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const data = useMemo(() => {
    const s = q.trim().toLowerCase();

    return mockEvents.filter((e) => {
      const matchesText = !s
        ? true
        : (e.title + " " + e.location + " " + e.category)
            .toLowerCase()
            .includes(s);

      const matchesCategory =
        activeCategory === "All" ? true : e.category === activeCategory;

      return matchesText && matchesCategory;
    });
  }, [q, activeCategory]);

  return (
    <Screen style={{ padding: 8 }}>
      <View style={{ paddingHorizontal: 4, paddingTop: 0 }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 22,
            fontWeight: "900",
            marginBottom: 10,
          }}
        >
          Browse
        </Text>

        <TextInput
          placeholder="Search events..."
          placeholderTextColor={theme.muted}
          value={q}
          onChangeText={setQ}
          style={{
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.input,
            color: theme.text,
            padding: 12,
            borderRadius: 14,
            marginBottom: 10,
          }}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10,
            paddingVertical: 6,
            paddingRight: 8,
          }}
        >
          {categories.map((c) => {
            const active = c === activeCategory;
            return (
              <Pressable
                key={c}
                onPress={() => setActiveCategory(c)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: active ? "rgba(255,255,255,0.18)" : theme.border,
                  backgroundColor: active ? theme.primary : theme.card,
                }}
              >
                <Text
                  style={{
                    color: active ? "white" : theme.text,
                    fontWeight: "800",
                    fontSize: 12,
                  }}
                >
                  {c}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          gap: 14,
          padding: 4,
          paddingTop: 10,
          paddingBottom: 28,
        }}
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
