# TRD — Garantix Front

## Stack
| Rôle | Choix |
|---|---|
| Build et dev | Vite |
| Langage | TypeScript, `strict: true`, `noUncheckedIndexedAccess: true` |
| UI | React 19 |
| Routing | React Router (mode déclaratif), `basename` = `base` de Vite ; `404.html` copié au build pour les liens profonds sur Pages |
| Styles | CSS Modules + custom properties (`src/styles/tokens.css`) |
| Composants headless | Base UI (`@base-ui/react`) pour le combobox du statut ; voir ADR-005 |
| Documentation composants | Storybook 10 (React + Vite), addons a11y, docs et MCP |
| Tests | Vitest (domaine et stores) |
| Qualité | oxlint (fourni par le gabarit Vite, plugins react et jsx-a11y), Stylelint (interdit les valeurs en dur hors tokens) |
| Hébergement | GitHub Pages, construit par GitHub Actions |
| Node | ≥ 22 LTS (Vite et Storybook récents exigent ≥ 20.19) |

## Architecture
```
src/
  domain/       règles pures : types, calcul d'échéance et de statut, validation
  data/         achats.json (catalogue) et utilisateurs.json (comptes de démonstration)
  services/     accès aux données : repositories, stores des épingles, des préférences et de la session
  hooks/        useEpingles, usePreferences, useSession : abonnent un composant à un store
  components/   composants du design system, chacun avec sa story
  pages/        Accueil, Connexion et Inscription, Coffre, Mes épingles, Détail, Tracer, Modifier, Paramètres, Introuvable
  styles/       tokens.css, base.css
```
Sens des dépendances : `pages → components → services → domain`. Le domaine ne dépend de rien.

## Types du domaine
```ts
type StatutGarantie = "COUVERT" | "EXPIRE_BIENTOT" | "EXPIRE";

interface Achat {
  slug: string;
  produit: string;
  marque: string;
  categorie: string;          // texte libre
  vendeur: string | null;
  prixCentimes: number | null;
  dateAchat: string;          // ISO AAAA-MM-JJ
  dureeGarantieAns: number;
  description: string;
  origine: "catalogue" | "utilisateur";
}

interface EtatGarantie {
  statut: StatutGarantie;
  echeance: string;
  joursRestants: number;      // négatif si expirée
  ratio: number;              // part de garantie restante, 0 à 1
}
```
Le statut n'est jamais stocké : il est calculé avec la date du jour passée en paramètre (testable, et juste quel que soit le jour de la démo).

## Design patterns

### Repository — `AchatRepository`
**Problème** : un achat affiché peut venir de trois endroits : le JSON en lecture seule (EX-01), une modification locale d'un achat du JSON (EX-08) ou un achat ajouté (EX-05). Les pages ne doivent pas savoir d'où il vient, ni où l'écrire.
**Solution** : deux interfaces, `AchatRepository { lister(); trouver(slug) }` et `AchatRepositoryModifiable` qui ajoute `ajouter(donnees)` et `modifier(slug, donnees)`. `CatalogueJson` lit le JSON ; deux `StockageLocal` tiennent chacun une liste validée dans le `localStorage` ; `CoffreRepository` les réunit : il applique les modifications par-dessus le catalogue, ajoute les achats de l'utilisateur, et choisit où écrire selon l'origine de l'achat. Le slug ne change jamais, pour que l'adresse partagée d'un achat reste valable. Le Coffre ne reçoit que l'interface de lecture, Tracer et Modifier l'interface d'écriture. Changer de source (une vraie API un jour) ne touche que cette couche.
**Comptes** : `ComptesRepository` suit le même pattern pour les comptes : ceux de `utilisateurs.json`, plus ceux créés à l'inscription et gardés dans le `localStorage` (ADR-007).

### Observer — `SujetPersistant`, `EpinglesStore`, `PreferencesStore`, `SessionStore`
**Problème** : le résumé du coffre, les lignes et la page détail affichent les épingles (EX-04), et toute l'app suit les préférences (EX-09) ; ils doivent rester synchronisés sans se passer l'état de composant en composant, y compris entre deux onglets.
**Solution** : une classe `EpinglesStore` (le sujet) avec `subscribe(abonne)`, `getSnapshot()` et `basculer(slug)`. Elle persiste dans le `localStorage` et notifie ses abonnés ; elle écoute l'événement `storage` pour les autres onglets. L'instantané est un `ReadonlySet` remplacé à chaque changement : React compare les références pour savoir s'il doit redessiner. Les composants s'y abonnent par les hooks `useEpingles` et `usePreferences`, qui appellent `useSyncExternalStore`, l'API prévue pour les stores externes.
**Factorisation** : abonnés, persistance et synchronisation entre onglets vivent dans la classe abstraite `SujetPersistant<Etat>`. `EpinglesStore`, `PreferencesStore` et `SessionStore` en héritent et ne disent que comment valider et écrire leur état (`depuisJson`, `versJson`) : pattern Template Method. Le refactoring est passé sans changer un seul test des épingles.

## Filtres dans l'adresse
`?q=` (recherche), `?statut=` et `?tri=` (absent pour l'échéance, le tri par défaut) : lus et écrits par `domain/filtres.ts`, avec `useSearchParams` de React Router en mode `replace` (taper ne remplit pas l'historique). Un statut inconnu dans l'adresse est ignoré, jamais crû sur parole.

## Clés localStorage
| Clé | Contenu |
|---|---|
| `garantix:session` | email du compte connecté, ou `null` (ADR-007) |
| `garantix:comptes` | comptes créés à l'inscription : `{ email, motDePasse, achats: [] }` |
| `garantix:<email>:epingles` | `string[]` de slugs épinglés par ce compte (EX-04) |
| `garantix:<email>:achats` | `Achat[]` ajoutés par ce compte (EX-05) |
| `garantix:<email>:modifications` | `Achat[]` du catalogue modifiés par ce compte, même slug (EX-08) |
| `garantix:preferences` | `{ theme, contrasteRenforce, raccourcis }` (EX-09) ; lu aussi par un script en tête de `index.html`, avant l'affichage, pour éviter un flash de la mauvaise palette |

Toute lecture est validée (JSON invalide ou forme inattendue → valeur vide), jamais un `as` aveugle. Si le navigateur refuse l'écriture (navigation privée, quota), l'achat reste en mémoire jusqu'au rechargement : l'app ne plante pas.

## ADR

### ADR-001 — React plutôt que vanilla ou Vue
- **Contexte** : l'app a des états partagés (filtres, épingles, formulaire) et une dizaine de composants à documenter dans Storybook. Garantix a déjà un front React (jauge Rosette, géométrie guilloché, calcul de garantie).
- **Décision** : React 19 avec TypeScript.
- **Raisons** : réutiliser mon propre code existant (cité dans le README) ; rendu déclaratif qui évite la synchronisation DOM à la main ; `useSyncExternalStore` pour brancher le pattern Observer proprement ; Storybook a son support le plus mûr pour React ; React 19 rend `<title>` et `<meta>` depuis les composants (EX-03).
- **Conséquences** : ~60 ko gzip de runtime, compensés par le pré-rendu (ADR-003). Vanilla aurait été plus léger mais m'aurait fait réécrire routing, rendu et état ; Vue n'aurait rien permis de réutiliser.

### ADR-002 — CSS Modules et tokens en custom properties, pas de framework CSS
- **Décision** : un fichier `tokens.css` (primitives puis sémantiques), des CSS Modules par composant.
- **Raisons** : « aucune valeur en dur » vérifiable par Stylelint ; le mode sombre consiste à redéfinir les tokens sémantiques ; zéro dépendance de style, CSS généré minimal.

### ADR-003 — Pré-rendu statique des pages au build
- **Contexte** : GitHub Pages ne sert que des fichiers statiques. Une SPA pure renvoie une page vide aux robots qui n'exécutent pas JavaScript (une partie des moteurs et la plupart des crawlers d'IA, donc SEO et GEO), et une erreur 404 sur un lien profond `/achats/:slug`.
- **Décision** : `npm run build` enchaîne trois étapes. (1) Build client Vite. (2) Build serveur de `src/entry-server.tsx`, qui rend une adresse avec `renderToString` et `StaticRouter`. (3) `scripts/prerendre.ts` écrit `index.html`, `tracer.html` et `achats/<slug>.html` (GitHub Pages sert `/achats/pixel-9` sans barre finale), puis `404.html`, `sitemap.xml` et `robots.txt`. React 19 écrit d'abord les balises de tête : le script les déplace dans `<head>`, marquées `data-prerendu`.
- **Pas d'hydratation** : le client utilise `createRoot`, qui remplace le HTML pré-rendu. Les jours restants dépendent de la date du jour ; le HTML du build serait faux le lendemain et l'hydratation échouerait. Au démarrage, `main.tsx` retire les balises `data-prerendu` pour que React reste seul maître de la tête (sinon `document.title` garderait l'ancien titre).
- **Repli** : `404.html` (gabarit vide) sert les adresses inconnues du build, comme les achats ajoutés par l'utilisateur ; l'app s'y rend dans le navigateur.
- **Conséquences** : chaque page a son titre, sa description, son lien canonique, son Open Graph et son JSON-LD dans le HTML, lisibles sans JavaScript. Les jours restants du HTML sont ceux du jour du build ; un rebuild planifié pourrait les rafraîchir (non mis en place).

### ADR-004 — Données importées au build, pas récupérées à l'exécution
- **Décision** : `achats.json` est importé par le module, donc inclus dans le bundle.
- **Raisons** : zéro requête réseau supplémentaire (éco-conception), pas d'état de chargement ni d'erreur réseau à gérer. Viable pour 12 à 20 éléments.

### ADR-005 — Combobox du statut sur Base UI, sans Tailwind
- **Contexte** : le filtre de statut devait reprendre le combobox de shadcn/ui (version « base »). shadcn n'est pas une bibliothèque : il copie dans le projet un composant écrit en Tailwind, branché sur la primitive `Combobox` de Base UI.
- **Décision** : installer seulement Base UI et écrire `StatusCombobox` avec la même structure que shadcn (Input, Clear, Trigger, Popup, List, Item, ItemIndicator, Empty), habillé avec nos tokens et un CSS Module.
- **Raisons** : on garde le comportement et l'accessibilité de shadcn (rôle `combobox`, liste filtrée à la saisie, flèches, Entrée, Échap, `aria-expanded`) sans introduire Tailwind, qui contredirait ADR-002 et la règle « aucune valeur en dur ».
- **Conséquences** : Base UI pèse 45 Ko gzip. Depuis le lot 8, il est chargé à la demande (`StatusComboboxDiffere`, import dynamique au focus ou au clic) : le JavaScript initial est revenu à 93 Ko gzip. Mesures dans `AUDITS.md`.

### ADR-006 — Accessibilité des couleurs en option, clavier et lecteurs d'écran obligatoires
- **Contexte** : la charte (palette cyanotype) doit rester l'affichage par défaut, sans règle de couleur imposée qui la dénaturerait.
- **Décision** : le contraste renforcé (textes au-dessus de 7:1, niveau AAA) est une option de la page Paramètres, posée par `data-contraste="renforce"` sur `<html>` ; seuls les tokens sémantiques changent. Le clavier, les lecteurs d'écran et le responsive restent obligatoires, sans option.
- **Raisons** : le RGAA (critère 3.2) admet un mécanisme qui affiche un contraste conforme ; le lien Paramètres est dans l'en-tête de chaque page. La charte actuelle dépasse déjà 4.5:1 sur tous ses textes, l'option va au-delà.
- **Conséquences** : un script de quelques lignes en tête de `index.html` applique les préférences avant l'affichage.

### ADR-007 — Connexion et inscription simulées dans le navigateur
- **Contexte** : l'app d'origine a une landing, une connexion et une inscription. Ici, pas de backend : la démo doit pourtant montrer des coffres différents selon le compte.
- **Décision** : `utilisateurs.json` décrit trois comptes de démonstration et les slugs de leurs achats. L'inscription ajoute un compte au coffre vide dans le `localStorage` ; la session est l'email du compte, gardé par `SessionStore`. Achats, modifications et épingles sont rangés sous l'email. Le coffre, les épingles, le détail, Tracer et Modifier renvoient vers `/connexion?retour=…` sans session ; le retour n'accepte qu'un chemin interne.
- **Raisons** : le parcours de l'app d'origine est rejouable sans serveur, et chaque compte a ses données. Au pré-rendu, la session est inconnue (`useSession` rend `undefined`) : les pages gardent leur contenu et leur JSON-LD pour les robots (ADR-003).
- **Conséquences** : ce n'est pas une sécurité. Les mots de passe sont en clair dans le JSON et le `localStorage`, et le HTML pré-rendu reste lisible sans compte. Une vraie API remplacerait `ComptesRepository` et `SessionStore` sans toucher aux pages.

## Déploiement
`vite.config.ts` : `base: '/garantix-front/'`. Workflow `.github/workflows/deploy.yml` (guide officiel Vite) déclenché sur `main`. Source Pages : GitHub Actions.
