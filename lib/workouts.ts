export type Workout = {
  id: number;
  name: string;
  image: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: string;
  duration: number;
  caloriesBurned: number;
  sets: number;
  reps: string;
  rating: number;
  description: string;
  instructions: string[];
};

const endpoints = [
  "https://api.abcz.workers.dev/api/fitlog",
  "https://api.api-store.workers.dev/api/fitlog",
];

export async function getWorkouts(): Promise<Workout[]> {
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) continue;
      const data: unknown = await response.json();
      if (Array.isArray(data) && data.length && data.every(
        (item) => typeof item.id === "number" && typeof item.name === "string" && Array.isArray(item.muscleGroups)
      )) return data as Workout[];
    } catch {
      // Try the alternative endpoint when the primary is unavailable.
    }
  }
  throw new Error("Unable to load the workout library.");
}
