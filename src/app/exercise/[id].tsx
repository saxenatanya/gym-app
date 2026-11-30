import { router, useLocalSearchParams } from 'expo-router';
import { Image, Text, View } from 'react-native';
import { Body, Button, Card, Chip, H1, H2, Screen } from '@/components/ui';
import { alternateOf, getExercise, imageUrl } from '@/data/content';
import { useTheme } from '@/theme/useTheme';

export default function ExerciseDetail() {
  const c = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const ex = getExercise(id);
  if (!ex) return <Screen><H1>Not found</H1></Screen>;
  const alt = alternateOf(ex);
  return (
    <Screen>
      <Chip label={ex.kind === 'machine' ? `Gym: ${ex.gear}` : 'No machine'} selected />
      <H1>{ex.name}</H1>
      <Body>{ex.muscle} · {ex.level}</Body>
      {ex.images.length > 0 && (
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {ex.images.slice(0, 2).map((p) => (
            <Image key={p} source={{ uri: imageUrl(p) }} resizeMode="cover" style={{ flex: 1, aspectRatio: 1, borderRadius: 14, backgroundColor: c.card }} />
          ))}
        </View>
      )}
      <Card>
        <H2>How to do it</H2>
        {ex.how.map((h, i) => <Text key={i} style={{ color: c.fg, lineHeight: 22 }}>{i + 1}. {h}</Text>)}
      </Card>
      {alt && (
        <Card onPress={() => router.replace(`/exercise/${alt.id}`)}>
          <Body>{ex.kind === 'machine' ? 'No-machine alternate' : 'Gym version'}</Body>
          <Text style={{ color: c.fg, fontSize: 16, fontWeight: '700' }}>{alt.name}</Text>
        </Card>
      )}
      <Button label="Done" onPress={() => router.back()} />
    </Screen>
  );
}
