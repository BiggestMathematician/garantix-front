# Design system — Garantix

Direction retenue le 4 décembre 2026, après essai : **le Registre**. La palette et les polices viennent de la direction « Ligne de couverture » de l'atelier (`docs/design/atelier.html`) ; la frise a été retirée car elle surchargeait la lecture. La Rosette de Garantix revient comme signature de la page détail.

## L'idée
Le coffre se lit comme un registre : une ligne par achat, son nom à gauche, sa garantie résumée en une phrase à droite (« Expire bientôt, jusqu'au 9 déc. 2026, plus que 5 jours »). Toute la ligne s'ouvre d'un clic. Le détail montre la Rosette guilloché : ses anneaux s'éteignent à mesure que la garantie se consomme.

La palette vient du cyanotype, un tirage photographique dont l'image dépend d'un temps d'exposition. Bleu de Prusse sur papier en clair ; papier sur bleu de Prusse en sombre.

## Principes
1. **Sobre d'abord.** Un nom, une phrase, une épingle. Aucun trait, aucun compteur, aucune graduation qui ne porte pas d'information. L'en-tête ne garde que la marque, deux icônes (Mes épingles, Paramètres) et « Tracer une garantie » ; sans session, Paramètres et « Se connecter ».
2. **Toujours écrit.** Le statut est une phrase complète ; la pastille et la Rosette ne font que l'appuyer.
3. **Trois statuts, trois formes.** Icônes Lucide aux couleurs de la charte. Couvert : carré coché vert (`square-check`). Expire bientôt : carré ouvert d'où sort une flèche, ocre (`square-arrow-right-exit`). Expiré : carré avec un point d'exclamation, rouge (`square-exclamation-point`). Le libellé est dans la couleur du statut, la précision en gris. La couleur n'est jamais seule.
4. **Une seule audace.** La Rosette : signature de la page détail, et image de la landing. La liste reste calme.

## Tokens (`src/styles/tokens.css`)
Deux niveaux : les **primitives** (valeurs brutes nommées par teinte, utilisées uniquement dans `tokens.css`) et les **sémantiques** (nommées par rôle, les seules autorisées dans les composants). Le mode sombre ne redéfinit que les sémantiques. Stylelint refuse toute valeur en dur dans `src/components/` et `src/pages/`.

### Couleurs
| Token | Clair | Sombre | Rôle |
|---|---|---|---|
| `--color-bg` | `#f4f7fb` | `#0d2747` | Fond de page |
| `--color-raised` | `#ffffff` | `#133258` | Panneaux, champs |
| `--color-text` | `#0e1f3a` | `#eef4ff` | Texte principal |
| `--color-muted` | `#4a5b78` | `#a9bedf` | Texte secondaire, bordures de champ |
| `--color-decor` | `#b9c8de` | `#2e5583` | Anneaux éteints de la Rosette, jamais du texte |
| `--color-accent` | `#1f4fa3` | `#9fd0ff` | Liens, flèches, actions, focus |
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
| `--textarea-min-height` · `--form-max` | `6rem` · `48rem` |
| `--opacity-disabled` | `0.55` |
| `--icon-size` · `--icon-stroke` | `1.25rem` · `1.75` |
| `--switch-width` · `--switch-height` · `--switch-thumb` · `--radius-pill` | `2.75rem` · `1.5rem` · `1rem` · `999px` |
| `--dialog-max` | `32rem` |
| `--z-popup` · `--shadow-popup` | `10` · ombre portée à 18 % de la couleur du texte |
| `--duration` · `--ease` | `220ms` · `cubic-bezier(0.16, 1, 0.3, 1)`, `0ms` si `prefers-reduced-motion` |
| `--rosette-size` | `18rem` |
| `--rosette-stroke` · `--rosette-stroke-lit` · `--rosette-stroke-progress` | `0.6` · `0.9` · `2` (unités du viewBox SVG) |
| `--text-numeral` | `clamp(3.5rem, …, 5.5rem)` : jours restants sur le détail |
| `--duration-slow` | `1200ms` : remplissage de l'anneau de la Rosette |

### Thèmes et contraste
- **Thème** : selon l'appareil par défaut. La page Paramètres peut forcer clair ou sombre (`data-theme="clair"` ou `"sombre"` sur `<html>`).
- **Contraste renforcé** : désactivé par défaut, la charte reste l'affichage normal. Activé dans les Paramètres, `data-contraste="renforce"` redéfinit seulement les tokens sémantiques :

| Token | Clair renforcé | Sombre renforcé |
|---|---|---|
| `--color-bg` | inchangé | `#071a33` |
| `--color-text` | `#0a1730` (16.59) | `#ffffff` (17.43) |
| `--color-muted` | `#2f3d57` (10.15) | `#d6e2f5` (13.33) |
| `--color-accent` | `#173d80` (9.70) | `#cfe7ff` (13.72) |
| `--color-danger` | `#8f1a24` (8.35) | `#ffc4c4` (11.58) |
| `--color-warning` | `#5f3f00` (8.89) | `#ffe1a0` (13.72) |
| `--color-success` | `#134a38` (9.47) | `#bdf2da` (14.01) |
| `--color-line` | texte à 40 % | texte à 40 % |

Ratios mesurés sur le fond de page : tous au-dessus de 7:1 (AAA).

### Mise en page
Mobile d'abord, en Flexbox et Grid. Une ligne du coffre passe le résumé sous le nom quand la place manque (`flex-wrap`), sans media query. Le détail passe en deux colonnes (Rosette | fiche) à partir de `48rem`, seule rupture nommée.

## Composants
| Composant | Rôle | Lot |
|---|---|---|
| `Button` | Action. Variantes `primary` et `ghost`. `classesBouton()` pose le même style sur un lien | 0 |
| `StatusBadge` | Statut de garantie : icône Lucide + libellé coloré + précision en gris | 0 |
| `PurchaseRow` | Une ligne du coffre, cliquable sur toute sa surface (lien étiré) ; un emplacement `actions` passe au-dessus du lien | 1 |
| `EmptyState` | Liste vide, sans résultat ou introuvable, avec une action | 1 |
| `Rosette` | Jauge guilloché du détail, reprise de Garantix | 2 |
| `PinToggle` | « Épingler » : bouton bascule `aria-pressed`, icône seule dans la liste, icône et texte sur le détail ; son nom contient le produit (« Épingler iPhone 15 ») | 5 |
| `Field` | Libellé, astérisque rouge si obligatoire (masqué aux lecteurs d'écran, qui entendent déjà `required`), aide et erreur liés au contrôle par `aria-describedby` ; `aria-invalid` en erreur. La légende « * Champ obligatoire » est sous le formulaire | 4 |
| `StatusCombobox` | Combobox du statut, structure du combobox shadcn/ui sur Base UI, habillé aux tokens ; options affichées avec `StatusBadge` ; × pour revenir à « Tous les statuts ». `StatusComboboxDiffere` affiche un aperçu identique et ne télécharge Base UI qu'au focus ou au clic (lot 8) | 6 |
| `Switch` | Case à cocher native au rôle `switch`, libellé et description liés | 3 |
| `RadioGroup` | Radios natifs dans un `fieldset` avec légende ; les flèches changent d'option | 3 |
| `ShortcutsDialog` | Aide des raccourcis dans un `<dialog>` natif : focus piégé, Échap ferme, focus rendu à l'ouvreur | 3 |
| `FilterBar` | Recherche (réutilise `Field`) et `StatusCombobox`, « 3 achats sur 16 » annoncé en `aria-live`, « Réinitialiser » seulement quand une recherche est active sans statut choisi : un seul effaceur à la fois, la croix du combobox suffit sinon. « Trier par » en `select` natif (lot 9) | 6 |

Chaque composant vit dans `src/components/Nom/` : `Nom.tsx`, `Nom.module.css`, `Nom.stories.tsx`. Les stories couvrent chaque variante et chaque état, en clair et en sombre.

## Vocabulaire de l'interface
| Concept | Mot affiché |
|---|---|
| Favori | Épingler / Épinglé ; compteur « Épingles » |
| Statut actif | Couvert |
| Statut bientôt expiré | Expire bientôt |
| Statut expiré | Expiré |
| Proposer un élément | Tracer une garantie |
| S'inscrire | Ouvrir un coffre ; bouton « Créer mon coffre » |
| Se connecter | Se connecter ; « J’ai déjà un compte » sur la landing |
