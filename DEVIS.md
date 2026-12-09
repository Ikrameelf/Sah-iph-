# Devis — « Série au hasard »

**Refonte visuelle livrée + rubriques de niche à ajouter**

|  |  |
|---|---|
| **Devis n°** | 2026-12-01 |
| **Date** | 9 décembre 2026 |
| **Validité** | 30 jours |
| **Émetteur** | `[Nom / studio]` — `[SIRET]` — `[e-mail]` |
| **Client** | `[Nom du client]` |
| **Projet** | Application PWA « Série au hasard » |
| **Taux journalier** | **270 € HT / jour** |
| **Devise** | EUR, hors taxes |

> **En résumé :** la refonte A → Z est déjà réalisée. Ce devis chiffre les **rubriques de niche** qui peuvent être ajoutées ensuite, à la carte ou sous forme de forfaits. Trois niveaux sont proposés : **Essentiel (1 350 €)**, **Signature (3 780 €)** et **Premium (7 020 €)**. Le catalogue complet représente **34 jours, soit 9 180 € HT**.

---

## 1. Contexte et diagnostic

L'application existante est fonctionnelle et riche : bibliothèque séries/films, tirage au sort, historique, suggestions, carnet, groupes, imports, synchronisation et PWA. En revanche, l'interface accumulait les problèmes suivants :

- feuille de style historique de **85 Ko sur une seule ligne**, avec de nombreux blocs de surcharge ;
- hiérarchie visuelle peu lisible et espacements irréguliers ;
- expérience mobile insuffisante : pas de navigation basse, actions dispersées, modales peu confortables ;
- identité graphique absente, alors que le produit est ludique et personnel ;
- certaines sections (suggestions, carnet, groupes) peu mises en valeur.

**La refonte a déjà été livrée** dans cette version locale. Elle sert de socle propre pour les évolutions ci-dessous.

### Ce qui est déjà livré

- Direction artistique **« Rose poudré »** : fonds blush, accents rose/abricot, cartes crème, titres éditoriaux.
- **Refonte complète** de `index.html`, `styles.css`, `icon.svg`, `manifest.webmanifest` et `sw.js`.
- **Responsive réel** desktop / tablette / mobile, avec barre d'onglets basse.
- **Mode sombre « Prune »** activable en un clic.
- Conservation de **toutes les fonctionnalités et données existantes**, sans régression.
- Corrections de finition : rendu initial des suggestions, fiches détail, champs de recherche, modales, PWA et cache.

---

## 2. Rubriques de niche proposées

Chaque rubrique est indépendante et peut être commandée seule. Les estimations incluent le développement, les tests, l'intégration au design existant et la mise à jour de la documentation.

| # | Rubrique | Description | Priorité | Jours | Prix HT |
|---:|---|---|:---:|---:|---:|
| 1 | **Moteur de tirage avancé** | Filtres combinables : durée, genre, note, pays, plateforme, année ; exclusion des titres vus ; pondération des nouveautés. | Cœur | 2 | 540 € |
| 2 | **Roue & animations de tirage** | Roue ou machine à sous avec suspense, sons optionnels et respect de `prefers-reduced-motion`. | Cœur | 1,5 | 405 € |
| 3 | **Mode duo / match à deux** | Deux profils votent, l'app propose les titres qui plaisent aux deux ; mode « soirée couple ». | Confort | 2,5 | 675 € |
| 4 | **Humeur & ambiance** | Tags d'humeur (léger, intense, nostalgique…), filtres dédiés et suggestions par ambiance. | Confort | 2 | 540 € |
| 5 | **Soirée & file de lecture** | Préparer une session, enchaîner les épisodes, minuteur et mode « on continue ? ». | Confort | 1,5 | 405 € |
| 6 | **Suivi séries & calendrier** | Reprise automatique, validation par saison, calendrier des prochaines diffusions. | Cœur | 2 | 540 € |
| 7 | **Bibliothèque enrichie** | Tags personnels, favoris, notes, tri multiple et recherche instantanée dans le catalogue. | Cœur | 2 | 540 € |
| 8 | **Carnet 2.0** | Recherche dans les notes, tags, modèles, export Markdown/PDF et impression. | Confort | 1,5 | 405 € |
| 9 | **Statistiques & rétrospective** | Temps de visionnage, genres, pays, séries terminées, « wrapped » annuel partageable. | Confort | 2,5 | 675 € |
| 10 | **Recommandations expliquées** | Afficher « pourquoi ce titre », pouce haut/bas et affinage progressif du profil. | Confort | 2 | 540 € |
| 11 | **Import / export** | Letterboxd, Trakt, CSV/JSON, historique Netflix ; export complet de la bibliothèque. | Cœur | 2 | 540 € |
| 12 | **Synchronisation cloud** | Sauvegarde Supabase multi-appareils, fusion des conflits et restauration simple. | Confort | 2,5 | 675 € |
| 13 | **Notifications & rappels** | Push PWA pour les épisodes, relance des séries en pause, rappel du rituel du soir. | Confort | 2 | 540 € |
| 14 | **Fiches enrichies** | Casting, plateformes françaises, bandes-annonces, « où regarder » et liens utiles. | Confort | 1,5 | 405 € |
| 15 | **Accessibilité & confort** | Contrastes, navigation clavier, lecteur d'écran, focus visibles, réduction des animations. | Cœur | 1,5 | 405 € |
| 16 | **Multilingue FR / EN** | Interface bilingue, formats de dates et contenus TMDB selon la langue. | Plus | 2 | 540 € |
| 17 | **Personnalisation** | Thèmes supplémentaires, couleur d'accent, disposition de la bibliothèque. | Plus | 1,5 | 405 € |
| 18 | **Mode surprise & onboarding** | Tirage à l'aveugle avec indices, parcours de première visite et astuces contextuelles. | Cœur | 1,5 | 405 € |
|  | **Total catalogue** | 18 rubriques |  | **34** | **9 180 €** |

**Légende priorités :** Cœur = structurant pour l'expérience ; Confort = gain d'usage immédiat ; Plus = différenciation.

---

## 3. Forfaits

Les forfaits regroupent les rubriques ci-dessus à tarif préférentiel. Le paiement peut être fractionné sans surcoût.

### Pack Essentiel — **1 350 € HT** · 5 jours · ≈ 2 semaines

> Le socle ludique : mieux tirer, mieux filtrer, donner envie de revenir.

- Rubrique 1 — Moteur de tirage avancé
- Rubrique 2 — Roue & animations de tirage
- Rubrique 18 — Mode surprise & onboarding

**Résultat :** un tirage plus juste, plus spectaculaire et immédiatement compréhensible.

---

### Pack Signature — **3 780 € HT** · 14 jours · ≈ 5 à 6 semaines

> Le pack recommandé : le tirage devient un vrai compagnon de visionnage.

- Tout le **Pack Essentiel**
- Rubrique 7 — Bibliothèque enrichie
- Rubrique 8 — Carnet 2.0
- Rubrique 9 — Statistiques & rétrospective
- Rubrique 14 — Fiches enrichies
- Rubrique 15 — Accessibilité & confort

**Résultat :** une application complète au quotidien, belle, rapide et accessible, avec un vrai plaisir de collection.

---

### Pack Premium — **7 020 € HT** · 26 jours · ≈ 9 à 10 semaines

> L'expérience sociale et éditoriale : plusieurs profils, plusieurs envies, plusieurs écrans.

- Tout le **Pack Signature**
- Rubrique 3 — Mode duo / match à deux
- Rubrique 4 — Humeur & ambiance
- Rubrique 5 — Soirée & file de lecture
- Rubrique 6 — Suivi séries & calendrier
- Rubrique 10 — Recommandations expliquées
- Rubrique 11 — Import / export

**Résultat :** une app qui accompagne les soirées, les couples, les marathons et les migrations depuis d'autres services.

---

### Catalogue complet — **9 180 € HT** · 34 jours · ≈ 12 semaines

> Toutes les rubriques, y compris les options avancées.

- Tout le **Pack Premium**
- Rubrique 12 — Synchronisation cloud
- Rubrique 13 — Notifications & rappels
- Rubrique 16 — Multilingue FR / EN
- Rubrique 17 — Personnalisation

**Bonus incluse :** audit Lighthouse final et documentation de prise en main.

---

## 4. Options et services complémentaires

| Option | Détail | Prix HT |
|---|---|---:|
| **Maintenance & évolutions** | Corrections, mises à jour TMDB, petites évolutions mensuelles. Engagement 3 mois minimum. | 39 € / mois |
| **Forfait maintenance annuel** | 12 mois prépayés, deux interventions prioritaires incluses. | 390 € / an |
| **Atelier de cadrage** | 2 h visio : priorités, parcours, contenus, planning. Déduit si commande sous 15 jours. | 180 € |
| **Direction artistique supplémentaire** | Déclinaisons d'écrans ou thème saisonnier (Noël, été, anniversaire). | 270 € / écran |
| **Rédaction de contenus** | Textes d'onboarding, FAQ, libellés, fiches d'aide. | 270 € / jour |
| **Hébergement & domaine** | Non inclus : à la charge du client (GitHub Pages gratuit, domaine ≈ 12 €/an). | — |

---

## 5. Planning indicatif

| Phase | Contenu | Durée |
|---|---|---|
| **Cadrage** | Validation du périmètre, priorités, accès TMDB/Supabase, maquettes de principe. | 2 à 3 jours |
| **Développement** | Rubriques du forfait, par lots de 2 à 3 fonctionnalités. | selon forfait |
| **Recette** | Tests desktop/mobile, accessibilité, données réelles, corrections. | 2 jours |
| **Mise en ligne** | Déploiement, cache PWA, vérification finale, documentation. | 1 jour |

Les durées sont données pour une seule personne, hors attente de contenus ou de validations client. Un point d'avancement est prévu chaque semaine.

---

## 6. Conditions

### Tarifs et paiement

- Prix en euros, **hors taxes** ; TVA en sus le cas échéant.
- **30 %** à la commande, **40 %** à mi-parcours, **30 %** à la livraison.
- Paiement par virement, à 15 jours.
- Devis valable **30 jours** à compter de sa date d'émission.
- Toute rubrique supplémentaire fait l'objet d'un avenant chiffré avant démarrage.

### Inclus

- Développement, intégration au design existant et tests.
- Adaptation responsive et mode sombre.
- Documentation courte des fonctionnalités livrées.
- Une série de corrections gratuites pendant **15 jours** après livraison.

### Non inclus

- Achat de domaine, hébergement, abonnements tiers et éventuels coûts d'API.
- Création de contenus éditoriaux longs (synopsis, articles, traductions).
- Refonte de l'identité de marque au-delà du design system existant.
- Support téléphonique illimité et astreinte.

### Propriété et données

- Le code livré appartient au client après paiement intégral.
- Les données restent stockées chez le client (localStorage / Supabase).
- L'application utilise l'API TMDB ; l'attribution « This product uses the TMDB API but is not endorsed or certified by TMDB » doit rester visible.

### Prérequis client

- Un jeton TMDB valide et, si besoin, un projet Supabase.
- Un compte GitHub pour le déploiement Pages.
- Les validations fonctionnelles sous 5 jours ouvrés pour tenir le planning.

---

## 7. Recommandation

Pour une première version aboutie sans surcharge, le **Pack Signature (3 780 € HT)** offre le meilleur rapport valeur/usage : il conserve l'ADN « tirage au hasard », ajoute les filtres, la roue, la bibliothèque enrichie, le carnet, les statistiques et l'accessibilité.

Le **Pack Premium** est pertinent si l'objectif est d'en faire une application à deux ou de remplacer les services de suivi existants. Le **Catalogue complet** se justifie surtout si la synchronisation multi-appareils et les notifications font partie du lancement public.

---

## 8. Prochaine étape

1. Choisir un forfait ou une sélection de rubriques.
2. Valider le devis et verser l'acompte de 30 %.
3. Planifier l'atelier de cadrage (2 h).
4. Recevoir le planning détaillé et le premier lot sous 5 jours ouvrés.

**Contact :** `[Nom]` · `[e-mail]` · `[téléphone]`

*Devis établi de bonne foi, sur la base des éléments connus à ce jour. Toute demande hors périmètre fera l'objet d'un avenant.*
