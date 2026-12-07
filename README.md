## 🌿 FloraDesk — Système de Gestion d'Inventaire Horticole

FloraDesk est une application web moderne et modulaire dédiée à la gestion de stock d'une pépinière. Elle permet de suivre l'inventaire des plantes en temps réel, de calculer les indicateurs clés de performance (KPIs) et d'adapter l'arrosage grâce aux données météorologiques en direct.

✨ Fonctionnalités Principales

📊 Tableau de Bord Dynamique (KPIs) :

Nombre total de références en catalogue.

Cumul des unités disponibles en stock.

Calcul automatique de la valeur financière totale du stock (en DH).

🌱 Gestion Complète du Stock (CRUD) :

Ajout, modification et suppression de plantes via des fenêtres modales interactives.

Validation des formulaires en temps réel par expressions régulières (Regex) avec gestion des messages d'erreur.

Alerte visuelle « Stock critique » automatique lorsque la quantité d'une plante est inférieure ou égale à 5.

Persistance des données locale via localStorage avec initialisation depuis un fichier JSON.

🔍 Recherche, Filtrage et Tri Combinés :

Recherche instantanée par nom commun ou nom scientifique.

Filtrage dynamique par catégorie (mis à jour automatiquement lors de l'ajout/suppression).

Tri multi-critères : alphabétique (A-Z / Z-A), prix et quantité en stock (croissant / décroissant).

🌦️ Module Météo & Aide à l'Arrosage :

Recherche météorologique par ville via l'API Open-Meteo (Geocoding + Forecast).

Affichage de la température, de la vitesse du vent, des précipitations, de la probabilité de pluie et d'une icône météo dynamique.

Recommandation intelligente d'arrosage (alerte automatique pour ne pas arroser en cas de pluie ou de forte probabilité de précipitations).

🛠️ Stack Technique

HTML5 (Structure sémantique)

Tailwind CSS (Design responsive et moderne)

JavaScript ES6+ (Modules natifs) : Architecture découpée en responsabilités uniques (api, storage, data, search, dashboard, ui, validation, main).

Font Awesome 6 (Iconographie)

APIs Externes :

Open-Meteo Geocoding API

Open-Meteo Weather Forecast API

📁 Architecture du Projet

FloraDesk/
├── index.html              # Interface principale de l'application
├── data/
│   └── plants.json         # Jeu de données initial des plantes
├── src/
│   ├── style.css           # Feuille de style Tailwind CSS
│   └── assets/             # Logos et ressources graphiques
└── js/
    ├── main.js             # Point d'entrée et initialisation des modules
    ├── api.js              # Appels fetch (JSON local + API Open-Meteo)
    ├── storage.js          # Gestion du localStorage
    ├── data.js             # Logique CRUD (Création, Édition, Suppression)
    ├── search.js           # Recherche, filtrage et tri combinés
    ├── dashbored.js        # Calcul et mise à jour des statistiques (KPIs)
    ├── ui.js               # Manipulation du DOM, rendu des cartes, modales et météo
    └── validation.js       # Validation des champs de formulaire (Regex)


🚀 Installation et Lancement

Ce projet utilise les ES6 Modules (type="module"), il nécessite donc un serveur local pour fonctionner correctement (afin d'éviter les restrictions CORS liées au chargement du fichier plants.json).

Cloner le dépôt :

git clone https://github.com/votre-utilisateur/floradesk.git
cd floradesk


Lancer le projet :

Avec VS Code : Faites un clic droit sur index.html puis sélectionnez "Open with Live Server".

Avec Vite / Node.js :

npm install
npm run dev


🎯 Aperçu de la Logique Métier

Non-mutation des données : Le tri et le filtrage opèrent sur un clone du tableau principal ([...plants]) afin de préserver l'ordre d'origine des données en mémoire.
