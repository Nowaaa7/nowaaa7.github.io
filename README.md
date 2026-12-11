# Noa Jodry — Portfolio Réseaux & Cybersécurité

Portfolio professionnel personnel construit avec **React 19**, **Vite 8** et **Three.js**, présentant mon profil en **BUT Réseaux & Télécommunications**, ma stack technique et mes 4 réalisations majeures (infrastructures, réseaux, automatisation & cybersécurité).

## Aperçu des fonctionnalités

- **Hero plein écran WebGL (`ColorBends`)** : shader GLSL interactif bleu cobalt profond sur fond `#06070a`.
- **Navigation Liquid Glass** : barre de navigation flottante avec pilule active glissante translucide (`backdrop-filter`) et détection automatique de section au scroll.
- **Mode bilingue instantané (`FR / EN`)** : bascule complète sans rechargement (navigation, bio, stack, fiches projets, pied de page et lien CV FR/EN).
- **Fiches projets détaillées** : aperçus vectoriels SVG propres, transition Bayer `PixelDitherWave` au clic et lecture complète par projet.

## Installation & développement local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement automatique (GitHub Pages)

Chaque `git push` sur la branche `main` déclenche le workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) qui exécute `npm ci`, compile le dossier `dist/` via `npm run build` et déploie automatiquement le site sur **GitHub Pages**.

Dans les paramètres du dépôt GitHub (`Settings → Pages`), sélectionne **Source: GitHub Actions**.

## Palette visuelle

| Rôle | Couleur |
| --- | --- |
| Fond principal | `#06070a` |
| Bleu cobalt principal | `#3b82f6` / `#1d4ed8` |
| Surface nuit | `#0f172a` |
| Réseaux & Sécurité | `#38bdf8` |
| Systèmes & Cloud | `#10b981` |
| Dev & Automatisation | `#f59e0b` |
