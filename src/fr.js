(function(root){
const exact={
"Brute Clans":"Clans de brutes","Change Disciples":"Disciples du changement","Chivalrous Kingdoms":"Royaumes chevaleresques","Crazed Zealots":"Zélotes fanatiques","Daemons of Change":"Démons du changement","Daemons of Lust":"Démons de la luxure","Daemons of Plague":"Démons de la peste","Daemons of War":"Démons de la guerre","Deep-Sea Elves":"Elfes des profondeurs","Dragon Empire":"Empire du dragon","Duchies of Vinci":"Duchés de Vinci","Eternal Wardens":"Gardiens éternels","Furious Tribes":"Tribus furieuses","Ghostly Undead":"Morts-vivants spectraux","Guilds of the Nexus":"Guildes du Nexus","Havoc Dwarves":"Nains du chaos","Havoc Warriors":"Guerriers du chaos","Hidden Syndicates":"Syndicats cachés","Hired Guards":"Gardes mercenaires","Lust Disciples":"Disciples de la luxure","Mercenaries":"Mercenaires","Merchant Unions":"Unions marchandes","Mummified Undead":"Morts-vivants momifiés","Ossified Undead":"Morts-vivants ossifiés","Outskirt Raiders":"Pillards des confins","Plague Disciples":"Disciples de la peste","Rift Daemons":"Démons de la faille","Shadow Stalkers":"Traqueurs des ombres","Shortling Alliances":"Alliances des petites gens","Sky-City Dwarves":"Nains des cités célestes","Trade Federations":"Fédérations marchandes","Treasure Hunters":"Chasseurs de trésors","War Disciples":"Disciples de la guerre",
"Orcs":"Orques","Human Empire":"Empire humain","High Elves":"Hauts Elfes","Wood Elves":"Elfes sylvains","Dark Elves":"Elfes noirs","Dwarves":"Nains","Volcanic Dwarves":"Nains volcaniques","Ogres":"Ogres","Goblins":"Gobelins","Ratmen":"Hommes-rats","Saurians":"Sauriens","Undead":"Morts-vivants","Vampiric Undead":"Morts-vivants vampiriques","Beastmen":"Hommes-bêtes","Halflings":"Halfelings","Kingdom of Angels":"Royaume des anges",
"Hero":"Héros","Tough":"Robuste","Fear":"Peur","Fast":"Rapide","Slow":"Lent","Flying":"Volant","Ambush":"Embuscade","Scout":"Éclaireur","Stealth":"Furtif","Impact":"Impact","Fearless":"Intrépide","Furious":"Furieux","Regeneration":"Régénération","Caster":"Lanceur de sorts","Poison":"Poison","Rending":"Déchirant","Reliable":"Fiable","Deadly":"Mortel","Blast":"Explosion","Indirect":"Indirect","AP":"PA","Sniper":"Tireur d’élite","Limited":"Limité","Counter":"Contre","Defense":"Défense","Quality":"Qualité","Shield":"Bouclier","Hand Weapon":"Arme de corps à corps","Hand Weapons":"Armes de corps à corps","Spear":"Lance","Spears":"Lances","Great Weapon":"Arme lourde","Great Weapons":"Armes lourdes","Bow":"Arc","Bows":"Arcs","Crossbow":"Arbalète","Crossbows":"Arbalètes","Sword":"Épée","Swords":"Épées","War Horse":"Cheval de guerre","Horse":"Cheval","Banner":"Bannière","Musician":"Musicien","Champion":"Champion","Warrior":"Guerrier","Warriors":"Guerriers","Knight":"Chevalier","Knights":"Chevaliers","Archer":"Archer","Archers":"Archers","Wizard":"Sorcier","Wizards":"Sorciers","Captain":"Capitaine","General":"Général","King":"Roi","Shaman":"Chaman","Chieftain":"Chef","Warlord":"Seigneur de guerre","Guard":"Garde","Guards":"Gardes","Militia":"Milice","Infantry":"Infanterie","Cavalry":"Cavalerie","Monster":"Monstre","Mount":"Monture","Wolf":"Loup","Wolves":"Loups","Dragon":"Dragon","Troll":"Troll","Trolls":"Trolls","Giant":"Géant","Giants":"Géants","Skeleton":"Squelette","Skeletons":"Squelettes","Zombie":"Zombie","Zombies":"Zombies","Axe":"Hache","Axes":"Haches","Hammer":"Marteau","Hammers":"Marteaux","Claws":"Griffes","Bite":"Morsure","Pistol":"Pistolet","Rifle":"Fusil","Staff":"Bâton","Magic":"Magie","Heavy":"Lourd","Light":"Léger","Elite":"Élite","Veteran":"Vétéran","Forest":"Forêt","War":"Guerre","Iron":"Fer","Stone":"Pierre","Fire":"Feu","Ice":"Glace","Great":"Grand","Black":"Noir","Orc":"Orque","Goblin":"Gobelin","Dwarf":"Nain","Elf":"Elfe","Human":"Humain",
"Replace":"Remplacer","Upgrade":"Améliorer","All":"Tous","any":"au choix","Any":"Au choix","one":"un","One":"Un","with":"avec","by":"par","model":"figurine","models":"figurines","may":"peut","Take":"Prendre","Choose":"Choisir","up to":"jusqu’à","any one":"un au choix","all models":"toutes les figurines","one model":"une figurine","free":"gratuit"
};
Object.assign(exact,{
"Orc Leader":"Chef orc","Orc Master":"Maître orc","Hobswampling":"Hob des marais","Bone Shooter":"Archer d’os","Iron Guard":"Garde de fer","Iron Master":"Maître de fer","Dual Hand Weapons":"Deux armes de mêlée","Dual Hand Weapon":"Deux armes de mêlée","Hand Weapon":"Arme de mêlée","Hand Weapons":"Armes de mêlée","Shortbow":"Arc court","Short Bow":"Arc court","Longbow":"Arc long","Long Bow":"Arc long","Sling":"Fronde","Strike":"Frappe","Tough":"Résistance","Ferocious":"Féroce","Furious":"Furieux","AP":"Perforation","Assault":"Assaut","Strider":"Arpenteur","Melee Slayer":"Tueur en mêlée","Ranged Slayer":"Tueur à distance","Brace":"Préparation","Bane":"Fléau","Destroyer":"Destructeur","Ravage":"Ravage","Fortified":"Fortifié","Melee Evasion":"Esquive en mêlée","Ranged Evasion":"Esquive à distance","Parry":"Parade","Surge":"Déferlement","Precision Target":"Cible précise","Holy":"Sacré","Death Cheater":"Trompe-la-mort","Blood Seeker":"Assoiffé de sang","Tribe Master":"Maître de tribu","Great Devourer":"Grand dévoreur","Master Shaman":"Maître chaman","Hunt Master":"Maître de la chasse","War Chief":"Chef de guerre","Army Standard Bearer":"Porte-étendard","Heavy Tusk":"Défense lourde","Heavy Tusks":"Défenses lourdes","Rough Horn":"Corne rugueuse","Sharp Tusks":"Défenses acérées","Great Horns":"Grandes cornes","Frost Blast":"Souffle de givre","Icicle Blast":"Jet de glaçons","Shatter-Horns":"Cornes briseuses","Throwing Knife":"Couteau de lancer","Throwing Knives":"Couteaux de lancer","Poisoned Knife":"Couteau empoisonné","Poisoned Knives":"Couteaux empoisonnés","Throw Rocks":"Lancer de rochers","Warrior":"Guerrier","Leader":"Chef","Master":"Maître","Shooter":"Tireur","Shooters":"Tireurs","Swordsman":"Épéiste","Swordsmen":"Épéistes","Spearman":"Lancier","Spearmen":"Lanciers","Greatsword":"Espadon","Halberd":"Hallebarde","Lance":"Lance","Mace":"Masse","Club":"Gourdin","Dagger":"Dague","Daggers":"Dagues","Knife":"Couteau","Knives":"Couteaux","Claw":"Griffe","Fist":"Poing","Fists":"Poings","Tail":"Queue","Wings":"Ailes","Armour":"Armure","Armor":"Armure","Heavy Armor":"Armure lourde","Light Armor":"Armure légère","Poisoned":"Empoisonné","Mounted":"Monté","Rider":"Cavalier","Riders":"Cavaliers","Chariot":"Char","Boar":"Sanglier","Bear":"Ours","Spider":"Araignée","Bat":"Chauve-souris","Beast":"Bête","Beasts":"Bêtes","Hound":"Molosse","Hounds":"Molosses","Hunter":"Chasseur","Hunters":"Chasseurs","Assassin":"Assassin","Priest":"Prêtre","Priestess":"Prêtresse","Mage":"Mage","Sorcerer":"Sorcier","Necromancer":"Nécromancien","Standard Bearer":"Porte-étendard","Banner Bearer":"Porte-bannière","Aura":"Aura","Hordes":"Hordes","Skeleton":"Squelette","Cursed Undead":"Morts-vivants maudits","Hold the Line":"Tenir la ligne","Regeneration":"Régénération","Unique":"Unique","Upgrade all models":"Améliorer toutes les figurines","Upgrade one model":"Améliorer une figurine","Upgrade any model":"Améliorer une figurine au choix","Upgrade with":"Ajouter","Replace all":"Remplacer toutes les","Replace any":"Remplacer au choix","Replace one":"Remplacer une"
});
Object.assign(exact,{
"Aircraft":"Aéronef","Artillery":"Artillerie","Immobile":"Immobile","Relentless":"Incessant","Sergeant":"Sergent","Shred":"Lacération","Spell Amplifier":"Amplificateur de sorts","Takedown":"Neutralisation","Thrust":"Estoc","Transport":"Transport","Unique Hero":"Héros unique",
"Agile":"Agile","Angelic Blessing":"Bénédiction angélique","Battle-Hardened":"Aguerri","Bestial":"Bestial","Bloodthirsty Fighter":"Combattant sanguinaire","Bounding":"Bondissant","Bravery":"Bravoure","Brutal":"Brutal","Brutal Gunner":"Tireur brutal","Brute Courage":"Courage des brutes","Buccaneer":"Boucanier","Caster Group":"Groupe de lanceurs de sorts","Changebound":"Lié au changement","Coordinate":"Coordination","Counter-Attack":"Contre-attaque","Crazed":"Dément","Crossing Attack":"Attaque au passage","Crossing Strike":"Frappe au passage","Dangerous Terrain Debuff":"Malus de terrain dangereux","Deathstrike":"Frappe mortelle","Decimate":"Décimation","Defense Debuff":"Malus de défense","Defensive Frenzy":"Frénésie défensive","Delayed Action":"Action retardée","Demolish":"Démolition","Destructive":"Destructeur","Disintegrate":"Désintégration","Dodge":"Esquive","Drakesworn":"Juré aux dragons","Empyrean Spirit":"Esprit empyréen","Ethereal":"Éthéré","Evasive":"Évasif","Exotic Gear":"Équipement exotique","Extended Buff Range":"Portée des bonus étendue","Extra Reach":"Allonge supplémentaire","Fortified Growth":"Croissance fortifiée","Fracture":"Fracture","Fragment":"Fragmentation","Gloom-Mist":"Brume obscure","Good Fighter":"Bon combattant","Good Shot":"Bon tireur","Grounded Defense":"Défense ancrée","Grounded Evasion":"Esquive ancrée","Grounded Precision":"Précision ancrée","Grounded Protection":"Protection ancrée","Grounded Speed":"Vitesse ancrée","Guarded":"Protégé","Guardian":"Gardien","Harassing":"Harcèlement","Havocbound":"Lié au chaos","Hazardous":"Dangereux","Heavy Impact":"Impact lourd","Highborn":"Noble","Hit & Run":"Frapper et fuir","Hit & Run Fighter":"Combattant frappe-et-fuite","Hit & Run Shooter":"Tireur frappe-et-fuite","Ignores Cover":"Ignore le couvert","Ignores Regeneration":"Ignore la régénération","Imprecise":"Imprécis","Increased Shooting Range":"Portée de tir accrue","Infiltrate":"Infiltration","Instinctive":"Instinctif","Lacerate":"Lacérer","Lucky":"Chanceux","Lustbound":"Lié à la luxure","Melee Shrouding":"Voile de mêlée","Mend":"Réparation","Mind Control":"Contrôle mental","Mischievous":"Malicieux","Morale Debuff":"Malus de moral","Nimble":"Leste","No Retreat":"Pas de retraite","Obliterate":"Anéantissement","Ossified":"Ossifié","Pierce":"Percer","Piercing Charge":"Charge perforante","Piercing Feat":"Exploit perforant","Piercing Fighter":"Combattant perforant","Piercing Frenzy":"Frénésie perforante","Piercing Marksman":"Tireur perforant","Piercing Shooter":"Tireur perforant","Piercing Shooting Mark":"Marque de tir perforant","Piercing Spotter":"Observateur perforant","Piercing Tag":"Marque perforante","Piercing Target":"Cible perforante","Piercing Warrior":"Guerrier perforant","Plaguebound":"Lié à la peste","Precise":"Précis","Precision Attacks":"Attaques précises","Precision Charge":"Charge précise","Precision Debuff":"Malus de précision","Precision Feat":"Exploit de précision","Precision Fighter":"Combattant précis","Precision Fighting Mark":"Marque de mêlée précise","Precision Frenzy":"Frénésie précise","Precision Growth":"Croissance précise","Precision Shooter":"Tireur précis","Precision Spotter":"Observateur précis","Precision Tag":"Marque de précision","Predator":"Prédateur","Primal":"Primal","Protected":"Protégé","Protection Feat":"Exploit de protection","Puncture":"Perforation","Purge":"Purge","Quick":"Vif","Quick Shot":"Tir rapide","Quick Throw":"Lancer rapide","Raider":"Pillard","Ranged Shrouding":"Voile à distance","Rapid Advance":"Avance rapide","Rapid Charge":"Charge rapide","Rapid Rush":"Course rapide","Re-Deployment":"Redéploiement","Reanimation":"Réanimation","Reap":"Moisson","Reckless Piercing":"Perforation téméraire","Reinforcement":"Renfort","Relentless Mark":"Marque incessante","Repel Ambushers":"Repousse les embusqués","Retaliate":"Riposte","Retreating Strike":"Frappe de retraite","Royal Legion":"Légion royale","Royal Warrior":"Guerrier royal","Runner":"Coureur","Savage":"Sauvage","Scourge":"Fléau","Screened":"Couvert","Scurry":"Filer","Shadowborn":"Né des ombres","Shatter":"Fracasser","Shielded":"Protégé par bouclier","Shrouded":"Voilé","Slayer":"Tueur","Smash":"Écrasement","Spawn":"Invocation","Speed Debuff":"Malus de vitesse","Speed Feat":"Exploit de vitesse","Spell Accumulator":"Accumulateur de sorts","Spell Conduit":"Canal de sorts","Spell Resistance":"Résistance aux sorts","Split":"Division","Steadfast":"Inébranlable","Sturdy":"Solide","Surprise Attack":"Attaque surprise","Swift":"Véloce","Takedown Strike":"Frappe neutralisante","Teleport":"Téléportation","Tenacious":"Tenace","Traversal":"Traversée","Union Assault":"Assaut de l’union","Unpredictable":"Imprévisible","Unpredictable Fighter":"Combattant imprévisible","Unpredictable Shooter":"Tireur imprévisible","Unstoppable":"Inarrêtable","Unwieldy":"Malcommode","Vale Oath":"Serment du val","Valiant":"Vaillant","Vanguard":"Avant-garde","Vengeance":"Vengeance","Versatile Defense":"Défense polyvalente","Versatile Expert":"Expert polyvalent","Versatile Reach":"Allonge polyvalente","Versatile Warrior":"Guerrier polyvalent","Vicious":"Vicieux","Vinci Tech":"Technologie de Vinci","Violent":"Violent","Warbound":"Lié à la guerre","Warden":"Gardien","Warding":"Protection","Wave-Step":"Pas des vagues","Wild Veil":"Voile sauvage"
});
// Lexique de jeu : traductions de locutions complètes, puis composition
// grammaticale limitée aux libellés nominaux. Jamais de remplacement mot à mot
// dans une phrase ni de mélange de mots anglais/français.
function block(target,source){for(const line of source.trim().split('\n')){const [key,...rest]=line.split('|');if(key&&rest.length)target[key.trim()]=rest.join('|').trim()}}
block(exact,`
Battle Master|Maître de bataille
Battle Angel|Ange de bataille
Battle Nun|Nonne guerrière
Battle Mage|Mage de bataille
Battle Mage Staff|Bâton de mage de bataille
Weapon Master|Maître d’armes
Elite Weapon Master|Maître d’armes d’élite
War Master|Maître de guerre
War Dancer|Danseur de guerre
Orc Boss|Chef orque
Orc Leader|Chef orque
Orc Master|Maître orque
Master Shaman|Maître chaman
Hunt Master|Maître de la chasse
Sea Master|Maître des mers
Bone Master|Maître des ossements
Iron Master|Maître de fer
Counter|Contre-attaque
AP|PA
Strider|Tout-terrain
Tough|Résistance
Caster|Lanceur de sorts
Hand Weapon|Arme de mêlée
Hand Weapons|Armes de mêlée
Dual Hand Weapon|Deux armes de mêlée
Dual Hand Weapons|Deux armes de mêlée
Shortbow|Arc court
Longbow|Arc long
Greatbow|Arc lourd
Handbow|Arbalète de poing
Handbows|Arbalètes de poing
Snipebow|Arc de précision
Blunderbuss|Tromblon
Matchlock Rifle|Fusil à mèche
Matchlock Rifles|Fusils à mèche
Matchlock Pistol|Pistolet à mèche
Matchlock Pistols|Pistolets à mèche
Firepowder Rifle|Fusil à poudre
Firepowder Pistol|Pistolet à poudre
Firepowder Pistols|Pistolets à poudre
War Horse|Cheval de guerre
Heavy Tusk|Défense massive
Heavy Tusks|Défenses massives
Heavy Bite|Morsure puissante
Heavy Trample|Piétinement puissant
Trample|Piétinement
Throw Rocks|Lancer de rochers
Throwing Weapon|Arme de jet
Throwing Weapons|Armes de jet
Throwing Axe|Hache de jet
Throwing Axes|Haches de jet
Throwing Spear|Lance de jet
Throwing Spears|Lances de jet
Throwing Dart|Fléchette
Throwing Darts|Fléchettes
Throwing Pick|Pic de jet
Throwing Star|Étoile de jet
Throwing Dagger|Dague de jet
Throwing Daggers|Dagues de jet
Greatsword|Espadon
Greataxe|Grande hache
Greathammer|Grand marteau
Greatmace|Grande masse
Great Weapon|Arme lourde
Great Weapons|Armes lourdes
Great Staff|Grand bâton
Great Staffs|Grands bâtons
Great Staffs and Strike|Grands bâtons et frappe
Sniper Rifle|Fusil de précision
Grenade Launcher|Lance-grenades
Flamethrower|Lance-flammes
Blowpipe|Sarbacane
Bone-Chilling Screech|Cri glaçant
Flame-Pistol|Pistolet incendiaire
Flame-Gun|Fusil incendiaire
Flame-Fists|Poings enflammés
Sky-Rifle|Fusil céleste
Sky-Rifles|Fusils célestes
Sky-Hammer|Marteau céleste
Sky-Pistol|Pistolet céleste
Sky-Pistols|Pistolets célestes
Sky-Pike|Pique céleste
Sky-Sword|Épée céleste
Sky-Captain|Capitaine des cieux
Master Sky-Hammer|Marteau céleste de maître
Rift Daemons|Démons de la faille
Brute Clans|Clans de brutes
Shortling Alliances|Alliances des petites gens
Shortling|Petite personne
Shortlings|Petites gens
Halflings|Halfelins
Men-at-Arms|Hommes d’armes
Foot Knight|Chevalier à pied
Errant Knight|Chevalier errant
Grail Knight|Chevalier du Graal
Quest Knight|Chevalier de la quête
Pledge Knight|Chevalier assermenté
Peasant Bowmen|Archers paysans
Peasant Levy|Levée paysanne
Mounted Peasant|Paysan monté
Scythed Ghost|Spectre à la faux
Death Rider|Cavalier de la mort
Night Scout|Éclaireur nocturne
Rat Ogre|Rat-ogre
Treeman|Homme-arbre
Treeman Brute|Homme-arbre brutal
Treeman Elder|Homme-arbre ancien
War-Eel Rider|Cavalier sur anguille de guerre
Daemon|Démon
Daemons|Démons
Beast Rider|Cavalier sur bête
Dragonkin|Draconide
Dragonkin Lord|Seigneur draconide
Dragonkin Captain|Capitaine draconide
Dragonkin Horseman|Cavalier draconide
Dragonkin Warrior|Guerrier draconide
Dragonkin Marksman|Tireur d’élite draconide
Hobswampling|Hob des marais
Hobswampling Leader|Chef des hobs des marais
Aether Master|Maître de l’éther
Aether Master Staff|Bâton de maître de l’éther
Automa|Automate
Automa-Boar|Sanglier automate
Automa-Horse|Cheval automate
Automa-Boar Rider|Cavalier sur sanglier automate
Automa-Horse Rider|Cavalier sur cheval automate
Steam-Suit|Armure à vapeur
Steam-Suit Champion|Champion en armure à vapeur
Jetpack Trooper|Soldat à réacteur dorsal
Bull Centaur|Centaure-taureau
Bull Centaur Champion|Champion centaure-taureau
Snake Lady|Dame-serpent
Snake Sister|Sœur-serpent
Snakeman|Homme-serpent
Shroom-Sniffers|Renifleurs de champignons
Lesser Change Horror|Horreur mineure du changement
Battle-Hardened|Aguerri
Hit & Run|Frappe et fuite
Hit & Run Fighter|Combattant frappe-et-fuite
Hit & Run Shooter|Tireur frappe-et-fuite
Repel Ambushers|Repousse les embuscades
Ambush Re-Deployment|Redéploiement en embuscade
Primal|Primitif
Unwieldy|Encombrant
Piercing Marksman|Tireur d’élite perforant
Precision Spotter|Observateur précis
Piercing Spotter|Observateur perforant
Extra Reach|Allonge accrue
Enhanced|Amélioré
Upgrade with|Ajouter un équipement
Upgrade with any|Ajouter les options souhaitées
Upgrade with one|Choisir une amélioration
Upgrade all models with|Équiper toutes les figurines
Upgrade all models with one|Choisir une amélioration pour toutes les figurines
Upgrade one model with|Équiper une figurine
Upgrade one model with one|Choisir une amélioration pour une figurine
Upgrade up to two models with one each|Équiper jusqu’à deux figurines, une amélioration chacune
Upgrade Giant Tusk-Beast with|Équiper la bête à défenses géante
Upgrade Royal Snake with one|Choisir une amélioration pour le serpent royal
Abbess|Abbesse
Banshee|Banshee
Berserker|Berserker
Brave|Brave
Changelings|Métamorphes
Chameleon|Caméléon
Corsair|Corsaire
Crew|Équipage
Cultists|Cultistes
Devourer|Dévoreur
Eternal|Éternel
Executioner|Bourreau
Fanatic|Fanatique
Fanatics|Fanatiques
Fiend|Démon
Gargoyle|Gargouille
Gator|Alligator
Geckos|Geckos
Ghoul|Goule
Grenadiers|Grenadiers
Grotesque|Grotesque
Harlequin|Arlequin
Harpy|Harpie
Immortal|Immortel
Infantrymen|Fantassins
Marksman|Tireur d’élite
Marksmen|Tireurs d’élite
Mummies|Momies
Monks|Moines
Mutant|Mutant
Paladin|Paladin
Penitents|Pénitents
Phantom|Fantôme
Praetorian|Prétorien
Ranger|Rôdeur
Reaper|Faucheur
Scholar|Érudit
Scorcher|Incendiaire
Screecher|Hurleur
Spectre|Spectre
Stalker|Traqueur
Thief|Voleur
Tormentor|Tourmenteur
Townfolk|Citadins
Vulture|Vautour
Werewolf|Loup-garou
Witch|Sorcière
Wraith|Spectre
Yeti|Yéti
Zeppelin|Dirigeable
Drunk|Ivrogne
Golem|Golem
Panther|Panthère
Reaver|Pillard
Scourges|Fléaux
Scourge Champion|Champion des fléaux
Sabre-Tooth|Dent-de-sabre
Vulturedactyl|Vautourdactyle
Ripjawdactyl Rider|Cavalier sur déchirodactyle
`);
// Révision des noms spécifiques relevés dans les 48 livres officiels.
block(exact,`
Aerea Guard|Garde aérien
Ancient Banshee|Banshee ancestrale
Balloon Rigger|Gréeur de ballon
Bearded Veteran|Vétéran barbu
Beast-Construct Rider|Cavalier sur bête artificielle
Berserker Thrower|Lanceur berserker
Blood Whipper|Fouetteur sanguinaire
Brother Hepalit|Frère Hepalit
Captain Blackfang|Capitaine Croc-Noir
Captain Kedseit|Capitaine Kedseit
Cave-Beast|Bête des cavernes
Chainrend|Brise-Chaînes
Champion of Change|Champion du changement
Champion of Lust|Champion de la luxure
Champion of Plague|Champion de la peste
Champion of War|Champion de la guerre
Change Acolyte Chanter|Acolyte chantre du changement
Change Birdman|Homme-oiseau du changement
Change Birdman Champion|Champion homme-oiseau du changement
Change Birdmen Disc Rider|Homme-oiseau sur disque du changement
Change Mutant|Mutant du changement
Claysoul Grenadier|Grenadier d’argile animée
Cleaverfang|Croc-Tranchant
Daemonic Guard Knight|Chevalier de la garde démoniaque
Deinonychus Rider|Cavalier sur deinonychus
Depth Horror|Horreur des profondeurs
Drake-Lion Paladin|Paladin sur drake-lion
Dread Knight|Chevalier de l’effroi
Duke Razvran|Duc Razvran
Elf Thrall|Elfe asservi
Eternal Bug Rider|Éternel sur insecte
Federation Negotiator Agent|Agent négociateur de la fédération
Federation Patrol Horseman|Patrouilleur monté de la fédération
Federation Trueshot Agent|Agent tireur d’élite de la fédération
Flayer Cavalry|Cavalerie des écorcheurs
Forest Watch|Sentinelle de la forêt
Frog-Mage|Mage-grenouille
Fury Champion of Change|Champion des furies du changement
Fury Champion of Lust|Champion des furies de la luxure
Fury Champion of Plague|Champion des furies de la peste
Fury Champion of War|Champion des furies de la guerre
Gamharl|Gamharl
Gator Veteran|Alligator vétéran
Gecko Champion|Champion gecko
Gereppetto|Gereppetto
Getrie Veikasip|Getrie Veikasip
Glaive Stalker|Traqueur au glaive
Great Mage Satloxatle|Grand mage Satloxatle
Gremyir & Milyazha|Gremyir et Milyazha
Grove Lancer|Lancier du bosquet
Gryph Hunter|Chasseur sur gryph
Gryph Rider|Cavalier sur gryph
Guard Attack Dogs|Chiens d’attaque de la garde
Guard Pit Champion|Champion de l’arène de la garde
Guard Pit Defender|Défenseur de l’arène de la garde
Hakatlo|Hakatlo
Hakemba|Hakemba
Hammer Elite|Élite au marteau
Hana & Haki|Hana et Haki
Hapari Harpy|Harpie hapari
Harbinger of Change|Messager du changement
Harbinger of Havoc|Messager du chaos
Harbinger of Lust|Messager de la luxure
Harbinger of Plague|Messager de la peste
Harbinger of War|Messager de la guerre
Herald of Death|Héraut de la mort
Hex-Fury|Furie ensorcelée
High Noble|Grand noble
Horror Champion of Change|Champion des horreurs du changement
Hunter Pet Hawk|Faucon familier des chasseurs
Hunter Stalker Cabalist|Cabaliste traqueur des chasseurs
Hunter Stalker Shadow|Traqueur de l’ombre des chasseurs
Ignatio|Ignatio
Infernal Siren|Sirène infernale
Ironpride|Fierté-de-Fer
Ivranik|Ivranik
Kikatle|Kikatle
Lady Navleva|Dame Navleva
Latmyir The Mad|Latmyir le Fou
Lithenote|Lithenote
Lucrezza|Lucrezza
Lust Bliss Archer|Archer extatique de la luxure
Lust Bliss Beast Rider|Cavalier sur bête extatique de la luxure
Lust Fiend Brute|Brute démoniaque de la luxure
Lust Mutant|Mutant de la luxure
Lust Twin Warrior|Guerrier jumeau de la luxure
Mambrecco|Mambrecco
Mantissa|Mantissa
Mercenary Hireling|Soldat à louer
Merchant Guard Feline|Félin de garde des marchands
Merchant Mechanical Breacher|Briseur mécanique des marchands
Merchant Mechanical Steed Rider|Cavalier sur destrier mécanique des marchands
Moonmire|Marais-Lunaire
Mourner Banshee|Banshee endeuillée
Myth-Steed Rider|Cavalier sur destrier mythique
Mythical Beast Knight|Chevalier sur bête mythique
Nasty Assassin|Assassin sournois
Ndwari Centaur Boss|Chef centaure ndwari
Octopus Hybrid|Hybride de pieuvre
Ogre Warrior|Guerrier ogre
Omoshu & Kothiz|Omoshu et Kothiz
Paladin Knight|Chevalier paladin
Pegasus Knight|Chevalier sur pégase
Penitent Archers|Archers pénitents
Pester Swarm|Nuée harcelante
Phantom Champion|Champion fantôme
Phoenix Warrior|Guerrier du phénix
Plague Harvester|Moissonneur de la peste
Plague Mutant|Mutant de la peste
Plague Slinger|Frondeur de la peste
Pterodactyl Rider|Cavalier sur ptérodactyle
Raider Great Prowler|Grand prédateur des pillards
Raider Plains-Hunter|Chasseur des plaines des pillards
Raider Plains-Protector|Protecteur des plaines des pillards
Raider Prowler Beast|Bête prédatrice des pillards
Rammit Den Geddul|Rammit Den Geddul
Ravenmen Mercenaries|Hommes-corbeaux mercenaires
Scout Nun|Nonne éclaireuse
Sentinel Centaur|Centaure sentinelle
Shade Scout|Éclaireur des ombres
Shield Berserker|Berserker au bouclier
Shooter-Fury|Furie tireuse
Skeleton Watch|Sentinelle squelette
Slaughter Sister|Sœur du massacre
Sling-Fury|Furie frondeuse
Spectre Champion|Champion spectral
Stitched Butcher|Boucher rapiécé
Stitched Zombies|Zombies rapiécés
Syndicate Bird Rider|Cavalier sur oiseau du syndicat
Syndicate Shifter Beast|Bête métamorphe du syndicat
Syndicate Stealth Master|Maître de la furtivité du syndicat
Teqi|Teqi
Tri-Hound Champion|Champion des molosses tricéphales
Tribe Brood Assassin|Assassin de la couvée de la tribu
Tribe Brood Trapper|Trappeur de la couvée de la tribu
Troll Boss|Chef troll
Vlasmyir|Vlasmyir
Volcanic Berserker|Berserker volcanique
Waheni Hunt Master|Maître de la chasse waheni
War Death-Monger|Marchand de mort de la guerre
War Gore Reavers|Pillards sanglants de la guerre
War Gore Warrior|Guerrier sanglant de la guerre
War Mutant|Mutant de la guerre
Water Elemental|Élémentaire d’eau
Waurgazg|Waurgazg
Werewolf Champion|Champion loup-garou
Whip-Fury|Furie au fouet
Yrana|Yrana
Zairetia|Zairetia
Zashya|Zashya
Zealot Crow Swarm|Nuée de corbeaux des zélotes
Zealot Hungering One|Affamé des zélotes
Zealot Leaping One|Bondissant des zélotes
Zombie Wolf|Loup zombie
Angelic Morning Star|Morgenstern angélique
Arm-Flamer|Lance-flammes de bras
Artificer Bombs|Bombes d’artificier
Automa Pigeon-Bombs|Pigeons-bombes automates
Axe-Halberd|Hache-hallebarde
Banshee Cry|Cri de banshee
Barb Net Launcher|Lance-filet barbelé
Barb Net-Catcher|Filet barbelé de capture
Barb-Arrow Longbow|Arc long à flèches barbelées
Barb-Arrow Shortbow|Arc court à flèches barbelées
Barb-Tip Tri-Bow|Arc triple à pointes barbelées
Bitter Blade|Lame amère
Blade Weapon|Arme blanche
Blightfang Staff|Bâton Croc-du-Fléau
Boarding-Rig|Équipement d’abordage
Bot-Bow Drone|Drone archer automate
Bot-Sawblades|Lames de scie automates
Branch Spike|Pointe de branche
Broken Bottle|Bouteille brisée
Camping Shovel|Pelle de campement
Cannon Bomb-Lobber|Canon lance-bombes
Cannon Shot-Gun|Canon à mitraille
Cannon Shrapnel-Lobber|Canon lance-éclats
Cannon Slug-Gun|Canon à projectiles
Cannon-Gun|Fusil-canon
Cannon-Rig|Équipement à canon
Carmia|Carmia
Carving Tool|Outil de sculpture
Charmer Staff|Bâton de charmeur
Chem-Gun|Fusil chimique
Cog-Explosive|Engrenage explosif
Cog-Explosives|Engrenages explosifs
Conductor's Dagger|Dague du conducteur
Crescent Blades|Lames en croissant
Cressian Falchion|Fauchon cressien
Crew Attacks|Attaques de l’équipage
Crossbow Assault Rider|Cavalier d’assaut à l’arbalète
Dactyl-God Strike|Frappe du dieu-dactyle
Daemon Gauntlet|Gantelet démoniaque
Daemon Loremaster Staff|Bâton de maître du savoir démoniaque
Death Roller|Rouleau de la mort
Deathspitter Blowpipes|Sarbacanes crache-mort
Drilltip Lance|Lance à pointe de foret
Drop Bombs|Largage de bombes
Dual Armblade|Deux lames de bras
Dual Armblades|Deux lames de bras
Dual Axes of Lanaxiqi|Deux haches de Lanaxiqi
Dual Daggers Skeleton Rider|Cavalier squelette aux deux dagues
Dual Daggers Skeleton Riders|Cavaliers squelettes aux deux dagues
Dual Flail-Blades|Deux fléaux à lames
Dual Flail-Hammer|Deux fléaux-marteaux
Dual Flail-Hammers|Deux fléaux-marteaux
Dual Hex Pistols|Deux pistolets ensorcelés
Dual Rivet-Pistols|Deux pistolets à rivets
Dual Throwing Picks|Deux pics de jet
Dual Ur-Falchions|Deux fauchons ur
Dual Wrecking Flail|Deux fléaux de démolition
Ember Storm|Tempête de braises
Ember Strike|Frappe de braise
Enchanter Staff|Bâton d’enchanteur
Executioner Axe|Hache de bourreau
Executioner Glaive|Glaive de bourreau
Exorcist Staff|Bâton d’exorciste
Explosives|Explosifs
Eyebiter Snipebow|Arc de précision perce-œil
Fire Bolas|Bolas incendiaires
Fireballs|Boules de feu
Fist-Crossbow|Arbalète de poing
Flame Strikes|Frappes de flamme
Flame Torches|Torches enflammées
Flamebolt Crossbow|Arbalète à carreaux enflammés
Flamebolt Crossbows|Arbalètes à carreaux enflammés
Flameforged Weapon|Arme forgée dans les flammes
Flametip Lance|Lance à pointe enflammée
Flechette Pipe|Tube à fléchettes
Forest Wraith Staff|Bâton de spectre de la forêt
Forlorn Falchion|Fauchon du désespoir
Frenzied Bats|Chauves-souris frénétiques
Frenzied Bites|Morsures frénétiques
Frog-Mage Staff|Bâton du mage-grenouille
Giantslayer Hammer|Marteau tueur de géants
Giantslayer Harpoons|Harpons tueurs de géants
Glaive of Serpent|Glaive du serpent
Glaive of Serpents|Glaive des serpents
Golem Fists|Poings de golem
Grappling-Hook Launcher|Lance-grappin
Grappling-Hook Pistol|Pistolet à grappin
Grasping Claws|Griffes agrippantes
Grasping Ghosts|Fantômes agrippants
Grasping Pincers|Pinces agrippantes
Grasping Skeletons|Squelettes agrippants
Gravedust Pistols|Pistolets à poussière funéraire
Great Hook-Scythe|Grande faux crochue
Great Jester Club|Grand gourdin de bouffon
Great Juggler Bombs|Grosses bombes de jongleur
Great Magic Pulse|Grande pulsation magique
Great Runic Hammer|Grand marteau runique
Gunner-Rig|Équipement d’artilleur
Hammer of Konaghald|Marteau de Konaghald
Hand Weapon Crew|Équipage armé pour la mêlée
Hand-Held Bolt Thrower|Baliste portative
Harpoon Gun|Fusil à harpon
Harpoon Launcher|Lance-harpon
Harvest Sickle|Faucille de moisson
Harvest Sickles|Faucilles de moisson
Haunting Howl|Hurlement obsédant
Havocfall|Chute du chaos
Headtaker Axe|Hache coupe-tête
Headtaker Glaive|Glaive coupe-tête
Headtaker Longbow|Arc long coupe-tête
Heavy Blade Weapon|Arme blanche lourde
Heavy Drill|Foreuse lourde
Heavy Dual Hand Weapons|Deux armes de mêlée lourdes
Heavy Fist-Crossbow|Arbalète de poing lourde
Heavy Flamethrower|Lance-flammes lourd
Heavy Hexed Chakram|Chakram ensorcelé lourd
Heavy Kill-Bow|Arc meurtrier lourd
Heavy Killer Claws|Griffes meurtrières lourdes
Heavy Mutated Claws|Griffes mutantes lourdes
Hell-Fire Gun|Fusil de feu infernal
Hex Banshee Staff|Bâton de banshee ensorcelé
Hex Blunderbuss|Tromblon ensorcelé
Hex Bolt|Projectile ensorcelé
Hex Caster Staff|Bâton d’ensorceleur
Hex Launcher|Lance-sortilèges
Hex Pistol|Pistolet ensorcelé
Hex Rifle|Fusil ensorcelé
Hexed Chakram|Chakram ensorcelé
Hexed Spikes|Pointes ensorcelées
Hexer Staff|Bâton d’ensorceleur
Horror Claws|Griffes d’horreur
Hunting Harpoons|Harpons de chasse
Hypnotic Violin|Violon hypnotique
Impact Bombs|Bombes à impact
Impaler Crossbow|Arbalète empaleuse
Imperial Great Flail|Grand fléau impérial
Imperial Great Mace|Grande masse impériale
Improvised Fireworks|Feux d’artifice improvisés
Infernal Harp|Harpe infernale
Jade Hammer|Marteau de jade
Jester Club|Gourdin de bouffon
Juggler Bombs|Bombes de jongleur
Juggler Bomb|Bombe de jongleur
Killer Claws|Griffes meurtrières
Killer-Snipebow|Arc de précision meurtrier
Lance Blade|Lame de lance
Lance Skeleton Rider|Cavalier squelette à la lance
Lance of Memory|Lance de la mémoire
Lizard-God Strike|Frappe du dieu-lézard
Lunar Great Glaive|Grand glaive lunaire
Lunar Mace|Masse lunaire
Mabalo Dual Staves|Deux bâtons de Mabalo
Mace of Destiny|Masse du destin
Mage Staff|Bâton de mage
Mage Wand|Baguette de mage
Magic Pulse|Pulsation magique
Magic Spurt|Jet magique
Magma Sprayer|Projecteur de magma
Mancatcher|Perche de capture
Master Axe-Halberd|Hache-hallebarde de maître
Master Branch Spike|Pointe de branche de maître
Master Daemon Gauntlet|Gantelet démoniaque de maître
Master Dual Scythe|Double faux de maître
Master Flameforged Weapon|Arme forgée dans les flammes de maître
Master Glaive of Serpent|Glaive du serpent de maître
Master Glaive of Serpents|Glaive des serpents de maître
Master Lance Blade|Lame de lance de maître
Master Mace of Destiny|Masse du destin de maître
Master Monster Hunting Spear|Lance de chasse aux monstres de maître
Master Mourning Blade|Lame du deuil de maître
Master Runic Hammer|Marteau runique de maître
Master Sky-Trident|Trident céleste de maître
Master Star Greatmace|Grande masse stellaire de maître
Master Strangle-Root|Racine étrangleuse de maître
Master Trapper Spear|Lance de trappeur de maître
Master Ur-Greatfalchion|Grand fauchon ur de maître
Matchlock Rifle Assault Rider|Cavalier d’assaut au fusil à mèche
Mining Drill|Foreuse de mine
Mining Pick|Pic de mineur
Monster Hunting Mace|Masse de chasse aux monstres
Monster Hunting Spear|Lance de chasse aux monstres
Mortar-Fists|Poings-mortiers
Mortar-Gun|Fusil-mortier
Mourning Blade|Lame du deuil
Mourning Shriek|Cri du deuil
Mummy Claws|Griffes de momie
Mutated Claws|Griffes mutantes
Necromancer Staff|Bâton de nécromancien
Needle Spitters|Crache-aiguilles
Needle Sprayers|Projecteurs d’aiguilles
Nightmare Wand|Baguette de cauchemar
Oath Greataxe|Grande hache du serment
Ogre Shaman Staff|Bâton de chaman ogre
Organ-Gun|Canon-orgue
Overtuned Bombs|Bombes suroptimisées
Overtuned Gatling Gun|Mitrailleuse Gatling suroptimisée
Overtuned Gatling-Fists|Poings Gatling suroptimisés
Overtuned Halberd|Hallebarde suroptimisée
Overtuned Sniper Rifle|Fusil de précision suroptimisé
Overwhelming Swarm|Nuée submergeante
Pester Bomb|Bombe de harcèlement
Pester Bombs|Bombes de harcèlement
Pet Experiment|Expérience familière
Petrifying Stare|Regard pétrifiant
Piranha-God Strike|Frappe du dieu-piranha
Poison Daggers|Dagues empoisonnées
Poison Fangs|Crocs empoisonnés
Poison-Tip Tri-Bow|Arc triple à pointes empoisonnées
Poisoned Spit|Crachat empoisonné
Portable Rocket Mortar|Mortier à fusées portatif
Priest Staff|Bâton de prêtre
Purifier Pistols|Pistolets purificateurs
Ranger Bow|Arc de rôdeur
Rapid Flamebolt Crossbow|Arbalète rapide à carreaux enflammés
Rapid Flamebolt Crossbows|Arbalètes rapides à carreaux enflammés
Rapid Hex Blunderbuss|Tromblon ensorcelé rapide
Rapid Hex Rifle|Fusil ensorcelé rapide
Rapid Realm-Bow|Arc du royaume rapide
Rapid Realm-Shortbow|Arc court du royaume rapide
Rapid Rivet-Pistol|Pistolet à rivets rapide
Rapid Shotbow|Arc à tir rapide
Rapid Slayerbolt Crossbow|Arbalète à carreaux tueurs rapide
Rapid Splinter Blowpipe|Sarbacane à éclats rapide
Ravager Mace|Masse du ravageur
Realm-Bow|Arc du royaume
Realm-Shortbow|Arc court du royaume
Relic Dagger|Dague relique
Rivet-Pistol|Pistolet à rivets
Rock Barrage|Barrage de rochers
Rough Claws|Griffes grossières
Rune Smith Staff|Bâton de forgeron runique
Rune Staff|Bâton runique
Runic Hammer|Marteau runique
Rust-Claws|Griffes rouillées
Rusty Blade|Lame rouillée
Sabre-Bite|Morsure de dents de sabre
Sabre-Bites|Morsures de dents de sabre
Sacrificial Axe|Hache sacrificielle
Sawblade Drone|Drone à lames de scie
Scale-Tip Bomb|Bombe à pointes d’écailles
Scale-Tip Bombs|Bombes à pointes d’écailles
Scale-Tip Rifle|Fusil à pointes d’écailles
Scale-Tip Shortbow|Arc court à pointes d’écailles
Scale-Tip Sniper Rifle|Fusil de précision à pointes d’écailles
Scarab Onslaught|Assaut de scarabées
Scythe Blast|Souffle de la faux
Scythe-Bolt Crossbow|Arbalète à carreaux-faux
Scythe-Claws|Griffes-faux
Scythes of Zhenye|Faux de Zhenye
Seeker Bow|Arc du chercheur
Serpent-God Strike|Frappe du dieu-serpent
Sharp Pincers|Pinces acérées
Sharptongue|Langue-Aiguisée
Shatter-Glaive|Glaive briseur
Shatter-Mace|Masse briseuse
Shock-Fists|Poings de choc
Shotbow|Arc de tir
Skewer-Bolt Crossbow|Arbalète à carreaux empaleurs
Skewer-Snipebow|Arc de précision empaleur
Sky-Charges|Charges célestes
Sky-Trident|Trident céleste
Slayer Bombs|Bombes meurtrières
Slayer Crossbow|Arbalète meurtrière
Slayerbolt Crossbow|Arbalète à carreaux tueurs
Slayerbolt Snipebow|Arc de précision à projectiles tueurs
Sleeve-Shooter|Tireur de manche
Slicing Blade|Lame tranchante
Sling Plaguelings|Frondeurs de la peste
Sling-Bomb Bow|Arc lance-bombes
Sling-Bombs|Bombes à fronde
Smashing Weapon|Arme d’écrasement
Snarling Staff|Bâton grondant
Solar Great Sword|Grande épée solaire
Sorcerer Staff|Bâton de sorcier
Sorceress Staff|Bâton de sorcière
Sorcerous Beam|Rayon ensorcelé
Soul-Blast Crossbow|Arbalète à souffle d’âmes
Spear Plagueling|Lancier de la peste
Spear Plaguelings|Lanciers de la peste
Spell Weaver Staff|Bâton de tisseur de sorts
Spider-Rig Claws|Griffes d’équipement araignée
Spiked Catchpole|Perche de capture à pointes
Spiked Flail|Fléau à pointes
Spirit Host Staff|Bâton de l’hôte spirituel
Spit Fire|Crachat de feu
Spit Fires|Crachats de feu
Spit Flames|Crachat de flammes
Spit Venom|Crachat de venin
Splinter Blowpipe|Sarbacane à éclats
Splinter-Barb Bow|Arc à pointes d’éclats
Spout Flame|Jet de flamme
Spout Flames|Jets de flammes
Star Greatmace|Grande masse stellaire
Steam-Suit Fist|Poing d’armure à vapeur
Steam-Suit Fists|Poings d’armure à vapeur
Stinger-Dragonfly|Libellule à dard
Stomp|Écrasement
Storm Tridents|Tridents de tempête
Storm of Lust|Tempête de luxure
Strangle-Root|Racine étrangleuse
Sun Clubs|Gourdins solaires
Sweeping Fists|Poings balayeurs
Talon Sickle|Faucille à serres
Telen Hunting Dagger|Dague de chasse telen
Tentacles|Tentacules
Throwing Picks|Pics de jet
Throwing Spikes|Pointes de jet
Throwing Splinter-Stars|Étoiles de jet à éclats
Throwing Stars|Étoiles de jet
Tidemage Staff|Bâton de mage des marées
Torpedo Rifle|Fusil à torpilles
Toxic Potions|Potions toxiques
Toxic Stinger|Dard toxique
Toxin Bellow|Mugissement toxique
Toxin Tentacles|Tentacules toxiques
Toxin Tongue|Langue toxique
Toxin Web Shooter|Lance-toile toxique
Toxin-Arrow Longbow|Arc long à flèches toxiques
Toxin-Arrow Shortbow|Arc court à flèches toxiques
Trapper Net|Filet de trappeur
Trapper Spear|Lance de trappeur
Tri-Spike Vanquisher|Vainqueur à trois pointes
Troll Shaman Staff|Bâton de chaman troll
Troll Spears|Lances de troll
Umbral Staff|Bâton ombral
Umbral Wand|Baguette ombrale
Ur-Greatfalchion|Grand fauchon ur
Venom Spitters|Crache-venin
Venom Sprayers|Projecteurs de venin
Venom-Dragonfly|Libellule venimeuse
Volcanic Bolt-Shooter|Lance-projectiles volcanique
Volley Crossbow|Arbalète à volées
Volley-Gun|Fusil à volées
Voracious Jaw|Mâchoire vorace
Voracious Jaws|Mâchoires voraces
Wave Spurt|Jet de vague
Wave Strike|Frappe de vague
Weaving Branch|Branche entrelacée
Whip-Root|Racine-fouet
Wizard Staff|Bâton de sorcier
Wrecking Ball|Boule de démolition
Wrecking Flail|Fléau de démolition
Wrecking Shroom|Champignon de démolition
Zombie Claws|Griffes de zombie
Blood-Scent Tracker|Traqueur à l’odeur du sang
Bounding Advance|Avance bondissante
Buried Hatred|Haine enfouie
Cave Tribe|Tribu des cavernes
Devious One|Sournois
Draining Miasma|Miasme drainant
Dune Hunter|Chasseur des dunes
Experimental Tincture|Teinture expérimentale
Gleaming Armour|Armure étincelante
God-Mother's Blight|Fléau de la Déesse-Mère
Greedy Pirate|Pirate cupide
Healing Bond|Lien guérisseur
Heartwood Tracker|Traqueur du cœur du bois
Hungry Beast|Bête affamée
Lore of Lust|Savoir de la luxure
Loyalist Guard|Garde loyaliste
Malicious Predator|Prédateur malveillant
Packmaster|Maître de meute
Pig Mount|Monture porcine
Pilfered Relic|Relique dérobée
Raid Master|Maître des raids
Retriever Hound|Molosse rapporteur
Skeletal Gravestone|Pierre tombale squelettique
Spider Clans|Clans de l’araignée
Tinkering Inventor|Inventeur bricoleur
Toxin Clubs|Gourdins toxiques
Tree Breed|Lignée d’arbres
Tyrant of Svalidraz|Tyran de Svalidraz
Veteran Enforcer|Exécuteur vétéran
`);
block(exact,`
Acrobatic Defense|Défense acrobatique
Adrenaline Rush|Poussée d’adrénaline
Aether-Cloud Rune|Rune du nuage d’éther
Armor Breaker|Brise-armure
Aura of Heroism|Aura d’héroïsme
Aura of Pestilence|Aura de pestilence
Bat Thirst|Soif de chauve-souris
Battering Burst|Rafale percutante
Battle Guts|Courage au combat
Blade Storm|Tempête de lames
Blazing Starlight|Lumière stellaire flamboyante
Blessed Virus|Virus béni
Blissful Dance|Danse extatique
Bone Breaker|Brise-os
Brain Fog|Brouillard mental
Breath of Change|Souffle du changement
Brutal Massacre|Massacre brutal
Chill of Death|Frisson de la mort
Choking Censer-Fog|Brume suffocante d’encensoir
Choking Fog|Brouillard suffocant
Clan Spirit|Esprit du clan
Clearview Leaves|Feuilles de vision claire
Combat Ecstasy|Extase du combat
Combat Possession|Possession guerrière
Crack Spirits|Briser les esprits
Cracked Ground|Sol fissuré
Cracking Bell-Chime|Carillon fracassant
Crumple Armor|Froisser l’armure
Crushing Blow|Coup écrasant
Crushing Pressure|Pression écrasante
Curse of the Huntress|Malédiction de la chasseresse
Cursed Arrows|Flèches maudites
Cursed Stride|Foulée maudite
Cutting Whirlwind|Tourbillon tranchant
Dance of Death|Danse de la mort
Dark Isle Spirit|Esprit de l’île sombre
Darkest Abyss|Abîme des ténèbres
Deadly Attraction|Attraction mortelle
Death from Above|Mort venue du ciel
Deep Fracture|Fracture profonde
Defiant Stance|Posture de défi
Desert Storm|Tempête du désert
Drain Spirit|Drain d’esprit
Dread Shriek|Cri d’effroi
Dream Haunter|Hanteur de rêves
Eagle-Eyed Focus|Concentration du regard d’aigle
Earth Blast|Souffle terrestre
Eat Soul|Dévoration d’âme
Electrified Weapons|Armes électrifiées
Elemental Form|Forme élémentaire
Energy Spark|Étincelle d’énergie
Enhanced Construction|Construction améliorée
Erode Soul|Érosion de l’âme
Ethereal Warding|Protection éthérée
Evil Gaze|Regard maléfique
Explosive Concoction|Mixture explosive
Fatal Assault|Assaut fatal
Fateful Guidance|Guidance du destin
Fiery Protection|Protection ardente
Fire Ball|Boule de feu
Flame of Destruction|Flamme de destruction
Flaying Blast|Souffle écorcheur
Flock Attack|Attaque en volée
Fortified Dome|Dôme fortifié
Furious Frenzy|Frénésie furieuse
Fury Herbs|Herbes de fureur
Gobble Up|Dévorer
God-Mother's Frenzy|Frénésie de la Déesse-Mère
Godly Smash|Écrasement divin
Gorging Feast|Festin dévorant
Great Hunt|Grande chasse
Great Trampling|Grand piétinement
Havoc Boost|Renforcement du chaos
Headtaker Strike|Frappe coupe-tête
Healing Winds|Vents guérisseurs
Heavenly Guidance|Guidance céleste
Heavenly Strike|Frappe céleste
High Tempest|Grande tempête
High Tide|Marée haute
Hunter's Strike|Frappe du chasseur
Ice Maw|Gueule de glace
Impaling Spike|Pointe empaleuse
Insect Attack|Attaque d’insectes
Iron Clash|Choc de fer
Irresistible Grief|Chagrin irrésistible
Jade Claws|Griffes de jade
Jaguar Pounce|Bond du jaguar
Labyrinthian Sparkle|Scintillement du labyrinthe
Luck of the Ancients|Chance des anciens
Magic Arrows|Flèches magiques
Magic Skitter-Step|Pas vif magique
Magic Targeting|Ciblage magique
Magical Surge|Déferlante magique
Maze Vines|Lianes du labyrinthe
Mesmer Oils|Huiles hypnotiques
Mind Shackler|Entrave de l’esprit
Mirror-Blade|Lame-miroir
Mutating Inferno|Brasier mutant
Mystical Jump|Saut mystique
Natural Harmony|Harmonie naturelle
Nature's Guidance|Guidance de la nature
Neurotoxin Gas|Gaz neurotoxique
Nightmare Shriek|Cri de cauchemar
Nightmare Spirit|Esprit cauchemardesque
Overpowering Lash|Fouet accablant
Path to Glory|Voie de la gloire
Piercing Vines|Lianes perforantes
Piranha Swarm|Nuée de piranhas
Plague Malediction|Malédiction de la peste
Poison Blades|Lames empoisonnées
Poison Gas|Gaz empoisonné
Poison Mist|Brume empoisonnée
Pouncing Wolf|Loup bondissant
Power Slam|Choc puissant
Primordial Roar|Rugissement primordial
Protection of the Huntress|Protection de la chasseresse
Rapid Desiccation|Dessiccation rapide
Rapid Mending|Réparation rapide
Rapid Ossification|Ossification rapide
Rapid Putrefaction|Putréfaction rapide
Raven Dart|Fléchette du corbeau
Rip!|Déchire !
Ruinous Connection|Connexion ruineuse
Rune of Ashes|Rune des cendres
Rune of Battle|Rune de bataille
Rune of Breaking|Rune de rupture
Rune of Cleaving|Rune de clivage
Rune of Cracking|Rune de fissuration
Rune of Darkness|Rune des ténèbres
Rune of Insanity|Rune de folie
Rune of Piercing|Rune de perforation
Rune of Smiting|Rune de châtiment
Rune of Spite|Rune de rancune
Searing Gaze|Regard brûlant
Searing Heat|Chaleur brûlante
Seductive Invocation|Invocation séduisante
Seismic Shift|Onde sismique
Serpent Egg|Œuf de serpent
Shatter-Darts|Fléchettes briseuses
Shattering Blast|Souffle fracassant
Shifting Form|Forme changeante
Shock Attack|Attaque de choc
Shock Energy|Énergie de choc
Sky Blaze|Brasier céleste
Sorrow-Globe|Globe du chagrin
Soul Enslaver|Asservisseur d’âmes
Spider Might|Puissance de l’araignée
Spirit Leech|Sangsue spirituelle
Spirit Mantle|Manteau spirituel
Spirit Onslaught|Assaut spirituel
Spirit Vines|Lianes spirituelles
Stab!|Poignarde !
Star Blessing|Bénédiction stellaire
Star Strike|Frappe stellaire
Stinging Spider|Araignée piquante
Storm of Skulls|Tempête de crânes
Strengthen Legs|Renforcement des jambes
Suffocating Ashes|Cendres suffocantes
Summoned Vipers|Vipères invoquées
Swooping Attack|Attaque en piqué
Tear!|Lacère !
Terrifying Fury|Furie terrifiante
Thorn Blast|Souffle d’épines
Thorn Field|Champ d’épines
Thousand Swords|Mille épées
Thunder Clap|Coup de tonnerre
Tinkering Rune|Rune de bricolage
Tomb Queen's Guidance|Guidance de la reine des tombeaux
Tomb Queen's Vengeance|Vengeance de la reine des tombeaux
Torment Seeker|Chercheur de tourments
Total Seizure|Saisie totale
Tree Stomp|Piétinement de l’arbre
Tree-Bark Growth|Croissance d’écorce
Tribal Boost|Renforcement tribal
Vicious Spirits|Esprits vicieux
Vigorous Return|Retour vigoureux
Warding Cloud|Nuage protecteur
Wave of Bloodthirst|Vague de soif de sang
Way-Clan Chant|Chant du clan de la voie
Web Shielding|Protection de toile
Wild Fortification|Fortification sauvage
Wild Hunt|Chasse sauvage
Wind Rune|Rune du vent
Wolf Resiliance|Résilience du loup
World of Pain|Monde de douleur
Wrath of the Huntress|Colère de la chasseresse
Admiral|Amiral
Aggressor|Agresseur
Aggressor Steed|Destrier agressif
Agitator|Agitateur
Alliance Captain|Capitaine de l’alliance
Alliance Pact|Pacte de l’alliance
Ambassador|Ambassadeur
Ancient Count|Comte ancestral
Ancient Icon Bearer|Porteur d’icône ancestrale
Anti-Wizard Collar|Collier anti-sorcier
Apprentice Sorcerer|Apprenti sorcier
Army Standard|Étendard de l’armée
Army Trophy Banner|Bannière des trophées de l’armée
Artefact Broker|Courtier en artefacts
Artisan of Shards|Artisan des éclats
Ascended One|Transcendé
Ashen Lord|Seigneur cendré
Aspiring Lord|Seigneur aspirant
Augments Trader|Marchand d’améliorations
Automa Helper|Automate auxiliaire
Awakened Lord|Seigneur éveillé
Banner of Change|Bannière du changement
Banner of Lust|Bannière de la luxure
Banner of Plague|Bannière de la peste
Banner of War|Bannière de la guerre
Barrier War-Eel|Anguille de guerre protectrice
Bastion Guardian|Gardien du bastion
Beast-Construct|Bête artificielle
Beast-Hound Companion|Compagnon molosse
Blacksmith|Forgeron
Blaster|Tireur explosif
Blaster War-Eel|Anguille de guerre explosive
Blinding Hatred|Haine aveuglante
Boarding Attack|Attaque d’abordage
Boarding Expert|Expert en abordage
Bone Shaper|Façonneur d’os
Bounty Hunter|Chasseur de primes
Brewer|Brasseur
Brood Chief|Chef de la couvée
Brood Fixer|Arrangeur de la couvée
Buried Hatred - Leader|Haine enfouie – chef
Burrower|Fouisseur
Cave-Beast Mount|Bête des cavernes de monte
Celestial Descent|Descente céleste
Ceramicist|Céramiste
Chameleon Breed|Lignée de caméléons
Chicken|Poulet
Chicken Mount|Monture poulet
Chief|Chef
Clan Banner|Bannière du clan
Clan Elder|Ancien du clan
Cleric|Clerc
Clover Bearer|Porteur de trèfle
Clover|Trèfle
Code Enforcer|Gardien du code
Combat Beast Handlers|Dresseurs de bêtes de combat
Combat Hound Handler|Dresseur de molosses de combat
Commander|Commandant
Conqueror|Conquérant
Coordinated Arrest|Arrestation coordonnée
Coordinated Hunt|Chasse coordonnée
Corpse Master|Maître des cadavres
Corrupted Priest|Prêtre corrompu
Count|Comte
Craftsman|Artisan
Crusader|Croisé
Cypher of Doom|Chiffre de la ruine
Daemonic Incursion|Incursion démoniaque
Dance Master|Maître de danse
Dark Tyrant|Tyran sombre
Deep-Sea Passage|Passage des profondeurs
Defensive Stakes|Pieux défensifs
Deinonychus|Deinonychus
Depth Scryer|Devin des profondeurs
Destroyer Armor|Armure du destructeur
Devious One - Leader|Sournois – chef
Disc of Change|Disque du changement
Divine Navigator|Navigateur divin
Dog|Chien
Dog Mount|Monture canine
Doom Caller|Invocateur de ruine
Doom Cart|Char de ruine
Doom of Kingdoms|Ruine des royaumes
Dream Stalker|Traqueur de rêves
Dreamhelm|Heaume des rêves
Drillmaster|Maître instructeur
Druid|Druide
Eager Explorers|Explorateurs enthousiastes
Electric Barrier|Barrière électrique
Electric Blasts|Souffles électriques
Elf Thrall Rider|Cavalier elfe asservi
Elusive Master|Maître insaisissable
Enchanter|Enchanteur
Endless Horde|Horde sans fin
Enforcer|Exécuteur
Engine Master|Maître mécanicien
Enlightened Mage|Mage éclairé
Ensnaring Stalker|Traqueur piégeur
Envoy of Change|Émissaire du changement
Envoy of Lust|Émissaire de la luxure
Envoy of Plague|Émissaire de la peste
Envoy of War|Émissaire de la guerre
Errant Horse|Cheval errant
Evocator|Évocateur
Exalted Familiars|Familiers exaltés
Excited Familiars|Familiers excités
Exorcist|Exorciste
Exotic Merchant|Marchand exotique
Experimental Tinctures|Teintures expérimentales
Experimental Tinctures - Leader|Teintures expérimentales – chef
Expert Hunter|Chasseur expert
Fanatic Protection|Protection fanatique
Feast Master|Maître du festin
Ferrona's Revenge|Vengeance de Ferrona
Field Mechanic|Mécanicien de terrain
Fine-Tuned Weapons|Armes finement réglées
Fire Braziers|Braseros
Fire Eater|Cracheur de feu
Fleet Master|Maître de flotte
Forge Master|Maître de forge
Freebooter Captain|Capitaine corsaire
Furious Assault|Assaut furieux
Fury Wings|Ailes de furie
Gift of Change|Don du changement
Gift of Lust|Don de la luxure
Gift of Plague|Don de la peste
Gift of War|Don de la guerre
Gleaming Armour - Leader|Armure étincelante – chef
Glider Wings|Ailes de planeur
Glow-Fairy Dust|Poussière de fée lumineuse
Goat|Chèvre
Goat Mount|Monture caprine
Goblin Herder|Berger gobelin
God-Mother's Envoy|Émissaire de la Déesse-Mère
Gore Seer|Devin du sang
Grapple|Agrippement
Grave Digger|Fossoyeur
Great Bird|Grand oiseau
Great Bug|Grand insecte
Great Cave-Beast|Grande bête des cavernes
Great Corpse Master|Grand maître des cadavres
Great Defender - Leader|Grand défenseur – chef
Great Despoiler|Grand profanateur
Great Empire Icon Bearer|Porteur de l’icône du grand empire
Great Empire Icon|Icône du grand empire
Great Gryph|Grand gryph
Great Horned Steed|Grand destrier cornu
Great Stag|Grand cerf
Great Stilts|Grandes échasses
Greedy Pirate - Leader|Pirate cupide – chef
Grudge Bearer|Porteur de rancune
Handmaiden|Dame de compagnie
Head Reaver|Pillard en chef
Headhunter|Chasseur de têtes
Healer|Guérisseur
Heartwood Defender|Défenseur du cœur du bois
Heartwood Icon Bearer|Porteur de l’icône du cœur du bois
Heartwood Icon|Icône du cœur du bois
Heirloom Bearer|Porteur d’héritage
Heirloom|Héritage
Heretic Spotter|Observateur d’hérétiques
Hex Banner|Bannière ensorcelée
Hex Banshee|Banshee ensorcelée
Hex Caster|Ensorceleur
High Liege|Grand suzerain
High Merchant|Grand marchand
High Monarch|Grand monarque
High-Tech Sights|Viseurs de haute technologie
Hired Assassin|Assassin engagé
Hired Killer|Tueur à gages
Holy Tree's Avenger|Vengeur de l’arbre sacré
Horde of Rats|Horde de rats
Hunting Bait|Appât de chasse
Hunting Tactics|Tactiques de chasse
Hunting Tactics - Leader|Tactiques de chasse – chef
Hunting Tactic|Tactique de chasse
Icon Bearer|Porteur d’icône
Icon of Change|Icône du changement
Icon of Havoc|Icône du chaos
Icon of Lust|Icône de la luxure
Icon of Plague|Icône de la peste
Icon of War|Icône de la guerre
Imposing Presence|Présence imposante
Infuser|Infuseur
Instigator|Instigateur
Intimidating Roar|Rugissement intimidant
Investigator|Enquêteur
Iron Forger|Forgeron de fer
Jailor|Geôlier
Jetpack|Réacteur dorsal
Judge|Juge
Juggler|Jongleur
Kin Bond|Lien de parenté
King's Gift Bearer|Porteur du don du roi
King's Gift|Don du roi
Kothiz|Kothiz
Leaping Advance|Avance bondissante
Legacy Defender|Défenseur de l’héritage
Lie to Me|Mens-moi
Light Bringer|Porteur de lumière
Light-Beacon Conjurer|Invocateur du phare lumineux
Lightning Beacon|Balise de foudre
Logistics Officer|Officier de logistique
Look-Out|Guetteur
Looting Frenzy|Frénésie de pillage
Lord of Bones|Seigneur des ossements
Lord of Change|Seigneur du changement
Lord of Havoc|Seigneur du chaos
Lord of Lust|Seigneur de la luxure
Lord of Plague|Seigneur de la peste
Lord of War|Seigneur de la guerre
Lore of Change|Savoir du changement
Lore of Havoc|Savoir du chaos
Lore of Plague|Savoir de la peste
Lore of War|Savoir de la guerre
Loyalist Guard - Leader|Garde loyaliste – chef
Mage Acolyte|Acolyte mage
Mage Apprentice|Apprenti mage
Magic Attuned|Accordé à la magie
Magic Cloud|Nuage magique
Magmatic Protection|Protection magmatique
Manhunter|Chasseur d’hommes
Marauder|Maraudeur
Markerflare Drone|Drone de signalisation
Marksman Horse|Cheval du tireur d’élite
Master Chemist|Maître chimiste
Master Corrupted Priest|Maître prêtre corrompu
Master Corsair|Maître corsaire
Master Exorcist|Maître exorciste
Master Hex Caster|Maître ensorceleur
Master Necromancer|Maître nécromancien
Master Nomadic Shaman|Maître chaman nomade
Master Planner|Maître stratège
Master Spirit Host|Maître de l’hôte spirituel
Master Stone Shaper|Maître façonneur de pierre
Master Thief|Maître voleur
Master Tidemage|Maître mage des marées
Maze Walker|Marcheur du labyrinthe
Mechanical Steed|Destrier mécanique
Medusa Mask|Masque de méduse
Mercenary Backup|Renfort mercenaire
Message Runner|Messager coureur
Metal Spurs|Éperons métalliques
Mind-Shackle Song|Chant d’entrave mentale
Mindbinder|Lie-esprit
Mindstone Detector|Détecteur de pierre mentale
Mindstone Protector|Protecteur de pierre mentale
Mining Gear|Équipement de mineur
Mob Madness|Folie de la foule
Monarch|Monarque
Monarch Throne|Trône du monarque
Monster Hunter|Chasseur de monstres
Mountain Strider|Arpenteur des montagnes
Munitioner|Pourvoyeur de munitions
Mystic|Mystique
Mystic Charmer|Charmeur mystique
Myth Stone|Pierre mythique
Myth-Steed|Destrier mythique
Mythical Beast|Bête mythique
Nasty Ambush|Embuscade sournoise
Navigator|Navigateur
Night Bringer|Porteur de nuit
Night Shade|Ombre nocturne
Nomad Hunter|Chasseur nomade
Nomadic Shaman|Chaman nomade
Oppressor|Oppresseur
Outskirts Pathfinder|Éclaireur des confins
Overseer|Contremaître
Packmaster - Leader|Maître de meute – chef
Pain Forger|Forgeron de douleur
Painted Duchess|Duchesse peinte
Paternal Bond|Lien paternel
Pathfinder|Éclaireur
Pathfinder Beast Handlers|Dresseurs de bêtes éclaireurs
Pathfinder Rat Master|Maître des rats éclaireurs
Pavise Shield|Pavois
Peasant's Oath|Serment du paysan
Pet Cave-Beast|Bête des cavernes familière
Pet Companion|Compagnon familier
Pet Ghoul|Goule familière
Pet Giant Rat|Rat géant familier
Pet Myth-Lizard|Lézard mythique familier
Pig|Cochon
Pilfered Relics|Reliques dérobées
Pilfered Relics - Leader|Reliques dérobées – chef
Pioneer|Pionnier
Portable Fortifications|Fortifications portatives
Power Shrooms|Champignons de puissance
Prayer Chanter|Chantre de prières
Prey Spotter|Observateur de proies
Pride Captain|Capitaine de la fierté
Primal Guidance|Guidance primitive
Primal Hunter|Chasseur primitif
Primal Roar|Rugissement primitif
Prospector|Prospecteur
Pterodactyl|Ptérodactyle
Pursuit Predator|Prédateur poursuivant
Quartermaster|Quartier-maître
Raider Cloak|Manteau du pillard
Raider Lookout|Guetteur des pillards
Ravanez|Ravanez
Raven Assault|Assaut du corbeau
Reinforced Clay|Argile renforcée
Relic Warden|Gardien des reliques
Relic Warlock|Sorcier des reliques
Retributor|Châtieur
Ripjawdactyl|Déchirodactyle
Rival Spotter|Observateur des rivaux
Robo-Frame Horse|Cheval robotique
Robo-Hulk|Colosse robotique
Roller-Fists|Poings-rouleaux
Royal Vanguard|Avant-garde royale
Rune Lord|Seigneur des runes
Rune Smith|Forgeron runique
Sacred Destiny|Destin sacré
Sacrificial Devotee|Dévot sacrificiel
Scary Shield|Bouclier terrifiant
Scary Shields|Boucliers terrifiants
Scourging Censer|Encensoir flagellant
Scout Master|Maître éclaireur
Security Guard|Garde de sécurité
Self-Repairing|Autoréparation
Shade Assassin|Assassin des ombres
Shade Cloak|Manteau des ombres
Shadow Arts|Arts des ombres
Shadowblade|Lame d’ombre
Shield Platform|Plateforme de boucliers
Shortling Ambush|Embuscade des petites gens
Signal Launcher|Lance-signal
Skirmisher|Tirailleur
Sky Cutter|Fendeur des cieux
Sky-Mines|Mines célestes
Sky-Monster Hunter|Chasseur de monstres célestes
Sky-Rigger|Gréeur céleste
Sky-Seer|Devin des cieux
Slaughter Master|Maître du massacre
Smite Forger|Forgeron du châtiment
Smoke Bombs|Bombes fumigènes
Smoke Cache|Réserve de fumigènes
Smuggler|Contrebandier
Snake Charmer|Charmeur de serpents
Snakespawn Potion|Potion de progéniture serpentine
Sniffer Hound Handler|Dresseur de molosse renifleur
Song of Banishment|Chant de bannissement
Soul Collector|Collecteur d’âmes
Soul Eater|Mangeur d’âmes
Soul-Gem Keeper|Gardien des gemmes d’âme
Spider Mounts|Montures araignées
Spiked Collar|Collier à pointes
Spiked Collars|Colliers à pointes
Spirit Balance|Équilibre spirituel
Spirit Host|Hôte spirituel
Spotting Vulture|Vautour observateur
Stalk Master|Maître de la traque
Starseer Palanquin|Palanquin du devin des étoiles
Stealth Assassin|Assassin furtif
Stitched Minions|Serviteurs rapiécés
Stone Shaper|Façonneur de pierre
Superior|Supérieur
Surgeon|Chirurgien
Swift Deer|Cerf agile
Symbol of Change|Symbole du changement
Symbol of Lust|Symbole de la luxure
Symbol of Plague|Symbole de la peste
Symbol of War|Symbole de la guerre
Tactical Wizard|Sorcier tacticien
Talon Grinder|Broyeur de serres
Taskmaster|Contremaître
Temple Guardian|Gardien du temple
Territorial Beast|Bête territoriale
The Rising Dead|Les morts se relèvent
Throne of Plague|Trône de la peste
Tidemage|Mage des marées
Tinkering Inventor - Leader|Inventeur bricoleur – chef
Tomb Queen Icon Bearer|Porteur de l’icône de la reine des tombeaux
Tomb Queen Icon|Icône de la reine des tombeaux
Top Raptor|Raptor dominant
Tormentor Steed|Destrier tourmenteur
Town Chief|Chef de la ville
Tracker Deer|Cerf traqueur
Trailblazer|Pionnier
Trailblazer Dog Handler|Dresseur de chien pionnier
Trailmaster|Maître des pistes
Treasure Guard|Garde du trésor
Tribe Sage|Sage de la tribu
Trophy Hunter|Chasseur de trophées
Twin Serpent Totem|Totem des serpents jumeaux
Twin Serpent Totems|Totems des serpents jumeaux
Twin Serpent Totems - Leader|Totems des serpents jumeaux – chef
Twisted Seduction|Séduction perverse
Tyrant|Tyran
Tyrant of Svalidraz - Leader|Tyran de Svalidraz – chef
Umbral Horror|Horreur ombrale
Undercover Agent|Agent infiltré
Union Banner|Bannière de l’union
Union Boss|Chef de l’union
Union Wizard|Sorcier de l’union
Unmade|Défait
Unstoppable Husk|Carcasse inarrêtable
Untamed Leader|Chef indompté
Ur-Dead Master|Maître des morts ur
Ur-Fire Braziers|Braseros de feu ur
Vanguard Master|Maître de l’avant-garde
Vanguard Snake Master|Maître des serpents d’avant-garde
Veteran Enforcer - Leader|Exécuteur vétéran – chef
Veteran Seeker|Chercheur vétéran
Village Chief|Chef du village
Volcanic Monk|Moine volcanique
Vulture's Mark|Marque du vautour
Wall Crusher|Briseur de murs
Wandering Cook|Cuisinier itinérant
Wandering Shaman|Chaman itinérant
War Dealer|Marchand de guerre
War Drummer|Tambour de guerre
War Prince|Prince de guerre
Warlock|Sorcier
Warrant Officer|Adjudant
Watch Master|Maître du guet
Watcher|Guetteur
Watchman|Veilleur
Weapon Trafficker|Trafiquant d’armes
Weaponsmith|Forgeron d’armes
Web Shaman|Chaman des toiles
Witch Master|Maître sorcier
`);
block(exact,`
Beast-Hound|Molosse bestial
Beetle Swarm|Nuée de scarabées
Crab Swarm|Nuée de crabes
Rat Swarm|Nuée de rats
Scarab Swarm|Nuée de scarabées
Snake Swarm|Nuée de serpents
Federation Snake Swarm|Nuée de serpents de la fédération
Federation Snake Master|Maître des serpents de la fédération
Tribe Spider Swarm|Nuée d’araignées de la tribu
Deer Rider|Cavalier sur cerf
Dragon Cavalry|Cavalerie sur dragons
Elite Dragonkin Marksman|Franc-tireur draconide d’élite
Berserker Coal Beast Rider|Berserker sur bête de charbon
Berserker Guard|Garde berserker
Berserker Lord|Seigneur berserker
Butcher Champion|Champion boucher
Lion Warrior|Guerrier-lion
Merchant Master Armorer|Maître armurier des marchands
Merchant Master Trainer|Maître dresseur des marchands
Great Tusk-Beast Guard|Garde sur grande bête à défenses
Great Wolf Rider|Cavalier sur loup géant
Guard Brute Defender|Brute défensive de la garde
Guard Horse Rider|Cavalier de la garde
Iron Tusk-Beast Rider|Cavalier sur bête à défenses de fer
Bone Tusk-Beast Rider|Cavalier sur bête à défenses en os
Kemba Brute Boss|Chef des brutes kemba
Little Ones|Les petits
Ndoli Beast Lord|Seigneur des bêtes ndoli
Reaper Champion|Champion faucheur
Reaver Cavalry|Cavalerie des pillards
Raptor Knight|Chevalier sur raptor
Soul Spawn|Rejeton d’âmes
Havoc Soul Spawn|Rejeton du chaos
Change Soul Spawn|Rejeton du changement
Lust Soul Spawn|Rejeton de la luxure
Plague Soul Spawn|Rejeton de la peste
War Soul Spawn|Rejeton de la guerre
Change Chosen Havoc Master|Maître élu du chaos du changement
Lust Chosen Havoc Master|Maître élu du chaos de la luxure
Plague Chosen Havoc Master|Maître élu du chaos de la peste
War Chosen Havoc Master|Maître élu du chaos de la guerre
Chosen Havoc Master|Maître élu du chaos
Plague Beast Warrior|Guerrier bestial de la peste
Lust Pain Warrior|Guerrier du tourment de la luxure
War Blood Beast Knight|Chevalier sur bête de sang de la guerre
War Death-Reaper|Faucheur de la mort de la guerre
Warden Hunter|Chasseur des gardiens
Warden Knight|Chevalier des gardiens
Warden Marksman|Tireur d’élite des gardiens
Warden Shooter|Tireur des gardiens
Warlock Rider|Sorcier monté
Weapon Team|Équipe d’armement
Big Pistol|Gros pistolet
Dual Big Pistols|Deux gros pistolets
Crossbow Rider|Cavalier à l’arbalète
Matchlock Rifle Rider|Cavalier au fusil à mèche
Great Weapon Crew|Équipage équipé d’armes lourdes
Heavy Great Weapon|Arme très lourde
Great Heavy Tusks|Grandes défenses massives
Gatling Gun|Mitrailleuse Gatling
Gatling Rifle|Fusil Gatling
Gatling-Fists|Poings Gatling
Giant Crossbow|Arbalète géante
Lava Long-Shooter|Fusil longue portée à lave
Lava Shooter|Fusil à lave
Magma Long-Shooter|Fusil longue portée à magma
Magma Shooter|Fusil à magma
Rapid Lava Long-Shooter|Fusil longue portée à lave à tir rapide
Rapid Lava Shooter|Fusil à lave à tir rapide
Rapid Magma Long-Shooter|Fusil longue portée à magma à tir rapide
Rapid Magma Shooter|Fusil à magma à tir rapide
Throwing Lava-Axes|Haches de jet de lave
Throwing Magma-Axes|Haches de jet de magma
Throwing Magma-Axe|Hache de jet de magma
Rocket Launcher|Lance-roquettes
Anchor-Launcher|Lance-ancre
Vicious Beak|Bec féroce
Vicious Claws|Griffes féroces
Vicious Jaws|Mâchoires féroces
Wolf Bites|Morsures de loup
Clover *** Lucky Aura)|Trèfle *** (Aura : chanceux)
Great Empire Icon *** Hold the Line Buff)|Icône du grand empire *** (Bonus : tenir la ligne)
Grudge *** Strike(2))|Rancune *** (Frappe(2))
King's Gift *** Cursed Undead Buff)|Don du roi *** (Bonus : morts-vivants maudits)
Tomb Queen Icon *** Royal Legion Aura)|Icône de la reine des tombeaux *** (Aura : légion royale)
Haki, Patient Spotter|Haki, observateur patient
Haki, Patient Spotter (Precision Spotter)|Haki, observateur patient (Observateur précis)
Hana, Deadly Sniper|Hana, tireuse d’élite mortelle
Hana, Deadly Sniper (Reliable when Shooting)|Hana, tireuse d’élite mortelle (Fiable au tir)
Song of War|Chant de guerre
Split(Changelings [3])|Division (Métamorphes [3])
Split(Lesser Change Horrors [1])|Division (Horreurs mineures du changement [1])
Lesser Change Horrors|Horreurs mineures du changement
Split|Division
Spawn|Invocation
`);
// Genre/nombre du nom principal, utilisé pour accorder les qualificatifs.
const nouns=Object.create(null),modifiers=Object.create(null);
block(nouns,`
master|m|Maître
leader|m|Chef
boss|m|Chef
champion|m|Champion
captain|m|Capitaine
lord|m|Seigneur
king|m|Roi
queen|f|Reine
guard|m|Garde
guards|mp|Gardes
guardian|m|Gardien
warrior|m|Guerrier
warriors|mp|Guerriers
fighter|m|Combattant
fighters|mp|Combattants
shooter|m|Tireur
shooters|mp|Tireurs
marksman|m|Tireur d’élite
marksmen|mp|Tireurs d’élite
gunner|m|Artilleur
sniper|m|Tireur d’élite
archer|m|Archer
archers|mp|Archers
bowmen|mp|Archers
hunter|m|Chasseur
hunters|mp|Chasseurs
scout|m|Éclaireur
knight|m|Chevalier
horseman|m|Cavalier
horsemen|mp|Cavaliers
rider|m|Cavalier
riders|mp|Cavaliers
raider|m|Pillard
reaver|m|Pillard
reavers|mp|Pillards
defender|m|Défenseur
protector|m|Protecteur
warden|m|Gardien
stalker|m|Traqueur
assassin|m|Assassin
agent|m|Agent
veteran|m|Vétéran
elder|m|Ancien
herald|m|Héraut
harbinger|m|Messager
mage|m|Mage
shaman|m|Chaman
sorcerer|m|Sorcier
witch|f|Sorcière
wizard|m|Sorcier
priest|m|Prêtre
priestess|f|Prêtresse
hexer|m|Ensorceleur
chanter|m|Chanteur
acolyte|m|Acolyte
butcher|m|Boucher
miner|m|Mineur
scholar|m|Érudit
armorer|m|Armurier
trainer|m|Dresseur
slayer|m|Tueur
reaper|m|Faucheur
executioner|m|Bourreau
engineer|m|Ingénieur
artificer|m|Artificier
alchemist|m|Alchimiste
inventor|m|Inventeur
broker|m|Courtier
trader|m|Marchand
envoy|m|Émissaire
benefactor|m|Bienfaiteur
adept|m|Adepte
artisan|m|Artisan
keeper|m|Gardien
bearer|m|Porteur
trapper|m|Trappeur
weaver|m|Tisseur
soldier|m|Soldat
elite|f|Élite
legion|f|Légion
cavalry|f|Cavalerie
infantry|f|Infanterie
militia|f|Milice
levy|f|Levée
horde|f|Horde
swarm|f|Nuée
spawn|f|Progéniture
fury|f|Furie
horror|f|Horreur
revenant|m|Revenant
wraith|m|Spectre
ghost|m|Fantôme
spectre|m|Spectre
phantom|m|Fantôme
spirit|m|Esprit
elemental|m|Élémentaire
angel|m|Ange
nun|f|Nonne
sister|f|Sœur
brother|m|Frère
beast|f|Bête
brute|f|Brute
fiend|m|Démon
hound|m|Molosse
hounds|mp|Molosses
wolf|m|Loup
wolves|mp|Loups
boar|m|Sanglier
bear|m|Ours
bat|f|Chauve-souris
crab|m|Crabe
eagle|m|Aigle
owl|m|Hibou
rat|m|Rat
snake|m|Serpent
serpent|m|Serpent
spider|f|Araignée
fly|f|Mouche
hawk|m|Faucon
vulture|m|Vautour
panther|f|Panthère
lion|m|Lion
dragon|m|Dragon
wyrm|m|Wyrm
drake|m|Drake
raptor|m|Raptor
pegasus|m|Pégase
centaur|m|Centaure
ogre|m|Ogre
troll|m|Troll
golem|m|Golem
statue|f|Statue
drone|m|Drone
companion|m|Compagnon
mount|f|Monture
steed|m|Destrier
horse|m|Cheval
pet|m|Familier
familiar|m|Familier
chariot|m|Char
rig|m|Équipement
balloon|m|Ballon
crew|m|Équipage
team|f|Équipe
weapon|f|Arme
weapons|fp|Armes
hand weapon|f|Arme de mêlée
hand weapons|fp|Armes de mêlée
blade|f|Lame
blades|fp|Lames
sword|f|Épée
swords|fp|Épées
greatsword|m|Espadon
greatswords|mp|Espadons
axe|f|Hache
axes|fp|Haches
greataxe|f|Grande hache
hammer|m|Marteau
hammers|mp|Marteaux
greathammer|m|Grand marteau
mace|f|Masse
greatmace|f|Grande masse
club|m|Gourdin
halberd|f|Hallebarde
glaive|m|Glaive
lance|f|Lance
lances|fp|Lances
spear|f|Lance
spears|fp|Lances
pike|f|Pique
dagger|f|Dague
daggers|fp|Dagues
knife|m|Couteau
knives|mp|Couteaux
flail|m|Fléau
flails|mp|Fléaux
scythe|f|Faux
sickle|f|Faucille
sickles|fp|Faucilles
cutlass|m|Sabre
falchion|m|Fauchon
whip|m|Fouet
whips|mp|Fouets
pick|m|Pic
staff|m|Bâton
staffs|mp|Bâtons
staves|mp|Bâtons
wand|f|Baguette
bow|m|Arc
bows|mp|Arcs
shortbow|m|Arc court
shortbows|mp|Arcs courts
longbow|m|Arc long
longbows|mp|Arcs longs
greatbow|m|Arc lourd
handbow|f|Arbalète de poing
handbows|fp|Arbalètes de poing
snipebow|m|Arc de précision
crossbow|f|Arbalète
crossbows|fp|Arbalètes
blowpipe|f|Sarbacane
blowpipes|fp|Sarbacanes
sling|f|Fronde
slings|fp|Frondes
javelin|m|Javelot
javelins|mp|Javelots
pistol|m|Pistolet
pistols|mp|Pistolets
handgun|m|Pistolet
gun|m|Fusil
rifle|m|Fusil
rifles|mp|Fusils
blunderbuss|m|Tromblon
carbine|f|Carabine
mortar|m|Mortier
cannon|m|Canon
launcher|m|Lanceur
bomb|f|Bombe
bombs|fp|Bombes
grenade|f|Grenade
grenades|fp|Grenades
rocket|f|Fusée
net|m|Filet
claw|f|Griffe
claws|fp|Griffes
fang|m|Croc
fangs|mp|Crocs
bite|f|Morsure
bites|fp|Morsures
jaw|f|Mâchoire
jaws|fp|Mâchoires
teeth|fp|Dents
tooth|f|Dent
beak|m|Bec
tusk|f|Défense
tusks|fp|Défenses
horn|f|Corne
horns|fp|Cornes
fist|m|Poing
fists|mp|Poings
tail|f|Queue
tentacle|m|Tentacule
stinger|m|Dard
pincer|f|Pince
wings|fp|Ailes
shield|m|Bouclier
armor|f|Armure
armour|f|Armure
collar|m|Collier
banner|f|Bannière
standard|m|Étendard
icon|f|Icône
relic|f|Relique
totem|m|Totem
amulet|f|Amulette
charm|m|Charme
rune|f|Rune
scroll|m|Parchemin
potion|f|Potion
tincture|f|Teinture
ring|f|Bague
throne|m|Trône
bell|f|Cloche
censer|m|Encensoir
chain|f|Chaîne
chains|fp|Chaînes
strike|f|Frappe
blast|m|Souffle
blasts|mp|Souffles
bolt|m|Projectile
bolts|mp|Projectiles
gaze|m|Regard
stare|m|Regard
cry|m|Cri
shriek|m|Hurlement
shrieks|mp|Hurlements
screech|m|Cri
charge|f|Charge
attack|f|Attaque
attacks|fp|Attaques
impact|m|Impact
trample|m|Piétinement
shot|m|Tir
throw|m|Lancer
touch|m|Toucher
shock|m|Choc
storm|f|Tempête
wave|f|Vague
surge|f|Déferlante
burst|f|Rafale
flame|f|Flamme
flames|fp|Flammes
fire|m|Feu
light|f|Lumière
shadow|f|Ombre
fog|m|Brouillard
mist|f|Brume
wind|m|Vent
whirlwind|m|Tourbillon
pain|f|Douleur
hex|m|Sortilège
curse|f|Malédiction
blessing|f|Bénédiction
boon|f|Faveur
gift|m|Don
oath|m|Serment
ritual|m|Rituel
guidance|f|Guidance
protection|f|Protection
defense|f|Défense
evasion|f|Esquive
precision|f|Précision
frenzy|f|Frénésie
favour|f|Faveur
wrath|f|Colère
rage|f|Rage
roar|m|Rugissement
song|m|Chant
breath|m|Souffle
dance|f|Danse
power|f|Puissance
strength|f|Force
speed|f|Vitesse
courage|m|Courage
terror|f|Terreur
fear|f|Peur
fortune|f|Chance
lightning|f|Foudre
thunder|m|Tonnerre
shielding|f|Protection
mark|f|Marque
symbol|m|Symbole
sigil|m|Sceau
token|m|Jeton
trophy|m|Trophée
order|m|Ordre
bond|m|Lien
pact|m|Pacte
clan|m|Clan
tribe|f|Tribu
breed|f|Race
tactic|f|Tactique
formation|f|Formation
expert|m|Expert
one|m|Élu
ones|mp|Élus
`);
// Les compléments nominaux et adjectifs sont distingués : « du fer » n'est
// pas un adjectif, tandis que « lourd » doit s'accorder avec « arbalète ».
block(modifiers,`
battle|de bataille
war|de guerre
havoc|du chaos
change|du changement
lust|de la luxure
plague|de la peste
iron|de fer
bone|d’os
blood|de sang
death|de la mort
fire|de feu
flame|de flamme
ice|de glace
frost|de givre
magma|de magma
lava|de lave
stone|de pierre
rock|de roche
coal|de charbon
shadow|des ombres
sea|des mers
forest|de la forêt
glade|de la clairière
grove|du bosquet
mountain|des montagnes
sky|@céleste|céleste
abyssal|@abyssal|abyssale
dark|@sombre|sombre
black|@noir|noire
white|@blanc|blanche
silver|d’argent
golden|@doré|dorée
auric|@aurique|aurique
royal|@royal|royale|royaux|royales
celestial|@céleste|céleste
angelic|@angélique|angélique
divine|@divin|divine
holy|@sacré|sacrée
blessed|@béni|bénie
cursed|@maudit|maudite
hexed|@ensorcelé|ensorcelée
enchanted|@enchanté|enchantée
magic|@magique|magique
arcane|@arcanique|arcanique
ancient|@ancien|ancienne
eternal|@éternel|éternelle
high|@supérieur|supérieure
great|@grand|grande
giant|@géant|géante
heavy|@lourd|lourde
light|@léger|légère
big|@grand|grande
little|@petit|petite
long|@long|longue
short|@court|courte
rapid|@rapide|rapide
advanced|@perfectionné|perfectionnée
elite|d’élite
veteran|@vétéran|vétérane
barbarian|@barbare|barbare
brute|des brutes
orc|@orque|orque
dwarf|@nain|naine
elf|@elfe|elfe
human|@humain|humaine
goblin|@gobelin|gobeline
saurian|@saurien|saurienne
dragonkin|@draconide|draconide
dragon|de dragon
drake|de drake
daemon|@démoniaque|démoniaque
ghostly|@spectral|spectrale|spectraux|spectrales
ghost|@spectral|spectrale|spectraux|spectrales
skeletal|@squelettique|squelettique
skeleton|@squelette|squelette
vampire|@vampirique|vampirique
undead|des morts-vivants
ghoul|des goules
ossified|@ossifié|ossifiée
volcanic|@volcanique|volcanique
magma|de magma
burning|@ardent|ardente
flaming|@enflammé|enflammée
frozen|@gelé|gelée
winged|@ailé|ailée
mounted|@monté|montée
chosen|@élu|élue
drained|@exsangue|exsangue
ferocious|@féroce|féroce
savage|@sauvage|sauvage
crazed|@dément|démente
craven|@lâche|lâche
grim|@sinistre|sinistre
infernal|@infernal|infernale|infernaux|infernales
abyssal|@abyssal|abyssale|abyssaux|abyssales
barbed|@barbelé|barbelée
sharp|@acéré|acérée
jagged|@dentelé|dentelée
razor|@tranchant|tranchante
poisoned|@empoisonné|empoisonnée
toxin|@toxique|toxique
venom|@venimeux|venimeuse|venimeux|venimeuses
infected|@infecté|infectée
vicious|@vicieux|vicieuse|vicieux|vicieuses
deadly|@mortel|mortelle
perfect|@parfait|parfaite
broken|@brisé|brisée
brutal|@brutal|brutale|brutaux|brutales
power|de puissance
combat|de combat
assault|d’assaut
throwing|de jet
hunting|de chasse
hunter|de chasse
matchlock|à mèche
firepowder|à poudre
sniper|de précision
precision|de précision
piercing|@perforant|perforante
reaping|de moisson
shrapnel|à éclats
gatling|à répétition
burst|à rafales
scatter|à dispersion
repeater|à répétition
heavy impact|à impact lourd
fang|à crocs
barb|à pointes
scale|à écailles
branch|de branches
censer|à encensoir
chain|à chaîne
anchor|d’ancre
arm|de bras
drill|à foret
steam|à vapeur
rocket|à fusée
celestial|@céleste|céleste
storm|de tempête
thunder|du tonnerre
lightning|de foudre
cyclone|cyclonique
meteor|de météore
spite|de rancune
doom|de ruine
curse|de malédiction
rot|de pourriture
pain|de douleur
soul|d’âmes
spirit|@spirituel|spirituelle
astral|@astral|astrale|astraux|astrales
aether|d’éther
deep sea|des profondeurs
darkglass|de verre noir
destructive|@destructeur|destructrice
berserker|du berserker
butcher|du boucher
master|de maître
warden|du gardien
reaper|du faucheur
assassin|d’assassin
alchemist|d’alchimiste
druid|de druide
shaman|de chaman
warlock|de sorcier
sorcerous|@ensorcelé|ensorcelée
stalker|du traqueur
beast|de bête
wolf|de loup
lion|de lion
snake|de serpent
serpent|du serpent
spider|d’araignée
bat|de chauve-souris
rat|de rat
boar|de sanglier
bull|de taureau
eagle|d’aigle
owl|de hibou
vulture|de vautour
hawk|de faucon
raptor|de raptor
beetle|de scarabée
scarab|de scarabée
crab|de crabe
deer|de cerf
octopus|de pieuvre
horse|à cheval
weapon|d’armes
guard|de la garde
guardian|de la garde
palace|du palais
city|de la cité
coast|du littoral
vale|du val
night|de la nuit
sun|du soleil
moon|de la lune
tribe|de la tribu
mercenary|@mercenaire|mercenaire
merchant|des marchands
federation|de la fédération
syndicate|du syndicat
shortling|des petites gens
zealot|des zélotes
raider|des pillards
hunter|des chasseurs
vinci|de Vinci
automa|@automate|automate
claysoul|d’argile animée
ndoli|ndoli
ndwari|ndwari
waheni|waheni
hapari|hapari
sambari|sambari
kemba|kemba
balloon|en ballon
flight|de vol
tusk|à défenses
reaver|du pillard
spell|de sorts
ritual|@rituel|rituelle
ancestral|@ancestral|ancestrale|ancestraux|ancestrales
blazing|@flamboyant|flamboyante
agonizing|@agonisant|agonisante
crushing|@écrasant|écrasante
biting|@mordant|mordante
brutal|@brutal|brutale|brutaux|brutales
deadly|@mortel|mortelle
beautiful|@magnifique|magnifique
cleansing|@purificateur|purificatrice
wild|@sauvage|sauvage
quick|@rapide|rapide
swift|@vif|vive
fierce|@féroce|féroce
fierce|@féroce|féroce
broken|@brisé|brisée
scarred|@marqué|marquée
blight|du fléau
spectral|@spectral|spectrale|spectraux|spectrales
defensive|@défensif|défensive
grounded|@ancré|ancrée
enhanced|@amélioré|améliorée
`);
const norm=s=>String(s).toLowerCase().replace(/[‐‑–-]/g,' ').replace(/\s+/g,' ').trim();
const lc=s=>s.charAt(0).toLocaleLowerCase('fr')+s.slice(1);
const uc=s=>s.charAt(0).toLocaleUpperCase('fr')+s.slice(1);
const exactFold=new Map(Object.entries(exact).map(([k,v])=>[norm(k),v]));
const nounKeys=Object.keys(nouns).sort((a,b)=>b.length-a.length);
const modKeys=Object.keys(modifiers).sort((a,b)=>b.length-a.length);
function article(fr){const word=lc(fr);return /^[aeiouyâàéèêîïôûùh]/i.test(word)?'d’'+word:'de '+word}
function pluralize(s){return /[sxz]$/i.test(s)?s:s+'s'}
function modifier(key,gender){
 const raw=modifiers[key];if(!raw)return null;
 if(!raw.startsWith('@'))return raw;
 const [m,f,mp,fp]=raw.slice(1).split('|');return gender==='mp'?(mp??pluralize(m)):gender==='fp'?(fp??pluralize(f??m)):gender==='f'?(f??m):m;
}
function nounPhrase(s,depth=0){
 if(depth>6)return null;
 const v=norm(s),direct=exactFold.get(v);if(direct)return direct;
 const own=v.match(/^(.+?) of (.+)$/);
 if(own){const h=nounPhrase(own[1],depth+1),t=nounPhrase(own[2],depth+1)??exactFold.get(own[2]);return h&&t?h+' '+article(t):null}
 const dual=v.match(/^(dual|double|triple|twin) (.+)$/);
 if(dual){const fr=nounPhrase(dual[2],depth+1);if(fr){const head=nounKeys.find(k=>dual[2]===k||dual[2].endsWith(' '+k));if(head){const [g]=nouns[head].split('|');return g.endsWith('p')?(dual[1]==='triple'?'Trois ':'Deux ')+lc(fr):uc(fr)+(dual[1]==='triple'?' triple':' double')}return 'Double '+lc(fr)}}
 const master=v.match(/^master (.+)$/);if(master){const fr=nounPhrase(master[1],depth+1);if(fr)return fr+' de maître'}
 const factionWar=v.match(/^war (.+)$/);if(factionWar&&/(?:warrior|master|champion|hunter|knight|horseman|hound|raider|fury|spawn)$/.test(factionWar[1])){const fr=nounPhrase(factionWar[1],depth+1);if(fr)return fr+' de la guerre'}
 // Le dernier nom est le noyau, les compléments sont interprétés du plus
 // proche au plus éloigné. Un terme inconnu invalide toute la composition.
 const head=nounKeys.find(n=>v===n||v.endsWith(' '+n));
 if(!head)return null;
 const [gender,name]=nouns[head].split('|');let prefix=v.slice(0,v.length-head.length).trim(),qualifiers=[],before=[];
 if(!prefix)return name;
 // Les cavaliers sur une créature ne sont pas des cavaliers « de » l'animal.
 if(head==='rider'||head==='riders'){
  const creature=nounPhrase(prefix,depth+1);if(creature)return name+' sur '+lc(creature);
 }
 while(prefix){
  const key=modKeys.find(k=>prefix===k||prefix.endsWith(' '+k));
  if(!key)return null;
  const value=modifier(key,gender);if(['great','little','big'].includes(key))before.unshift(value);else qualifiers.push(value);prefix=prefix.slice(0,prefix.length-key.length).trim();
 }
 return before.length?uc([...before,lc(name),...qualifiers].join(' ')):[name,...qualifiers].join(' ');
}
const splitTop=(s,separator=',')=>{let depth=0,start=0,out=[];for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;else if(s[i]===')')depth--;else if(depth===0&&s.startsWith(separator,i)){out.push(s.slice(start,i).trim());i+=separator.length-1;start=i+1}}out.push(s.slice(start).trim());return out};
const knownCode=s=>/^(?:[+\-]?\d+(?:[.,]\d+)?\s*(?:"|″|\+|x)?|A\d+(?:x\d+)?|\*+)$/i.test(s);
function reviewed(s,depth=0){
 const v=String(s??'').trim();if(depth>20)return null;if(!v||knownCode(v))return v;
 if(Object.hasOwn(exact,v))return exact[v];
 if(exactFold.has(norm(v)))return exactFold.get(norm(v));
 // Aucune transformation sur les descriptions rédigées en phrases.
 if(v.length>250||/[.!?;\n]/.test(v)||/^(?:this|when|if|at the|friendly|enemy|once|each|units? (?:get|may|must|with|within))\b/i.test(v))return null;
 const section=v.match(/^Replace (all |any |one )?(.+)$/i);
 if(section){const t=reviewed(section[2],depth+1);return t?'Remplacer '+(section[1]?.trim().toLowerCase()==='all'?'tout l’équipement suivant : ':section[1]?.trim().toLowerCase()==='any'?'au choix : ':section[1]?.trim().toLowerCase()==='one'?'un exemplaire de : ':'')+lc(t):null}
 const starred=v.match(/^(.*?)\s+(\*+)$/);if(starred){const t=reviewed(starred[1],depth+1);return t?t+' '+starred[2]:null}
 const multi=splitTop(v);
 if(multi.length>1){const parts=multi.map(x=>reviewed(x,depth+1));return parts.every(x=>x!==null)?parts.join(', '):null}
 const and=splitTop(v,' and ');if(and.length>1){const parts=and.map(x=>reviewed(x,depth+1));return parts.every(x=>x!==null)?parts.join(' et '):null}
 const quantity=v.match(/^(\d+)x\s+(.+)$/i);if(quantity){const t=reviewed(quantity[2],depth+1);return t?quantity[1]+' × '+lc(t):null}
 const bracket=v.match(/^(.+?)\s+(\[\d+\])$/);if(bracket){const t=reviewed(bracket[1],depth+1);return t?t+' '+bracket[2]:null}
 const i=v.indexOf('(');
 if(i>0&&v.endsWith(')')){const base=reviewed(v.slice(0,i).trim(),depth+1),content=reviewed(v.slice(i+1,-1).trim(),depth+1);return base&&content!==null?base+(/^\d+$/.test(content)?'':' ')+ '('+content+')':null}
 for(const [suffix,prefix] of [[' Aura','Aura'],[' Buff','Bonus'],[' Mark','Marque'],[' in Melee',''],[' when Shooting','']])if(v.endsWith(suffix)){const base=v.slice(0,-suffix.length),enhanced=/^Enhanced /i.test(base),t=reviewed(enhanced?base.slice(9):base,depth+1);if(t)return prefix?prefix+(enhanced?(prefix==='Bonus'?' amélioré':' améliorée'):'')+' : '+lc(t):t+(suffix===' in Melee'?' en mêlée':' au tir')}
 if(/^Enhanced /i.test(v)){const t=reviewed(v.slice(9),depth+1);return t?'Version améliorée : '+lc(t):null}
 return nounPhrase(v);
}
const reviewCache=new Map();
function cachedReview(v){if(!reviewCache.has(v)){if(reviewCache.size>=20000)reviewCache.clear();reviewCache.set(v,reviewed(v))}return reviewCache.get(v)}
const ruleNotes=typeof module==='object'&&module.exports?require('./fr-rules.js'):root.FrenchRuleNotes??{};
function descriptionKey(value){const s=String(value??'').trim();let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return s.length+':'+(h>>>0).toString(16).padStart(8,'0')}
const ruleNote=s=>ruleNotes[descriptionKey(s)]??null;
const links=s=>root.FrenchRuleLinks?.[descriptionKey(s)]??[];
const noteByKey=k=>k?ruleNotes[k]??null:null;
function quality(s,custom={}){
 const v=String(s??'');if(Object.hasOwn(custom,'manual:'+v))return 'manual';
 if(cachedReview(v)!==null)return 'reviewed';
 if(ruleNote(v)!==null)return 'game-aid';
 if(Object.hasOwn(custom,v)&&typeof custom[v]==='string'&&custom[v].trim())return 'local';
 return 'missing';
}
function known(s,custom={}){return quality(s,custom)!=='missing'}
function translate(s,custom={}){
 const text=String(s??'');if(Object.hasOwn(custom,'manual:'+text))return custom['manual:'+text];
 const result=cachedReview(text);if(result!==null)return result;
 const note=ruleNote(text);if(note!==null)return note;
 if(Object.hasOwn(custom,text)&&typeof custom[text]==='string'&&custom[text].trim())return custom[text];
 return text;
}
function describe(s,custom={}){const text=String(s??'');return Object.hasOwn(custom,'manual:'+text)?custom['manual:'+text]:ruleNote(text)??translate(text,custom)}
// Le traducteur du navigateur reçoit des phrases complètes. Ne jamais
// accepter une traduction qui modifie les nombres, dés ou bonus de la règle.
const numbers=s=>String(s).replace(/[−–]/g,'-').match(/[+-]?\d+(?:[.,]\d+)?/g)?.map(n=>n.replace(',','.'))??[];
function validateDescription(source,result){
 const a=numbers(source),b=numbers(result);
 return typeof result==='string'&&!!result.trim()&&a.length===b.length&&a.every((n,i)=>n===b[i]);
}
function contextualDescription(result){
 return String(result).trim().replace(/\bjet de morale\b/gi,'test de moral').replace(/\btest de morale\b/gi,'test de moral').replace(/\bjets de morale\b/gi,'tests de moral').replace(/\bjet(s)? de sauvegarde\b/gi,'jet$1 de défense').replace(/\bpoints? de vie\b/gi,m=>m.toLowerCase().startsWith('points')?'points de résistance':'point de résistance').replace(/\bfigurines? secouées?\b/gi,m=>m.toLowerCase().startsWith('figurines')?'figurines ébranlées':'figurine ébranlée').replace(/\bunités? secouées?\b/gi,m=>m.toLowerCase().startsWith('unités')?'unités ébranlées':'unité ébranlée').replace(/\bjet(s)? de qualité\b/gi,'test$1 de qualité');
}
function descriptions(catalog,armies=[]){
 const out=new Set(),add=s=>{if(typeof s==='string'&&s.trim())out.add(s.trim())};for(const b of [...(catalog.books??[]),...armies.flatMap(a=>a.books??[])]){for(const r of b.rules??[])add(r.description);for(const s of b.spells??[])add(s.effect)}for(const r of catalog.commonRules??[])add(r.description);return [...out]
}
function collect(catalog,armies=[]){
 const values=new Set(),add=s=>{if(typeof s==='string'&&s.trim())values.add(s.trim())};
 const weapon=w=>{add(w.name);(w.rules??[]).forEach(add)};
 const gain=g=>{add(g.name);add(g.label);if(g.weapon)weapon(g.weapon);(g.content??[]).forEach(gain)};
 for(const b of [...(catalog.books??[]),...armies.flatMap(a=>a.books??[])]){
  add(b.name);for(const r of b.rules??[]){add(r.name);add(r.description)}for(const s of b.spells??[]){add(s.name);add(s.effect)}
  for(const u of b.units??[]){add(u.name);(u.rules??[]).forEach(add);(u.weapons??[]).forEach(weapon);(u.items??[]).forEach(gain);for(const s of u.sections??[]){add(s.label);(s.targets??[]).forEach(add);for(const o of s.options??[]){add(o.label);(o.gains??[]).forEach(gain)}}}
 }
 for(const r of catalog.commonRules??[]){add(r.name);add(r.description)}
 return [...values];
}
root.French={translate,describe,ruleNote,links,noteByKey,exact,known,collect,quality,reviewed,descriptions,validateDescription,contextualDescription};
if(typeof module==='object')module.exports=root.French;
})(globalThis);

