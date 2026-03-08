// src/navigation/RootNavigator.tsx
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import BrowseScreen from "../screens/BrowseScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import LoginScreen from "../screens/LoginScreen";
import PartyPage from "../screens/PartyPage";
import ProfileScreen from "../screens/ProfileScreen";

import { FavoritesProvider } from "../favorites/FavoritesContext";
import { theme } from "../theme";
import { UserProvider, useUser } from "../user/UserContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const navDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: theme.bg,
    card: theme.card,
    border: theme.border,
    text: theme.text,
    primary: theme.primary,
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.card,
          borderTopColor: theme.border,
        },
        tabBarActiveTintColor: theme.text,
        tabBarInactiveTintColor: theme.muted,
        tabBarIcon: ({ focused, color, size }) => {
          const name =
            route.name === "Browse"
              ? focused
                ? "compass"
                : "compass-outline"
              : route.name === "Favorites"
                ? focused
                  ? "heart"
                  : "heart-outline"
                : focused
                  ? "person"
                  : "person-outline";

          return <Ionicons name={name as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Browse" component={BrowseScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

/**
 * Always redirects:
 * - profile exists -> Main
 * - profile null   -> Login
 */
function Start({ navigation }: any) {
  const { profile } = useUser();

  React.useEffect(() => {
    navigation.replace(profile ? "Main" : "Login");
  }, [profile, navigation]);

  return null;
}

export default function RootNavigator() {
  return (
    <UserProvider>
      <FavoritesProvider>
        <NavigationContainer theme={navDarkTheme}>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Start" component={Start} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="PartyPage" component={PartyPage} />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </UserProvider>
  );
}
