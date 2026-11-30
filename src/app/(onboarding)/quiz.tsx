import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Body, Button, Dots, H1, Option, Screen } from '@/components/ui';
import type { Level, Track } from '@/data/content';
import { supabaseConfigured } from '@/lib/supabase';
import { useProfile } from '@/state/profile';

const STEPS = ['track', 'level', 'goal', 'equipment'] as const;

export default function Quiz() {
  const { profile, update } = useProfile();
  const [step, setStep] = useState(0);
  const key = STEPS[step];

  const next = () => (step < STEPS.length - 1 ? setStep(step + 1) : router.push(supabaseConfigured ? '/login' : '/trial'));
  const back = () => (step > 0 ? setStep(step - 1) : router.back());

  return (
    <Screen scroll={false}>
      <Dots count={STEPS.length} index={step} />
      <View style={{ flex: 1, gap: 12, paddingTop: 12 }}>
        {key === 'track' && (
          <>
            <H1>Choose your track</H1>
            <Body>Programs are designed around your goals and body.</Body>
            {([['women', "Women's track"], ['men', "Men's track"], ['unisex', 'No preference']] as [Track, string][]).map(([v, t]) => (
              <Option key={v} title={t} selected={profile.track === v} onPress={() => update({ track: v })} />
            ))}
          </>
        )}
        {key === 'level' && (
          <>
            <H1>Your experience</H1>
            <Body>You can change this any time.</Body>
            {([['beginner', 'Beginner', 'New or returning after a break'], ['intermediate', 'Intermediate', 'Training regularly'], ['advanced', 'Advanced', 'Years of consistent training']] as [Level, string, string][]).map(([v, t, sub]) => (
              <Option key={v} title={t} subtitle={sub} selected={profile.level === v} onPress={() => update({ level: v })} />
            ))}
          </>
        )}
        {key === 'goal' && (
          <>
            <H1>Main goal</H1>
            <Body>We use this to pick your first program.</Body>
            {['Get stronger', 'Lose fat', 'Build muscle', 'Stay active'].map((g) => (
              <Option key={g} title={g} selected={profile.goal === g} onPress={() => update({ goal: g })} />
            ))}
          </>
        )}
        {key === 'equipment' && (
          <>
            <H1>Where will you train?</H1>
            <Body>Every machine exercise has a no-machine alternate.</Body>
            <Option title="Gym with machines" selected={profile.hasMachines} onPress={() => update({ hasMachines: true })} />
            <Option title="Home, no machines" subtitle="Bodyweight and simple alternates" selected={!profile.hasMachines} onPress={() => update({ hasMachines: false })} />
          </>
        )}
      </View>
      <View style={{ gap: 8 }}>
        <Button label={step === STEPS.length - 1 ? 'See my plan' : 'Continue'} onPress={next} />
        <Button label="Back" variant="ghost" onPress={back} />
      </View>
    </Screen>
  );
}
