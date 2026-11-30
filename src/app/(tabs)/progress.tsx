import { Text, View } from 'react-native';
import { Body, Card, H1, H2, Screen } from '@/components/ui';
import { useHistory } from '@/state/history';
import { useTheme } from '@/theme/useTheme';

export default function Progress() {
  const c = useTheme();
  const { logs, streak, thisWeek } = useHistory();
  const stat = (n: number, label: string) => (
    <Card style={{ flex: 1 }}>
      <Text style={{ color: c.acc, fontSize: 28, fontWeight: '800' }}>{n}</Text>
      <Body>{label}</Body>
    </Card>
  );
  return (
    <Screen>
      <H1>Progress</H1>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {stat(logs.length, 'workouts')}
        {stat(streak, 'day streak')}
        {stat(logs.reduce((a, l) => a + l.sets, 0), 'sets done')}
      </View>
      <Card>
        <H2>This week</H2>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <View key={i} style={{ alignItems: 'center', gap: 6 }}>
              <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: thisWeek[i] ? c.acc : c.line }} />
              <Text style={{ color: c.mut, fontSize: 12 }}>{d}</Text>
            </View>
          ))}
        </View>
      </Card>
      <H2>History</H2>
      {logs.length === 0 && <Body>No workouts yet. Finish one from the Home tab and it shows up here.</Body>}
      {logs.slice(0, 20).map((l) => (
        <Card key={l.id}>
          <Text style={{ color: c.fg, fontWeight: '700' }}>{l.title}</Text>
          <Body>{new Date(l.at).toLocaleDateString()} · {l.exercises} exercises · {l.sets} sets · {l.minutes} min</Body>
        </Card>
      ))}
    </Screen>
  );
}
