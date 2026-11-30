import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Body, Button, H1, Screen } from '@/components/ui';
import { useTheme } from '@/theme/useTheme';

export default function Welcome() {
  const c = useTheme();
  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <Text style={{ color: c.acc, fontSize: 14, letterSpacing: 4, fontWeight: '700' }}>FORMA</Text>
        <H1>Train smart.{'\n'}With or without machines.</H1>
        <Body>Plans built for you, with an alternate for every machine move. Your first month is free.</Body>
      </View>
      <Button label="Get started" onPress={() => router.push('/quiz')} />
    </Screen>
  );
}
