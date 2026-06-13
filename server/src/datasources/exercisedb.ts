import axios from "axios";
import type { Exercice } from "./types.ts";

const URL =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json";

type ExerciseDBRaw = {
  id: string;
  name: string;
  category: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  equipment: string;
  instructions: string[];
  images: string[];
};

function normalize(raw: ExerciseDBRaw): Exercice {
  return {
    id: `edb_${raw.id}`,
    name: raw.name,
    source: "EXERCISE_DB",
    category: raw.category ?? null,
    primaryMuscles: raw.primaryMuscles,
    secondaryMuscles: raw.secondaryMuscles,
    equipment: raw.equipment ? [raw.equipment] : [],
    description: raw.instructions.join(" ") || null,
    imageUrl: raw.images[0]
      ? `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${raw.images[0]}`
      : null,
  };
}

export async function chargerExerciseDB(): Promise<Exercice[]> {
  console.log("Chargement des exercices...");
  const response = await axios.get<ExerciseDBRaw[]>(URL);
  const exercises = response.data.map(normalize);
  console.log(`ExerciseDB chargé: ${exercises.length} exercices`);
  return exercises;
}
