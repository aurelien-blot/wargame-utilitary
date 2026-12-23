# Wargame Utilitary

Outil familial indépendant en français pour créer des listes **Age of Fantasy: Skirmish**. L'interface est conçue spécifiquement pour ce projet, sans reproduire l'apparence d'Army Forge. Application non affiliée à One Page Rules.

## Windows — version portable

1. Ouvrir [Actions → Windows portable](https://github.com/aurelien-blot/wargame-utilitary/actions/workflows/windows.yml).
2. Télécharger l'artefact **Wargame-Utilitary-Portable** de la dernière exécution réussie (connexion GitHub nécessaire).
3. Décompresser le ZIP puis lancer le fichier `Wargame-Utilitary-Portable.exe`. Aucun installateur ni Node.js nécessaire. Il ouvre une application locale dans le navigateur par défaut (127.0.0.1). Laisser la console ouverte pendant l'utilisation. Windows peut signaler le fichier non signé.
4. Cliquer sur **Mettre à jour les armées** pour télécharger les livres officiels Skirmish accessibles. Internet est nécessaire uniquement pour la synchronisation. Les livres et listes restent ensuite sur le PC.

## Utilisation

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

Node.js 26+ pour le portable autonome, Node.js 22+ pour les tests et Electron :

```powershell
npm install
npm test
npm start
npm run portable
```

Alternative locale sans Electron : `node server.cjs`, puis ouvrir http://127.0.0.1:38471 dans le navigateur. Sous Windows, `Lancer.cmd` effectue ces étapes. Le mode navigateur et le portable autonome utilisent la boîte de dialogue d'impression pour le PDF (choisir Enregistrer au format PDF). Le dossier de stockage est distinct de celui d'Electron. La variante Electron avec enregistrement PDF direct peut être construite avec `npm run portable:electron`.

La suite de tests utilise uniquement des exemples fictifs. Le diagnostic facultatif `node scripts/live-check.cjs` contacte Army Forge et affiche les nombres de livres, de profils et de configurations non interprétées sans sauvegarder de catalogue.
