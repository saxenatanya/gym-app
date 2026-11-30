import { router } from 'expo-router';
import { Body, Button, Card, H1, H2, Option, Screen } from '@/components/ui';
import { useProfile } from '@/state/profile';

export default function Profile() {
  const { profile, update, reset } = useProfile();
  return (
    <Screen>
      <H1>Profile</H1>
      <Card>
        <H2>Your setup</H2>
        <Body>Track: {profile.track} · Level: {profile.level}</Body>
        <Body>Goal: {profile.goal}</Body>
      </Card>
      <H2>Equipment</H2>
      <Option title="Gym with machines" selected={profile.hasMachines} onPress={() => update({ hasMachines: true })} />
      <Option title="Home, no machines" selected={!profile.hasMachines} onPress={() => update({ hasMachines: false })} />
      <Button label="Redo onboarding" variant="ghost" onPress={() => { reset(); router.replace('/welcome'); }} />
    </Screen>
  );
}
