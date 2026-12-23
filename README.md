# Wargame Utilitary

Outil familial indépendant en français pour créer des listes **Age of Fantasy: Skirmish**. L'interface est conçue spécifiquement pour ce projet, sans reproduire l'apparence d'Army Forge. Application non affiliée à One Page Rules.

## Windows — version portable

1. Ouvrir [Actions → Windows portable](https://github.com/aurelien-blot/wargame-utilitary/actions/workflows/windows.yml).
2. Télécharger l'artefact **Wargame-Utilitary-Portable** de la dernière exécution réussie (connexion GitHub nécessaire).
3. Décompresser le ZIP puis lancer le fichier `Wargame-Utilitary-Portable.exe`. Aucun installateur ni Node.js nécessaire. Il ouvre une application locale dans le navigateur par défaut (127.0.0.1). Laisser la console ouverte pendant l'utilisation. Windows peut signaler le fichier non signé.
4. Cliquer sur **Mettre à jour les armées** pour télécharger les livres officiels Skirmish accessibles, avec les références de visuels. Internet est nécessaire pour la synchronisation et le premier chargement des photos. Les livres, listes et visuels déjà chargés dans le mode web restent ensuite sur le PC.

## Démarrer depuis Git avec mise à jour automatique

Installer Git et Node.js 22 ou ultérieur sur Windows, puis cloner une seule fois le dépôt :

```powershell
git clone https://github.com/aurelien-blot/wargame-utilitary.git
cd wargame-utilitary
.\Lancer.cmd
```

Ensuite, double-cliquer sur `Lancer.cmd` ou exécuter `npm start` depuis le dépôt. Le lanceur exécute **`git pull --ff-only`** avant de démarrer le serveur et d'ouvrir le navigateur. Si la connexion est indisponible, que Git n'est pas installé ou que des changements locaux empêchent le pull, il affiche un avertissement et démarre la version déjà présente sans écraser les fichiers. Aucun `npm install` n'est nécessaire pour ce mode. `npm run local` permet volontairement de démarrer sans mise à jour. Un ZIP portable seul n'est pas un clone Git et ne peut donc pas se mettre à jour avec `git pull`.

## Utilisation

### Nouveautés v0.5

- Atelier repensé en trois zones : **Recruter**, **Ma troupe**, **Équiper**. Recherche insensible aux accents, filtre par faction ou héros, tri par nom ou coût, sélection d'équipement en cliquant sur son libellé, conservation du défilement et affichage adapté aux écrans étroits.
- Lexique révisé à partir de l'inventaire des 48 livres officiels : noms de figurines, armes, sorts, capacités, équipements et sections. Les expressions complètes sont prioritaires et les accords sont gérés par genre et nombre. Aucune traduction partielle mot à mot : un terme qui n'est pas reconnu reste en anglais et est signalé dans le menu français.
- Les corrections révisées sont prioritaires sur les anciennes traductions automatiques. Les nouvelles corrections personnelles ont la priorité maximale. Les anciennes traductions locales ne sont pas supprimées.
- Les descriptions complètes des règles et sorts restent téléchargées depuis la source : « Catalogue en français » permet leur traduction sur ce PC ou de reprendre les descriptions automatiquement traduites précédemment. Les valeurs numériques sont vérifiées avant d'enregistrer le résultat, et les termes de jeu courants sont harmonisés. Une traduction automatique n'est pas une traduction officielle ni une validation sémantique des règles.
- L'audit linguistique compare les libellés du catalogue réel à la couverture du lexique. Les tests du navigateur vérifient notamment la recherche, les filtres, les points, les infobulles et le PDF.

### Nouveautés v0.4

- Les vignettes sont associées aux identifiants de profils par le champ produit fourni par Army Forge ; cliquer dessus ouvre la galerie des vues disponibles. Les visuels de la figurine peuvent différer de l'équipement choisi. Aucune photo n'est inventée pour les profils qui n'en publient pas.
- Le mode web charge à la demande les images publiques du CDN One Page Rules, les conserve dans le cache local `images` et les réutilise hors ligne. Aucune image n'est distribuée dans le dépôt ou le portable. Le mode Electron utilise directement les références publiques.
- Survoler, cliquer ou sélectionner une capacité au clavier affiche sa définition de règle. Une définition propre au livre est prioritaire sur le lexique général. Les traductions enregistrées sont utilisées ; faute de traduction, le texte source est affiché avec un avertissement.
- Le dialogue PDF propose d'inclure les vignettes lorsqu'elles sont disponibles ; décocher cette option pour une impression économique. Les images restent la propriété de leurs auteurs.

### Nouveautés v0.3

- **Organisation des forces** : les limites de la version 3.6.1 ont été vérifiées dans le PDF officiel du 26 novembre 2026. À 300 pts : 1 héros, 2 exemplaires maximum d'une même unité, 105 pts par unité, 5 unités, résistance totale 30. À 600 pts : 2 héros, 3 exemplaires, 210 pts par unité, 10 unités, résistance totale 60. Les alertes distinguent le budget, les plafonds, les héros uniques et les configurations invalides. Le joueur peut désactiver l'organisation optionnelle ou autoriser les monstres et véhicules.
- **Catalogue français** : dictionnaire élargi pour les règles, variantes et équipements. Le bouton Catalogue en français permet de compléter les noms, descriptions, sorts et options avec le traducteur local de Chrome 138+ ou Edge compatible. Le premier téléchargement du modèle nécessite Internet ; la traduction est ensuite conservée sur le PC. Le compteur signale les textes encore à traduire. La traduction automatique doit être relue avant de considérer le catalogue intégralement vérifié.
- **Feuille de bataille** : les deux formats regroupent les profils strictement identiques, impriment les trois caractéristiques, les armes avec portée/attaques/PA/règles, une case par blessure et des explications de règles. Les alertes restent visibles à l'impression. La fiche détaillée ajoute le suivi des tours, états et options.
- Références : [règles officielles Skirmish](https://www.onepagerules.com/games/age-of-fantasy-skirmish) (Core Rules v3.6.1) et [documentation de conversion Army Forge Studio](https://army-forge.onepagerules.com/studio/docs/balval).

- Créer une liste, indiquer le prénom du joueur et le budget de points (300 ou 600 pts, par exemple).
- Sélectionner une ou plusieurs factions, recruter les unités puis sélectionner les options proposées.
- Le calcul utilise les prix fournis par le catalogue, avec priorité aux coûts propres à l'unité. Les profils affichent la qualité, la défense, les armes et les règles.
- Modifier, dupliquer, retirer les unités, créer et supprimer les listes. Les listes sont sauvegardées localement. Le JSON exporté conserve un instantané des livres utilisés.
- Imprimer ou enregistrer un PDF A4 : **liste compacte** ou **fiches par unité**, avec suivi des activations, états et blessures.
- Pour préserver les anciens points, une liste conserve la version des livres qui lui ont été associés. L'actualisation du catalogue n'écrase pas ces instantanés.
- Original accessible en survol. L'écran Catalogue en français permet de compléter ou corriger les termes et textes.

## Sources et limites connues

- Les statistiques et options ne sont pas fournies avec ce dépôt. Elles sont téléchargées localement depuis le service public [Army Forge](https://army-forge.onepagerules.com/). Le script utilise des points d'accès publiquement observés par les outils communautaires (`api/army-books`, jeu 5 et `api/rules/common/5`). Ce n'est pas une API officiellement documentée ni garantie stable.
- Les catalogues, traductions personnelles et listes ne sont jamais commis au dépôt ; pas d'images ni de textes d'univers reproduits. Le téléchargement concerne les livres officiels accessibles. En cas d'erreur sur un livre, le catalogue précédent est conservé.
- Format JSON source : importer un ou plusieurs objets Army Forge contenant `units` et `upgradePackages`. Les fichiers d'export des listes propres à cette application ont un format différent.
- Le contrôle réel du 23 décembre 2026 a confirmé 48 livres officiels v3.6.1, 645 profils et 5 379 options applicables aux profils avant contrôle des prérequis. Deux livres sont explicitement vides dans la source : Guilds of the Nexus et Rift Daemons. Ils sont visibles mais non sélectionnables. Le workflow de catalogue compare les profils et prix à la source et tente les choix individuels et conditionnels.
- **La parité complète avec Army Forge v3.6 n'est pas encore garantie** : les interactions rares, les effets modifiant les caractéristiques, les traductions et les sorts restent à vérifier dans leurs combinaisons. Les options sans cible actuellement disponible sont affichées mais désactivées jusqu'à acquisition de la cible ; aucun point n'est facturé pour un remplacement impossible.
- Les options coûtées « all » ou « exactly » sont appliquées une fois par sélection avec le coût spécifique fourni ; « any » et « up to » permettent plusieurs exemplaires dans les limites du profil. Les chaînes de remplacements sont résolues à partir des équipements acquis.
- Outil non officiel ; les données et marques d'OPR appartiennent à leurs titulaires. Pour une redistribution du catalogue ou de traductions intégrales, demander l'autorisation appropriée.

## Développement

Node.js 26+ pour le portable autonome, Node.js 22+ pour le serveur web et les tests :

```powershell
npm test
npm start
npm run portable
```

Alternative locale sans mise à jour : `node server.cjs --open`. Le mode navigateur et le portable autonome utilisent la boîte de dialogue d'impression pour le PDF (choisir Enregistrer au format PDF). Le dossier de stockage est distinct de celui d'Electron. Pour la variante Electron, installer les dépendances avec `npm install`, puis `npm run desktop` ou `npm run portable:electron`.

La suite de tests utilise uniquement des exemples fictifs. Le diagnostic facultatif `node scripts/live-check.cjs` contacte Army Forge et affiche les nombres de livres, de profils et de configurations non interprétées sans sauvegarder de catalogue.

## Version 0.6.1 — carnet de campagne

- **520 aides de jeu françaises intégrées** (capacités et sorts du catalogue de référence du 23 décembre 2026), rédigées sous forme de notes de jeu originales et non officielles. L’empreinte du texte source sert de clé : une règle modifiée ou inconnue est signalée au lieu de recevoir une ancienne description. Les corrections manuelles restent prioritaires. Ni traduction automatique ni téléchargement d’un modèle n’est nécessaire pour les entrées connues. Les nombres de couverture sont vérifiés par le diagnostic de lexique ; la vérification sémantique exhaustive de chaque interaction reste distincte de ce diagnostic.
- Survol ou focus des capacités et du grimoire des lanceurs de sorts, avec les effets associés de plus de 200 règles et sorts lorsque leur définition est disponible ; les notes sont également utilisées dans le PDF.
- Tableau A4 compact avec armes, coût, Q/D/R, équipements et cases de blessures, regroupement des exemplaires identiques. Les images sont facultatives (désactivées par défaut) et le détail des règles et sorts est imprimable ou non. Les fiches détaillées restent disponibles.
- Interface originale de carnet de campagne avec une illustration de paysage fantastique créée pour ce projet, sans reproduire l’interface ni les illustrations d’Army Forge.

