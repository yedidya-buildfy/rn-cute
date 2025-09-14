# PRD — Fitness Journey Tracker (React Native + Firebase)

## 1) Scope
A simple mobile app to log workouts. Data is **per user**. Structure:  
**Set → Exercise → Workout → Program**.  
Each **Exercise** stores **primaryMuscle** and **secondaryMuscle**.

---

## 2) Tech Stack
- **App:** React Native (TypeScript)  
- **Auth & DB:** Firebase (Auth + Firestore)  
- **Storage (optional later):** Firebase Storage  
- **State:** React Query or Zustand  

---

## 3) Core Features

### A. User
- Sign up/login (Email/Google/Apple via Firebase Auth)  
- Minimal profile:  
  - `displayName`  
  - `unit` (`kg` / `lb`)  
  - `height`  
  - `weight` (optional)  

### B. Workout Tracking
- **Set:** `weight`, `reps`, `restSec`, `rpe?`  
- **Exercise:** `name`, `primaryMuscle`, `secondaryMuscle`, `notes?`, `sets[]`  
- **Workout:** `date`, `title`, `exercises[]`, `durationSec?`  
- **Program:** named collection of **workouts** (template user can run)  
- **History:** list previous workouts (by date)  
- Quick actions: duplicate set, add set, complete workout  

---

## 4) Data Model (Firestore)

**Collections & documents (multi-tenant under user):**
```
/users/{userId}
/users/{userId}/programs/{programId}
/users/{userId}/workouts/{workoutId}
/users/{userId}/workouts/{workoutId}/exercises/{exerciseId}
```

**Types**
```ts
// /users/{userId}
UserProfile {
  displayName: string
  unit: "kg" | "lb"
  height?: number         // cm
  weight?: number         // kg
  createdAt: Timestamp
}

// /users/{userId}/workouts/{workoutId}
Workout {
  title: string           // e.g., "Push Day"
  date: Timestamp
  durationSec?: number
}

// /users/{userId}/workouts/{workoutId}/exercises/{exerciseId}
Exercise {
  name: string            // "Bench Press"
  primaryMuscle: Muscle
  secondaryMuscle?: Muscle
  notes?: string
  order: number
  sets: SetItem[]
}

type SetItem = {
  weight: number
  reps: number
  restSec: number
  rpe?: number
}

type Muscle =
  | "Chest" | "Back" | "Lats" | "Shoulders" | "Triceps" | "Biceps"
  | "Forearms" | "Quads" | "Hamstrings" | "Glutes" | "Calves"
  | "Core" | "Lower Back" | "Traps" | "Adductors" | "Abductors"
```

**(Optional template)**
```ts
// /users/{userId}/programs/{programId}
Program {
  name: string            // "PPL 3x"
  weeks?: number
  workouts: ProgramWorkoutTemplate[]
}

type ProgramWorkoutTemplate = {
  title: string
  exercises: {
    name: string
    primaryMuscle: Muscle
    secondaryMuscle?: Muscle
    targetSets: number
    targetReps?: string   // "3x8-10"
  }[]
}
```

---

## 5) Key Screens (MVP)
1. **Auth & Onboarding** — pick unit; optional height/weight  
2. **Today / New Workout** — add exercises → add sets (weight/reps/rest)  
3. **Exercise Editor** — set name + primary/secondary muscle  
4. **History** — list workouts (date/title) → open read-only detail  

---

## 6) UX Requirements
- Log flow is **one-hand friendly**: big add buttons, numeric keypad  
- **Duplicate last set** action  
- Rest timer inline per exercise (simple countdown)  
- Minimal typing: recent exercises autocomplete  

---

## 7) Validation & Defaults
- Weight/reps must be positive numbers  
- Rest defaults to **90s**  
- `primaryMuscle` required; `secondaryMuscle` optional  
- Default workout title: `Workout - {YYYY-MM-DD}`  

---

## 8) Analytics & Success (MVP)
- Count of workouts/week per user  
- Avg sets/workout  
- Retention (7/30-day)  

---

## 9) Security & Rules (Firestore)
- Users can only read/write under `/users/{userId === auth.uid}`  
- Deny cross-user access  
- Validate numeric ranges on writes  

---

## 10) Deliverables (MVP)
- RN app with:  
  - Auth flow  
  - Create workout → add exercises (with muscles) → add/duplicate sets  
  - History list + workout detail  
- Firestore rules + seed muscle enum on client  
