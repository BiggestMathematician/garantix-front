# Garantix Front

Le coffre de vos garanties. Une ligne par achat, sa garantie résumée en une phrase : « Expire bientôt, jusqu'au 9 déc. 2026, plus que 5 jours ». Un clic ouvre l'achat et sa Rosette, une jauge guilloché qui s'éteint à mesure que la garantie passe.

**App en ligne** : https://biggestmathematician.github.io/garantix-front/

**Storybook en ligne** : https://biggestmathematician.github.io/garantix-front/storybook/

Projet d'évaluation front-end (décembre 2026). Refonte, sans backend, du front de [Garantix](https://github.com/BiggestMathematician/garantix), une app Next.js + Prisma de portefeuille de garanties.

## Ce que fait l'app
| Exigence | Où |
|---|---|
| EX-01 Voir la liste | `/coffre` : une ligne cliquable par achat ; tri par échéance, nom, date d'achat ou prix, gardé dans l'adresse |
| EX-02 Filtrer | Recherche (produit, marque, catégorie, vendeur) et combobox de statut combinables ; « 3 achats sur 16 » annoncé aux lecteurs d'écran ; filtres gardés dans l'adresse |
| EX-03 Voir le détail | `/achats/:slug` : Rosette, jours restants, fiche ; titre et description par page |
| EX-04 Garder ses favoris | « Épingler » sur chaque ligne et sur le détail ; les épinglés remontent en tête et ont leur page, `/epingles` |
| EX-05 Proposer un élément | `/tracer` : formulaire validé de façon accessible, l'achat reste après rechargement |
| EX-06 S'adapter à l'écran | De 320 à 1440 px, Flexbox et Grid |
| EX-07 Être en ligne | GitHub Pages, à chaque push sur `main` |
| EX-08 Modifier un achat | « Modifier » sur le détail, même formulaire prérempli ; le JSON n'est jamais réécrit |
| EX-10 Entrer dans son coffre | Landing `/`, connexion et inscription simulées (ADR-007) ; un coffre par compte |
| EX-09 Régler l'affichage | Page Paramètres : thème, contraste renforcé (option, la charte reste l'affichage par défaut), raccourcis clavier |

Les achats sont fictifs (`src/data/achats.json`). Les achats ajoutés, les modifications et les épingles restent dans le `localStorage` du navigateur, rangés par compte.

## Comptes de démonstration
La landing (`/`) mène à la connexion et à l'inscription, simulées dans le navigateur (ADR-007) : le coffre demande d'être connecté. Les comptes viennent de `src/data/utilisateurs.json`, mot de passe `garantix` pour les trois.

| Email | Coffre |
|---|---|
| `camille@garantix.demo` | les 16 achats |
| `yanis@garantix.demo` | 5 achats (téléphone, ordinateur, mobilité, outillage) |
| `lea@garantix.demo` | 4 achats (électroménager, maison) |

Un compte créé à l'inscription démarre avec un coffre vide. Ce n'est pas une sécurité : les mots de passe sont en clair, c'est une démo front.

## Lancer le projet
Node 22 ou plus (`nvm use` lit `.nvmrc`).

```bash
npm install
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Types, build client, build serveur puis pré-rendu des pages dans `dist/` (ADR-003) |
| `npm test` | Tests Vitest du domaine et des services |
| `npm run lint` | oxlint, puis Stylelint qui refuse les valeurs CSS en dur |
| `npm run storybook` | Design system documenté, thème clair et sombre |

## Architecture
```
src/
  domain/      règles pures : types, échéance et statut, tri, lecture validée, formats
  data/        achats.json
  services/    AchatRepository (pattern Repository) et ses sources
  components/  design system, chaque composant avec sa story
  pages/       pages de l'app
  styles/      tokens.css (primitives puis sémantiques), base.css
```

- **React + TypeScript strict avec Vite** : justifié dans l'ADR-001 de [`docs/TRD.md`](docs/TRD.md).
- **Repository** : `CoffreRepository` réunit le catalogue JSON, ses modifications locales et les achats ajoutés ; les pages lisent et écrivent sans savoir où vivent les données.
- **Observer** : `SujetPersistant` (classe abstraite) synchronise un état entre composants et onglets ; `EpinglesStore` et `PreferencesStore` en héritent (Template Method).
- **Le statut n'est jamais stocké** : il est calculé avec la date du jour, passée en paramètre (testable).
- **Données validées à la lecture** (`src/domain/lecture.ts`) : aucun cast sur le JSON ni sur le `localStorage`.

## Accessibilité
- Tout se fait au clavier : lien d'évitement, focus visible, titre de page annoncé aux lecteurs d'écran après chaque navigation.
- Raccourcis : `/` recherche, `n` tracer, `c` coffre, `e` épingler, `m` modifier, `?` aide. Désactivables dans les Paramètres.
- La charte graphique est l'affichage par défaut ; le contraste renforcé (AAA) s'active dans les Paramètres (ADR-006).

## SEO et GEO
- Chaque page est pré-rendue en HTML au build : titre, description, lien canonique, Open Graph et contenu lisibles sans JavaScript, par les moteurs comme par les crawlers d'IA.
- Données structurées JSON-LD : `Product` avec `Offer` et `WarrantyPromise` sur chaque achat, `ItemList` sur le coffre.
- `sitemap.xml` et `robots.txt` générés au build.

## Audits
Lighthouse 100 sur les quatre catégories, sur chaque page mesurée ; EcoIndex A partout (landing 92, connexion 95, coffre 84, fiche 90). Base UI chargé à la demande et lignes allégées : −20 % de poids sur le coffre. Détail, RGAA et données structurées : [`docs/AUDITS.md`](docs/AUDITS.md).

## Design
Direction « le Registre » : palette et polices de la direction « Ligne de couverture » de [l'atelier de direction artistique](docs/design/atelier.html), liste sobre, Rosette de Garantix sur le détail. Palette cyanotype, polices auto-hébergées (Bricolage Grotesque, Atkinson Hyperlegible, Chivo Mono). Détail des tokens et contrastes : [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Code réutilisé
De mon projet Garantix : la règle de calcul de l'échéance et du statut (`src/domain/garantie.ts`, réécrite en français avec ses tests), le seuil de 30 jours et la géométrie guilloché de la Rosette (`src/components/Rosette/geometrie.ts`). Le titre de la landing et le parcours connexion / inscription suivent ceux de Garantix, réécrits avec ce design system.

## Crédits
Icônes de statut : tracés de [Lucide](https://lucide.dev) (licence ISC), intégrés en SVG dans `StatusBadge` sans dépendance. Combobox du statut : structure du combobox de [shadcn/ui](https://ui.shadcn.com/docs/components/base/combobox), sur la primitive [Base UI](https://base-ui.com) (licence MIT).

## Documentation
[`AGENTS.md`](AGENTS.md) · [`docs/PRD.md`](docs/PRD.md) · [`docs/TRD.md`](docs/TRD.md) · [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) · [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md) · [`docs/AUDITS.md`](docs/AUDITS.md) · skill [`composant-ds`](.claude/skills/composant-ds/SKILL.md)
