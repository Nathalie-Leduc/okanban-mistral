# O'Kanban (variante Mistral) — API

API REST du projet O'Kanban (variante intégration Mistral AI), développée avec
Node.js, Express 5 et Sequelize sur une base PostgreSQL.

## Architecture

```
api/
├── app.js               Point d'entrée (Express, middlewares globaux, routes)
├── routes/              Routes REST (auth, list, card, tag, mistral)
├── controllers/         Logique métier
│   └── mistral.controller.js   Intégration Mistral AI (3 fonctions)
├── middlewares/         auth, common (errorHandler), card, list, tag
├── models/              Modèles Sequelize + associations (incluant role)
├── migrations/          Scripts d'initialisation (createTables, seedTables)
└── utils/               Utilitaires partagés
```

## Sécurité

- Authentification JWT — middleware `authenticate`
- Contrôle d'accès admin — middleware `isAdmin`
- Hachage Argon2 des mots de passe
- Validation Joi
- Body sanitizer anti-XSS (`express-xss-sanitizer`)
- CORS restreint à `http://localhost:5173`

## Variables d'environnement

```bash
cp .env.example .env
```

```
PORT=3000
PG_URL=postgres://okanban:okanban@localhost:5432/okanban
JWT_SECRET=votre-secret-fort

# Mistral AI (clé personnelle, voir https://console.mistral.ai/)
MISTRAL_API_KEY=...
MISTRAL_BASE_URL=https://api.mistral.ai/v1
MISTRAL_MODEL=mistral-large-latest
```

## Installation et lancement

```bash
npm install
npm run db:create     # crée les tables
npm run db:seed       # insère les données de test
npm run dev           # démarre l'API en mode développement (nodemon)
```

## Scripts npm

| Script | Description |
|--------|-------------|
| `npm run dev` | Mode développement (`nodemon --ignore client app.js`) |
| `npm run db:create` | Crée les tables PostgreSQL |
| `npm run db:seed` | Insère le jeu de données |
| `npm run db:reset` | Recrée + ré-injecte |

## Routes principales

### Authentification (publique)

| Méthode | Route | Description |
|---------|-------|-------------|
| `POST` | `/auth/signup` | Inscription |
| `POST` | `/auth/login` | Connexion (retourne un JWT) |

### Ressources (authentifié requis)

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` / `POST` / `PATCH` / `DELETE` | `/lists`, `/lists/:id` | CRUD listes |
| `GET` / `POST` / `PATCH` / `DELETE` | `/cards`, `/cards/:id` | CRUD cartes |
| `POST` / `DELETE` | `/cards/:cardId/tags/:tagId` | Associer / dissocier un tag |

### Mistral AI

| Méthode | Route | Accès | Description |
|---------|-------|-------|-------------|
| `POST` | `/mistral/prompt` | Authentifié | Question libre à Mistral |
| `POST` | `/mistral/spellcheck` | **Admin** | Correction orthographique |
| `POST` | `/mistral/translate` | **Admin** | Traduction |

Voir [`controllers/mistral.controller.js`](./controllers/mistral.controller.js)
pour le détail des prompts et de la gestion d'erreurs (code HTTP `502 Bad Gateway`
si l'API externe échoue).

## Auteur

Nathalie Leduc — formation CDA, O'clock.
