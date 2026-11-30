import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Level, Track } from '@/data/content';

export type Profile = {
  track: Track;
  level: Level;
  goal: string;
  hasMachines: boolean;
  onboarded: boolean;
};

const DEFAULT: Profile = { track: 'unisex', level: 'beginner', goal: 'Get stronger', hasMachines: true, onboarded: false };
const KEY = 'forma.profile.v1';

type Ctx = { profile: Profile; loaded: boolean; update: (p: Partial<Profile>) => void; reset: () => void };
const ProfileContext = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(DEFAULT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setProfile({ ...DEFAULT, ...JSON.parse(raw) }))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      profile,
      loaded,
      update: (p) =>
        setProfile((prev) => {
          const next = { ...prev, ...p };
          AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
          return next;
        }),
      reset: () => {
        setProfile(DEFAULT);
        AsyncStorage.removeItem(KEY).catch(() => {});
      },
    }),
    [profile, loaded],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
