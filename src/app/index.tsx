import { Redirect } from 'expo-router';
import { useProfile } from '@/state/profile';

export default function Index() {
  const { profile, loaded } = useProfile();
  if (!loaded) return null;
  return <Redirect href={profile.onboarded ? '/(tabs)' : '/welcome'} />;
}
