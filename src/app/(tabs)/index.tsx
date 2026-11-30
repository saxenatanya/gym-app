import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Body, Button, Card, Chip, H1, H2, Screen } from '@/components/ui';
import { PROGRAMS, exerciseFor, todaysWorkout } from '@/data/content';
import { useProfile } from '@/state/profile';
import { useTheme } from '@/theme/useTheme';

export default function Home() {
  const c = useTheme();
  const { profile } = useProfile();
  const programs = PROGRAMS.filter((p) => p.level === profile.level && (p.track === 'unisex' || p.track === profile.track || profile.track === 'unisex'));
  return (
    <Screen>
      <Body>Good to see you</Body>
      <H1>Today's workout</H1>
      <Card>
        <Text style={{ color: c.fg, fontSize: 20, fontWeight: '800' }}>{todaysWorkout.title}</Text>
        <Body>{todaysWorkout.minutes} min · {profile.hasMachines ? 'Machines' : 'No machines'}</Body>
        <View style={{ gap: 6, marginVertical: 8 }}>
          {todaysWorkout.exerciseIds.map((id) => {
            const ex = exerciseFor(id, profile.hasMachines);
            return <Text key={id} style={{ color: c.fg }}>• {ex.name}</Text>;
          })}
        </View>
        <Button label="Start workout" onPress={() => router.push('/workout')} />
      </Card>
      <H2>Programs for you</H2>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Chip label={profile.level} selected />
        <Chip label={profile.track === 'unisex' ? 'all tracks' : profile.track} selected />
      </View>
      {(programs.length ? programs : PROGRAMS).map((p) => (
        <Card key={p.id}>
          <Text style={{ color: c.fg, fontSize: 17, fontWeight: '700' }}>{p.name}</Text>
          <Body>{p.blurb}</Body>
          <Text style={{ color: c.icon, fontSize: 13, fontWeight: '600' }}>{p.weeks} weeks · {p.days.length} days a week</Text>
        </Card>
      ))}
    </Screen>
  );
}
