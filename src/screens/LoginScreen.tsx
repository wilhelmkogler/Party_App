import Slider from "@react-native-community/slider";
import * as ImagePicker from "expo-image-picker";
import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import OnboardingDots from "../components/OnboardingDots";
import Screen from "../components/Screen";
import { CITIES_BY_COUNTRY, COUNTRIES, CountryKey } from "../data/locations";
import { theme } from "../theme";
import { ALL_CATEGORIES, MusicCategory, useUser } from "../user/UserContext";

type StepKey = "avatar" | "name" | "age" | "country" | "city" | "interests";

const STEPS: { key: StepKey; title: string }[] = [
  { key: "avatar", title: "Profile picture" },
  { key: "name", title: "What’s your name?" },
  { key: "age", title: "How old are you?" },
  { key: "country", title: "Select your country" },
  { key: "city", title: "Select your city" },
  { key: "interests", title: "What music do you like?" },
];

const fallbackAvatar = require("../../assets/user.png");

function Button({
  label,
  onPress,
  disabled,
  primary,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  primary?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        backgroundColor: primary ? theme.primary : "rgba(20,20,20,0.5)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <Text
        style={{ color: primary ? "white" : theme.text, fontWeight: "900" }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 14,
        paddingHorizontal: 14,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: active ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.1)",
        backgroundColor: active ? theme.primary : "rgba(20,20,20,0.1)",
        marginRight: 10,
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          color: active ? "white" : theme.text,
          fontWeight: "800",
          fontSize: 12,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default function LoginScreen({ navigation }: any) {
  const { setProfile } = useUser();
  const { width, height } = useWindowDimensions();

  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState(18); // slider
  const [countryKey, setCountryKey] = useState<CountryKey | "">("");
  const [city, setCity] = useState("");
  const [interests, setInterests] = useState<MusicCategory[]>([]);

  const total = STEPS.length;
  const currentKey = STEPS[index]?.key;

  const cityOptions = useMemo(() => {
    if (!countryKey) return [];
    return CITIES_BY_COUNTRY[countryKey] ?? [];
  }, [countryKey]);

  function scrollTo(i: number) {
    listRef.current?.scrollToIndex({ index: i, animated: true });
  }

  function next() {
    if (index < total - 1) scrollTo(index + 1);
  }

  function back() {
    if (index > 0) scrollTo(index - 1);
  }

  function toggleInterest(cat: MusicCategory) {
    setInterests((prev) =>
      prev.includes(cat) ? prev.filter((x) => x !== cat) : [...prev, cat],
    );
  }

  function selectCountry(key: CountryKey) {
    setCountryKey(key);
    setCity("");
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (!result.canceled) {
      setAvatarUri(result.assets[0].uri);
    }
  }

  // ✅ Validáció: name/country/city kötelező, age slider mindig valid (14-99)
  const valid = useMemo(() => {
    if (currentKey === "name") return name.trim().length >= 2;
    if (currentKey === "age") return age >= 14 && age <= 99;
    if (currentKey === "country") return countryKey !== "";
    if (currentKey === "city") return city.trim().length > 0;
    return true;
  }, [currentKey, name, age, countryKey, city]);

  function finish() {
    if (name.trim().length < 2 || !countryKey || !city.trim()) return;

    setProfile({
      name: name.trim(),
      age: String(age),
      country: countryKey,
      city: city.trim(),
      interests,
      avatarUri, // ✅ itt mentjük
    });

    navigation.replace("Main");
  }

  const chipMaxHeight = Math.min(320, Math.floor(height * 0.42));

  return (
    <Screen>
      <FlatList
        ref={listRef}
        data={STEPS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(i);
        }}
        renderItem={({ item }) => (
          <View
            style={{
              width,
              flex: 1,
              paddingHorizontal: 20,
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: theme.text,
                fontSize: 26,
                fontWeight: "900",
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              {item.title}
            </Text>

            {item.key === "avatar" && (
              <View style={{ alignItems: "center" }}>
                <Pressable onPress={pickImage}>
                  <Image
                    source={avatarUri ? { uri: avatarUri } : fallbackAvatar}
                    style={{
                      width: 140,
                      height: 140,
                      borderRadius: 70,
                      borderWidth: 1,
                      borderColor: "rgba(255,255,255,0.5)",
                    }}
                  />
                </Pressable>

                <Text
                  style={{
                    color: theme.muted,
                    marginTop: 20,
                    fontWeight: "800",
                  }}
                >
                  Tap to choose
                </Text>
              </View>
            )}

            {item.key === "name" && (
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Name"
                placeholderTextColor={theme.muted}
                style={{
                  borderWidth: 2,
                  marginHorizontal: 24,
                  borderColor: "rgba(255,255,255,0.5)",
                  backgroundColor: "rgba(20,20,20,0.1)",
                  color: theme.text,
                  padding: 14,
                  borderRadius: 14,
                }}
              />
            )}

            {item.key === "age" && (
              <View
                style={{
                  borderRadius: 18,
                  marginHorizontal: 24,
                  padding: height < 700 ? 18 : 8,
                }}
              >
                <Text
                  style={{
                    color: theme.text,
                    fontSize: height < 700 ? 28 : 34,
                    fontWeight: "900",
                    textAlign: "center",
                    marginBottom: 14,
                  }}
                >
                  {age}
                </Text>

                <Slider
                  minimumValue={14}
                  maximumValue={99}
                  step={1}
                  value={age}
                  onValueChange={(val) => setAge(val)}
                  minimumTrackTintColor={theme.primary}
                  maximumTrackTintColor="rgba(255,255,255,0.8)"
                  thumbTintColor={theme.primary}
                />

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 0,
                  }}
                ></View>
              </View>
            )}

            {item.key === "country" && (
              <View style={{ alignItems: "center" }}>
                <View style={{ width: "100%", maxHeight: chipMaxHeight }}>
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                      flexGrow: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "center",
                      }}
                    >
                      {COUNTRIES.map((c) => (
                        <Chip
                          key={c.key}
                          label={c.label}
                          active={countryKey === c.key}
                          onPress={() => selectCountry(c.key)}
                        />
                      ))}
                    </View>
                  </ScrollView>
                </View>
              </View>
            )}

            {item.key === "city" && (
              <View style={{ alignItems: "center" }}>
                {!countryKey ? (
                  <View
                    style={{
                      width: "100%",
                      backgroundColor: "rgba(20,20,20,0.55)",
                      borderWidth: 1,
                      borderColor: "rgba(255,255,255,0.14)",
                      borderRadius: 16,
                      padding: 14,
                    }}
                  >
                    <Text
                      style={{
                        color: theme.text,
                        fontWeight: "900",
                        textAlign: "center",
                      }}
                    >
                      Select a country first
                    </Text>
                  </View>
                ) : (
                  <View style={{ width: "100%", maxHeight: chipMaxHeight }}>
                    <ScrollView
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          flexWrap: "wrap",
                          justifyContent: "center",
                        }}
                      >
                        {cityOptions.map((c) => (
                          <Chip
                            key={c}
                            label={c}
                            active={city === c}
                            onPress={() => setCity(c)}
                          />
                        ))}
                      </View>
                    </ScrollView>
                  </View>
                )}
              </View>
            )}

            {item.key === "interests" && (
              <View style={{ alignItems: "center" }}>
                <View
                  style={{
                    width: "100%",
                    maxHeight: Math.min(260, Math.floor(height * 0.32)),
                  }}
                >
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                      flexGrow: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        flexWrap: "wrap",
                        justifyContent: "center",
                      }}
                    >
                      {ALL_CATEGORIES.map((c) => (
                        <Chip
                          key={c}
                          label={c}
                          active={interests.includes(c)}
                          onPress={() => toggleInterest(c)}
                        />
                      ))}
                    </View>
                  </ScrollView>
                </View>
              </View>
            )}
          </View>
        )}
      />

      <View style={{ padding: 20 }}>
        <OnboardingDots total={total} activeIndex={index} />

        <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
          <View style={{ flex: 1 }}>
            <Button label="Back" onPress={back} disabled={index === 0} />
          </View>

          <View style={{ flex: 1 }}>
            {index < total - 1 ? (
              <Button label="Next" onPress={next} primary disabled={!valid} />
            ) : (
              <Button
                label="Continue"
                onPress={finish}
                primary
                disabled={!valid}
              />
            )}
          </View>
        </View>
      </View>
    </Screen>
  );
}
