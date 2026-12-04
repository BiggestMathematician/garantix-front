# Audits — Garantix Front

À remplir au lot 8. Pages mesurées : Coffre (`/`) et Détail (`/achats/<slug>`).

## Éco-conception — EcoIndex
| Page | Avant (note, DOM, requêtes, poids) | Après | Optimisation |
|---|---|---|---|
| Coffre | | | |
| Détail | | | |

### Choix justifiés
1. **Polices auto-hébergées, sous-ensemble latin** : 4 fichiers woff2 (environ 88 ko), aucune requête vers un service tiers. Impact : …
2. **Rosette en SVG calculé, données importées au build** (ADR-004) : aucune image, aucune requête de données à l'exécution. Impact : …

## Accessibilité — audit RGAA
Parcours : trouver un achat (filtres) → ouvrir le détail → l'épingler → tracer une nouvelle garantie.

| Critère | Constat | Statut | Correction |
|---|---|---|---|
| 3.2 Contraste | Charte : tous les textes au-dessus de 4.5:1. Mécanisme « Contraste renforcé » (7:1) dans les Paramètres, lien dans l'en-tête | Conforme | ADR-006 |
| 3.1 Information par la couleur | Statut porté par un texte et une icône de forme différente | Conforme | — |
| 7.1 Composants scriptés | Combobox Base UI (`role="combobox"`, `aria-expanded`, liste filtrée), interrupteurs `role="switch"`, épingles `aria-pressed` | Conforme | — |
| 7.3 Contrôlable au clavier | Tous les contrôles atteints et activés au clavier ; le statut s'efface en vidant le champ | Conforme | — |
| 7.5 Messages de statut | « 3 achats sur 16 » et confirmations en `aria-live` ; titre de page annoncé après navigation | Conforme | Annonce ajoutée au lot 3 |
| 10.7 Focus visible | Contour de 2 px partout ; la ligne entière s'encadre quand son lien a le focus | Conforme | — |
| 11.1 et 11.10 Formulaires | Libellés liés, `*` + `required`, erreurs liées par `aria-describedby`, focus sur le premier champ en erreur | Conforme | — |
| 12.7 Lien d'évitement | « Aller au contenu », premier élément tabulable | Conforme | — |
| 12.6 Zones | `header`, `nav` « Principale », `main`, `footer` | Conforme | `nav` ajouté au lot 3 |
| WCAG 2.1.4 Raccourcis à une touche | Ignorés pendant la saisie, désactivables dans les Paramètres, annoncés par `aria-keyshortcuts` | Conforme | — |

Navigation au clavier (vérifiée le 04/12) : ordre de tabulation sur le coffre = lien d'évitement, Garantix, Paramètres, Tracer, recherche, statut, puis pour chaque ligne le produit et son épingle. Raccourcis testés : `/` (recherche), `n`, `c`, `e`, `m`, `?` (aide ; Échap ferme et rend le focus). Aucune frappe interceptée dans un champ texte. Rendu vérifié à 320 et 1280 px, en clair, en sombre et en contraste renforcé.

## Lighthouse
| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Coffre | | | | |
| Détail | | | | |

## Données structurées
Outil : validator.schema.org et test des résultats enrichis Google.

| Page | Type | Résultat |
|---|---|---|
| Accueil | `ItemList` des 16 pages produit | |
| Détail | `Product` + `Offer` + `WarrantyPromise` (durée en `QuantitativeValue`, `unitCode` `ANN`) | |

Le JSON-LD est présent dans le HTML pré-rendu (`dist/achats/<slug>.html`), sans JavaScript. Échappement de `<` testé contre l'injection d'un `</script>` saisi par l'utilisateur.
