# PRD — Garantix Front

## Le problème
Une garantie est une promesse avec une date de péremption. Personne ne compte les deux, trois ou cinq ans : le ticket jaunit et le droit s'évapore sans qu'on le sache.

## L'app en une phrase
Garantix tient le registre de ce que vous possédez et vous dit, au jour près, ce qui est encore couvert.

## Contexte
Version front-end, sans backend, de Garantix (app Next.js + Prisma existante, dépôt séparé). Les achats viennent d'un fichier JSON de démonstration (12 à 20 achats fictifs) ; les favoris et les achats ajoutés sont gardés dans le `localStorage`.

## Vocabulaire
| Terme | Définition |
|---|---|
| Achat | Un objet possédé : produit, marque, catégorie, vendeur, prix, date d'achat, durée de garantie en années |
| Échéance | Date d'achat + N années civiles (même jour, même mois) |
| Statut | Calculé, jamais stocké : **Couvert** (> 30 jours restants), **Expire bientôt** (0 à 30 jours), **Expiré** (< 0) |
| Épingle | Un achat mis en favori, pour le garder à l'œil |

## Type Schema.org
`Product`, avec `offers` (`Offer` : prix, devise, vendeur) et `offers.warranty` (`WarrantyPromise` : `durationOfWarranty`).

## Exigences

| ID | Exigence | Critères d'acceptation |
|---|---|---|
| EX-01 | Voir la liste | Le coffre (`/coffre`, première page après la connexion) affiche les achats du fichier JSON et ceux ajoutés par l'utilisateur, chacun avec produit, marque, catégorie, échéance et statut. Si la liste est vide, un message clair invite à enregistrer un premier achat. |
| EX-02 | Filtrer | Deux filtres combinables : une recherche texte (produit, marque, catégorie, vendeur) et le statut de garantie, choisi dans un combobox. La catégorie étant du texte libre, elle se cherche au lieu de se choisir dans une liste. Le nombre de résultats est annoncé aux lecteurs d'écran (`aria-live="polite"`). Un filtre sans résultat affiche un message et un moyen de réinitialiser. La recherche ignore accents et casse ; chaque mot doit être trouvé. Les filtres sont gardés dans l'adresse (`?q=&statut=`) : un coffre filtré se partage. |
| EX-03 | Voir le détail | Chaque achat a sa page `/achats/:slug`, partageable. Elle affiche la Rosette (jauge guilloché), l'échéance, les jours restants ou dépassés, le vendeur et le prix. Titre de page et meta description propres à l'achat. Un slug inconnu affiche une page « Introuvable ». |
| EX-04 | Garder ses favoris | Un bouton « Épingler » sur chaque ligne et sur le détail ajoute ou retire l'achat des épingles. Les épingles restent après rechargement et remontent en tête de liste. Le résumé du coffre affiche leur nombre (« 2 épinglés ») et se met à jour immédiatement ; l'en-tête reste épuré. |
| EX-05 | Proposer un élément | Formulaire « Tracer une garantie » : produit, marque, catégorie, date d'achat, durée de garantie (obligatoires), vendeur et prix (facultatifs). Les champs obligatoires portent un astérisque, expliqué sous le formulaire (« * Champ obligatoire »). Validation accessible : messages liés aux champs (`aria-describedby`), `aria-invalid`, focus sur le premier champ en erreur. L'achat apparaît dans le coffre et reste après rechargement. |
| EX-06 | S'adapter à l'écran | Utilisable sans défilement horizontal de 320 px à 1440 px de large. |
| EX-07 | Être en ligne | L'app est publiée sur GitHub Pages ; le README donne son adresse. |
| EX-08 | Modifier un achat | Demande ajoutée le 04/12. Sur la page détail, « Modifier » ouvre le formulaire d'EX-05 prérempli, avec la même validation. Les changements restent après rechargement, y compris pour un achat du catalogue (surcharge dans le `localStorage`, le JSON n'est jamais réécrit). |
| EX-09 | Régler l'affichage et le clavier | Demande ajoutée le 04/12. Une page Paramètres, liée depuis l'en-tête : thème (selon l'appareil, clair, sombre), contraste renforcé (désactivé par défaut, la charte reste l'affichage normal) et raccourcis clavier (activés, désactivables). Réglages appliqués immédiatement et gardés après rechargement. |
| EX-10 | Entrer dans son coffre | Demande ajoutée le 04/12, pour suivre l'app d'origine. Une landing (`/`) mène à la connexion et à l'inscription, simulées sans backend (ADR-007). Trois comptes de démonstration dans `utilisateurs.json`, chacun avec ses achats ; un compte créé démarre vide. Sans session, les pages du coffre renvoient à la connexion, puis ramènent à la page demandée. Erreurs liées aux champs, focus sur la première à corriger. |

## Règles de validation (EX-05)
- Produit : 2 à 80 caractères.
- Marque : 1 à 40 caractères.
- Catégorie : texte libre de 1 à 40 caractères ; les catégories déjà présentes sont proposées en suggestions.
- Date d'achat : valide, pas dans le futur.
- Durée : entier de 1 à 10 ans.
- Prix : facultatif, nombre ≥ 0, deux décimales maximum, virgule ou point.
- Vendeur : facultatif, 60 caractères maximum.
- Description : facultative, 500 caractères maximum.
- Les mêmes règles valent pour la modification (EX-08).

## Accessibilité et clavier (lot 3)
- Navigation complète au clavier, focus toujours visible, lien d'évitement, titres de page annoncés aux lecteurs d'écran après chaque navigation.
- Raccourcis à une touche : `/` recherche, `n` tracer, `c` coffre, `e` épingler, `m` modifier, `?` aide. Ignorés pendant la saisie dans un champ, désactivables (WCAG 2.1.4).
- Utilisable de 320 à 1440 px, en clair, en sombre et en contraste renforcé.

## Pour aller plus loin (faits au lot 9)
- Page « Mes épingles » (`/epingles`).
- Tri : échéance la plus proche, nom, date d'achat, prix ; gardé dans l'adresse (`?tri=`).
- Mode sombre : livré au lot 3, sur les tokens.

## Hors périmètre
Authentification réelle (la connexion est simulée, ADR-007), backend, upload de preuve d'achat, dossiers SAV, i18n, suppression d'un achat du catalogue JSON, réécriture du fichier JSON.
