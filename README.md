# Explorateur d'exercices

## Contexte

Aucune base de données d'exercices publique n'est vraiment optimisée pour 
l'hypertrophie. Ce projet agrège deux sources (ExerciseDB et Wger), normalise 
leurs structures, et expose le tout via une API GraphQL unifiée — 
ce qui permet de comparer et filtrer les exercices des deux sources depuis 
une seule interface.

## Stack

**Backend**
- Apollo Server 4 + TypeScript
- Données chargées en mémoire au démarrage (pas de base de données)

**Frontend**
- React 19 + Vite
- Apollo Client 4

## Lancer le projet

\```bash
# Backend
cd server && npm install && npm run dev

# Frontend (dans un autre terminal)
cd client && npm install && npm run dev
\```

- API GraphQL : http://localhost:4000
- Frontend : http://localhost:5173

## Fonctionnalités

- Browsing paginé de 2000+ exercices
- Filtres combinables par source, muscle, catégorie, équipement
- Normalisation des noms de muscles et d'équipement entre les deux sources
- Apollo Sandbox disponible sur http://localhost:4000 pour explorer le schéma
