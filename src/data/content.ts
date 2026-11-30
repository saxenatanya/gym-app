import exercisesJson from './exercises.json';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Track = 'women' | 'men' | 'unisex';

export type Exercise = {
  id: string;
  name: string;
  muscle: string;
  gear: string;
  kind: 'machine' | 'none'; // machine = needs gym equipment, none = no machine needed
  level: Level;
  how: string[];
  images: string[];
  alternateId: string | null; // gym exercise -> its no-machine alternate (auto-picked, trainer review needed)
};

// Open dataset: free-exercise-db (Unlicense / public domain). Built by scripts/build-exercises.py.
export const EXERCISES: Exercise[] = exercisesJson as Exercise[];
const BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));

export const getExercise = (id: string) => BY_ID.get(id);
export const IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
export const imageUrl = (path: string) => IMAGE_BASE + path;

/** The no-machine version of an exercise, or the machine version it is the alternate of. */
export function alternateOf(ex: Exercise): Exercise | undefined {
  if (ex.alternateId) return BY_ID.get(ex.alternateId);
  return EXERCISES.find((e) => e.alternateId === ex.id);
}

export type Program = { id: string; name: string; weeks: number; level: Level; track: Track; blurb: string; days: string[] };

export const PROGRAMS: Program[] = [
  { id: 'p1', name: 'Foundations', weeks: 4, level: 'beginner', track: 'unisex', blurb: 'Learn the basics. 3 sessions a week, 30 minutes.', days: ['Full body A', 'Full body B', 'Full body C'] },
  { id: 'p2', name: 'Lower body strength', weeks: 6, level: 'beginner', track: 'women', blurb: 'Build legs and glutes with simple, safe moves.', days: ['Legs and glutes', 'Upper and core', 'Legs and glutes'] },
  { id: 'p3', name: 'Upper body build', weeks: 6, level: 'intermediate', track: 'men', blurb: 'Chest, back and shoulders, progressing weekly.', days: ['Push', 'Pull', 'Legs'] },
];

export const todaysWorkout = {
  title: 'Full body A',
  minutes: 30,
  exerciseIds: ['Leg_Press', 'Machine_Bench_Press', 'Wide-Grip_Lat_Pulldown', 'Plank'],
};

export function exerciseFor(id: string, hasMachines: boolean): Exercise {
  const ex = BY_ID.get(id)!;
  if (!hasMachines && ex.kind === 'machine' && ex.alternateId) return BY_ID.get(ex.alternateId) ?? ex;
  return ex;
}
