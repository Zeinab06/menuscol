# MenuScol

npm install
npm run init-db
npm start

http://localhost:4000

# MenuScol

Application web de menus et d'inscriptions cantine (API Node.js/Express, base SQLite).

## Prérequis
- Node.js (version LTS) et Git

## Installation
1. Cloner le dépôt : `git clone https://github.com/Zeinab06/menuscol.git`
2. Entrer dans le dossier : `cd menuscol`
3. Installer les dépendances : `npm install`
4. Initialiser la base : `npm run init-db`
5. Lancer l'application : `npm start`
6. Ouvrir http://localhost:4000

## Obstacles rencontrés
projet dans un sous-dossier,
remote `origin` existant, 
authentification GitHub, 
Node.js absent, 
avertissements de `npm install`
npm install : 32 vulnérabilités et paquets abandonnés signalés (request, hawk, boom...), non corrigés pour l'instant.
sqlite3 : avertissement sur son script d'installation.
npm run init-db : supprime et recrée toutes les tables (DROP TABLE), donc efface les données.
Le serveur tourne sur le port 4000 (écrit en dur dans app.js).

## Configuration
(à compléter quand tu auras créé le `.env`)

## Déploiement
(à compléter quand tu auras déployé l'app)

## Comptes de test :
l'email sophie.leroy@mail.fr (parent) et admin@cuisine-centrale.fr (cuisine centrale), sans écrire les mots de passe : renvoie vers src/db/seed.js.

## Vulnérabilités identifiées 

Routes admin sans authentification
Accès aux enfants et allergies d'autres familles
Injection SQL (paramètre ecole)
Mots de passe en clair
Secret JWT dans le code