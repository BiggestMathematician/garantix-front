# Audits — Garantix Front

Avant / après le 4 décembre 2026 sur le Coffre (alors à `/`, aujourd'hui `/coffre`) et le Détail (`/achats/pixel-9`) ; version finale mesurée le 11 décembre, en ligne. Données brutes : [`audits/mesures-2026-12-04.json`](audits/mesures-2026-12-04.json) et [`audits/mesures-2026-12-11.json`](audits/mesures-2026-12-11.json).

## Conditions de mesure
- **Outil** : [lighthouse-plugin-ecoindex](https://github.com/cnumr/lighthouse-plugin-ecoindex) 7.4.2 du collectif Green IT, qui lance Lighthouse 13.4.1 et calcule l'EcoIndex dans la même passe.
- **Navigateur** : Chrome local, profil vierge, cache vide, une page par mesure.
- **Serveur** : avant / après, build de production servi par `vite preview`. Version finale : l'adresse publique pour les pages ouvertes à tous ; pour le coffre et la fiche, qui demandent une session, le même build servi en local avec le compte de démo (voir plus bas).
- **Avant** : commit `a7ed70d`, reconstruit à part dans un worktree. **Après** : les deux optimisations ci-dessous.
- **Reproduire** : `npm run build && npx vite preview --port 4174`, puis `npx lighthouse-plugin-ecoindex@7.4.2 collect -u http://localhost:4174/garantix-front/ -o html`.

## Éco-conception — EcoIndex

| Page | Avant | Après | Écart |
|---|---|---|---|
| Coffre | **83 / A** · 306 éléments · 6 requêtes · 225 Ko · 1,34 g CO₂e · 2,01 cl | **84 / A** · 273 éléments · 6 requêtes · 181 Ko · 1,31 g CO₂e · 1,97 cl | DOM −11 %, poids −20 %, JS −31 % |
| Détail | **90 / A** · 97 éléments · 7 requêtes · 247 Ko · 1,20 g CO₂e · 1,80 cl | **90 / A** · 97 éléments · 7 requêtes · 204 Ko · 1,20 g CO₂e · 1,80 cl | poids −17 %, JS −31 % |

Poids transférés, JavaScript compris (avant 135 Ko, après 93 Ko compressés). La note EcoIndex bouge peu : les pages étaient déjà légères, et sa formule pondère surtout le nombre d'éléments du DOM ; la baisse du poids réel, elle, est nette.

### Deux optimisations mesurées
1. **Charger Base UI à la demande.** Composition du JavaScript du coffre avant : React DOM 68 Ko, Base UI 45 Ko, React Router 14 Ko, code de l'app 14 Ko (gzip). Base UI ne sert qu'au combobox de statut. Un aperçu identique (`StatusComboboxDiffere`) s'affiche d'abord ; Base UI n'est téléchargé qu'au focus, au clic ou au toucher sur ce champ. **Impact** : −42 Ko transférés sur chaque page, soit −20 % sur le coffre et −17 % sur le détail, qui ne filtre rien et ne le charge plus jamais. Le comportement ne change pas : le focus et l'ouverture demandée par le clic sont rendus au vrai combobox.
2. **Ligne du coffre en grille nommée.** Le titre, le sous-titre et le statut sont placés par `grid-template-areas` au lieu de deux conteneurs `div` imbriqués. **Impact** : 2 éléments de moins par ligne, 306 → 273 éléments sur le coffre (−11 %). C'est le critère qui pèse le plus dans la formule EcoIndex (coefficient 3 sur 6), et il grandit avec le coffre. Le rendu est identique de 320 à 1440 px.

### Choix de conception, dès le départ
- **Polices auto-hébergées, sous-ensemble latin** : 3 fichiers chargés sur le coffre (75 Ko), aucune requête vers un service tiers.
- **Aucune image** : la Rosette et les icônes sont du SVG calculé ou inline.
- **Données importées au build et pages pré-rendues** (ADR-003, ADR-004) : aucune requête de données à l'exécution, contenu lisible sans JavaScript.

## Version finale — 11 décembre
Après les lots 9 et 10 (tri, Mes épingles, landing, connexion et inscription), et un favicon SVG inline qui supprime la requête 404 vers `/favicon.ico`.

| Page | Où | EcoIndex | Éléments | Requêtes | Poids | Lighthouse (perf · a11y · BP · SEO) |
|---|---|---|---|---|---|---|
| Landing `/` | en ligne | **92 / A** | 63 | 7 | 202 Ko | 100 · 100 · 100 · 100 |
| Connexion | en ligne | **95 / A** | 56 | 1 | 2 Ko | 100 · 100 · 100 · 100 |
| Inscription | en ligne | **95 / A** | 57 | 1 | 2 Ko | 100 · 100 · 100 · 100 |
| Coffre `/coffre` | local, connecté | **84 / A** | 279 | 6 | 180 Ko | 100 · 100 · 100 · 100 |
| Détail `/achats/pixel-9` | local, connecté | **90 / A** | 96 | 7 | 202 Ko | 100 · 100 · 100 · 100 |

- Connexion et inscription sont mesurées dans la foulée de la landing, comme un vrai parcours : JS, CSS et polices sont déjà en cache, il ne reste que la page.
- Le coffre gagne 6 éléments sur la mesure du 04/12 (273 → 279) : le sélecteur de tri et ses quatre options. La note ne bouge pas.
- `collect` vide le `localStorage` entre deux pages, donc la session. Les pages protégées sont mesurées par [`audits/mesurer-connecte.mjs`](audits/mesurer-connecte.mjs) : même configuration Lighthouse que `collect`, session de démo posée une fois, cache HTTP vidé avant chaque page.

## Accessibilité — audit RGAA
Parcours : se connecter → trouver un achat (filtres, tri) → ouvrir le détail → l'épingler → tracer une nouvelle garantie.

| Critère | Constat | Statut | Correction |
|---|---|---|---|
| 3.2 Contraste | Charte : tous les textes au-dessus de 4.5:1. Mécanisme « Contraste renforcé » (7:1) dans les Paramètres, lien dans l'en-tête | Conforme | ADR-006 |
| 3.1 Information par la couleur | Statut porté par un texte et une icône de forme différente | Conforme | — |
| 7.1 Composants scriptés | Combobox Base UI (`role="combobox"`, `aria-expanded`, liste filtrée), interrupteurs `role="switch"`, épingles `aria-pressed` | Conforme | — |
| 7.3 Contrôlable au clavier | Tous les contrôles atteints et activés au clavier ; le statut s'efface en vidant le champ | Conforme | — |
| 7.5 Messages de statut | « 3 achats sur 16 » et confirmations en `aria-live` ; titre de page annoncé après navigation | Conforme | Annonce ajoutée au lot 3 |
| 10.7 Focus visible | Contour de 2 px partout ; la ligne entière s'encadre quand son lien a le focus | Conforme | — |
| 11.1 et 11.10 Formulaires | Libellés liés, `*` + `required`, erreurs liées par `aria-describedby`, focus sur le premier champ en erreur | Conforme | — |
| 11.10 Connexion et inscription | Erreurs de saisie liées aux champs ; identifiants refusés annoncés par un message `role="alert"`, focus remis sur l'email ; `autocomplete` `email`, `current-password` et `new-password` | Conforme | Lot 10 |
| 12.7 Lien d'évitement | « Aller au contenu », premier élément tabulable | Conforme | — |
| 12.6 Zones | `header`, `nav` « Principale », `main` | Conforme | `nav` ajouté au lot 3 |
| WCAG 2.1.4 Raccourcis à une touche | Ignorés pendant la saisie, désactivables dans les Paramètres, annoncés par `aria-keyshortcuts` | Conforme | — |

Navigation au clavier (vérifiée le 04/12, connexion et inscription comprises : Entrée envoie, focus sur le champ à corriger, retour à la page demandée après connexion) : ordre de tabulation sur le coffre = lien d'évitement, Garantix, Paramètres, Tracer, recherche, statut, puis pour chaque ligne le produit et son épingle. Raccourcis testés : `/` (recherche), `n`, `c`, `e`, `m`, `?` (aide ; Échap ferme et rend le focus). Aucune frappe interceptée dans un champ texte. Rendu vérifié à 320, 768 et 1280 px, en clair, en sombre et en contraste renforcé. Revérifié après le chargement à la demande du combobox : focus conservé au clavier, liste ouverte au clic.

## Lighthouse
Même passe que l'EcoIndex, avant comme après ; la version finale est dans le tableau du 11 décembre ci-dessus.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP |
|---|---|---|---|---|---|
| Coffre | 100 | 100 | 100 | 100 | 0,5 s |
| Détail | 100 | 100 | 100 | 100 | 0,5 s |

## Données structurées

| Page | Type | Résultat |
|---|---|---|
| Coffre | `ItemList` des 16 pages produit | Valide, 16 éléments numérotés |
| Détail (×16) | `Product` + `Offer` + `WarrantyPromise` (durée en `QuantitativeValue`, `unitCode` `ANN`) | Valide sur les 16 pages |

**Vérification locale** (04/12) : pour les 17 pages pré-rendues de l'époque (coffre et fiches), un seul bloc JSON-LD, JSON bien formé, contexte `https://schema.org`, et pour chaque produit : `name`, `brand`, `url` absolue, `Offer` en euros, `WarrantyPromise` avec une durée entière en années. Résultat : 17/17.

**Point d'attention** : l'enceinte Sonos (un cadeau, sans prix) a une offre sans `price`. C'est valide pour schema.org ; le test des résultats enrichis de Google le signalerait comme avertissement.

**Validation externe** (04/12) : le bloc JSON-LD de `/achats/pixel-9`, passé en extrait de code dans [validator.schema.org](https://validator.schema.org), donne 1 entité `Product`, **0 erreur, 0 avertissement** ; `Brand`, `Offer`, `WarrantyPromise` et `QuantitativeValue` sont reconnus.

**Test des résultats enrichis de Google** (04/12, sur l'adresse publique `/achats/pixel-9`) :
- **Extraits de produits** : valide. Seuls des champs facultatifs manquent (`aggregateRating`, `review`, `availability`).
- **Fiches de marchand** : non valide, car le champ `image` est obligatoire pour ce format. Les autres manques sont facultatifs (`shippingDetails`, `hasMerchantReturnPolicy`, `availability`).
- **Lecture** : Google range la page dans les fiches de marchand parce qu'elle a une `Offer` avec un prix. Garantix ne vend rien, donc ce format ne le concerne pas. Le seul défaut à traiter est l'absence d'image, conséquence directe du choix « aucune image ».

Le JSON-LD est dans le HTML pré-rendu, sans JavaScript. L'échappement de `<` est testé contre l'injection d'un `</script>` saisi par l'utilisateur.
