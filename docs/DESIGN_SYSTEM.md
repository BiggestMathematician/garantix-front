# Design system — Garantix

Direction retenue le 4 décembre 2026 : **la Ligne de couverture** (choix fait dans l'atelier `docs/design/atelier.html`, parmi trois directions).

## L'idée
Une garantie est une durée : on la dessine comme telle. Chaque achat est une barre, du jour d'achat à l'échéance. Une aiguille « aujourd'hui » traverse tout le coffre : ce qu'elle touche est couvert, ce qui est à sa gauche est fini. On répond à la question de l'app (« qu'est-ce qui est encore couvert ? ») d'un seul regard, avant de lire.

La palette vient du cyanotype, un tirage photographique dont l'image dépend d'un temps d'exposition : le temps rendu visible. Bleu de Prusse sur papier en clair ; papier sur bleu de Prusse en sombre.

## Principes
1. **Le temps est l'axe.** Une position horizontale est toujours une date. Rien d'autre ne se place sur cet axe.
2. **Toujours écrit, jamais seulement dessiné.** Chaque barre a son équivalent texte : statut, échéance, jours restants. La frise est un élément de liste, jamais un `canvas`.
3. **Trois statuts, trois formes.** Couvert : barre pleine. Expire bientôt : barre pleine ocre. Expiré : barre hachurée. La couleur n'est jamais seule.
4. **Une seule audace.** L'aiguille, en couleur d'accent, est le seul élément vif de la page. Le reste est calme.

## Tokens (`src/styles/tokens.css`)
Deux niveaux : les **primitives** (valeurs brutes nommées par teinte, utilisées uniquement dans `tokens.css`) et les **sémantiques** (nommées par rôle, les seules autorisées dans les composants). Le mode sombre ne redéfinit que les sémantiques. Stylelint refuse toute valeur en dur dans `src/components/` et `src/pages/`.

### Couleurs
| Token | Clair | Sombre | Rôle |
|---|---|---|---|
| `--color-bg` | `#f4f7fb` | `#0d2747` | Fond de page |
| `--color-raised` | `#ffffff` | `#133258` | Panneaux, champs |
| `--color-text` | `#0e1f3a` | `#eef4ff` | Texte principal |
| `--color-muted` | `#4a5b78` | `#a9bedf` | Texte secondaire, bordures de champ |
| `--color-decor` | `#b9c8de` | `#2e5583` | Graduations de la frise, jamais du texte |
| `--color-accent` | `#1f4fa3` | `#9fd0ff` | Aiguille, liens, actions, focus |
| `--color-on-accent` | `#ffffff` | `#0d2747` | Texte sur fond d'accent |
| `--color-danger` | `#b4232f` | `#ff9b9b` | Statut Expiré |
| `--color-warning` | `#8a5d00` | `#ffd27a` | Statut Expire bientôt |
| `--color-success` | `#1d6b52` | `#8fe3c0` | Statut Couvert |
| `--color-line` | texte à 16 % | texte à 16 % | Filets |

### Contrastes vérifiés (WCAG 2.1, RGAA 3.2 et 3.3)
| Couleur | Sur `bg` clair | Sur `raised` clair | Sur `bg` sombre | Sur `raised` sombre |
|---|---|---|---|---|
| text | 15.32 | 16.46 | 13.60 | 11.71 |
| muted | 6.39 | 6.87 | 7.95 | 6.84 |
| accent | 7.22 | 7.76 | 9.25 | 7.96 |
| danger | 6.07 | 6.52 | 7.45 | 6.41 |
| warning | 5.36 | 5.76 | 10.55 | 9.08 |
| success | 5.96 | 6.41 | 9.95 | 8.56 |
| on-accent sur accent | 7.76 | | 9.25 | |

Tout texte dépasse 4.5:1. `--color-decor` n'a pas d'exigence de contraste car il ne porte aucune information.

### Typographie
| Token | Valeur | Rôle |
|---|---|---|
| `--font-display` | Bricolage Grotesque (variable) | Titres, noms de produits |
| `--font-text` | Atkinson Hyperlegible | Texte courant. Dessinée par le Braille Institute pour les basses visions |
| `--font-mono` | Chivo Mono | Dates, jours, compteurs |
| `--text-sm` → `--text-xl` | `0.8` · `1` · `1.25` · `1.563` rem | Échelle de ratio 1.25 (tierce majeure) |
| `--text-2xl`, `--text-display` | `clamp()` | Titres de page, fluides de 320 à 1440 px |
| `--leading-tight` · `--leading-body` | `1.15` · `1.55` | Interlignage |
| `--measure` | `65ch` | Longueur de ligne maximale |

Polices auto-hébergées (paquets Fontsource), sous-ensemble latin seulement : 4 fichiers, environ 88 ko en tout. Aucune requête vers un service tiers.

### Espacement, formes, mouvement
| Token | Valeur |
|---|---|
| `--space-1` → `--space-8` | `0.25` `0.5` `0.75` `1` `1.5` `2` `3` `4` rem |
| `--gutter` | `clamp(1rem, 4vw, 4rem)` |
| `--page-max` | `72rem` |
| `--radius` | `2px` |
| `--border` | `1px solid var(--color-line)` |
| `--focus-ring` · `--focus-offset` | `2px solid var(--color-accent)` · `3px` |
| `--target-min` | `2.75rem` (44 px, cible tactile minimale) |
| `--duration` · `--ease` | `220ms` · `cubic-bezier(0.16, 1, 0.3, 1)`, `0ms` si `prefers-reduced-motion` |
| `--bar-height` · `--needle-width` | `1rem` · `2px` |
| `--frise-label-width` | `clamp(11rem, 22cqi, 16rem)` : colonne des libellés, relative au conteneur |
| `--hatch` | hachures à 45° dans la couleur du texte courant (`currentcolor`) de l'élément |

### Thèmes
Clair par défaut, sombre si le système le demande. L'attribut `data-theme="clair"` ou `"sombre"` sur `<html>` force un thème (bonus, lot 9).

### Mise en page
Mobile d'abord. La frise passe de deux colonnes (libellé | piste) à une seule sous `35rem` de conteneur, avec des container queries : le composant s'adapte à sa place, pas à l'écran.

## Composants
| Composant | Rôle | Lot |
|---|---|---|
| `Button` | Action. Variantes `primary` et `ghost`. Rendu en `<a>` si `href` | 0 |
| `StatusBadge` | Statut de garantie : pastille en forme de barre (pleine ou hachurée) + libellé | 0 |
| `CoverageAxis` | Axe des années, partagé par toutes les lignes | 1 |
| `CoverageRow` | Une ligne de la frise : produit, barre, aiguille, statut écrit | 1 |
| `EmptyState` | Liste vide ou sans résultat, avec une action | 1 |
| `CoverageDetail` | Frise d'un achat mois par mois (page détail) | 2 |
| `FollowToggle` | « Épingler », `aria-pressed` | 5 |
| `Field` | Libellé, champ, aide et erreur liés | 4 |
| `FilterBar` | Recherche, catégorie, statut, compteur `aria-live` | 6 |

Chaque composant vit dans `src/components/Nom/` : `Nom.tsx`, `Nom.module.css`, `Nom.stories.tsx`. Les stories couvrent chaque variante et chaque état, en clair et en sombre.

## Vocabulaire de l'interface
| Concept | Mot affiché |
|---|---|
| Favori | Épingler / Épinglé ; compteur « Épingles » |
| Statut actif | Couvert |
| Statut bientôt expiré | Expire bientôt |
| Statut expiré | Expiré |
| Proposer un élément | Tracer une garantie |
