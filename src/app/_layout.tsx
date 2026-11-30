import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '@/state/auth';
import { HistoryProvider } from '@/state/history';
import { ProfileProvider } from '@/state/profile';
import { useTheme } from '@/theme/useTheme';

export default function RootLayout() {
  const c = useTheme();
  return (
    <AuthProvider>
    <ProfileProvider>
    <HistoryProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
        <Stack.Screen name="exercise/[id]" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
    </HistoryProvider>
    </ProfileProvider>
    </AuthProvider>
  );
}
