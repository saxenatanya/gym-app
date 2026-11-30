import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useProfile } from '@/state/profile';
import { useTheme } from '@/theme/useTheme';

const icons = { index: 'home', library: 'barbell', progress: 'stats-chart', profile: 'person' } as const;

export default function TabLayout() {
  const c = useTheme();
  const { profile, loaded } = useProfile();
  if (loaded && !profile.onboarded) return <Redirect href="/welcome" />;
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: c.icon,
        tabBarInactiveTintColor: c.mut,
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.line },
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name as keyof typeof icons]} size={size} color={String(color)} />,
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="library" options={{ title: 'Library' }} />
      <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
