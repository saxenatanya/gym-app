import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Card, Chip, H1 } from '@/components/ui';
import { EXERCISES } from '@/data/content';
import { useProfile } from '@/state/profile';
import { space } from '@/theme';
import { useTheme } from '@/theme/useTheme';

const MUSCLES = ['All', 'chest', 'lats', 'shoulders', 'biceps', 'triceps', 'quadriceps', 'hamstrings', 'glutes', 'abdominals'];

export default function Library() {
  const c = useTheme();
  const { profile, update } = useProfile();
  const [muscle, setMuscle] = useState('All');
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return EXERCISES.filter(
      (e) =>
        (profile.hasMachines || e.kind === 'none') &&
        (muscle === 'All' || e.muscle === muscle) &&
        (!t || e.name.toLowerCase().includes(t)),
    );
  }, [profile.hasMachines, muscle, q]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }} edges={['top', 'left', 'right']}>
      <FlatList
        data={list}
        keyExtractor={(e) => e.id}
        contentContainerStyle={{ padding: space.lg, gap: space.sm, paddingBottom: 48 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: space.md, marginBottom: space.sm }}>
            <H1>Library</H1>
            <TextInput
              value={q}
              onChangeText={setQ}
              placeholder="Search exercises"
              placeholderTextColor={c.mut}
              style={{ backgroundColor: c.card, borderColor: c.line, borderWidth: 1, borderRadius: 14, padding: 14, color: c.fg, fontSize: 16 }}
            />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Chip label="With machines" selected={profile.hasMachines} onPress={() => update({ hasMachines: true })} />
              <Chip label="No machine" selected={!profile.hasMachines} onPress={() => update({ hasMachines: false })} />
            </View>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              {MUSCLES.map((m) => <Chip key={m} label={m} selected={m === muscle} onPress={() => setMuscle(m)} />)}
            </View>
            <Body>{list.length} exercises</Body>
          </View>
        }
        renderItem={({ item: e }) => (
          <Card onPress={() => router.push(`/exercise/${e.id}`)}>
            <Text style={{ color: c.fg, fontSize: 16, fontWeight: '700' }}>{e.name}</Text>
            <Body>{e.muscle} · {e.kind === 'machine' ? e.gear : 'no machine'} · {e.level}</Body>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
