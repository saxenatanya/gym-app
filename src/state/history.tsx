import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type WorkoutLog = { id: string; at: string; title: string; exercises: number; sets: number; minutes: number };

const KEY = 'forma.history.v1';
type Ctx = { logs: WorkoutLog[]; add: (l: Omit<WorkoutLog, 'id' | 'at'>) => void; streak: number; thisWeek: boolean[] };
const HistoryContext = createContext<Ctx | null>(null);

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => raw && setLogs(JSON.parse(raw))).catch(() => {});
  }, []);

  const add = useCallback((l: Omit<WorkoutLog, 'id' | 'at'>) => {
    setLogs((prev) => {
      const now = new Date();
      const next = [{ ...l, id: String(now.getTime()), at: now.toISOString() }, ...prev];
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => {
    const days = new Set(logs.map((l) => dayKey(new Date(l.at))));
    // Streak: consecutive days with a workout, counting back from today (or yesterday).
    let streak = 0;
    const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
    // This week, Monday first.
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const thisWeek = Array.from({ length: 7 }, (_, i) => {
      const x = new Date(monday);
      x.setDate(monday.getDate() + i);
      return days.has(dayKey(x));
    });
    return { logs, add, streak, thisWeek };
  }, [logs, add]);

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used inside HistoryProvider');
  return ctx;
}
