Chroniques de l'Anormalité

Application web (PWA) pour un jeu de rôle inspiré de Lord of the Mysteries. Gratuite, sans pub, pour jouer entre amis.

Héberger (GitHub Pages)

1. Dépôt GitHub → Settings → Pages → branche main, dossier / (root).
2. Fichiers à la racine : index.html, manifest.json, sw.js, three.min.js, icon.svg, icon-192.png, icon-512.png. Les noms sont sensibles à la casse.
3. Pour mettre à jour : remplace index.html (Add file → Upload files). Ouvre le site avec ?v=2 pour contourner le cache.

Configurer Firebase (comptes et parties en ligne)

1. console.firebase.google.com → nouveau projet → ajoute une application Web, copie la config dans index.html (objet firebaseConfig).
2. Authentication → Sign-in method → active Adresse e-mail/Mot de passe.
3. Realtime Database → créer une base. Onglet Règles → colle le contenu de database.rules.json → Publier.
4. Authentication → Settings → Domaines autorisés : ajoute ton-nom.github.io.

Règles de sécurité (database.rules.json)

• users/{uid} : lecture et écriture réservées à son propriétaire.
• games/{code}/gm : seul le Gardien (celui qui a créé la partie) lit et écrit.
• sheets/{uid} : écrit par son joueur, lu par ce joueur et le Gardien.
• pub, members, rolls : lus par les membres de la partie ; chacun n'écrit que ses jets et sa fiche publique, le Gardien peut tout corriger.

Sauvegardes

Chaque personnage porte schema (version) et updatedAt. Au chargement, la copie la plus récente (locale ou cloud) est gardée. Les anciennes fiches sont migrées automatiquement (migrateChar). Export/import JSON depuis l'accueil.

Ajouter une Voie ou du contenu

Le code source est découpé en parties (A.js données, B*.js fiche, POW.js pouvoirs, RITUELS.js, etc.) assemblées par build.py. Une Voie s'ajoute dans PATHS (A.js), ses pouvoirs dans la table des pouvoirs, puis python3 build.py.

Tests

npm i playwright puis node tests.js index.html : vérifie degrés de réussite, tirages, Corruption, dérivés, migration, synchro et annuler.
