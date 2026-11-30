import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radius, space } from '@/theme';
import { useTheme } from '@/theme/useTheme';

export function Screen({ children, scroll = true, pad = true }: { children: ReactNode; scroll?: boolean; pad?: boolean }) {
  const c = useTheme();
  const inner = { padding: pad ? space.lg : 0, gap: space.md };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }} edges={['top', 'left', 'right']}>
      {scroll ? <ScrollView contentContainerStyle={[inner, { paddingBottom: space.xl * 2 }]}>{children}</ScrollView> : <View style={[{ flex: 1 }, inner]}>{children}</View>}
    </SafeAreaView>
  );
}

export function H1({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={{ color: c.fg, fontSize: 30, fontWeight: '800', lineHeight: 36 }}>{children}</Text>;
}
export function H2({ children }: { children: ReactNode }) {
  const c = useTheme();
  return <Text style={{ color: c.fg, fontSize: 18, fontWeight: '700' }}>{children}</Text>;
}
export function Body({ children, muted = true }: { children: ReactNode; muted?: boolean }) {
  const c = useTheme();
  return <Text style={{ color: muted ? c.mut : c.fg, fontSize: 15, lineHeight: 22 }}>{children}</Text>;
}

export function Button({ label, onPress, variant = 'primary', disabled }: { label: string; onPress: () => void; variant?: 'primary' | 'ghost'; disabled?: boolean }) {
  const c = useTheme();
  const primary = variant === 'primary';
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        { backgroundColor: primary ? c.acc : 'transparent', borderColor: primary ? c.acc : c.line, opacity: disabled ? 0.4 : pressed ? 0.75 : 1 },
      ]}
    >
      <Text style={{ color: primary ? c.on : c.fg, fontSize: 16, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, onPress, style }: { children: ReactNode; onPress?: () => void; style?: StyleProp<ViewStyle> }) {
  const c = useTheme();
  const base: ViewStyle = { backgroundColor: c.card, borderColor: c.line, borderWidth: 1, borderRadius: radius.card, padding: space.md, gap: space.xs };
  if (!onPress) return <View style={[base, style]}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [base, style, { opacity: pressed ? 0.8 : 1 }]}>
      {children}
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[s.chip, { backgroundColor: selected ? c.acc : c.card, borderColor: selected ? c.acc : c.line }]}
    >
      <Text style={{ color: selected ? c.on : c.fg, fontSize: 13, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}

export function Option({ title, subtitle, selected, onPress }: { title: string; subtitle?: string; selected: boolean; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[s.option, { backgroundColor: c.card, borderColor: selected ? c.acc : c.line, borderWidth: selected ? 2 : 1 }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: c.fg, fontSize: 16, fontWeight: '700' }}>{title}</Text>
        {subtitle ? <Text style={{ color: c.mut, fontSize: 13 }}>{subtitle}</Text> : null}
      </View>
      <Ionicons name={selected ? 'radio-button-on' : 'radio-button-off'} size={22} color={selected ? c.icon : c.mut} />
    </Pressable>
  );
}

export function Dots({ count, index }: { count: number; index: number }) {
  const c = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={{ height: 4, flex: 1, borderRadius: 2, backgroundColor: i <= index ? c.acc : c.line }} />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  btn: { borderRadius: radius.button, paddingVertical: 16, alignItems: 'center', borderWidth: 1 },
  chip: { borderRadius: radius.chip, paddingVertical: 8, paddingHorizontal: 14, borderWidth: 1 },
  option: { borderRadius: radius.card, padding: space.md, flexDirection: 'row', alignItems: 'center', gap: space.md },
});
