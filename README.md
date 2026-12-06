# MenuScol

Application web de gestion des menus et des inscriptions à la cantine scolaire, développée avec Node.js, Express et SQLite.

## Fonctionnalités

- Consultation des menus de la cantine et des allergènes associés.
- Espace parents permettant de se connecter et de consulter les informations de leurs enfants.
- Consultation des repas par école et par date grâce à la route `GET /api/admin/repas?ecole=...&date=...`, réservée à la cuisine centrale, avec affichage du nombre de repas par régime alimentaire dans l'interface.

## Prérequis

- Node.js (version LTS)
- Git

## Installation

1. Cloner le dépôt :

```bash
git clone https://github.com/Zeinab06/menuscol.git
```

2. Entrer dans le dossier du projet :

```bash
cd menuscol
```

3. Installer les dépendances :

```bash
npm install
```

4. Créer le fichier `.env` à partir de `.env.example`.

Sous PowerShell :

```powershell
Copy-Item .env.example .env
```

Renseigner ensuite les variables nécessaires dans `.env`, notamment `JWT_SECRET`, avec une clé secrète suffisamment longue.

5. Initialiser la base de données :

```bash
npm run init-db
```

6. Démarrer l'application :

```bash
npm start
```

7. Ouvrir l'application dans le navigateur :

http://localhost:4000

**Attention :** la commande `npm run init-db` supprime puis recrée les tables de la base de données. Elle efface donc les données existantes.

## Configuration du projet

### Variables d'environnement

Le fichier `.env` contient les variables nécessaires au fonctionnement de l'application, notamment le port du serveur et la clé secrète utilisée pour les tokens JWT.

Ce fichier ne doit pas être envoyé sur Git, car il peut contenir des informations confidentielles. Le fichier `.env.example` sert de modèle et peut être versionné sans contenir de véritable secret.

### Vérification du code

Pour vérifier la qualité du code JavaScript avec ESLint, exécuter :

```bash
npm run lint
```

Cette commande permet de détecter certaines erreurs et de vérifier le respect des règles de programmation définies dans le projet.

## Obstacles rencontrés

- Projet initialement situé dans un sous-dossier.
- Présence d'un remote Git `origin` déjà configuré.
- Difficultés liées à l'authentification GitHub.
- Node.js absent de l'environnement au début du projet.
- Avertissements lors de l'installation des dépendances avec `npm install`.
- Plusieurs vulnérabilités signalées initialement par `npm audit` : 32 au départ. Après les mises à jour, une vulnérabilité indirecte liée au paquet `tar` reste à examiner.
- Avertissement concernant le script d'installation du module `sqlite3`.
- Erreur `EADDRINUSE` lorsque le port 4000 était déjà utilisé par un autre processus.
- Difficulté de compatibilité du module `sqlite3` lors du déploiement sur Render.

## Déploiement

L'application est déployée sur la plateforme Render.

Les principales étapes du déploiement sont les suivantes :

1. Connecter le dépôt GitHub à Render.
2. Sélectionner la branche `main`.
3. Configurer la commande de construction :

```bash
npm install && npm rebuild sqlite3 --build-from-source
```

4. Configurer la commande de démarrage :

```bash
npm run init-db && npm start
```

5. Ajouter la variable d'environnement `JWT_SECRET` dans les paramètres de Render, avec une valeur secrète et suffisamment longue.
6. Lancer le déploiement.

**URL de l'application :** https://menuscol.onrender.com

### Difficulté rencontrée : sqlite3

Lors du déploiement, j'ai rencontré une difficulté liée au module `sqlite3`. Ce module nécessite une compilation compatible avec l'environnement utilisé par Render.

Pour résoudre ce problème, j'ai ajouté la commande suivante dans la phase de construction :

```bash
npm rebuild sqlite3 --build-from-source
```

Cette commande permet de reconstruire le module à partir de ses sources dans l'environnement de déploiement.

### Limite du plan gratuit

Le plan gratuit utilisé pour l'hébergement présente une limite concernant le stockage de la base de données SQLite.

La commande de démarrage configurée sur Render est `npm run init-db && npm start`. Elle réinitialise donc la base de données **à chaque démarrage du service**, en supprimant puis en recréant les tables. Les données enregistrées peuvent ainsi être perdues à chaque démarrage.

Cette solution convient pour une démonstration ou un environnement de test, mais elle n'est pas adaptée à une utilisation en production avec des données à conserver durablement.

## Comptes de test

Les identifiants des comptes de démonstration (parent et cuisine centrale) sont disponibles dans le fichier `src/db/seed.js`.

Les mots de passe ne sont pas indiqués dans ce README.

## Vulnérabilités identifiées

Les principales vulnérabilités repérées pendant l'analyse du projet sont les suivantes :

| Vulnérabilité | Statut |
|---|---|
| Routes administrateur accessibles sans authentification | Corrigée |
| Accès possible aux enfants et aux allergies d'autres familles | Corrigée |
| Injection SQL via le paramètre `ecole` | Corrigée |
| Mots de passe stockés en clair | À corriger |
| Secret JWT présent directement dans le code source | Corrigée : déplacé dans le fichier `.env` |
| Dépendances obsolètes ou vulnérables | Partiellement corrigée : 32 vulnérabilités initiales, puis 1 restante après les mises à jour |

Pour plus de détails sur les risques identifiés, leur classification et les mesures de correction, consulter la **note d'analyse de sécurité MenuScol** remise avec le projet.