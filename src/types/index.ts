import { Timestamp } from 'firebase/firestore';

export type Muscle =
  | 'Chest' | 'Back' | 'Lats' | 'Shoulders' | 'Triceps' | 'Biceps'
  | 'Forearms' | 'Quads' | 'Hamstrings' | 'Glutes' | 'Calves'
  | 'Core' | 'Lower Back' | 'Traps' | 'Adductors' | 'Abductors';

export interface SetItem {
  weight: number;
  reps: number;
  restSec: number;
  rpe?: number;
}

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: Muscle;
  secondaryMuscle?: Muscle;
  notes?: string;
  order: number;
  sets: SetItem[];
}

export interface Workout {
  id: string;
  title: string;
  date: Timestamp;
  durationSec?: number;
  exercises: Exercise[];
}

export interface UserProfile {
  displayName: string;
  unit: 'kg' | 'lb';
  height?: number;
  weight?: number;
  createdAt: Timestamp;
}