<div align="center">
  <img src="./images/logos.png" alt="Déclinaisons du logo Kilomz" width="760" />

  <h1>Kilomz</h1>

  <p>
    Le carnet d'entretien automobile numérique, pensé pour le mobile.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111715" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript strict" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  </p>
</div>

---

## À propos

Kilomz est une application web de gestion et de suivi de l'entretien
automobile. Son objectif est de permettre aux automobilistes de centraliser
les informations de leurs véhicules, leurs interventions, leurs documents et
leurs prochaines échéances dans une expérience simple et adaptée au mobile.

> [!NOTE]
> Le projet est actuellement dans sa phase d'initialisation. Le dépôt contient
> le socle technique de l'application ; les fonctionnalités métier seront
> ajoutées progressivement.

## Stack technique

| Outil        | Rôle                        |
| ------------ | --------------------------- |
| React        | Construction de l'interface |
| TypeScript   | Typage strict du code       |
| Vite         | Développement et build      |
| Tailwind CSS | Styles utilitaires          |
| ESLint       | Analyse statique du code    |
| Prettier     | Formatage automatique       |

Le projet est préparé pour évoluer vers une **Progressive Web App** et pourra,
à terme, être porté vers une application native avec Capacitor.

## Démarrage rapide

### Prérequis

- Node.js 22.12 ou version ultérieure
- npm 10 ou version ultérieure

### Installation

```bash
git clone https://github.com/mrtEdouard/Kilomz.git
cd Kilomz
npm install
npm run dev
```

L'application est ensuite accessible à l'adresse indiquée par Vite,
généralement `http://localhost:5173`.

## Commandes disponibles

| Commande               | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Démarre le serveur de développement                |
| `npm run build`        | Vérifie les types et génère le build de production |
| `npm run preview`      | Prévisualise le build de production                |
| `npm run typecheck`    | Vérifie les types TypeScript                       |
| `npm run lint`         | Analyse le code avec ESLint                        |
| `npm run format`       | Formate les fichiers avec Prettier                 |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers    |

## Structure actuelle

```text
Kilomz/
├── images/              # Ressources graphiques du projet
├── src/
│   ├── components/      # Logo animé et écran d'ouverture
│   ├── lib/             # Authentification locale du prototype
│   ├── pages/           # Connexion, inscription et accueil
│   ├── App.tsx          # Orchestration de l'application
│   ├── index.css        # Point d'entrée Tailwind CSS
│   └── main.tsx         # Point d'entrée React
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Vision du projet

Kilomz a vocation à réunir progressivement :

- le suivi des entretiens et des réparations ;
- les rappels liés aux dates et au kilométrage ;
- la gestion des factures et documents automobiles ;
- l'historique des dépenses et des interventions ;
- la lecture de données véhicule via un adaptateur OBD-II Bluetooth Low Energy ;
- un fonctionnement partiel hors connexion.

---

<div align="center">
  <sub>Projet conçu et développé par <a href="https://github.com/mrtEdouard">Édouard Mouret</a>.</sub>
</div>
