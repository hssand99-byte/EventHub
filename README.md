# EventHub 🎟️

## Présentation du projet

EventHub est une application web monopage (SPA) développée avec Angular 22.

Elle permet aux étudiants de consulter les événements organisés par les clubs, de réserver des places et de gérer leurs réservations.

Les organisateurs peuvent également publier de nouveaux événements.

## Technologies utilisées

- Angular 22
- TypeScript
- HTML5
- CSS3
- Angular Router
- Reactive Forms
- Signals
- LocalStorage

## Installation et lancement

### Prérequis

- Node.js
- npm
- Angular CLI 22

### Installation des dépendances

```bash
npm install
```

### Lancer le serveur de développement

```bash
ng serve
```

Ouvrir ensuite le navigateur à l'adresse :

http://localhost:4200/

### Compilation du projet

```bash
ng build
```

## Comptes de démonstration

| Email | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | Étudiant |
| club@iset.tn | club123 | Organisateur |

L'authentification est simulée côté client.

## Fonctionnalités réalisées

### EF-01 — Structure générale
- En-tête avec navigation.
- Zone centrale avec Router Outlet.
- Pied de page chargé avec @defer.

### EF-02 — Liste des événements
- Affichage des événements sous forme de cartes.
- Gestion des favoris.
- Affichage des catégories et des événements terminés.

### EF-03 — Recherche, filtres et tri
- Recherche par titre et club.
- Filtrage par catégorie.
- Tri des événements.
- Pipes personnalisés.

### EF-04 — Détail d'un événement
- Affichage des informations de l'événement.
- Affichage des places disponibles.
- Accès à la réservation.

### EF-05 — Connexion et protection des routes
- Formulaire de connexion.
- Gestion des rôles.
- Guards pour protéger les pages.

### EF-06 — Réservation
- Formulaire réactif.
- Validation des champs.
- Mise à jour des places réservées.

### EF-07 — Mes réservations
- Affichage des réservations de l'utilisateur.
- Annulation d'une réservation.
- Mise à jour des places disponibles.

### EF-08 — Création d'un événement
- Formulaire réactif pour les organisateurs.
- Validation des données.
- Publication d'un nouvel événement.

### EF-09 — Page introuvable
- Gestion des routes inconnues avec une page 404.

## Bonus — EF-10

- Persistance des données avec LocalStorage.
- Événements recommandés avec @defer.
- Interface responsive.

## Architecture

Le projet est organisé en plusieurs dossiers :

- `modeles/` : interfaces et types.
- `donnees/` : données initiales.
- `services/` : logique métier et gestion des données.
- `guards/` : protection des routes.
- `validateurs/` : validateurs personnalisés.
- `pipes/` : filtres, tri et état des places.
- `composants/` : composants réutilisables.
- `pages/` : pages de l'application.

## Difficultés rencontrées

À compléter selon les difficultés réellement rencontrées pendant le développement.

## Auteur

Mini-projet réalisé dans le cadre du module Framework côté client — 2ème année DSI.

Année universitaire : 2026–2027.