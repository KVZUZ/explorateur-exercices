import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { localStore } from "./store.js";
import { chargerExerciseDB } from "./datasources/exercisedb.js";
import { chargerWger } from "./datasources/wger.js";

// Définit ce qui est possible (le contrat)
const typeDefs = `#graphql
  type Query {
    ping: String
  }
`;

// Définit ce qui se passe (l'implémentation)
const resolvers = {
  Query: {
    ping: () => "pong",
  },
};

async function main() {
  console.log("Chargement des exercices...");
  const [exerciseDB, wger] = await Promise.all([
    chargerExerciseDB(),
    chargerWger(),
  ]);
  localStore.exercices = [...exerciseDB, ...wger];
  console.log(`Total: ${localStore.exercices.length} exercices`);

  const server = new ApolloServer({ typeDefs, resolvers });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`Le serveur est prêt ${url}`);
}

main();
