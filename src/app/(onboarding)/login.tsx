import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Body, Button, H1, Screen } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { useTheme } from '@/theme/useTheme';

export default function Login() {
  const c = useTheme();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const full = `+91${phone.replace(/\D/g, '')}`;
  const validPhone = phone.replace(/\D/g, '').length === 10;

  const sendCode = async () => {
    setBusy(true); setError('');
    const { error: e } = await supabase.auth.signInWithOtp({ phone: full });
    setBusy(false);
    if (e) setError(e.message); else setSent(true);
  };
  const verify = async () => {
    setBusy(true); setError('');
    const { error: e } = await supabase.auth.verifyOtp({ phone: full, token: code, type: 'sms' });
    setBusy(false);
    if (e) setError(e.message); else router.replace('/trial');
  };

  const input = { backgroundColor: c.card, borderColor: c.line, borderWidth: 1, borderRadius: 14, padding: 14, color: c.fg, fontSize: 18 } as const;

  return (
    <Screen scroll={false}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 14 }}>
        <H1>{sent ? 'Enter the code' : 'Create your account'}</H1>
        <Body>{sent ? `We sent a 6-digit code to ${full}.` : 'Sign in with your phone number. No password needed.'}</Body>
        {!sent ? (
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Text style={{ color: c.fg, fontSize: 18 }}>+91</Text>
            <TextInput style={[input, { flex: 1 }]} keyboardType="number-pad" maxLength={10} value={phone} onChangeText={setPhone} placeholder="10-digit mobile number" placeholderTextColor={c.mut} />
          </View>
        ) : (
          <TextInput style={input} keyboardType="number-pad" maxLength={6} value={code} onChangeText={setCode} placeholder="000000" placeholderTextColor={c.mut} />
        )}
        {error ? <Text style={{ color: '#E5484D' }}>{error}</Text> : null}
      </View>
      <Button
        label={sent ? 'Verify and continue' : 'Send code'}
        disabled={busy || (sent ? code.length < 6 : !validPhone)}
        onPress={sent ? verify : sendCode}
      />
      {sent && <Button label="Change number" variant="ghost" onPress={() => { setSent(false); setCode(''); }} />}
    </Screen>
  );
}
