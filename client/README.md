# O'Kanban (variante Mistral) — Client

Application web monopage (SPA) consommant l'[API O'Kanban variante Mistral](../api/README.md).

Cette variante ajoute un composant **AIPlayground** qui permet de tester les
trois fonctionnalités Mistral AI directement depuis l'interface.

## Stack technique

- **Svelte 5** — framework de composants (runes : `$state`, `$props`)
- **Vite** — serveur de développement et build
- **Tailwind CSS** + **DaisyUI** — mise en forme
- **`@lucide/svelte`** — icônes
- **`svelte-dnd-action`** — glisser-déposer des cartes
- **`svelte-exmarkdown`** — rendu Markdown des réponses Mistral
- **`@zerodevx/svelte-toast`** — notifications

## Architecture

```
client/
├── index.html
├── vite.config.js
├── svelte.config.js
└── src/
    ├── main.js
    ├── App.svelte
    ├── app.css
    ├── md.css                              Styles pour le rendu Markdown Mistral
    ├── assets/                             Logo et ressources
    └── lib/
        ├── api.js                          Configuration de base de l'API
        ├── components/
        │   ├── AIPlayground.svelte         Interface Mistral (chat / correction / traduction)
        │   ├── Card.svelte                 Une carte
        │   ├── List.svelte                 Une colonne
        │   ├── Navbar.svelte               Barre de navigation
        │   └── modals/
        │       ├── ModalConfirm.svelte
        │       └── ModalForm.svelte
        ├── services/                       Couche d'accès à l'API
        │   ├── auth.service.js
        │   ├── card.service.js
        │   └── list.service.js
        ├── store/                          État Svelte 5 (.svelte.js)
        │   ├── auth.svelte.js
        │   └── form.svelte.js
        └── utils/
            └── modal.js
```

> Les fichiers `auth.svelte.js` et `form.svelte.js` utilisent les **runes Svelte 5**
> pour gérer l'état réactif (`$state`).

## Variables d'environnement

```bash
cp .env.example .env
```

```
VITE_API_URL=http://localhost:3000
```

> L'API doit être démarrée au préalable (voir [`api/README.md`](../api/README.md)).

## Installation et lancement

```bash
npm install
npm run dev         # → http://localhost:5173
npm run build       # build de production (dossier dist/)
npm run preview     # prévisualisation du build
npm run lint        # vérification ESLint
```

## Composant AIPlayground

Le composant
[`lib/components/AIPlayground.svelte`](./src/lib/components/AIPlayground.svelte)
permet à un administrateur de tester les trois fonctionnalités Mistral
directement depuis l'interface :

- choisir un mode (chat libre / correction orthographique / traduction)
- saisir un texte
- envoyer la requête au backend
- voir la réponse de Mistral rendue en Markdown

## Auteur

Nathalie Leduc — formation CDA, O'clock.
