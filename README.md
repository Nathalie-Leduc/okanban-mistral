# O'Kanban — variante avec Mistral AI

Variante du projet O'Kanban intégrant l'**API Mistral AI** pour offrir trois
fonctionnalités d'intelligence artificielle au sein de l'application :

- **correction orthographique** des textes saisis (admin)
- **traduction** automatique (admin)
- **chat libre** avec l'IA (tous les utilisateurs authentifiés)

> Pour la version aboutie du projet O'Kanban (sécurité, Docker, tests),
> voir le dépôt principal [`okanban`](https://github.com/Nathalie-Leduc/okanban).

Réalisé dans le cadre de la formation **Concepteur Développeur d'Applications**
(O'clock, promo Francfort).

## Stack technique

**Back-end (`api/`)**

- Node.js + Express 5 — API REST
- Sequelize (ORM) + PostgreSQL
- Joi — validation des données
- JWT + Argon2 — authentification et hachage
- `express-xss-sanitizer` — protection anti-XSS
- `http-status-codes` — codes HTTP nommés
- **Mistral AI** — intégration via `fetch` vers l'API officielle

**Front-end (`client/`)**

- Svelte 5 + Vite
- Tailwind CSS + DaisyUI
- `@lucide/svelte` — icônes
- `svelte-dnd-action` — glisser-déposer des cartes
- `svelte-exmarkdown` — rendu Markdown des réponses de Mistral

## Architecture

```
okanban-mistral/
├── api/        API REST (Express + Sequelize + Mistral)
├── client/     SPA (Svelte 5 + Vite + AIPlayground)
└── docs/       mistral.tests.md (jeux de test manuels Mistral)
```

Voir les README dédiés : [`api/README.md`](./api/README.md) · [`client/README.md`](./client/README.md)

## Démarrage rapide

```bash
# 1. Backend
cd api
npm install
cp .env.example .env       # renseigner DB + MISTRAL_API_KEY
npm run db:create
npm run db:seed
npm run dev                # → http://localhost:3000

# 2. Frontend (autre terminal)
cd client
npm install
cp .env.example .env
npm run dev                # → http://localhost:5173
```

## Obtenir une clé Mistral AI

L'intégration Mistral nécessite une clé API. Créer un compte sur
[console.mistral.ai](https://console.mistral.ai/) et générer une clé, puis la
renseigner dans `api/.env` :

```
MISTRAL_API_KEY=votre-clé-ici
MISTRAL_BASE_URL=https://api.mistral.ai/v1
MISTRAL_MODEL=mistral-large-latest
```

> ⚠️ Cette clé est **secrète** : ne jamais la commiter. Le `.gitignore` à la
> racine exclut déjà tous les fichiers `.env`.

## Fonctionnalités Mistral

| Endpoint | Méthode | Accès | Description |
|----------|---------|-------|-------------|
| `/mistral/prompt` | POST | Authentifié | Pose une question libre à Mistral |
| `/mistral/spellcheck` | POST | Admin | Corrige orthographe / grammaire / accords |
| `/mistral/translate` | POST | Admin | Traduit un texte vers une langue cible |

Côté client, ces appels sont pilotés depuis le composant
[`client/src/lib/components/AIPlayground.svelte`](./client/src/lib/components/AIPlayground.svelte).

## Tests manuels

Le fichier [`docs/mistral.tests.md`](./docs/mistral.tests.md) contient des
exemples de requêtes prêtes à exécuter (avec un client REST type Postman ou
l'extension REST Client de VS Code) pour valider les trois endpoints Mistral.

## Auteur

Nathalie Leduc — formation CDA, O'clock.
