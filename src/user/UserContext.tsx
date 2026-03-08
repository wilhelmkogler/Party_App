// src/user/UserContext.tsx
import React, { createContext, useContext, useMemo, useState } from "react";

export type MusicCategory =
  | "Techno"
  | "House"
  | "Latin"
  | "Hip-Hop"
  | "EDM"
  | "R&B"
  | "Pop"
  | "Rock"
  | "Drum & Bass"
  | "Reggaeton";

export const ALL_CATEGORIES: MusicCategory[] = [
  "Techno",
  "House",
  "Latin",
  "Hip-Hop",
  "EDM",
  "R&B",
  "Pop",
  "Rock",
  "Drum & Bass",
  "Reggaeton",
];

export type UserProfile = {
  name: string;
  age: string;
  country: string;
  city: string;
  interests: MusicCategory[];
  avatarUri: string | null;
};

type UserContextValue = {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  clearProfile: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfileState] = useState<UserProfile | null>(null);

  const setProfile = (p: UserProfile) => setProfileState(p);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfileState((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const clearProfile = () => setProfileState(null);

  const value = useMemo(
    () => ({ profile, setProfile, updateProfile, clearProfile }),
    [profile],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside UserProvider");
  return ctx;
}
