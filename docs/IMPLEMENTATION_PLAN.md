# Plan d'implémentation — Garantix Front

Ordre guidé par la priorité du sujet : liste, détail et mise en ligne d'abord ; filtres et bonus en dernier. Un lot = une conversation avec l'agent, un plan validé, des petits commits.

## Definition of Done (chaque lot)
- [ ] `npm run build`, `npm run lint` et `npm run test` passent.
- [ ] Aucun `any` non justifié, aucune valeur CSS en dur.
- [ ] Composant nouveau ou modifié → story à jour.
- [ ] Parcours du lot fait au clavier seul (Tab, Maj+Tab, Entrée, Espace, Échap).
- [ ] Vérifié à 320 px et à 1440 px, sans défilement horizontal.
- [ ] Commits qui citent l'exigence servie.
- [ ] Docs mises à jour si une décision a changé.

## Lots

| Lot | Contenu | Exigences | Date |
|---|---|---|---|
| 0 ✅ | Vite + React + TS strict, oxlint, Stylelint, `tokens.css`, Storybook qui démarre, `Button` et `StatusBadge` avec stories, `achats.json` (16 achats) et types, domaine garantie porté de Garantix avec tests | — | 27/11 |
| 1 ✅ | Page Coffre : `PurchaseRow` (une ligne cliquable par achat), `EmptyState`, en-tête et pied de page ; workflow GitHub Pages, adresse dans le README. La frise essayée d'abord a été retirée (trop chargée) | EX-01, EX-07 | 27/11 si possible, sinon 04/12 |
| 2 ✅ | Routing, page Détail avec la `Rosette`, page Introuvable, titre et description par page | EX-03 | 04/12 |
| 3 ✅ | Passe responsive et accessibilité : `nav`, annonce du titre après navigation, raccourcis clavier désactivables, page Paramètres (thème, contraste renforcé en option) | EX-06, EX-09 | 04/12 |
| 4 ✅ | `AchatRepository` (pattern Repository), `Field`, formulaire « Tracer une garantie » avec validation accessible, réutilisé pour « Modifier » sur le détail | EX-05, EX-08 | 04/12 |
| 5 ✅ | `EpinglesStore` (pattern Observer), `PinToggle` (« Épingler »), compteur dans l'en-tête, épinglés en tête de liste | EX-04 | 04/12 |
| 6 ✅ | `FilterBar` : recherche (produit, marque, catégorie, vendeur) + `StatusCombobox` (Base UI, ADR-005), compteur `aria-live` | EX-02 | 04/12 |
| 7 ✅ | Pré-rendu statique des routes, JSON-LD `Product` / `Offer` / `WarrantyPromise` et `ItemList`, canonical, Open Graph, `404.html`, `sitemap.xml`, `robots.txt` | SEO, GEO | 04/12 |
| 8 ✅ | Audits : EcoIndex avant et après, RGAA du parcours « trouver un achat → l'épingler → enregistrer un achat », Lighthouse, validation Schema.org ; corrections | Audits | 04/12 → 11/12 |
| 9 ✅ | Bonus : page Mes épingles, tri (échéance, nom, date d'achat, prix) gardé dans l'adresse ; le mode sombre était livré au lot 3 | Bonus | 04/12 |
| 10 ✅ | Landing, connexion et inscription simulées (ADR-007), alignées sur l'app d'origine : `utilisateurs.json`, `ComptesRepository`, `SessionStore`, un coffre par compte, coffre déplacé à `/coffre` | Bonus | 04/12 |
| — | Support de soutenance, gel du code | — | 11/12, 12h30 |

## Si je prends du retard
Couper dans cet ordre : lot 9, puis lot 6 réduit à deux filtres, puis lot 7 réduit au JSON-LD rendu côté client. Ne jamais couper le lot 8 : `docs/AUDITS.md`, même incomplet, compte dans la grille.

## Journal de l'agent
Ce que l'agent a raté et la règle ajoutée en réponse (sert à la soutenance, partie 5).

| Date | Ce qui a raté | Règle ajoutée |
|---|---|---|
| 27/11 | `storybook init` a ajouté Playwright, Chromatic et des stories d'exemple, impossibles à justifier ligne par ligne | Aucune dépendance sans ligne dans le TRD (AGENTS.md) |
| 04/12 | Le token `--hatch` utilisait `var(--tone)`, inexistant sur `:root` : hachures invisibles | Un token de `:root` ne référence jamais une variable posée plus bas ; passer par `currentcolor` (AGENTS.md) |
| 04/12 | La frise ajoutait des graduations d'années et des barres : rendu jugé surchargé à la relecture | Aucun trait ni graduation qui ne porte pas d'information (DESIGN_SYSTEM, principe 1) ; montrer un rendu avant d'empiler les composants |
| 04/12 | Une erreur oxlint (hook dans une story) est passée inaperçue : la vérification filtrait la sortie sur « warning » et non sur le code de sortie | Juger le lint sur son code de sortie, jamais en filtrant le texte |
| 04/12 | L'agent a ajouté un rebuild planifié quotidien au workflow sans le demander ; refusé par le garde-fou | Aucune automatisation planifiée (cron) sans accord explicite |
| 04/12 | Les raccourcis étaient bloqués quand le focus était sur une case à cocher ou un radio (tout `INPUT` ignoré) ; vu en testant au clavier | Tester chaque raccourci au vrai clavier, sur chaque type de contrôle |
| 04/12 | Le préchargement de Base UI au survol remplaçait l'aperçu juste avant le clic : le clic se perdait et la liste ne s'ouvrait pas | Charger au focus ou au clic seulement, mémoriser la demande d'ouverture ; tester chaque chemin (clavier, souris, lien partagé) |
| 04/12 | `new Date()` appelé pendant le rendu, signalé par oxlint (fonction impure) | Date du jour lue une fois hors composant et passée en prop |
| 04/12 | Un compte neuf voyait « 0 achats, dont 0 encore couverts » ; vu en testant l'inscription | Tester chaque page avec un coffre vide et avec un seul achat (accords) |
| 04/12 | La connexion naviguait vers la page de retour pendant que la route redirigeait vers le coffre : deux navigations en concurrence | Une seule source de redirection : la page de connexion redirige elle-même une fois la session ouverte |
