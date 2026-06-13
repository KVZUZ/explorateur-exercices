// Type unifié pour les deux datasources

export type DataSource = "EXERCISE_DB" | "WGER";

export type Exercice = {
  id: string;
  name: string;
  source: DataSource;
  category: string | null;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  equipment: string[];
  description: string | null;
  imageUrl: string | null;
};
