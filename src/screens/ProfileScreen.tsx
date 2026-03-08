import Slider from "@react-native-community/slider";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import Screen from "../components/Screen";
import { CITIES_BY_COUNTRY, COUNTRIES, CountryKey } from "../data/locations";
import { theme } from "../theme";
import { ALL_CATEGORIES, MusicCategory, useUser } from "../user/UserContext";

const fallbackAvatar = require("../../assets/profile.jpg");

function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: "rgba(20,20,20,0.55)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
        borderRadius: 18,
        padding: 14,
      }}
    >
      {children}
    </View>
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
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: active
          ? "rgba(255,255,255,0.22)"
          : "rgba(255,255,255,0.14)",
        backgroundColor: active ? theme.primary : "rgba(20,20,20,0.55)",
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

function MiniCard({ title, value }: { title: string; value: string }) {
  return (
    <View
      style={{
        flex: 1,
        minHeight: 74,
        backgroundColor: "rgba(20,20,20,0.55)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
        borderRadius: 18,
        padding: 14,
      }}
    >
      <Text style={{ color: theme.muted, fontSize: 12, fontWeight: "800" }}>
        {title}
      </Text>
      <Text
        style={{
          color: theme.text,
          fontSize: 15,
          fontWeight: "900",
          marginTop: 8,
        }}
        numberOfLines={2}
      >
        {value}
      </Text>
    </View>
  );
}

function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? "rgba(20,20,20,0.55)" : theme.primary,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Text
        style={{ color: disabled ? theme.muted : "white", fontWeight: "900" }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "rgba(20,20,20,0.55)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.14)",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
      }}
    >
      <Text style={{ color: theme.text, fontWeight: "900" }}>{label}</Text>
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { profile, updateProfile, clearProfile } = useUser();

  // hooks always run
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState(18);
  const [countryKey, setCountryKey] = useState<CountryKey | "">("");
  const [city, setCity] = useState("");
  const [interests, setInterests] = useState<MusicCategory[]>([]);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) return;
    setName(profile.name ?? "");
    setAge(Number(profile.age) || 18);
    setCountryKey((profile.country as CountryKey) ?? "");
    setCity(profile.city ?? "");
    setInterests(profile.interests ?? []);
    setAvatarUri(profile.avatarUri ?? null);
  }, [profile]);

  const cityOptions = useMemo(() => {
    if (!countryKey) return [];
    return CITIES_BY_COUNTRY[countryKey] ?? [];
  }, [countryKey]);

  const canSave = useMemo(() => {
    const ageOk = age >= 14 && age <= 99;
    return (
      name.trim().length >= 2 &&
      ageOk &&
      countryKey !== "" &&
      city.trim().length > 0
    );
  }, [name, age, countryKey, city]);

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

  function startEdit() {
    if (!profile) return;
    setIsEditing(true);
  }

  function cancelEdit() {
    setIsEditing(false);
    if (!profile) return;
    setName(profile.name ?? "");
    setAge(Number(profile.age) || 18);
    setCountryKey((profile.country as CountryKey) ?? "");
    setCity(profile.city ?? "");
    setInterests(profile.interests ?? []);
    setAvatarUri(profile.avatarUri ?? null);
  }

  function save() {
    if (!canSave) return;

    updateProfile({
      name: name.trim(),
      age: String(age),
      country: countryKey,
      city: city.trim(),
      interests,
      avatarUri,
    });

    setIsEditing(false);
  }

  const headerName = isEditing
    ? name.trim() || "Your name"
    : profile?.name || "—";
  const headerAge = isEditing ? String(age) : profile?.age || "—";

  return (
    <Screen>
      {!profile ? (
        <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
          <GlassCard>
            <Text
              style={{
                color: theme.text,
                fontSize: 18,
                fontWeight: "900",
                marginBottom: 6,
              }}
            >
              No profile yet
            </Text>
            <Text style={{ color: theme.muted }}>
              Please complete the setup first.
            </Text>
          </GlassCard>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 28 }}>
          {/* Top bar */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <Text
              style={{ color: theme.text, fontSize: 22, fontWeight: "900" }}
            >
              Profile
            </Text>

            {!isEditing ? (
              <Pressable
                onPress={startEdit}
                style={{
                  backgroundColor: theme.primary,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 12,
                }}
              >
                <Text style={{ color: "white", fontWeight: "900" }}>Edit</Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={cancelEdit}
                style={{
                  backgroundColor: "rgba(20,20,20,0.55)",
                  borderWidth: 1,
                  borderColor: "rgba(255,255,255,0.14)",
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 12,
                }}
              >
                <Text style={{ color: theme.text, fontWeight: "900" }}>
                  Cancel
                </Text>
              </Pressable>
            )}
          </View>

          {/* Avatar + Tinder-like name/age */}
          <View style={{ alignItems: "center", marginBottom: 28 }}>
            <Pressable onPress={isEditing ? pickImage : undefined}>
              <Image
                source={avatarUri ? { uri: avatarUri } : fallbackAvatar}
                style={{
                  width: 124,
                  height: 124,
                  borderRadius: 62,
                  borderWidth: 2,
                  borderColor: "rgba(255,255,255,0.18)",
                }}
              />
            </Pressable>

            {isEditing ? (
              <Text
                style={{ color: theme.muted, marginTop: 8, fontWeight: "800" }}
              >
                Tap photo to change
              </Text>
            ) : null}

            <Text
              style={{
                color: theme.text,
                fontSize: 26,
                fontWeight: "900",
                marginTop: 12,
              }}
            >
              {headerName}
              <Text style={{ color: theme.muted, fontWeight: "900" }}>
                {" "}
                {headerAge}
              </Text>
            </Text>
          </View>

          {/* VIEW MODE */}
          {!isEditing ? (
            <>
              <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
                <MiniCard title="Country" value={profile.country || "—"} />
                <MiniCard title="City" value={profile.city || "—"} />
              </View>

              <View style={{ flexDirection: "row", gap: 12, marginBottom: 12 }}>
                <MiniCard
                  title="Music"
                  value={
                    profile.interests?.length
                      ? profile.interests.join(", ")
                      : "—"
                  }
                />
              </View>
            </>
          ) : (
            <>
              <GlassCard>
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 16,
                    fontWeight: "900",
                    marginBottom: 12,
                  }}
                >
                  Edit profile
                </Text>

                {/* Name */}
                <Text
                  style={{
                    color: theme.muted,
                    fontSize: 12,
                    fontWeight: "800",
                    marginBottom: 6,
                  }}
                >
                  Name
                </Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Name"
                  placeholderTextColor={theme.muted}
                  style={{
                    borderWidth: 1,
                    borderColor: "rgba(255,255,255,0.14)",
                    backgroundColor: "rgba(20,20,20,0.55)",
                    color: theme.text,
                    padding: 14,
                    borderRadius: 14,
                    marginBottom: 12,
                  }}
                />

                {/* Age slider */}
                <Text
                  style={{
                    color: theme.muted,
                    fontSize: 12,
                    fontWeight: "800",
                    marginBottom: 6,
                  }}
                >
                  Age
                </Text>

                <View
                  style={{
                    backgroundColor: "rgba(20,20,20,0.55)",
                    borderWidth: 1,
                    borderColor: "rgba(255,255,255,0.14)",
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 14,
                  }}
                >
                  <Text
                    style={{
                      color: theme.text,
                      fontSize: 26,
                      fontWeight: "900",
                      textAlign: "center",
                      marginBottom: 10,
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
                    maximumTrackTintColor="rgba(255,255,255,0.2)"
                    thumbTintColor={theme.primary}
                  />

                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginTop: 6,
                    }}
                  >
                    <Text style={{ color: theme.muted }}>14</Text>
                    <Text style={{ color: theme.muted }}>99</Text>
                  </View>
                </View>

                {/* Country */}
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 15,
                    fontWeight: "900",
                    marginBottom: 10,
                  }}
                >
                  Country
                </Text>

                <View style={{ maxHeight: 220 }}>
                  <ScrollView showsVerticalScrollIndicator={false}>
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

                {/* City */}
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 15,
                    fontWeight: "900",
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  City
                </Text>

                {!countryKey ? (
                  <Text style={{ color: theme.muted, textAlign: "center" }}>
                    Select a country first.
                  </Text>
                ) : (
                  <View style={{ maxHeight: 200 }}>
                    <ScrollView showsVerticalScrollIndicator={false}>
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

                {/* Music */}
                <Text
                  style={{
                    color: theme.text,
                    fontSize: 15,
                    fontWeight: "900",
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  Music
                </Text>

                <View style={{ maxHeight: 240 }}>
                  <ScrollView showsVerticalScrollIndicator={false}>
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
              </GlassCard>

              <View style={{ flexDirection: "row", gap: 12, marginTop: 14 }}>
                <View style={{ flex: 1 }}>
                  <SecondaryButton label="Cancel" onPress={cancelEdit} />
                </View>
                <View style={{ flex: 1 }}>
                  <PrimaryButton
                    label="Save"
                    onPress={save}
                    disabled={!canSave}
                  />
                </View>
              </View>
            </>
          )}

          {/* Logout */}
          <Pressable
            onPress={() => {
              setIsEditing(false);
              clearProfile();
            }}
            style={{
              marginTop: 24,
              backgroundColor: "rgba(255,0,0,0.12)",
              borderWidth: 1,
              borderColor: "rgba(255,0,0,0.3)",
              paddingVertical: 14,
              borderRadius: 14,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#ff4d4d", fontWeight: "900" }}>Log out</Text>
          </Pressable>
        </ScrollView>
      )}
    </Screen>
  );
}
