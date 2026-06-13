Structure du projet
Monorepo, deux packages distincts :
exercise-explorer/
├── server/          # Apollo Server + TypeScript
└── client/          # Vite + React + Apollo Client

Phase 1 — Backend
Étape 1 : Setup initial
bashmkdir exercise-explorer && cd exercise-explorer
mkdir server && cd server
npm init -y
Installation des dépendances :
bash# Runtime
npm install @apollo/server graphql axios

# Dev
npm install -D typescript @types/node ts-node-dev
npx tsc --init
tsconfig.json à configurer : target: ES2020, module: NodeNext, moduleResolution: NodeNext, strict: true, outDir: dist.

Étape 2 : Sources de données
Deux data sources en mémoire, chargées au démarrage du serveur :
ExerciseDB open source — fetch depuis https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json au boot.
Wger — fetch depuis leur REST API publique https://wger.de/api/v2/exercise/ (pas de clé requise).
Tu crées un fichier src/datasources/ avec un module par source. Chaque module expose une fonction load() qui retourne les données normalisées dans un type commun.

Étape 3 : Schéma GraphQL
C'est la partie la plus importante. Tu vas designer un type Exercise unifié qui absorbe les deux sources :
graphqltype Exercise {
  id: ID!
  name: String!
  source: DataSource!       # WGER | EXERCISE_DB
  category: String
  primaryMuscles: [String!]!
  secondaryMuscles: [String!]!
  equipment: [String]
  description: String
  imageUrl: String
}

enum DataSource {
  WGER
  EXERCISE_DB
}

type Query {
  exercises(
    source: DataSource
    muscle: String
    equipment: String
    limit: Int
    offset: Int
  ): [Exercise!]!

  exercise(id: ID!, source: DataSource!): Exercise

  muscles: [String!]!
  equipment: [String!]!
}
La pagination avec limit/offset va être importante vu le volume de données.

Étape 4 : Resolvers
Un fichier src/resolvers/ avec les resolvers qui appellent les data sources, filtrent en mémoire, et retournent les données shapées selon le schéma.
Structure :
src/
├── datasources/
│   ├── exercisedb.ts
│   └── wger.ts
├── resolvers/
│   └── index.ts
├── schema.ts
└── index.ts

Étape 5 : Vérification
Apollo Server expose automatiquement Apollo Sandbox sur http://localhost:4000. Tu testes toutes tes queries là avant de toucher au frontend.

Phase 2 — Frontend
Étape 6 : Setup Vite + React
bashcd ../client
npm create vite@latest . -- --template react-ts
npm install @apollo/client graphql

Étape 7 : Codegen
C'est la vraie leçon TypeScript + GraphQL — tes types React sont générés automatiquement depuis le schéma serveur.
bashnpm install -D @graphql-codegen/cli @graphql-codegen/client-preset
Tu configures codegen.ts pour pointer sur ton schéma local (http://localhost:4000), et il génère les types dans src/gql/. Chaque fois que tu modifies le schéma, tu relances npm run codegen et tout est à jour.

Étape 8 : UI de curation
Pages/composants à construire dans l'ordre :
ExerciseList — liste paginée avec filtres (source, muscle, equipment). Chaque card affiche nom, muscles primaires, source.
ExerciseDetail — vue complète d'un exercice : tous les champs, image si disponible, comparaison des données entre les deux sources si l'exercice existe dans les deux.
MuscleFilter — sidebar avec les muscles disponibles, cliquable pour filtrer.
Pas de lib de composants — CSS vanilla ou CSS modules. Le but c'est que tu voies les données, pas que l'UI soit impressionnante.

Ordre de développement recommandé
1. server/ setup + tsconfig
2. data sources (load + normalize)
3. schema GraphQL
4. resolvers + test dans Apollo Sandbox
5. client/ setup + Apollo Client config
6. codegen setup
7. ExerciseList avec query de base
8. Filtres
9. ExerciseDetail
