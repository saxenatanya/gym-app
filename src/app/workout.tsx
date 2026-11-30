import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Image, Text, View } from 'react-native';
import { Body, Button, Card, Dots, H1, Screen } from '@/components/ui';
import { alternateOf, exerciseFor, imageUrl, todaysWorkout } from '@/data/content';
import { useHistory } from '@/state/history';
import { useProfile } from '@/state/profile';
import { useTheme } from '@/theme/useTheme';

const SETS = 3;
const REST = 45;

export default function WorkoutPlayer() {
  const c = useTheme();
  const { profile } = useProfile();
  const { add } = useHistory();
  const started = useRef(Date.now());
  const saved = useRef(false);
  const [swapped, setSwapped] = useState<Record<number, boolean>>({});
  const [i, setI] = useState(0);
  const [set, setSet] = useState(1);
  const [rest, setRest] = useState(0);
  const total = todaysWorkout.exerciseIds.length;
  const done = i >= total;

  useEffect(() => {
    if (rest <= 0) return;
    const t = setTimeout(() => setRest(rest - 1), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  useEffect(() => {
    if (done && !saved.current) {
      saved.current = true;
      add({ title: todaysWorkout.title, exercises: total, sets: total * SETS, minutes: Math.max(1, Math.round((Date.now() - started.current) / 60000)) });
    }
  }, [done, add, total]);

  if (done) {
    return (
      <Screen scroll={false}>
        <View style={{ flex: 1, justifyContent: 'center', gap: 12 }}>
          <H1>Workout complete</H1>
          <Body>{total} exercises · {total * SETS} sets. Nice work.</Body>
        </View>
        <Button label="Back home" onPress={() => router.replace('/(tabs)')} />
      </Screen>
    );
  }

  const base = exerciseFor(todaysWorkout.exerciseIds[i], profile.hasMachines);
  const alt = alternateOf(base);
  const ex = swapped[i] && alt ? alt : base;

  const finishSet = () => {
    if (set < SETS) { setSet(set + 1); setRest(REST); }
    else { setI(i + 1); setSet(1); setRest(0); }
  };

  return (
    <Screen>
      <Dots count={total} index={i} />
      <Body>Exercise {i + 1} of {total} · Set {set} of {SETS}</Body>
      <H1>{ex.name}</H1>
      {ex.images[0] && <Image source={{ uri: imageUrl(ex.images[0]) }} resizeMode="cover" style={{ width: '100%', aspectRatio: 1.4, borderRadius: 16, backgroundColor: c.card }} />}
      <Card>
        {ex.how.slice(0, 3).map((h, k) => <Text key={k} style={{ color: c.fg, lineHeight: 22 }}>{k + 1}. {h}</Text>)}
      </Card>
      {alt && (
        <Button
          variant="ghost"
          label={ex.kind === 'machine' ? 'Swap: no-machine alternate' : 'Swap: gym version'}
          onPress={() => setSwapped({ ...swapped, [i]: !swapped[i] })}
        />
      )}
      {rest > 0 ? (
        <Card><Text style={{ color: c.acc, fontSize: 28, fontWeight: '800', textAlign: 'center' }}>Rest {rest}s</Text></Card>
      ) : null}
      <Button label={rest > 0 ? 'Skip rest' : set === SETS ? 'Finish exercise' : 'Set done'} onPress={rest > 0 ? () => setRest(0) : finishSet} />
      <Button label="End workout" variant="ghost" onPress={() => router.back()} />
    </Screen>
  );
}
