(function(root){
// Aides de jeu originales, indexées par empreinte exacte du texte de source.
// Toute règle modifiée reste à vérifier plutôt que d'afficher un ancien effet.
const notes={
  "77:9d3951a5": "Déploiement ennemi par Embuscade : distance obligatoire strictement supérieure à 12″ de l’unité de cette figurine.",
  "168:13668b76": "En mêlée, 1 dé commun aux figurines concernées : 1–3 = PA(+1) sur les armes ; 4–6 = +1 pour toucher.",
  "187:6f666e94": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1 aux jets de touche au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "114:9c47d601": "Lorsqu’elles bloquent les touches de cette figurine, les cibles relancent les 6 naturels de défense.",
  "164:ba52eec5": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Embuscade. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "173:5b4e1f10": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Charge perforante. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "163:98cd7188": "Une fois par round, juste avant que cette figurine frappe en mêlée : si son unité n’est pas fatiguée, lancez X dés ; chaque 6+ inflige une blessure à la cible.",
  "165:6b8d3770": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Furieux. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "171:372490de": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Esquive en mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "174:a81a9917": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : bestial. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "157:b308dc48": "Si la figurine possède « Bestial » : les réussites de défense naturelles de 5 et 6 contre ses touches doivent être relancées, au lieu des seuls 6.",
  "70:ccc5f686": "Possède la capacité Héros. Un seul exemplaire de cette figurine est autorisé par armée.",
  "100:7491f929": "En charge, PA(+2) contre une unité dont la majorité des figurines a une Résistance d’au moins 9.",
  "114:56607cbe": "Régénération ignorée. PA(+2) si la majorité des figurines adverses a une Résistance d’au moins 9.",
  "309:efba4648": "Une fois par partie, lors de l’activation avant d’attaquer : attribuez X marqueurs à une unité ennemie, ou un marqueur à chacune de X unités. Portée 24″, ligne de vue requise. Avant les jets de touche contre une cible marquée, une unité alliée peut retirer 1 marqueur pour obtenir +1 pour toucher.",
  "157:f858c35c": "Si la figurine possède « Vicieux » : les réussites de défense naturelles de 5 et 6 contre ses touches doivent être relancées, au lieu des seuls 6.",
  "312:56065363": "Mise en réserve possible avant le déploiement. Au début d’un round autre que le premier, placez l’unité à plus de 9″ de tout ennemi. Déploiements alternés, en commençant par le prochain joueur actif. Aucun objectif ne peut être saisi ni contesté par cette unité pendant son round d’arrivée.",
  "2:3ad53794": "PA : soustrayez la valeur indiquée aux jets de défense contre les touches.",
  "28:8e635239": "La Défense de cette figurine est X+.",
  "52:e671acd8": "En charge, les armes de la figurine bénéficient de PA(+1).",
  "118:6c240596": "En charge, chaque 6 naturel réussi pour toucher produit une touche supplémentaire. Seule la touche d’origine déclenche les effets liés au 6.",
  "91:dd06e6b5": "En mêlée, −1 aux jets de touche adverses si la majorité des figurines de l’unité attaquée possède cette capacité.",
  "112:4ec43b22": "Les unités alliées à 6″ maximum peuvent utiliser la Qualité du héros pour leurs tests de moral tant qu’il n’est pas ébranlé.",
  "90:0b2138df": "Les blessures s’accumulent sur la figurine. Dès qu’elles atteignent sa valeur de Résistance, retirez-la du jeu.",
  "104:31eb04b2": "Si la majorité des figurines de l’unité a cette capacité, lancez un dé par blessure subie : 5+ annule la blessure.",
  "33:aad5689b": "Cette arme empêche la cible de bénéficier de Régénération.",
  "126:9203a390": "Chaque 6 naturel pour toucher donne une touche de plus ; seul le 6 d’origine déclenche les autres règles spéciales.",
  "124:e897c1f7": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Effet : −1 aux tests de moral. Applicable une seule fois, à la prochaine occasion.",
  "147:39d31f03": "Cible : 1 figurine ennemie à 24″ maximum, en ligne de vue. 2 touches avec Désintégration. Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "109:d397f24e": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : bestial. Applicable une seule fois, à la prochaine occasion.",
  "148:a287ab96": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec Déferlement. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "107:5e7b085d": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Régénération. Applicable une seule fois, à la prochaine occasion.",
  "68:f3e80d35": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 9 touches.",
  "129:ebade725": "Au début du round, si l’unité est ébranlée et que la majorité de ses figurines possède cette capacité : lancez 1 dé. Sur 4+, elle n’est plus ébranlée.",
  "229:e16bc509": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +2″ en avance, +4″ en course ou charge. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "188:fe895564": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Estoc pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "167:b80747b7": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Fortifié. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "179:5bec3bdf": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tireur imprévisible. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "166:68ebba70": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Intrépide. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "170:9e9b5a7c": "Chaque 1 naturel obtenu par la cible en défense compte comme 2 blessures supplémentaires uniquement pour déterminer le vainqueur de mêlée ou le déclenchement d’un test de moral après tir.",
  "175:8f83a378": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Défense polyvalente. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "175:152a2afd": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Effet : −1 aux jets de touche en attaque. Applicable une seule fois, à la prochaine occasion.",
  "26:c7954af3": "Les bonus de couvert ne s’appliquent pas contre cette arme.",
  "56:e5e1787d": "En charge : +1 pour toucher et PA(+1) en mêlée.",
  "109:b7005f67": "Si la majorité des figurines de l’unité possède cette capacité, réduisez de 1 la PA des touches reçues, avec PA(0) comme minimum.",
  "169:045abe85": "En attaque, 1 dé commun aux figurines concernées : 1–3 = PA(+1) ; 4–6 = +1 aux jets de touche.",
  "168:4193e808": "Au tir, 1 dé commun aux figurines concernées : 1–3 = PA(+1) ; 4–6 = +1 aux jets de touche.",
  "93:da7864cf": "Contre cette figurine en mêlée, ajoutez X blessures fictives au bilan adverse pour déterminer le vainqueur.",
  "116:f86161f7": "Si la majorité des figurines a cette capacité, un test de moral raté peut être réussi à la place sur un dé supplémentaire de 4+.",
  "349:abd4720c": "Si la majorité des figurines possède cette capacité et si ce round l’unité n’a pas encore été activée ou a été activée sans bouger : choisissez à chaque attaque subie soit +1 en défense, soit −1 pour toucher pour l’ennemi.",
  "178:338cb921": "Traitez ces touches avant les autres. Attribuez chaque blessure à une seule figurine et multipliez-la par X ; l’excédent ne se reporte pas aux autres figurines.",
  "131:d4ba0110": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Effet : −1 aux jets de touche en attaque. Applicable une seule fois, à la prochaine occasion.",
  "63:241cb043": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec Fléau.",
  "105:76463739": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Régénération. Applicable une seule fois, à la prochaine occasion.",
  "75:491fd872": "Cible : 1 unité ennemie à 6″ maximum. 2 touches avec PA(2) et Mortel(3).",
  "103:f146b4b1": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Intrépide. Applicable une seule fois, à la prochaine occasion.",
  "148:577d088e": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec Déferlement. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "176:da56f862": "À l’activation, choisissez pour toutes les figurines concernées de l’unité : PA(+1) ou +1 pour toucher. Le choix vaut jusqu’à la fin de cette activation.",
  "174:c284f0ad": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Voile à distance. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "132:f7d5c829": "Après déploiement : repositionnement intégral à 9″ maximum du point initial, à plus de 9″ des ennemis n’ayant pas Avant-garde.",
  "167:37146454": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Inébranlable. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "192:02d8fb2e": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Lacération pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "224:a89e69fa": "Si la majorité des figurines de l’unité possède « Lié au changement » : le malus de −1 aux jets de touche ennemis s’applique même si cette unité s’est déplacée après activation.",
  "179:3dd2edf0": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Combattant imprévisible. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "163:41df0781": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Éclaireur. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "210:dd85b240": "Si la majorité possède cette capacité, les ennemis ont −1 pour toucher en tir ou charge, tant que l’unité n’a pas été activée ce round ou a été activée sans déplacement.",
  "178:230b026b": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : lié au changement. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "50:05f65980": "Au tir, les armes de cette figurine bénéficient de Fléau.",
  "72:14bb56a6": "Lors des attaques, les 6 naturels de défense de la cible doivent être relancés.",
  "218:7101d35e": "Si la majorité des figurines de l’unité possède « Couvert » : le malus de −1 aux jets de touche ennemis s’applique même si cette unité s’est déplacée après activation.",
  "251:133e16a1": "Majorité de l’unité concernée : un tireur adverse visant cette unité perd 4″ de portée (minimum 6″), si elle n’a pas encore été activée ce round ou a été activée sans bouger.",
  "79:260829ed": "Un 1 naturel pour bloquer une touche de cette arme inflige une blessure de plus.",
  "267:a3abaaf8": "Réserve possible ; après tous les autres déploiements, placez l’unité entièrement à 9″ maximum de sa zone de déploiement, à plus de 9″ des ennemis non Éclaireurs. Les joueurs alternent, prochain joueur actif en premier.",
  "98:10f724cf": "La cible ne peut pas utiliser Régénération et relance ses 6 naturels de défense.",
  "154:fdb0250a": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. La cible perd 2 jetons de sort. Impossible de les dépenser pour empêcher cette perte.",
  "82:44aff882": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 3 touches avec Lacérer.",
  "111:717a21f3": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Fléau au tir. Applicable une seule fois, à la prochaine occasion.",
  "79:37fa1aae": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec PA(2).",
  "115:c463482e": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : lié au changement. Applicable une seule fois, à la prochaine occasion.",
  "79:37792c7d": "Cible : jusqu’à 2 unités ennemies à 24″ maximum, en ligne de vue. 3 touches par unité.",
  "173:d04f1626": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Voile de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "171:0bc35f32": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tueur à distance. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "122:b493d996": "Si la majorité des figurines de l’unité possède « Serment du val » : la fin de l’état ébranlé se déclenche sur 3+ plutôt que 4+.",
  "168:6baecd5d": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Course rapide. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "176:a1e76ca1": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : serment du val. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "49:a135a411": "Les armes de mêlée de la figurine gagnent Préparation(1).",
  "205:9748da12": "Au début de chaque round, si l’unité est sur la table et non ébranlée : +1 marqueur, maximum 4. Chaque paire de marqueurs donne +1 pour toucher aux figurines concernées.",
  "218:6c955f1d": "À l’activation, choisissez PA(+1) ou +1 pour toucher pour les figurines concernées. Jusqu’à la fin de l’activation, l’effet vaut en tir/charge contre la cible valide la plus proche.",
  "53:e5fdd6c3": "Fonctionne comme Impact(X), mais les touches ont PA(1).",
  "211:742cc594": "Majorité de l’unité concernée : lancez un dé par blessure reçue. Si elle provient d’un sort, ignorez-la sur 2+ ; sinon, sur 6+.",
  "159:c35c26b4": "Régénération ignorée. Si la majorité de la cible a une Résistance d’au moins 9, relance obligatoire de ses réussites de défense naturelles de 4 à 6.",
  "122:0c445634": "Si la majorité des figurines de l’unité possède « Inébranlable » : la fin de l’état ébranlé se déclenche sur 3+ plutôt que 4+.",
  "251:813f07c9": "Majorité de l’unité concernée : un ennemi la chargeant perd 2″ de portée de charge (minimum 6″) si elle n’est pas encore activée ce round ou s’est activée sans bouger.",
  "123:0a7d7b6a": "Sur action Tenir et tir : PA(+2) si la majorité de la cible a une Résistance d’au moins 9.",
  "141:a364bed4": "Sur action Tenir suivie d’un tir, ou en charge : PA(+2) si la majorité de la cible a une Résistance d’au moins 9.",
  "45:7b1784d0": "Course : +6″ de mouvement.",
  "83:b3f29666": "Sauf si cette unité est fatiguée, une charge ennemie contre elle perd X dés d’Impact au total.",
  "121:ed8a2309": "Avant les attaques d’une charge, lancez X dés si l’unité n’est pas fatiguée. Chaque 2+ donne une touche.",
  "96:8e25286c": "Cible : 1 unité alliée à 12″ maximum. Effet : Fortifié. Applicable une seule fois, à la prochaine occasion.",
  "60:8e47aa61": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec Fléau.",
  "153:b9d662c6": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Déferlement pour les armes contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "113:e64b7a6c": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : serment du val. Applicable une seule fois, à la prochaine occasion.",
  "155:2630e482": "Cible : 1 figurine ennemie à 24″ maximum, en ligne de vue. 3 touches avec PA(3) et Anéantissement. Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "152:d22d6e4f": "Chaque 6 naturel réussi pour toucher autorise une attaque additionnelle avec la même arme. Les attaques ainsi créées ne peuvent pas en générer d’autres.",
  "189:a28dc12d": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +4″ en charge. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "196:d21c4f14": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +6″ de portée au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "173:b53ed218": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Exploit de protection. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "175:7c87ed36": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Combattant frappe-et-fuite. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "173:b8c2a580": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : dément. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "89:3f44ff2e": "Au moment de l’activation, les figurines concernées peuvent se déplacer jusqu’à D3+1″.",
  "168:82904ec1": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Pas de retraite. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "127:15cd449c": "Si la figurine possède « Dément » : les attaques supplémentaires de cette règle naissent sur les touches naturelles réussies de 5 et 6, au lieu des seuls 6.",
  "120:fbf08377": "Régénération ignorée. PA(+2) contre les unités dont la majorité a une Défense comprise entre 2+ et 3+.",
  "166:2a777e45": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Protégé par bouclier. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "189:7ba4f807": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Combattant imprévisible contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "131:c51fe6cc": "Si la figurine possède « Prédateur » : les attaques supplémentaires de cette règle naissent sur les touches naturelles réussies de 5 et 6, au lieu des seuls 6.",
  "158:cd8b9c41": "Une fois par partie, si la majorité de l’unité a cette capacité : au moment de subir des blessures, lancez 1 dé par blessure ; annulez-la sur 5+.",
  "81:ff79268c": "Une fois par round : déplacement facultatif de 3″ maximum après un tir ou une mêlée.",
  "69:48c73cba": "Une fois par round : déplacement facultatif de 3″ maximum après une mêlée.",
  "298:cbd9c360": "Un test de moral qui ferait devenir ébranlé ou ferait fuir une unité dont la majorité possède cette capacité est transformé en réussite. Lancez ensuite autant de dés qu’il lui reste de blessures avant destruction totale : chaque 1–3 inflige une blessure impossible à ignorer.",
  "101:77fb7f51": "Si la majorité de l’unité possède cette capacité, +1 aux jets de défense contre les touches ne provenant pas de sorts.",
  "109:79862404": "Cible : 1 unité alliée à 12″ maximum. Effet : Aura : combattant frappe-et-fuite. Applicable une seule fois, à la prochaine occasion.",
  "140:cffecdae": "Cible : 1 figurine ennemie à 18″ maximum, en ligne de vue. 2 touches avec PA(1). Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "108:278069b1": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : dément. Applicable une seule fois, à la prochaine occasion.",
  "82:d0d92496": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec Perforation.",
  "154:6e4629e6": "Cible : jusqu’à 3 unités ennemies à 24″ maximum, en ligne de vue. Les alliés bénéficient de : Combattant imprévisible contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "61:3456d6cc": "Cible : 1 unité ennemie à 12″ maximum. 9 touches avec Fléau.",
  "290:b7884eac": "Début du round : X jetons d’accumulation, maximum 6 en réserve. Les lanceurs de sorts alliés d’autres unités à 12″ maximum peuvent les utiliser comme leurs propres jetons, tant que l’unité du porteur n’est pas ébranlée.",
  "174:20645b30": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Résistance aux sorts. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "166:9c7e9689": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Bondissant. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "195:09c7aca0": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Indirect pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "205:c3e539ff": "Lorsque l’unité est détruite, avant de retirer sa dernière figurine : vous pouvez créer l’unité X entièrement à 6″ maximum. Elle ne peut saisir ni contester d’objectif pendant ce round.",
  "193:88e13993": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Inarrêtable pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "443:64d8c785": "Début de round : gagnez X jetons de sort (maximum 6). Une fois par activation, avant d’attaquer, dépensez le coût en jetons pour tenter un ou plusieurs sorts, une tentative par sort. Choisissez la cible ; réussite sur 4+. Avant le jet, les figurines à 18″ maximum peuvent dépenser leurs jetons simultanément pour modifier le jet de +1 ou −1 par jeton.",
  "149:6f2a11e1": "Action Tenir + tir : autorise une cible hors ligne de vue et supprime le couvert créé par les éléments qui bloquent la vue.",
  "115:289909f6": "Ignore Régénération et les malus qui ne proviennent pas des capacités de la figurine elle-même.",
  "81:0342b33a": "Pour chaque blessure subie en mêlée par cette figurine, l’attaquant reçoit X touches.",
  "189:75033e54": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Contre-attaque pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "165:1113578c": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tout-terrain. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "198:58fe1c6d": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Inarrêtable pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "176:0f41bb1b": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : lié à la luxure. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "121:8b7714ce": "Si la figurine possède « Lié à la luxure » : bonus de +2″ en avance et +4″ en course/charge au lieu de +1″/+2″.",
  "184:7bf3cc91": "Une fois par partie, à l’activation : créez l’unité X entièrement à 6″ maximum. Elle ne peut saisir ni contester d’objectif ce round.",
  "168:df9d8f74": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Effet : −1 aux tests de moral. Applicable une seule fois, à la prochaine occasion.",
  "46:dcf4a0e5": "Cette figurine peut tirer après une action Course.",
  "61:6c24d366": "Bonus de mouvement : +1″ en avance ; +2″ en course ou charge.",
  "113:8ea205ee": "Si la figurine possède « Agile » : bonus de +2″ en avance et +4″ en course/charge au lieu de +1″/+2″.",
  "77:73431105": "En défense contre une charge, cette arme frappe en premier si l’unité n’est pas fatiguée.",
  "117:5c500e0b": "Ignorez le terrain difficile. Pour un saut, lancez moitié moins de dés, arrondi au supérieur.",
  "134:3cdd2950": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Tir rapide contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "111:52dbfa42": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : lié à la luxure. Applicable une seule fois, à la prochaine occasion.",
  "84:d1c816e1": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec Anéantissement.",
  "108:1112670b": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Esquive en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "79:12f1323e": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec Lacération.",
  "122:333670a2": "Si la majorité des figurines de l’unité possède « Lié à la peste » : les blessures sont ignorées sur 5 ou 6 plutôt que sur 6+.",
  "104:0c9b390f": "Si la majorité de l’unité possède cette capacité, un dé par blessure : 6+ permet de l’annuler.",
  "178:a021c2f1": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : lié à la peste. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "246:f9f5eecc": "Si la majorité possède cette capacité : au début du round, sur la table et non ébranlée, gagnez un marqueur (maximum 4). Chaque paire réduit de 1 la PA ennemie contre cette unité, minimum PA(0).",
  "168:b3ca63ac": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Ravage (+1). Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "168:c18d48e6": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Incessant. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "170:fca59a24": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Régénération. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "189:23fa3eaf": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Déchirant pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "161:175f1a6b": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : +1 aux jets de touche en attaque. Applicable une seule fois, à la prochaine occasion.",
  "158:7cdb4414": "La cible relance ses 6 naturels de défense si elle possède encore plus de la moitié de ses figurines initiales (ou de sa Résistance pour une unité d’une figurine).",
  "118:a4a8a9f2": "Si la majorité des figurines de l’unité possède « Protégé » : les blessures sont ignorées sur 5 ou 6 plutôt que sur 6+.",
  "151:73674c73": "Au tir contre un ennemi à plus de 9″ : les 6 naturels pour toucher donnent chacun une touche additionnelle ; seule l’originale déclenche les effets liés au 6.",
  "88:fb3af34e": "Régénération ignorée ; toute touche obtenue sur un 6 naturel bénéficie de PA(+4).",
  "132:3ef95704": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Traitez la cible comme en terrain difficile. Applicable une seule fois, à la prochaine occasion.",
  "82:4b5d9443": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 3 touches avec Décimation.",
  "103:d0d3eafc": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Course rapide. Applicable une seule fois, à la prochaine occasion.",
  "68:2816ef12": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 4 touches.",
  "115:0d7930f4": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : lié à la peste. Applicable une seule fois, à la prochaine occasion.",
  "140:e56c3163": "Cible : 1 figurine ennemie à 24″ maximum, en ligne de vue. 3 touches avec PA(4). Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "127:1b16983a": "Contre la cible valide la plus proche au tir ou en charge, chaque 1 naturel de défense adverse contre les armes de cette figurine cause une blessure supplémentaire.",
  "175:b4629083": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : lié à la guerre. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "188:254f4e98": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : PA(+1) pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "171:26636216": "Si la figurine possède « Lié à la guerre » : les blessures supplémentaires sur les 1 naturels de défense s’appliquent à toute cible, pas seulement à la cible valide la plus proche au tir ou en charge.",
  "193:ac66ee80": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : PA(+1) pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "74:a3c876ef": "PA(+2) contre les unités ébranlées ou fatiguées.",
  "215:21d55d0f": "Si la majorité possède cette capacité : chaque unité ennemie totalement détruite donne un marqueur (maximum 2) ; +1 en défense par marqueur pour le reste de la partie.",
  "175:d0f91014": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Perforation téméraire. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "236:8d0d9e45": "À l’activation d’une unité dont la majorité a cette capacité, vous pouvez lancer un dé : sur 2+, PA(+1) pour ses attaques jusqu’à la fin du round ; sur 1, les armes ennemies gagnent PA(+1) contre elle à la place.",
  "169:28bfb8de": "Si la figurine possède « Violent » : les blessures supplémentaires sur les 1 naturels de défense s’appliquent à toute cible, pas seulement à la cible valide la plus proche au tir ou en charge.",
  "76:567e8d36": "Si la cible est touchée, toutes les figurines situées à 4″ maximum d’elle reçoivent aussi une touche de cette arme.",
  "111:705d0db3": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. La cible effectue un test de moral ; si elle échoue, elle devient fatiguée.",
  "71:7c8838e2": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec PA(1) et Purge.",
  "106:02f631e7": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Esquive en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "72:2773156f": "Cible : jusqu’à 2 unités ennemies à 6″ maximum. 4 touches par unité avec PA(2).",
  "112:66df27be": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : lié à la guerre. Applicable une seule fois, à la prochaine occasion.",
  "82:0837e01c": "Cible : 1 unité ennemie à 24″ maximum, en ligne de vue. 3 touches avec Explosion(3).",
  "218:b644ed76": "Chaque unité ennemie entièrement détruite rapporte 1 marqueur (maximum 2). Pour chaque marqueur, PA(+1) sur les armes des figurines concernées jusqu’à la fin de la partie.",
  "106:fe48b2d4": "Si la majorité des figurines de l’unité possède « Harcèlement » : le déplacement permis par cette règle passe de 3″ à 6″.",
  "47:f6dcf878": "Charge : +4″ de mouvement.",
  "168:6940478e": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tir rapide. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "208:ff3f82a9": "Une fois par round, si l’unité termine son mouvement à 3″ maximum d’ennemis après une mêlée : ciblez l’un d’eux, lancez X dés par figurine concernée. Chaque 6+ inflige une blessure.",
  "176:520b1b57": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : harcèlement. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "131:71e40097": "Si la majorité de l’unité a cette capacité et n’est pas fatiguée : −1 aux jets de touche de mêlée ennemis.",
  "135:797635c1": "Une fois par partie, lorsqu’elle devrait frapper en mêlée, la figurine peut effectuer X attaques de Qualité 2+, avec PA(2), Mortel(3) et Neutralisation.",
  "106:504c10bc": "Si la majorité des figurines de l’unité possède « Frappe et fuite » : le déplacement permis par cette règle passe de 3″ à 6″.",
  "61:314236a1": "Bonus de mouvement de +2″ en avance, en course et en charge.",
  "202:ba4e5d3f": "Choisissez une figurine précise dans l’unité ennemie comme cible de cette arme, à traiter comme une unité [1]. Résolvez ces attaques avant les autres armes.",
  "105:34d5967c": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : harcèlement. Applicable une seule fois, à la prochaine occasion.",
  "74:53979c0c": "Cible : 1 unité ennemie à 6″ maximum. 1 touche avec PA(2) et Mortel(3).",
  "143:3ecb9a32": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Charge rapide contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "82:6f6600da": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 2 touches avec Explosion(3).",
  "82:25344a12": "Cible : 1 unité ennemie à 24″ maximum, en ligne de vue. 6 touches avec Lacérer.",
  "87:ddfc49fa": "À l’activation, chaque figurine concernée de cette unité peut se déplacer jusqu’à D3″.",
  "92:4ab1cc4f": "Si la figurine possède « Pas des vagues » : le déplacement permis passe de D3″ à 2D3″.",
  "176:8de880bd": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : pas des vagues. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "245:1ce316e7": "Une fois par partie, après activation d’une unité dont toutes les figurines ont cette règle, remettez-la en réserve. Déposez les objectifs portés dans un rayon de 1″. Elle revient en Embuscade au début du prochain round.",
  "186:7b8525de": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Fléau pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "119:8ec81803": "Contre une cible ébranlée ou fatiguée, celle-ci doit relancer les réussites de défense naturelles de 4 à 6.",
  "86:4c50d5db": "Si la figurine possède « Leste » : le déplacement permis passe de D3″ à 2D3″.",
  "104:d23a93a8": "Si la majorité de l’unité possède cette règle, −1 aux jets de touche des tireurs qui l’attaquent de plus de 9″.",
  "90:43f729bd": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 1 touche avec Explosion(3) et Moisson.",
  "111:5b498fe8": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : pas des vagues. Applicable une seule fois, à la prochaine occasion.",
  "102:a7fb8eff": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Furtif. Applicable une seule fois, à la prochaine occasion.",
  "170:153ab823": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tueur en mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "145:7025a2e0": "Avec une arme Indirecte, autorise un tir hors ligne de vue même sans action Tenir.",
  "36:7ec97cd6": "En attaque : +1 aux jets de touche.",
  "180:92bd84b8": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : guerrier royal. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "247:c9bcabf6": "Après les déploiements ordinaires (hors unités en réserve), retirez puis redéployez jusqu’à 2 unités amies. Les joueurs alternent les redéploiements ; prochain joueur actif en premier.",
  "103:d5a1dfbd": "Ignore le couvert. PA(+1) si la majorité des figurines cibles est à 1″ maximum d’un terrain.",
  "141:2f4f8856": "Si la figurine possède « Guerrier royal » : les attaques supplémentaires de cette règle naissent sur les touches naturelles réussies de 5 et 6, au lieu des seuls 6.",
  "263:a09820dd": "À la destruction complète de cette unité, placez sur son destructeur un nombre de marqueurs égal au nombre initial de figurines concernées. Les attaques alliées contre ce destructeur obtiennent +X pour toucher, X étant le nombre de marqueurs.",
  "97:1e8f095a": "Cible : 1 unité alliée à 12″ maximum. Effet : Course rapide. Applicable une seule fois, à la prochaine occasion.",
  "143:cad6b552": "Cible : 1 figurine ennemie à 18″ maximum, en ligne de vue. 2 touches avec Démolition. Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "151:bc3e671b": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Indirect pour les armes contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "117:e799db71": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : guerrier royal. Applicable une seule fois, à la prochaine occasion.",
  "160:4d349c82": "Si la figurine possède « Technologie de Vinci » : le choix PA(+1) ou +1 pour toucher n’est plus limité à la cible valide la plus proche au tir ou en charge.",
  "114:81891ed3": "Une fois par activation avant d’attaquer : retirez D3 blessures à une figurine alliée dotée de Résistance et située à 3″ maximum.",
  "171:139a482b": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Avance rapide. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "177:5d993dfc": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : technologie de Vinci. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "46:de2695ce": "Au tir : +1 aux jets de touche.",
  "315:03af18f9": "Une fois par activation avant d’attaquer : désignez une unité ennemie à 30″ maximum et visible. Sur 4+, marquez-la. Les alliés peuvent dépenser ses marqueurs avant les jets de défense pour obtenir PA(+X), X étant le nombre de marqueurs dépensés.",
  "304:5ce1e8ef": "Une fois par activation avant d’attaquer : désignez une unité ennemie à 30″ maximum et visible. Sur 4+, marquez-la. Les alliés peuvent dépenser ses marqueurs avant les jets de touche pour obtenir +X pour toucher, X étant le nombre dépensé.",
  "174:97fb53fe": "Si la figurine possède « Guerrier polyvalent » : le choix PA(+1) ou +1 pour toucher n’est plus limité à la cible valide la plus proche au tir ou en charge.",
  "48:2916d00c": "Avance : +4″ de mouvement.",
  "163:7643ca81": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Les alliés bénéficient de : +6″ de portée au tir contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "64:693461d3": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec Perforation.",
  "102:58194e71": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Inébranlable. Applicable une seule fois, à la prochaine occasion.",
  "61:e098b764": "Cible : jusqu’à 2 unités ennemies à 9″ maximum. 4 touches par unité.",
  "114:bce2782d": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : technologie de Vinci. Applicable une seule fois, à la prochaine occasion.",
  "27:aefacc37": "Lors d’une charge, cette arme frappe en dernier.",
  "185:9fbcdbf5": "Si la majorité de l’unité possède cette règle, +1 en défense tant qu’elle n’a pas été activée ce round ou a été activée sans déplacement.",
  "36:6f43ff1b": "La figurine peut ignorer la capacité Lent.",
  "200:5c3a30bd": "Si la majorité des figurines de l’unité possède « Solide » : le bonus de +1 aux jets de défense s’applique même après avoir bougé lors de son activation.",
  "163:89ee99aa": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Véloce. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "187:b34703aa": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1 aux jets de touche en charge. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "195:77826904": "1 marqueur par unité ennemie entièrement détruite, maximum 2. Chaque marqueur donne +1 pour toucher aux figurines concernées jusqu’à la fin de la partie.",
  "173:3b46a5bc": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : solide. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "83:7d6c3ced": "Fonctionne comme Embuscade avec une distance d’arrivée de plus de 3″ des ennemis au lieu de 9″.",
  "46:3c622f90": "En charge : +1 aux jets de touche.",
  "202:d5c0a77b": "Si la majorité des figurines de l’unité possède « Protégé » : le bonus de +1 aux jets de défense s’applique même après avoir bougé lors de son activation.",
  "61:12ad5d33": "Malus de mouvement : −2″ en avance, −4″ en course ou charge.",
  "171:2cf2f891": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Effet : −2″ en avance, −4″ en course ou charge. Applicable une seule fois, à la prochaine occasion.",
  "108:4a3c09a9": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : solide. Applicable une seule fois, à la prochaine occasion.",
  "107:a0bbce7a": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Charge rapide. Applicable une seule fois, à la prochaine occasion.",
  "81:c6a8a820": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec Fléau.",
  "165:85dc7e36": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Furtif. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "173:0a0ad0ae": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : gardien. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "191:23f3924a": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Fléau pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "116:f552c4e8": "Si la majorité des figurines de l’unité possède « Gardien » : la PA des touches subies est réduite de 2, au lieu de 1 (minimum PA(0) selon la règle de base).",
  "116:79089806": "Contre une cible située au-delà de la moitié de la portée de l’arme, relance obligatoire des 6 naturels de défense.",
  "215:34355952": "Une fois par partie, lors de l’activation avant d’attaquer : marquez X unités ennemies visibles à 18″ maximum, un marqueur chacune. Les alliés ont PA(+1) en les attaquant.",
  "122:33d5ab86": "Si la majorité des figurines de l’unité possède « Fortifié » : la PA des touches subies est réduite de 2, au lieu de 1 (minimum PA(0) selon la règle de base).",
  "102:f005921d": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : gardien. Applicable une seule fois, à la prochaine occasion.",
  "89:344e4238": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 2 touches avec PA(1) et Écrasement.",
  "173:fe9c5622": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Inarrêtable pour les armes au tir contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "116:69582041": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Combattant imprévisible. Applicable une seule fois, à la prochaine occasion.",
  "173:f275f05f": "À l’activation, si tir ou charge possible, la figurine doit attaquer immédiatement la cible valide la plus proche, avec +1 pour toucher.",
  "60:7e3aeaed": "Contre une charge subie, frappe en premier si l’unité n’est pas fatiguée.",
  "182:81d18cc4": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1 aux jets de touche en mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "160:6bdbcd2f": "En tir ou charge contre la cible valide la plus proche, chaque 6 naturel pour toucher donne une touche supplémentaire ; seule la touche originale déclenche les effets sur un 6.",
  "173:780bae8e": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : sauvage. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "168:626fc4ca": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Exploit de vitesse. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "47:cfb4aa1a": "PA(+1) pour les armes de mêlée de cette figurine.",
  "142:020d79c5": "Ignore tous les bonus de défense adverses ; PA(+1) si la cible est au-delà de la moitié de la portée de l’arme.",
  "164:fa811857": "Si la figurine possède « Sauvage » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir ou en charge.",
  "205:d1dbede1": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : PA(+1) pour les armes au tir contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "164:2bc66175": "Si la figurine possède « Brutal » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir ou en charge.",
  "174:bc7d0403": "Une fois par partie, au mouvement de l’unité : les figurines concernées gagnent +2″ en avance ou +4″ en course/charge.",
  "106:61572837": "Cible : 1 unité alliée à 12″ maximum. Effet : +1 aux jets de défense. Applicable une seule fois, à la prochaine occasion.",
  "81:2d5e7004": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 1 touche avec Explosion(3).",
  "147:8ef7588e": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Combattant perforant contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "110:57cf337b": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : sauvage. Applicable une seule fois, à la prochaine occasion.",
  "90:27f4cda8": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec PA(1) et Percer.",
  "42:381bc993": "Autorise le passage à travers les unités alliées et ennemies.",
  "137:4a756411": "Une fois par activation, si cette figurine traverse des ennemis, choisissez une unité traversée. Lancez X dés ; chaque 6+ inflige une blessure.",
  "232:0a86ab36": "Si la majorité des figurines de l’unité possède « Esprit empyréen » : le malus de −1 aux jets de touche ennemis s’applique même si cette unité s’est déplacée après activation.",
  "182:5615f7f3": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : esprit empyréen. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "222:57503dea": "Une fois par activation, avant d’attaquer, repositionnez facultativement la figurine entièrement à 6″ maximum de son emplacement initial. Si utilisé, −6″ en avance, course et charge jusqu’à la fin de l’activation.",
  "121:76371bb3": "Une fois par partie, lorsque l’unité attaque : +1 aux jets de touche de toutes les figurines concernées.",
  "111:c85d8968": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : esprit empyréen. Applicable une seule fois, à la prochaine occasion.",
  "70:4eabd381": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec PA(1) et Moisson.",
  "167:509ce468": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Fléau pour les armes en attaque contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "119:4be41535": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : +1 aux jets de touche en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "68:b5b8fc45": "Cible : 1 unité ennemie à 24″ maximum, en ligne de vue. 6 touches.",
  "173:05562925": "Possède Infiltration. À sa première activation, désignez un ennemi visible à 6″ maximum. Lancez X dés ; chaque 2+ inflige une touche PA(1).",
  "178:67353f04": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : malicieux. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "38:e6cc8a93": "Cette figurine possède Lanceur de sorts(1).",
  "165:0d1395bc": "Si la figurine possède « Malicieux » : les réussites de défense naturelles de 5 et 6 contre ses touches doivent être relancées, au lieu des seuls 6.",
  "137:82ff4e1f": "PA(4), mais tout 1 naturel pour toucher blesse le porteur d’une blessure, ou de X blessures si l’arme possède Explosion(X) ou Mortel(X).",
  "41:8f0c45f2": "En mêlée : +1 aux jets de touche.",
  "155:af109802": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : +1 aux jets de touche en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "147:6a3d7ffa": "Cible : 1 unité ennemie à 6″ maximum. 1 touche avec Mortel(3) et Dangereux. Lancez autant de dés que de touches pour vérifier les effets sur un 1.",
  "60:f28ee2a6": "Cible : 1 unité ennemie à 6″ maximum. 6 touches avec Fléau.",
  "115:8fe4e7ad": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : malicieux. Applicable une seule fois, à la prochaine occasion.",
  "79:0a694526": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec PA(2).",
  "48:607ce151": "Les armes de mêlée de cette figurine gagnent Déchirant.",
  "194:43e07601": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Déchirant pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "166:a3b89f0c": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Téléportation. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "172:11592bc3": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : chanceux. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "162:3f8ae8f1": "Si la figurine possède « Chanceux » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir ou en charge.",
  "45:943a9810": "Les armes de mêlée de cette figurine gagnent Fléau.",
  "176:b0281fbb": "Une fois par activation, lors d’un mouvement à travers des ennemis, attaquez une unité traversée avec cette arme comme lors d’un tir. L’arme ne peut servir autrement.",
  "199:d32f9dd6": "Une fois par activation, avant l’attaque, repositionnement intégral de la figurine à 3″ maximum en avance/charge, ou 6″ maximum en course.",
  "94:c550274f": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 1 touche avec Explosion(3) et Décimation.",
  "101:8504e5dd": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Intrépide. Applicable une seule fois, à la prochaine occasion.",
  "109:d8662f96": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : chanceux. Applicable une seule fois, à la prochaine occasion.",
  "177:2d51b914": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : lié au chaos. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "71:749f800a": "Au tir contre un ennemi situé à plus de 9″ : PA(+1).",
  "80:6d3cb5d6": "Au tir ou en charge de la cible valide la plus proche : PA(+1).",
  "134:312b9fd2": "Si la figurine possède « Lié au chaos » : le bonus PA(+1) s’applique même contre une cible autre que la plus proche au tir ou en charge.",
  "221:fe6086bf": "Les lanceurs de sorts alliés d’autres unités à 12″ maximum peuvent lancer depuis la position de cette figurine avec +1 au jet, si son unité n’est pas ébranlée.",
  "146:5bb500ae": "Si la figurine possède « Guerrier perforant » : le bonus PA(+1) s’applique même contre une cible autre que la plus proche au tir ou en charge.",
  "134:15c8efb8": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Incessant contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "110:eb4f4dcf": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Tireur d’élite perforant. Applicable une seule fois, à la prochaine occasion.",
  "79:ea319fab": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 6 touches avec Purge.",
  "114:b0ad50bd": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : lié au chaos. Applicable une seule fois, à la prochaine occasion.",
  "132:882e4dd2": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Traitez la cible comme en terrain dangereux. Applicable une seule fois, à la prochaine occasion.",
  "102:db57a18e": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Fortifié. Applicable une seule fois, à la prochaine occasion.",
  "81:13d6bc98": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec Fléau.",
  "130:3036a245": "Si la majorité de l’unité possède la règle et si la majorité se trouve à 1″ maximum d’un terrain, −1 pour toucher aux ennemis attaquant cette unité.",
  "177:0407aeb3": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : brume obscure. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "48:4a87ee3e": "Les armes de mêlée de cette figurine bénéficient de Contre-attaque.",
  "222:55e7937c": "Si la majorité des figurines de l’unité possède « Brume obscure » : le malus de −1 aux jets de touche ennemis s’applique même si cette unité s’est déplacée après activation.",
  "174:1381b9aa": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Tueur contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "66:fe4244be": "Si cette figurine est tuée en mêlée, infligez X touches à l’unité attaquante.",
  "103:409c4223": "Cible : 1 unité alliée à 12″ maximum. Effet : Contre-attaque en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "137:8a7e5ff6": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Tueur contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "92:446f8d39": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec PA(1) et Démolition.",
  "114:ab84e90a": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : brume obscure. Applicable une seule fois, à la prochaine occasion.",
  "53:4bdac2f4": "Bonus de portée : +4″ au tir, +2″ en charge.",
  "187:d80dacfa": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Lacération pour les armes de mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "62:46fed211": "Sur chacun des 6 naturels pour toucher, cette touche bénéficie de PA(+2).",
  "113:96829545": "Si la figurine possède « Noble » : les bonus de portée au tir et en charge deviennent respectivement +8″ et +4″ (au lieu de +4″ et +2″).",
  "175:49556954": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : noble. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "319:184cf916": "Une fois par partie pendant l’activation, avant l’attaque : X marqueurs sur une unité ennemie ou un sur chacune de X unités, visibles à 24″ maximum. En attaquant une cible marquée, les alliés peuvent retirer 1 marqueur avant ses jets de blocage pour obtenir PA(+1).",
  "119:f9d4f301": "Si la figurine possède « Allonge accrue » : les bonus de portée au tir et en charge deviennent respectivement +8″ et +4″ (au lieu de +4″ et +2″).",
  "104:476a3be3": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : noble. Applicable une seule fois, à la prochaine occasion.",
  "159:1c7ec626": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : +1 aux jets de touche au tir contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "123:883c1987": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Fléau pour les armes de mêlée. Applicable une seule fois, à la prochaine occasion.",
  "151:f39870f1": "Cible : 1 unité ennemie à 24″ maximum, en ligne de vue. 6 touches avec Fracture. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "175:ce28b404": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : gardien. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "175:b2245bce": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tireur d’élite perforant. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "169:3bbb5a31": "Une fois par round, si l’adversaire a davantage d’unités à activer, cette unité peut passer son tour et conserver son activation pour plus tard.",
  "120:112921d8": "Si la majorité des figurines de l’unité possède « Gardien » : la PA des touches subies est réduite de 2, au lieu de 1 (minimum PA(0) selon la règle de base).",
  "178:667137b7": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Tir rapide contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "109:7cfbbeea": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Combattant perforant. Applicable une seule fois, à la prochaine occasion.",
  "112:abf0b901": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : gardien. Applicable une seule fois, à la prochaine occasion.",
  "157:21c43cd4": "Cible : 1 figurine ennemie à 30″ maximum, en ligne de vue. 3 touches avec PA(2) et Désintégration. Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "189:cd4d4c43": "Majorité de l’unité concernée : +1 aux tests de moral si elle n’a pas été activée ce round ou a été activée sans bouger.",
  "185:d79b988a": "Après son activation, activez immédiatement une autre unité alliée non activée située à 12″ maximum. Interdit si cette unité a elle-même été activée par Coordination.",
  "245:407d4d26": "Si cette unité est à 24″ maximum d’une autre unité alliée possédant la même règle, qui est elle-même à 6″ maximum d’un Héros allié, ce héros peut traiter cette unité comme étant à portée pour ses capacités ciblant des alliés à 12″ maximum (sauf sorts).",
  "218:8e4d98b9": "Si la majorité des figurines de l’unité possède « Tenir la ligne » : le bonus de +1 aux tests de moral s’applique même après avoir bougé lors de son activation.",
  "175:cef991a2": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Guerrier polyvalent. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "160:930ba860": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : +1 aux jets de touche au tir. Applicable une seule fois, à la prochaine occasion.",
  "138:a1286600": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Furieux. Applicable une seule fois, à la prochaine occasion.",
  "191:38cf664a": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : +1 aux jets de touche en mêlée contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "141:e4e1be43": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Course rapide. Applicable une seule fois, à la prochaine occasion.",
  "153:866bc83d": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Version améliorée : tenir la ligne. Applicable une seule fois, à la prochaine occasion.",
  "206:bd15b089": "Si la majorité des figurines de l’unité possède « Vaillant » : le bonus de +1 aux tests de moral s’applique même après avoir bougé lors de son activation.",
  "109:7d0970b8": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : tenir la ligne. Applicable une seule fois, à la prochaine occasion.",
  "154:f5b4438e": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : +1 aux jets de touche en mêlée contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "151:2e169064": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 4 touches avec Fracture. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "125:503a56bd": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : PA(+1) pour les armes de mêlée. Applicable une seule fois, à la prochaine occasion.",
  "243:d2f40732": "Si la majorité des figurines de l’unité possède « Bénédiction angélique » : les blessures de tir/charge peuvent être ignorées sur 6+ même si l’unité a bougé pendant son activation.",
  "148:48a64a62": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Guerrier polyvalent. Applicable une seule fois, à la prochaine occasion.",
  "323:732b5368": "Si la majorité possède la règle, lancez un dé par blessure : sort ignoré sur 2+, autre blessure ignorée sur 6+. Condition de ce round : unité non activée ou activée sans mouvement.",
  "156:3e9c0837": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Version améliorée : bénédiction angélique. Applicable une seule fois, à la prochaine occasion.",
  "62:5169f502": "Sur chaque 6 naturel pour toucher, la touche bénéficie de PA(+3).",
  "225:5f3d621c": "Si la majorité des figurines de l’unité possède « Protection » : les blessures de tir/charge peuvent être ignorées sur 6+ même si l’unité a bougé pendant son activation.",
  "141:1cec8829": "Traversez unités et terrains ; ignorez les effets du terrain difficile ou dangereux. Les jets de saut sont automatiquement réussis.",
  "93:ff1c5bf3": "Cible : 1 unité alliée à 12″ maximum. Effet : Volant. Applicable une seule fois, à la prochaine occasion.",
  "68:d4be4b88": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 2 touches.",
  "120:a63f6d5e": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : bénédiction angélique. Applicable une seule fois, à la prochaine occasion.",
  "160:0f18a7a1": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 6 touches avec PA(1) et Fracasser. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "110:c95cf991": "Cible : 1 unité alliée à 12″ maximum. Effet : +1 aux tests de moral. Applicable une seule fois, à la prochaine occasion.",
  "101:b4b060b2": "Lorsque la majorité de cette unité se trouve à 1″ maximum d’un terrain, cette figurine obtient +1 pour toucher.",
  "176:0d32692f": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Précision ancrée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "175:a7c694b1": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Tireur frappe-et-fuite. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "178:7edbadc7": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Incessant contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "174:2074fdc3": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Défense ancrée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "63:59784caf": "Une fois par round, déplacement facultatif de 3″ maximum après un tir.",
  "111:2d1e8216": "Si la majorité de l’unité possède la règle et se trouve à 1″ maximum d’un terrain, +1 aux jets de défense.",
  "157:cf1c8e6d": "Cible : 1 unité alliée à 12″ maximum. Effet : +2″ en avance, +4″ en course ou charge. Applicable une seule fois, à la prochaine occasion.",
  "141:e103e9eb": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Incessant contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "89:4c3b4d76": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 4 touches avec PA(1) et Écrasement.",
  "113:4e1c3ed2": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Précision ancrée. Applicable une seule fois, à la prochaine occasion.",
  "121:8cb36dcd": "Si la figurine possède « Légion royale » : les bonus de portée au tir et en charge deviennent respectivement +8″ et +4″ (au lieu de +4″ et +2″).",
  "179:0ed9ced0": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : légion royale. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "114:a8fca361": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Version améliorée : légion royale. Applicable une seule fois, à la prochaine occasion.",
  "90:485bf980": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec PA(1) et Percer.",
  "129:4d021de7": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Lacération pour les armes au tir. Applicable une seule fois, à la prochaine occasion.",
  "181:a27a0972": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1 aux tests de moral. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "127:9d307d30": "Une fois par partie, lorsque l’unité attaque, les armes de toutes ses figurines concernées gagnent PA(+1).",
  "139:3b45f9f9": "Si la majorité des cibles possède une Défense de 4+ à 6+, elles relancent les réussites de défense naturelles de 4 à 6.",
  "176:72c62a14": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : destructeur. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "173:9c1bd96e": "Si la figurine possède « Destructeur » : les blessures supplémentaires sur les 1 naturels de défense s’appliquent à toute cible, pas seulement à la cible valide la plus proche au tir ou en charge.",
  "133:59a9d096": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Effet : Encombrant pour les armes de mêlée. Applicable une seule fois, à la prochaine occasion.",
  "109:544c47e5": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Résistance aux sorts. Applicable une seule fois, à la prochaine occasion.",
  "82:552ea1e8": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 4 touches avec Fragmentation.",
  "113:0ed438f9": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : destructeur. Applicable une seule fois, à la prochaine occasion.",
  "170:81d40581": "Si la figurine possède « Féroce » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir ou en charge.",
  "172:3d9e0b5e": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : féroce. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "211:26ac43b1": "Une fois par activation avant l’attaque : choisissez une figurine ennemie visible à 18″ maximum. Elle perd 2″ en avance et 4″ en course/charge à la prochaine occasion uniquement.",
  "169:ca1f6ac5": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : brutal. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "164:f452ad5e": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Déchirant pour les armes de mêlée contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "113:6667a06b": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : féroce. Applicable une seule fois, à la prochaine occasion.",
  "175:d7d49d67": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : ossifié. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "165:27fc560e": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Évasif. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "120:c1f68bba": "Si la majorité des figurines de l’unité possède « Ossifié » : la PA des touches subies est réduite de 2, au lieu de 1 (minimum PA(0) selon la règle de base).",
  "82:19380472": "Si la majorité de l’unité possède la règle, −1 aux jets de touche ennemis contre elle.",
  "104:dea70f84": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : ossifié. Applicable une seule fois, à la prochaine occasion.",
  "138:a69f9913": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Furieux contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "130:756085de": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Inarrêtable pour les armes de mêlée. Applicable une seule fois, à la prochaine occasion.",
  "173:8b7621a0": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : pillard. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "192:a4a0682a": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Déferlement pour les armes au tir. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "155:821a7c3e": "Si la figurine possède « Pillard » : les réussites de défense naturelles de 5 et 6 contre ses touches doivent être relancées, au lieu des seuls 6.",
  "164:12c41792": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Effet : −1 aux jets de défense. Applicable une seule fois, à la prochaine occasion.",
  "99:52da7660": "Cible : 1 unité alliée à 12″ maximum. Effet : Tueur en mêlée. Applicable une seule fois, à la prochaine occasion.",
  "142:0cf4ba5c": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec PA(1) et Fracasser. Lancez autant de dés que de touches pour vérifier les effets sur un 6.",
  "126:3311f25b": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Effet : −1 aux jets de défense. Applicable une seule fois, à la prochaine occasion.",
  "110:cd3ea239": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : pillard. Applicable une seule fois, à la prochaine occasion.",
  "92:fed086dc": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 2 touches avec PA(1) et Décimation.",
  "481:39e81039": "Une unité ébranlée dont toutes les figurines ont cette capacité peut être retirée comme détruite. Au début du round suivant sa destruction, après les Embuscades, replacez une copie entièrement à 9″ maximum d’un bord et à plus de 9″ des ennemis. Pas de capture ni contestation d’objectifs ce round ; la copie ne bénéficie plus du Renfort.",
  "55:6a8067b2": "Au tir, +6″ de portée pour les armes de cette figurine.",
  "115:b6b63050": "Si la figurine possède « Filer » : bonus de +2″ en avance et +4″ en course/charge au lieu de +1″/+2″.",
  "173:f0bb86e9": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : filer. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "213:8e994163": "Cible : 1 figurine ennemie à 18″ maximum, en ligne de vue. 2 touches avec Dangereux. Lancez autant de dés que de touches pour vérifier les effets sur un 1. Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "110:561260b8": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : filer. Applicable une seule fois, à la prochaine occasion.",
  "54:131e4de6": "Au tir, ses armes gagnent Fiable.",
  "127:47efbe68": "Si la figurine possède « Primitif » : les attaques supplémentaires de cette règle naissent sur les touches naturelles réussies de 5 et 6, au lieu des seuls 6.",
  "207:93f2af24": "Une fois par partie lors de l’activation, avant l’attaque : marquez X unités ennemies visibles à 18″ maximum (un marqueur chacune). Les alliés obtiennent +1 pour toucher en les attaquant.",
  "146:182d538e": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Version améliorée : primitif. Applicable une seule fois, à la prochaine occasion.",
  "22:205ae791": "Attaques effectuées à Qualité 2+.",
  "96:53ed665b": "Cible : 1 unité alliée à 12″ maximum. Effet : Inébranlable. Applicable une seule fois, à la prochaine occasion.",
  "82:54c47708": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 2 touches avec Perforation.",
  "168:4df46f2a": "Cible : jusqu’à 2 unités ennemies à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Lacération pour les armes en attaque contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "140:bbbe1904": "Cible : 1 figurine ennemie à 18″ maximum, en ligne de vue. 4 touches avec PA(1). Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "110:a7a12abf": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : primitif. Applicable une seule fois, à la prochaine occasion.",
  "36:65c9dfe0": "En attaque, −1 aux jets de touche.",
  "248:0b59814f": "Si la majorité des figurines de l’unité possède « Né des ombres » : les ennemis subissent toujours −4″ de portée au tir et −2″ en charge en visant cette unité, même après son déplacement.",
  "264:efc81af7": "Si la majorité de l’unité possède cette règle et n’a pas encore été activée ce round ou a été activée sans déplacer : les tireurs perdent 4″ de portée et les chargeurs 2″ contre elle, minimum 6″.",
  "124:c530118e": "PA(+1) contre une unité encore à plus de la moitié de son effectif initial (ou de sa Résistance pour une unité d’une figurine).",
  "177:d9747cf0": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : né des ombres. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "244:dd4d33ad": "Si la majorité des figurines de l’unité possède « Voilé » : les ennemis subissent toujours −4″ de portée au tir et −2″ en charge en visant cette unité, même après son déplacement.",
  "145:12bb194e": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Combattant imprévisible contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "164:03647494": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : +2″ en avance, +4″ en course ou charge. Applicable une seule fois, à la prochaine occasion.",
  "85:a082108a": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. 4 touches avec Destructeur.",
  "114:d741e8cd": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : né des ombres. Applicable une seule fois, à la prochaine occasion.",
  "176:c3dd6906": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : tenace. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "206:d186d8bf": "Si la majorité des figurines de l’unité possède « Tenace » : le bonus de +1 aux jets de défense s’applique même après avoir bougé lors de son activation.",
  "149:fc924d9f": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Les alliés bénéficient de : Indirect pour les armes contre ces cibles. Applicable une seule fois, à la prochaine occasion.",
  "84:6b2ac2db": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 2 touches avec Anéantissement.",
  "105:ab9917be": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Charge rapide. Applicable une seule fois, à la prochaine occasion.",
  "113:e659e96b": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : tenace. Applicable une seule fois, à la prochaine occasion.",
  "152:abd85139": "Au tir contre la cible valide la plus proche : chaque 6 naturel produit une touche additionnelle ; seule la touche initiale déclenche les effets liés au 6.",
  "179:d3751a12": "À l’activation, choisissez pour toutes les figurines concernées : +4″ de portée au tir ou +2″ de portée en charge jusqu’à la fin de l’activation.",
  "176:2c64437b": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : boucanier. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "161:a670cd11": "Si la figurine possède « Boucanier » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir.",
  "169:4538ba61": "Si la figurine possède « Tireur brutal » : les touches supplémentaires sur les 6 naturels ne sont plus limitées à la cible valide la plus proche au tir.",
  "85:b2ea979b": "Cible : 1 unité ennemie à 12″ maximum, en ligne de vue. 3 touches avec Destructeur.",
  "98:303edaef": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Véloce. Applicable une seule fois, à la prochaine occasion.",
  "113:769e3502": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : boucanier. Applicable une seule fois, à la prochaine occasion.",
  "178:9b78760c": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : équipement exotique. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "162:b893a802": "Si la figurine possède « Équipement exotique » : le choix PA(+1) ou +1 pour toucher n’est plus limité à la cible valide la plus proche au tir ou en charge.",
  "176:cea280cd": "Une fois par activation, avant l’attaque : jusqu’à 3 unités ennemies à 18″ maximum, en ligne de vue. Traitez les cibles comme en terrain dangereux. Applicable une seule fois, à la prochaine occasion.",
  "139:85bffaf0": "Cible : 1 figurine ennemie à 24″ maximum, en ligne de vue. 1 touche avec PA(4). Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "99:61d53975": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Volant. Applicable une seule fois, à la prochaine occasion.",
  "115:7fd66e91": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : équipement exotique. Applicable une seule fois, à la prochaine occasion.",
  "115:911ff2e4": "Si la figurine possède « Coureur » : bonus de +2″ en avance et +4″ en course/charge au lieu de +1″/+2″.",
  "173:fd0d9d13": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : coureur. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "102:b1911b18": "Cible : 1 unité alliée à 12″ maximum. Effet : Version améliorée : coureur. Applicable une seule fois, à la prochaine occasion.",
  "254:c5369d9d": "Une fois par activation avant l’attaque : choisissez jusqu’à 3 unités ennemies visibles à 18″ maximum. Chacune fait un test de moral ; en cas d’échec, vous pouvez la déplacer de 6″ maximum en ligne droite dans toute direction. Une unité ne peut subir ce déplacement qu’une fois par round.",
  "169:8b407fcc": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Réanimation. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "126:d9e84118": "Si la majorité des figurines de l’unité possède « Morts-vivants maudits » : les blessures sont ignorées sur 5 ou 6 plutôt que sur 6+.",
  "153:949d5acc": "Une fois par activation, avant l’attaque : jusqu’à 3 unités alliées à 12″ maximum. Effet : Version améliorée : morts-vivants maudits. Applicable une seule fois, à la prochaine occasion.",
  "277:900e67d4": "À l’activation d’une unité dont toutes les figurines ont cette règle : lancez autant de dés que de figurines ou blessures récupérables. Chaque 5+ permet de restaurer une figurine ou une blessure. Les figurines ramenées doivent respecter la cohésion avec celles qui n’ont pas été restaurées.",
  "210:a7d48b06": "Cible : 1 unité ennemie à 18″ maximum, en ligne de vue. Test de moral obligatoire ; si échec, vous pouvez déplacer la cible de 6″ maximum en ligne droite, dans la direction de votre choix. Une unité ne peut subir ce déplacement qu’une fois par round.",
  "64:4f8d08e5": "Cible : 1 unité ennemie à 6″ maximum. 3 touches avec Fragmentation.",
  "101:00759589": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Téléportation. Applicable une seule fois, à la prochaine occasion.",
  "117:0b6cecab": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : morts-vivants maudits. Applicable une seule fois, à la prochaine occasion.",
  "151:5a124cff": "Si la majorité se trouve à 1″ maximum d’un terrain à l’activation, cette figurine gagne +2″ en avance et +4″ en course/charge pendant cette activation.",
  "177:cd6013e8": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Protection ancrée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "154:3c882903": "Si la majorité possède cette règle et se trouve à 1″ maximum d’un terrain : un dé par blessure, annulation sur 5+.",
  "110:4a3aabcf": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Combattant frappe-et-fuite. Applicable une seule fois, à la prochaine occasion.",
  "114:b3825139": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Protection ancrée. Applicable une seule fois, à la prochaine occasion.",
  "82:97a23cbc": "Cible : 1 unité ennemie à 24″ maximum, en ligne de vue. 6 touches avec Démolition.",
  "202:4bcbac6c": "En mêlée, chaque 1 naturel de défense adverse contre les armes de cette figurine autorise une attaque supplémentaire avec la même arme. Les attaques ainsi créées ne déclenchent pas d’autres attaques.",
  "246:706abb1d": "Si la majorité des figurines de l’unité possède « Voile sauvage » : les ennemis subissent toujours −4″ de portée au tir et −2″ en charge en visant cette unité, même après son déplacement.",
  "176:72ed1eaf": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : Version améliorée : voile sauvage. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "139:cba36a7d": "Cible : 1 figurine ennemie à 18″ maximum, en ligne de vue. 1 touche avec PA(4). Résolvez l’effet comme sur une unité composée d’une seule figurine [1].",
  "109:678d1c5a": "Cible : jusqu’à 2 unités alliées à 12″ maximum. Effet : Défense ancrée. Applicable une seule fois, à la prochaine occasion.",
  "113:01df93b2": "Cible : jusqu’à 3 unités alliées à 18″ maximum. Effet : Version améliorée : voile sauvage. Applicable une seule fois, à la prochaine occasion.",
  "285:51ad1df9": "Uniquement des actions Avance en ligne droite, avec +30″ au déplacement total même si ébranlé. Ignore unités et terrains en bougeant/s’arrêtant. Ne peut saisir ni contester d’objectifs ni être chargé. Les attaques qui le ciblent subissent −12″ de portée et −1 pour toucher.",
  "51:98c654a8": "Pénétration d’armure : −X au jet de défense de la cible contre les touches.",
  "257:cbd35bdf": "Sur Tenir puis tir contre un ennemi à plus de 12″ : +1 pour toucher. Si la majorité de l’unité possède la règle et n’a pas bougé ce round, −1 aux tirs ennemis provenant de plus de 12″.",
  "50:4e75bac8": "L’arme peut servir à la fois au tir et en mêlée.",
  "209:2329d29a": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1 aux tests de moral provoqués par un tir ou une mêlée. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "273:5c3bdffd": "Ignore le couvert. Après les autres règles, multipliez chaque touche par X. Répartissez-les équitablement entre la cible et les unités ennemies à 3″ maximum d’une figurine de la cible (choix du défenseur), sans dépasser l’effectif de chaque unité en touches.",
  "61:e39cc967": "Bonus de mouvement : +2″ en avance ; +4″ en course ou charge.",
  "56:6648fb54": "Ne peut se déplacer ni être déplacée ; seules les actions Tenir sont possibles.",
  "31:c029c210": "Usage unique par partie.",
  "187:d9cf9f6d": "Choisissez les bénéficiaires avant la partie : cette unité et au maximum 2 unités alliées. Effet : +1″ pour les actions de mouvement. Si le porteur meurt, les figurines bénéficiaires déjà déployées perdent cet effet.",
  "168:e1c597c4": "En recevant des touches en mêlée, lancez X dés par figurine concernée, sans dépasser le nombre de touches. Chaque 6+ annule une touche, choisie par le défenseur.",
  "38:0d312afb": "En attaque, PA(+1) pour cette figurine.",
  "25:3fa987ba": "Bonus de +1 aux jets de lancement de sorts.",
  "595:6d4cdf46": "Capacité X places : figurines alliées Résistance(3), ou héros jusqu’à Résistance(18) ; les non-héros jusqu’à Résistance(9) occupent 3 places chacun. Déploiement à bord possible. Entrée par contact lors d’un mouvement, sortie intégralement à 6″ maximum. Les unités à bord et à l’extérieur ne peuvent se cibler mutuellement, mais le transport peut être ciblé. S’il est détruit, les passagers subissent un test de terrain dangereux, deviennent ébranlés et sont placés entièrement à 6″ maximum avant son retrait."
};
root.FrenchRuleNotes=notes;
root.FrenchRuleLinks={
  "164:ba52eec5": [
    {
      "name": "Ambush",
      "key": "312:56065363"
    }
  ],
  "173:5b4e1f10": [
    {
      "name": "Piercing Charge",
      "key": "52:e671acd8"
    }
  ],
  "165:6b8d3770": [
    {
      "name": "Furious",
      "key": "118:6c240596"
    }
  ],
  "171:372490de": [
    {
      "name": "Melee Evasion",
      "key": "91:dd06e6b5"
    }
  ],
  "174:a81a9917": [
    {
      "name": "Enhanced Bestial",
      "key": "157:b308dc48"
    }
  ],
  "157:b308dc48": [
    {
      "name": "Bestial",
      "key": "114:9c47d601"
    }
  ],
  "157:f858c35c": [
    {
      "name": "Vicious",
      "key": "114:9c47d601"
    }
  ],
  "109:d397f24e": [
    {
      "name": "Enhanced Bestial",
      "key": "157:b308dc48"
    }
  ],
  "107:5e7b085d": [
    {
      "name": "Regeneration",
      "key": "104:31eb04b2"
    }
  ],
  "167:b80747b7": [
    {
      "name": "Fortified",
      "key": "109:b7005f67"
    }
  ],
  "179:5bec3bdf": [
    {
      "name": "Unpredictable Shooter",
      "key": "168:4193e808"
    }
  ],
  "166:68ebba70": [
    {
      "name": "Fearless",
      "key": "116:f86161f7"
    }
  ],
  "175:8f83a378": [
    {
      "name": "Versatile Defense",
      "key": "349:abd4720c"
    }
  ],
  "105:76463739": [
    {
      "name": "Regeneration",
      "key": "104:31eb04b2"
    }
  ],
  "103:f146b4b1": [
    {
      "name": "Fearless",
      "key": "116:f86161f7"
    }
  ],
  "174:c284f0ad": [
    {
      "name": "Ranged Shrouding",
      "key": "251:133e16a1"
    }
  ],
  "167:37146454": [
    {
      "name": "Steadfast",
      "key": "129:ebade725"
    }
  ],
  "224:a89e69fa": [
    {
      "name": "Changebound",
      "key": "210:dd85b240"
    }
  ],
  "179:3dd2edf0": [
    {
      "name": "Unpredictable Fighter",
      "key": "168:13668b76"
    }
  ],
  "163:41df0781": [
    {
      "name": "Scout",
      "key": "267:a3abaaf8"
    }
  ],
  "178:230b026b": [
    {
      "name": "Enhanced Changebound",
      "key": "224:a89e69fa"
    }
  ],
  "218:7101d35e": [
    {
      "name": "Screened",
      "key": "210:dd85b240"
    }
  ],
  "111:717a21f3": [
    {
      "name": "Bane when Shooting",
      "key": "50:05f65980"
    }
  ],
  "115:c463482e": [
    {
      "name": "Enhanced Changebound",
      "key": "224:a89e69fa"
    }
  ],
  "173:d04f1626": [
    {
      "name": "Melee Shrouding",
      "key": "251:813f07c9"
    }
  ],
  "171:0bc35f32": [
    {
      "name": "Ranged Slayer",
      "key": "123:0a7d7b6a"
    }
  ],
  "122:b493d996": [
    {
      "name": "Vale Oath",
      "key": "129:ebade725"
    }
  ],
  "168:6baecd5d": [
    {
      "name": "Rapid Rush",
      "key": "45:7b1784d0"
    }
  ],
  "176:a1e76ca1": [
    {
      "name": "Enhanced Vale Oath",
      "key": "122:b493d996"
    }
  ],
  "122:0c445634": [
    {
      "name": "Steadfast",
      "key": "129:ebade725"
    }
  ],
  "96:8e25286c": [
    {
      "name": "Fortified",
      "key": "109:b7005f67"
    }
  ],
  "113:e64b7a6c": [
    {
      "name": "Enhanced Vale Oath",
      "key": "122:b493d996"
    }
  ],
  "173:b53ed218": [
    {
      "name": "Protection Feat",
      "key": "158:cd8b9c41"
    }
  ],
  "173:b8c2a580": [
    {
      "name": "Enhanced Crazed",
      "key": "127:15cd449c"
    }
  ],
  "168:82904ec1": [
    {
      "name": "No Retreat",
      "key": "298:cbd9c360"
    }
  ],
  "127:15cd449c": [
    {
      "name": "Crazed",
      "key": "152:d22d6e4f"
    }
  ],
  "166:2a777e45": [
    {
      "name": "Shielded",
      "key": "101:77fb7f51"
    }
  ],
  "189:7ba4f807": [
    {
      "name": "Unpredictable Fighter",
      "key": "168:13668b76"
    }
  ],
  "131:c51fe6cc": [
    {
      "name": "Predator",
      "key": "152:d22d6e4f"
    }
  ],
  "108:278069b1": [
    {
      "name": "Enhanced Crazed",
      "key": "127:15cd449c"
    }
  ],
  "154:6e4629e6": [
    {
      "name": "Unpredictable Fighter",
      "key": "168:13668b76"
    }
  ],
  "174:20645b30": [
    {
      "name": "Spell Resistance",
      "key": "211:742cc594"
    }
  ],
  "166:9c7e9689": [
    {
      "name": "Bounding",
      "key": "89:3f44ff2e"
    }
  ],
  "165:1113578c": [
    {
      "name": "Strider",
      "key": "117:5c500e0b"
    }
  ],
  "176:0f41bb1b": [
    {
      "name": "Enhanced Lustbound",
      "key": "121:8b7714ce"
    }
  ],
  "121:8b7714ce": [
    {
      "name": "Lustbound",
      "key": "61:6c24d366"
    }
  ],
  "113:8ea205ee": [
    {
      "name": "Agile",
      "key": "61:6c24d366"
    }
  ],
  "134:3cdd2950": [
    {
      "name": "Quick Shot",
      "key": "46:dcf4a0e5"
    }
  ],
  "111:52dbfa42": [
    {
      "name": "Enhanced Lustbound",
      "key": "121:8b7714ce"
    }
  ],
  "108:1112670b": [
    {
      "name": "Melee Evasion",
      "key": "91:dd06e6b5"
    }
  ],
  "122:333670a2": [
    {
      "name": "Plaguebound",
      "key": "104:0c9b390f"
    }
  ],
  "178:a021c2f1": [
    {
      "name": "Enhanced Plaguebound",
      "key": "122:333670a2"
    }
  ],
  "168:c18d48e6": [
    {
      "name": "Relentless",
      "key": "151:73674c73"
    }
  ],
  "170:fca59a24": [
    {
      "name": "Regeneration",
      "key": "104:31eb04b2"
    }
  ],
  "118:a4a8a9f2": [
    {
      "name": "Protected",
      "key": "104:0c9b390f"
    }
  ],
  "103:d0d3eafc": [
    {
      "name": "Rapid Rush",
      "key": "45:7b1784d0"
    }
  ],
  "115:0d7930f4": [
    {
      "name": "Enhanced Plaguebound",
      "key": "122:333670a2"
    }
  ],
  "175:b4629083": [
    {
      "name": "Enhanced Warbound",
      "key": "171:26636216"
    }
  ],
  "171:26636216": [
    {
      "name": "Warbound",
      "key": "127:1b16983a"
    }
  ],
  "175:d0f91014": [
    {
      "name": "Reckless Piercing",
      "key": "236:8d0d9e45"
    }
  ],
  "169:28bfb8de": [
    {
      "name": "Violent",
      "key": "127:1b16983a"
    }
  ],
  "106:02f631e7": [
    {
      "name": "Melee Evasion",
      "key": "91:dd06e6b5"
    }
  ],
  "112:66df27be": [
    {
      "name": "Enhanced Warbound",
      "key": "171:26636216"
    }
  ],
  "106:fe48b2d4": [
    {
      "name": "Harassing",
      "key": "81:ff79268c"
    }
  ],
  "168:6940478e": [
    {
      "name": "Quick Shot",
      "key": "46:dcf4a0e5"
    }
  ],
  "176:520b1b57": [
    {
      "name": "Enhanced Harassing",
      "key": "106:fe48b2d4"
    }
  ],
  "106:504c10bc": [
    {
      "name": "Hit & Run",
      "key": "81:ff79268c"
    }
  ],
  "105:34d5967c": [
    {
      "name": "Enhanced Harassing",
      "key": "106:fe48b2d4"
    }
  ],
  "143:3ecb9a32": [
    {
      "name": "Rapid Charge",
      "key": "47:f6dcf878"
    }
  ],
  "92:4ab1cc4f": [
    {
      "name": "Wave-Step",
      "key": "87:ddfc49fa"
    }
  ],
  "176:8de880bd": [
    {
      "name": "Enhanced Wave-Step",
      "key": "92:4ab1cc4f"
    }
  ],
  "86:4c50d5db": [
    {
      "name": "Nimble",
      "key": "87:ddfc49fa"
    }
  ],
  "111:5b498fe8": [
    {
      "name": "Enhanced Wave-Step",
      "key": "92:4ab1cc4f"
    }
  ],
  "102:a7fb8eff": [
    {
      "name": "Stealth",
      "key": "104:d23a93a8"
    }
  ],
  "170:153ab823": [
    {
      "name": "Melee Slayer",
      "key": "100:7491f929"
    }
  ],
  "180:92bd84b8": [
    {
      "name": "Enhanced Royal Warrior",
      "key": "141:2f4f8856"
    }
  ],
  "141:2f4f8856": [
    {
      "name": "Royal Warrior",
      "key": "152:d22d6e4f"
    }
  ],
  "97:1e8f095a": [
    {
      "name": "Rapid Rush",
      "key": "45:7b1784d0"
    }
  ],
  "117:e799db71": [
    {
      "name": "Enhanced Royal Warrior",
      "key": "141:2f4f8856"
    }
  ],
  "160:4d349c82": [
    {
      "name": "Vinci Tech",
      "key": "218:6c955f1d"
    }
  ],
  "171:139a482b": [
    {
      "name": "Rapid Advance",
      "key": "48:2916d00c"
    }
  ],
  "177:5d993dfc": [
    {
      "name": "Enhanced Vinci Tech",
      "key": "160:4d349c82"
    }
  ],
  "174:97fb53fe": [
    {
      "name": "Versatile Warrior",
      "key": "218:6c955f1d"
    }
  ],
  "102:58194e71": [
    {
      "name": "Steadfast",
      "key": "129:ebade725"
    }
  ],
  "114:bce2782d": [
    {
      "name": "Enhanced Vinci Tech",
      "key": "160:4d349c82"
    }
  ],
  "200:5c3a30bd": [
    {
      "name": "Sturdy",
      "key": "185:9fbcdbf5"
    }
  ],
  "163:89ee99aa": [
    {
      "name": "Swift",
      "key": "36:6f43ff1b"
    }
  ],
  "173:3b46a5bc": [
    {
      "name": "Enhanced Sturdy",
      "key": "200:5c3a30bd"
    }
  ],
  "202:d5c0a77b": [
    {
      "name": "Guarded",
      "key": "185:9fbcdbf5"
    }
  ],
  "108:4a3c09a9": [
    {
      "name": "Enhanced Sturdy",
      "key": "200:5c3a30bd"
    }
  ],
  "107:a0bbce7a": [
    {
      "name": "Rapid Charge",
      "key": "47:f6dcf878"
    }
  ],
  "165:85dc7e36": [
    {
      "name": "Stealth",
      "key": "104:d23a93a8"
    }
  ],
  "173:0a0ad0ae": [
    {
      "name": "Enhanced Warden",
      "key": "116:f552c4e8"
    }
  ],
  "116:f552c4e8": [
    {
      "name": "Warden",
      "key": "109:b7005f67"
    }
  ],
  "122:33d5ab86": [
    {
      "name": "Fortified",
      "key": "109:b7005f67"
    }
  ],
  "102:f005921d": [
    {
      "name": "Enhanced Warden",
      "key": "116:f552c4e8"
    }
  ],
  "116:69582041": [
    {
      "name": "Unpredictable Fighter",
      "key": "168:13668b76"
    }
  ],
  "173:780bae8e": [
    {
      "name": "Enhanced Savage",
      "key": "164:fa811857"
    }
  ],
  "168:626fc4ca": [
    {
      "name": "Speed Feat",
      "key": "174:bc7d0403"
    }
  ],
  "164:fa811857": [
    {
      "name": "Savage",
      "key": "160:6bdbcd2f"
    }
  ],
  "164:2bc66175": [
    {
      "name": "Brutal",
      "key": "160:6bdbcd2f"
    }
  ],
  "147:8ef7588e": [
    {
      "name": "Piercing Fighter",
      "key": "47:cfb4aa1a"
    }
  ],
  "110:57cf337b": [
    {
      "name": "Enhanced Savage",
      "key": "164:fa811857"
    }
  ],
  "232:0a86ab36": [
    {
      "name": "Empyrean Spirit",
      "key": "210:dd85b240"
    }
  ],
  "182:5615f7f3": [
    {
      "name": "Enhanced Empyrean Spirit",
      "key": "232:0a86ab36"
    }
  ],
  "111:c85d8968": [
    {
      "name": "Enhanced Empyrean Spirit",
      "key": "232:0a86ab36"
    }
  ],
  "178:67353f04": [
    {
      "name": "Enhanced Mischievous",
      "key": "165:0d1395bc"
    }
  ],
  "165:0d1395bc": [
    {
      "name": "Mischievous",
      "key": "114:9c47d601"
    }
  ],
  "115:8fe4e7ad": [
    {
      "name": "Enhanced Mischievous",
      "key": "165:0d1395bc"
    }
  ],
  "166:a3b89f0c": [
    {
      "name": "Teleport",
      "key": "199:d32f9dd6"
    }
  ],
  "172:11592bc3": [
    {
      "name": "Enhanced Lucky",
      "key": "162:3f8ae8f1"
    }
  ],
  "162:3f8ae8f1": [
    {
      "name": "Lucky",
      "key": "160:6bdbcd2f"
    }
  ],
  "101:8504e5dd": [
    {
      "name": "Fearless",
      "key": "116:f86161f7"
    }
  ],
  "109:d8662f96": [
    {
      "name": "Enhanced Lucky",
      "key": "162:3f8ae8f1"
    }
  ],
  "177:2d51b914": [
    {
      "name": "Enhanced Havocbound",
      "key": "134:312b9fd2"
    }
  ],
  "134:312b9fd2": [
    {
      "name": "Havocbound",
      "key": "80:6d3cb5d6"
    }
  ],
  "146:5bb500ae": [
    {
      "name": "Piercing Warrior",
      "key": "80:6d3cb5d6"
    }
  ],
  "134:15c8efb8": [
    {
      "name": "Relentless",
      "key": "151:73674c73"
    }
  ],
  "110:eb4f4dcf": [
    {
      "name": "Piercing Marksman",
      "key": "71:749f800a"
    }
  ],
  "114:b0ad50bd": [
    {
      "name": "Enhanced Havocbound",
      "key": "134:312b9fd2"
    }
  ],
  "102:db57a18e": [
    {
      "name": "Fortified",
      "key": "109:b7005f67"
    }
  ],
  "177:0407aeb3": [
    {
      "name": "Enhanced Gloom-Mist",
      "key": "222:55e7937c"
    }
  ],
  "222:55e7937c": [
    {
      "name": "Gloom-Mist",
      "key": "210:dd85b240"
    }
  ],
  "174:1381b9aa": [
    {
      "name": "Slayer",
      "key": "141:a364bed4"
    }
  ],
  "103:409c4223": [
    {
      "name": "Counter in Melee",
      "key": "48:4a87ee3e"
    }
  ],
  "137:8a7e5ff6": [
    {
      "name": "Slayer",
      "key": "141:a364bed4"
    }
  ],
  "114:ab84e90a": [
    {
      "name": "Enhanced Gloom-Mist",
      "key": "222:55e7937c"
    }
  ],
  "113:96829545": [
    {
      "name": "Highborn",
      "key": "53:4bdac2f4"
    }
  ],
  "175:49556954": [
    {
      "name": "Enhanced Highborn",
      "key": "113:96829545"
    }
  ],
  "119:f9d4f301": [
    {
      "name": "Extra Reach",
      "key": "53:4bdac2f4"
    }
  ],
  "104:476a3be3": [
    {
      "name": "Enhanced Highborn",
      "key": "113:96829545"
    }
  ],
  "175:ce28b404": [
    {
      "name": "Enhanced Guardian",
      "key": "120:112921d8"
    }
  ],
  "175:b2245bce": [
    {
      "name": "Piercing Marksman",
      "key": "71:749f800a"
    }
  ],
  "120:112921d8": [
    {
      "name": "Guardian",
      "key": "109:b7005f67"
    }
  ],
  "178:667137b7": [
    {
      "name": "Quick Shot",
      "key": "46:dcf4a0e5"
    }
  ],
  "109:7cfbbeea": [
    {
      "name": "Piercing Fighter",
      "key": "47:cfb4aa1a"
    }
  ],
  "112:abf0b901": [
    {
      "name": "Enhanced Guardian",
      "key": "120:112921d8"
    }
  ],
  "218:8e4d98b9": [
    {
      "name": "Hold the Line",
      "key": "189:cd4d4c43"
    }
  ],
  "175:cef991a2": [
    {
      "name": "Versatile Warrior",
      "key": "218:6c955f1d"
    }
  ],
  "138:a1286600": [
    {
      "name": "Furious",
      "key": "118:6c240596"
    }
  ],
  "141:e4e1be43": [
    {
      "name": "Rapid Rush",
      "key": "45:7b1784d0"
    }
  ],
  "153:866bc83d": [
    {
      "name": "Enhanced Hold the Line",
      "key": "218:8e4d98b9"
    }
  ],
  "206:bd15b089": [
    {
      "name": "Valiant",
      "key": "189:cd4d4c43"
    }
  ],
  "109:7d0970b8": [
    {
      "name": "Enhanced Hold the Line",
      "key": "218:8e4d98b9"
    }
  ],
  "243:d2f40732": [
    {
      "name": "Angelic Blessing",
      "key": "323:732b5368"
    }
  ],
  "148:48a64a62": [
    {
      "name": "Versatile Warrior",
      "key": "218:6c955f1d"
    }
  ],
  "156:3e9c0837": [
    {
      "name": "Enhanced Angelic Blessing",
      "key": "243:d2f40732"
    }
  ],
  "225:5f3d621c": [
    {
      "name": "Warding",
      "key": "323:732b5368"
    }
  ],
  "93:ff1c5bf3": [
    {
      "name": "Flying",
      "key": "141:1cec8829"
    }
  ],
  "120:a63f6d5e": [
    {
      "name": "Enhanced Angelic Blessing",
      "key": "243:d2f40732"
    }
  ],
  "176:0d32692f": [
    {
      "name": "Grounded Precision",
      "key": "101:b4b060b2"
    }
  ],
  "178:7edbadc7": [
    {
      "name": "Relentless",
      "key": "151:73674c73"
    }
  ],
  "174:2074fdc3": [
    {
      "name": "Grounded Defense",
      "key": "111:2d1e8216"
    }
  ],
  "141:e103e9eb": [
    {
      "name": "Relentless",
      "key": "151:73674c73"
    }
  ],
  "113:4e1c3ed2": [
    {
      "name": "Grounded Precision",
      "key": "101:b4b060b2"
    }
  ],
  "121:8cb36dcd": [
    {
      "name": "Royal Legion",
      "key": "53:4bdac2f4"
    }
  ],
  "179:0ed9ced0": [
    {
      "name": "Enhanced Royal Legion",
      "key": "121:8cb36dcd"
    }
  ],
  "114:a8fca361": [
    {
      "name": "Enhanced Royal Legion",
      "key": "121:8cb36dcd"
    }
  ],
  "176:72c62a14": [
    {
      "name": "Enhanced Destroyer",
      "key": "173:9c1bd96e"
    }
  ],
  "173:9c1bd96e": [
    {
      "name": "Destroyer",
      "key": "127:1b16983a"
    }
  ],
  "109:544c47e5": [
    {
      "name": "Spell Resistance",
      "key": "211:742cc594"
    }
  ],
  "113:0ed438f9": [
    {
      "name": "Enhanced Destroyer",
      "key": "173:9c1bd96e"
    }
  ],
  "170:81d40581": [
    {
      "name": "Ferocious",
      "key": "160:6bdbcd2f"
    }
  ],
  "113:6667a06b": [
    {
      "name": "Enhanced Ferocious",
      "key": "170:81d40581"
    }
  ],
  "175:d7d49d67": [
    {
      "name": "Enhanced Ossified",
      "key": "120:c1f68bba"
    }
  ],
  "165:27fc560e": [
    {
      "name": "Evasive",
      "key": "82:19380472"
    }
  ],
  "120:c1f68bba": [
    {
      "name": "Ossified",
      "key": "109:b7005f67"
    }
  ],
  "104:dea70f84": [
    {
      "name": "Enhanced Ossified",
      "key": "120:c1f68bba"
    }
  ],
  "138:a69f9913": [
    {
      "name": "Furious",
      "key": "118:6c240596"
    }
  ],
  "173:8b7621a0": [
    {
      "name": "Enhanced Raider",
      "key": "155:821a7c3e"
    }
  ],
  "155:821a7c3e": [
    {
      "name": "Raider",
      "key": "114:9c47d601"
    }
  ],
  "99:52da7660": [
    {
      "name": "Melee Slayer",
      "key": "100:7491f929"
    }
  ],
  "110:cd3ea239": [
    {
      "name": "Enhanced Raider",
      "key": "155:821a7c3e"
    }
  ],
  "115:b6b63050": [
    {
      "name": "Scurry",
      "key": "61:6c24d366"
    }
  ],
  "173:f0bb86e9": [
    {
      "name": "Enhanced Scurry",
      "key": "115:b6b63050"
    }
  ],
  "110:561260b8": [
    {
      "name": "Enhanced Scurry",
      "key": "115:b6b63050"
    }
  ],
  "127:47efbe68": [
    {
      "name": "Primal",
      "key": "152:d22d6e4f"
    }
  ],
  "146:182d538e": [
    {
      "name": "Enhanced Primal",
      "key": "127:47efbe68"
    }
  ],
  "96:53ed665b": [
    {
      "name": "Steadfast",
      "key": "129:ebade725"
    }
  ],
  "110:a7a12abf": [
    {
      "name": "Enhanced Primal",
      "key": "127:47efbe68"
    }
  ],
  "248:0b59814f": [
    {
      "name": "Shadowborn",
      "key": "264:efc81af7"
    }
  ],
  "177:d9747cf0": [
    {
      "name": "Enhanced Shadowborn",
      "key": "248:0b59814f"
    }
  ],
  "244:dd4d33ad": [
    {
      "name": "Shrouded",
      "key": "264:efc81af7"
    }
  ],
  "145:12bb194e": [
    {
      "name": "Unpredictable Fighter",
      "key": "168:13668b76"
    }
  ],
  "114:d741e8cd": [
    {
      "name": "Enhanced Shadowborn",
      "key": "248:0b59814f"
    }
  ],
  "176:c3dd6906": [
    {
      "name": "Enhanced Tenacious",
      "key": "206:d186d8bf"
    }
  ],
  "206:d186d8bf": [
    {
      "name": "Tenacious",
      "key": "185:9fbcdbf5"
    }
  ],
  "105:ab9917be": [
    {
      "name": "Rapid Charge",
      "key": "47:f6dcf878"
    }
  ],
  "113:e659e96b": [
    {
      "name": "Enhanced Tenacious",
      "key": "206:d186d8bf"
    }
  ],
  "176:2c64437b": [
    {
      "name": "Enhanced Buccaneer",
      "key": "161:a670cd11"
    }
  ],
  "161:a670cd11": [
    {
      "name": "Buccaneer",
      "key": "152:abd85139"
    }
  ],
  "169:4538ba61": [
    {
      "name": "Brutal Gunner",
      "key": "152:abd85139"
    }
  ],
  "98:303edaef": [
    {
      "name": "Swift",
      "key": "36:6f43ff1b"
    }
  ],
  "113:769e3502": [
    {
      "name": "Enhanced Buccaneer",
      "key": "161:a670cd11"
    }
  ],
  "178:9b78760c": [
    {
      "name": "Enhanced Exotic Gear",
      "key": "162:b893a802"
    }
  ],
  "162:b893a802": [
    {
      "name": "Exotic Gear",
      "key": "218:6c955f1d"
    }
  ],
  "99:61d53975": [
    {
      "name": "Flying",
      "key": "141:1cec8829"
    }
  ],
  "115:7fd66e91": [
    {
      "name": "Enhanced Exotic Gear",
      "key": "162:b893a802"
    }
  ],
  "115:911ff2e4": [
    {
      "name": "Runner",
      "key": "61:6c24d366"
    }
  ],
  "173:fd0d9d13": [
    {
      "name": "Enhanced Runner",
      "key": "115:911ff2e4"
    }
  ],
  "102:b1911b18": [
    {
      "name": "Enhanced Runner",
      "key": "115:911ff2e4"
    }
  ],
  "169:8b407fcc": [
    {
      "name": "Reanimation",
      "key": "277:900e67d4"
    }
  ],
  "126:d9e84118": [
    {
      "name": "Cursed Undead",
      "key": "104:0c9b390f"
    }
  ],
  "153:949d5acc": [
    {
      "name": "Enhanced Cursed Undead",
      "key": "126:d9e84118"
    }
  ],
  "101:00759589": [
    {
      "name": "Teleport",
      "key": "199:d32f9dd6"
    }
  ],
  "117:0b6cecab": [
    {
      "name": "Enhanced Cursed Undead",
      "key": "126:d9e84118"
    }
  ],
  "177:cd6013e8": [
    {
      "name": "Grounded Protection",
      "key": "154:3c882903"
    }
  ],
  "114:b3825139": [
    {
      "name": "Grounded Protection",
      "key": "154:3c882903"
    }
  ],
  "246:706abb1d": [
    {
      "name": "Wild Veil",
      "key": "264:efc81af7"
    }
  ],
  "176:72ed1eaf": [
    {
      "name": "Enhanced Wild Veil",
      "key": "246:706abb1d"
    }
  ],
  "109:678d1c5a": [
    {
      "name": "Grounded Defense",
      "key": "111:2d1e8216"
    }
  ],
  "113:01df93b2": [
    {
      "name": "Enhanced Wild Veil",
      "key": "246:706abb1d"
    }
  ]
};
if(typeof module==='object')module.exports=notes;
})(globalThis);

