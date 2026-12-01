# ZepBot

Bot Discord développé en Node.js permettant d'automatiser la récupération d'informations web et l'exécution de tâches planifiées sur un serveur Discord.

## Fonctionnalités
- Exécution automatique de tâches quotidiennes planifiées (cron).
- Collecte et mise en forme de données web via navigation headless.
- Commandes utilitaires et outils de modération pour la gestion du serveur.

## Stack technique
- **Runtime & Langage :** Node.js, JavaScript
- **Librairies :** discord.js, Puppeteer
- **Hébergement :** Machine virtuelle Linux (Ubuntu 24.04) sur Oracle Cloud

## Installation et lancement
1. Cloner le dépôt et installer les dépendances : `git clone https://github.com/aurelienp29/zepBot.git && cd zepBot && npm install`
2. Configurer les variables d'environnement (token du bot, identifiants des salons) dans un fichier `.env` à partir du modèle fourni.
3. Lancer le bot avec `node index.js`.
