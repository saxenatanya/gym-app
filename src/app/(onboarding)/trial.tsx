import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Body, Button, Card, H1, Screen } from '@/components/ui';
import { useProfile } from '@/state/profile';
import { useTheme } from '@/theme/useTheme';

export default function Trial() {
  const c = useTheme();
  const { update } = useProfile();
  const perks = ['Full programs for your level and track', 'Machine and no-machine versions of every move', 'Progress tracking and watch sync (soon)'];
  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 14 }}>
        <H1>Your first month is free</H1>
        <Body>Then ₹199 a month, or ₹1,499 a year. Cancel any time.</Body>
        <Card>
          {perks.map((p) => (
            <View key={p} style={{ flexDirection: 'row', gap: 10, alignItems: 'center', paddingVertical: 4 }}>
              <Ionicons name="checkmark-circle" size={20} color={c.icon} />
              <Text style={{ color: c.fg, flex: 1 }}>{p}</Text>
            </View>
          ))}
        </Card>
        <Body>Payments are not connected yet. This screen is a preview.</Body>
      </View>
      <Button label="Start free month" onPress={() => { update({ onboarded: true }); router.replace('/(tabs)'); }} />
    </Screen>
  );
}
