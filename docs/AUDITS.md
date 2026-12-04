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
| | | | |

Navigation au clavier : …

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
