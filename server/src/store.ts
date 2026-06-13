// Sauvegarde locale des exercices
import type { Exercice } from "./datasources/types.js";

type LocalStore = {
  exercices: Exercice[];
};

export const localStore: LocalStore = {
  exercices: [],
};
