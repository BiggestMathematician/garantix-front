# Garantix Front

Le coffre de vos garanties, en une frise. Chaque achat est une barre du jour d'achat à l'échéance ; une aiguille « aujourd'hui » traverse tout le coffre : ce qu'elle touche est encore couvert.

**App en ligne** : https://biggestmathematician.github.io/garantix-front/

Projet d'évaluation front-end (décembre 2026). Refonte, sans backend, du front de [Garantix](https://github.com/BiggestMathematician/garantix), une app Next.js + Prisma de portefeuille de garanties.

## Ce que fait l'app
| Exigence | Où |
|---|---|
| EX-01 Voir la liste | Page d'accueil : la frise de couverture des achats |
| EX-02 Filtrer | Lot 6 |
| EX-03 Voir le détail | Lot 2 |
| EX-04 Garder ses favoris | Lot 5 (« Épingler ») |
| EX-05 Proposer un élément | Lot 4 (« Tracer une garantie ») |
| EX-06 S'adapter à l'écran | De 320 à 1440 px, container queries |
| EX-07 Être en ligne | GitHub Pages, à chaque push sur `main` |

Les achats sont fictifs (`src/data/achats.json`). Les épingles et les achats ajoutés restent dans le `localStorage` du navigateur.

## Lancer le projet
Node 22 ou plus (`nvm use` lit `.nvmrc`).

```bash
npm install
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Vérification des types puis build dans `dist/` |
| `npm test` | Tests Vitest du domaine et des services |
| `npm run lint` | oxlint, puis Stylelint qui refuse les valeurs CSS en dur |
| `npm run storybook` | Design system documenté, thème clair et sombre |

## Architecture
```
src/
  domain/      règles pures : types, échéance et statut, échelle de la frise, formats
  data/        achats.json
  services/    AchatRepository (pattern Repository) et ses sources
  components/  design system, chaque composant avec sa story
  pages/       pages de l'app
  styles/      tokens.css (primitives puis sémantiques), base.css
```

- **React + TypeScript strict avec Vite** : justifié dans l'ADR-001 de [`docs/TRD.md`](docs/TRD.md).
- **Repository** : les pages lisent les achats via l'interface `AchatRepository`, sans savoir s'ils viennent du JSON ou du `localStorage`.
- **Observer** (lot 5) : `SuivisStore` synchronise les épingles entre l'en-tête, la frise et le détail.
- **Le statut n'est jamais stocké** : il est calculé avec la date du jour, passée en paramètre (testable).
- **Données validées à la lecture** (`src/domain/lecture.ts`) : aucun cast sur le JSON ni sur le `localStorage`.

## Design
Direction « Ligne de couverture », choisie parmi trois dans [l'atelier de direction artistique](docs/design/atelier.html). Palette cyanotype, polices auto-hébergées (Bricolage Grotesque, Atkinson Hyperlegible, Chivo Mono). Détail des tokens et contrastes : [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Code réutilisé
De mon projet Garantix : la règle de calcul de l'échéance et du statut (`src/domain/garantie.ts`, réécrite en français avec ses tests) et le seuil de 30 jours.

## Documentation
[`AGENTS.md`](AGENTS.md) · [`docs/PRD.md`](docs/PRD.md) · [`docs/TRD.md`](docs/TRD.md) · [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) · [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) · [`docs/AUDITS.md`](docs/AUDITS.md) · skill [`composant-ds`](.claude/skills/composant-ds/SKILL.md)
