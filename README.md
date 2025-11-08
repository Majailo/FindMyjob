# FindmyJob

Application de recherche d'emploie avec possibilité pour les entreprises de deposer des annonces et pour les chercheurs d'emploie de postuler aux annonces avec leurs profile connecté.

**Fonctionnalités principales:**

-Gestion d’annonces d’emploi : création, consultation, filtrage.

-Interface administrateur complète: gestion des utilisateurs, annonces, candidatures.

-Formulaire dynamique pour la création/modification d’annonces

-Services de communication centralisés via service/ et fetch/

-Interface utilisateur réactive et responsive

-Séparation entre front-end et serveur Node

**Technologies utilisées:**

-**Front-end** :React.js avec JSX et Vite.

-**Back-end** :Node.js / Express.js pour le serveur HTTP.

-**SCSS** pour la gestion du style.

-**API REST** pour la communication entre le front et le back.

-Services JS gérant les interactions CRUD (Create, Read, Update, Delete).

**Structure**

**Le dossier src/component est organisé par domaine fonctionnel :**

**-Admin/** : toutes les pages et composants relatifs à la gestion d’administration.

**-emploi/** : pages de recherche, filtres et affichage des offres.

**-formAnnonce/** : formulaire de publication d’annonce.

**-shared/** : composants communs tels que Button, Input, Navbar, Notif ou SVG.

**-service/** : fonctions utilitaires et services pour les requêtes vers le backend.

**-fetch/** regroupe les appels API comme : fetch.addData.
service.js, fetch.getData.service.js,ect..

Pour effectué des tests vous trouverez un exemple BDD avec le fichier (**BDD_script**) avec Postgresql utilisé pour ce projet.

Ce projet est distribué à des fins éducatives dans le cadre d'un projet EPITECH durant l'année PréMSC à Montpelier.
Vous etes libre de réutilser ce code pour de nouveaux projets.

## Authors

-[@Majailo](https://github.com/Majailo/)

-[@Lucas Lucas-Josephh](https://github.com/Lucas-Josephh/)
