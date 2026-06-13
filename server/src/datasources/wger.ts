import axios from "axios";
import type { AxiosResponse } from "axios";
import type { Exercice } from "./types.js";

const BASE_URL = "https://wger.de/api/v2/exerciseinfo/";

type WgerMuscle = {
  id: number;
  name: string;
  name_en: string;
};

type WgerTranslation = {
  id: number;
  name: string;
  description: string;
  language: number;
};

type WgerImage = {
  id: number;
  image: string;
  is_main: boolean;
};

type WgerExerciseInfo = {
  id: number;
  category: { id: number; name: string } | null;
  muscles: WgerMuscle[];
  muscles_secondary: WgerMuscle[];
  equipment: { id: number; name: string }[];
  translations: WgerTranslation[];
  images: WgerImage[];
};

type WgerResponse = {
  count: number;
  next: string | null;
  results: WgerExerciseInfo[];
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim();
}

function muscleName(m: WgerMuscle): string {
  return m.name_en?.trim() || m.name;
}

function normalize(raw: WgerExerciseInfo): Exercice | null {
  const translation = raw.translations.find((t) => t.language === 2);
  if (!translation?.name?.trim()) return null;

  const mainImage = raw.images.find((i) => i.is_main) ?? raw.images[0];

  return {
    id: `wger_${raw.id}`,
    name: translation.name,
    source: "WGER",
    category: raw.category?.name ?? null,
    primaryMuscles: raw.muscles.map(muscleName),
    secondaryMuscles: raw.muscles_secondary.map(muscleName),
    equipment: raw.equipment.map((e) => e.name),
    description: translation.description
      ? stripHtml(translation.description)
      : null,
    imageUrl: mainImage ? `https://wger.de${mainImage.image}` : null,
  };
}

export async function chargerWger(): Promise<Exercice[]> {
  console.log("Chargement Wger...");
  const allExercises: Exercice[] = [];
  let url: string | null = `${BASE_URL}?format=json&language=2&limit=100`;
  let page = 1;

  while (url) {
    console.log(`  Wger page ${page}...`);
    const response: AxiosResponse<WgerResponse> =
      await axios.get<WgerResponse>(url);

    for (const raw of response.data.results) {
      const exercise = normalize(raw);
      if (exercise) allExercises.push(exercise);
    }

    url = response.data.next;
    page++;
  }

  console.log(`Wger chargé: ${allExercises.length} exercices`);
  return allExercises;
}
