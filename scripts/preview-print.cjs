const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const F=require('../src/core.js'),French=require('../src/fr.js');
const elements={};const document={getElementById(id){return elements[id]??=( {innerHTML:'',addEventListener(){},textContent:''})},addEventListener(){}};
const window={Forge:F,French,desktop:{onProgress(){},getState:()=>new Promise(()=>{})}};
const ctx=vm.createContext({window,document,globalThis:{},setTimeout,clearTimeout,console});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/app.js'),'utf8'),ctx);
const units=[
 {id:'l',name:'Capitaine fictif',size:1,cost:80,quality:4,defense:5,rules:['Hero','Tough(9)'],weapons:[{name:'Sword',attacks:8,range:0,rules:[]}],upgrades:[]},
 {id:'s',name:'Éclaireur fictif',size:1,cost:35,quality:5,defense:6,rules:['Scout','Tough(3)'],weapons:[{name:'Sling',attacks:2,range:12,rules:['Assault']}],upgrades:[]},
 {id:'a',name:'Archer fictif',size:1,cost:40,quality:5,defense:6,rules:['Strider','Tough(3)'],weapons:[{name:'Shortbow',attacks:4,range:18,rules:[]},{name:'Strike',attacks:2,range:0,rules:[]}],upgrades:[]},
 {id:'g',name:'Garde fictif',size:1,cost:55,quality:4,defense:3,rules:['Tough(3)','Melee Slayer'],weapons:[{name:'Dual Hand Weapons',attacks:4,range:0,rules:['AP(1)']}],upgrades:[]}
];
const book=F.normalizeBook({uid:'fixture',name:'Bande fictive',gameSystemId:5,versionString:'test',units,upgradePackages:[]});
const a=F.newArmy('BANDE DE DÉMONSTRATION',300);a.player='Joueur test';for(const i of [0,1,2,2,3,3])F.addUnit(a,book,book.units[i]);ctx.fixture=a;
const defs=[{name:'Hero',description:'Les alliés proches peuvent bénéficier du moral du chef.'},{name:'Tough',description:'Coche une case chaque fois que la figurine perd un point de résistance.'},{name:'Scout',description:'Permet un déploiement avancé.'},{name:'Strider',description:'La figurine se déplace plus facilement sur le terrain difficile.'},{name:'Melee Slayer',description:'Une capacité spécialisée de mêlée.'},{name:'Assault',description:'Cette arme sert à la fois au tir et en mêlée.'},{name:'AP',description:'Diminue la défense de la cible.'}];
ctx.defs=defs;vm.runInContext('state.catalog.commonRules=defs; for(const r of defs)state.translations[r.description]=r.description; for(const b of fixture.books){state.translations[b.name]=b.name;for(const u of b.units)state.translations[u.name]=u.name;} makePrint(fixture,"compact")',ctx);
const html='<!doctype html><html lang="fr"><meta charset="utf-8"><title>Test fiche de bataille</title><style>'+fs.readFileSync(path.join(__dirname,'../src/style.css'),'utf8')+'</style><body><div id="print-area">'+elements['print-area'].innerHTML+'</div></body></html>';
const assert=require('node:assert/strict');assert.equal((elements['print-area'].innerHTML.match(/class="battle-roster-row"/g)||[]).length,4);assert.equal((elements['print-area'].innerHTML.match(/class="wound-box"/g)||[]).length,24);assert.ok(elements['print-area'].innerHTML.includes('6 unités'));assert.ok(elements['print-area'].innerHTML.includes('maximum 5'));const out=path.resolve(process.argv[2]||'build-preview/preview.html');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,html);const first=elements['print-area'].innerHTML;
ctx.dense=F.newArmy('Patrouille des Marches',900);ctx.dense.player='Joueur test';for(let i=0;i<15;i++){const e=F.addUnit(ctx.dense,book,book.units[i%4]);const entry=ctx.dense.units.at(-1);entry.alias=['Capitaine des Marches','Éclaireur de la brume','Archer des bois','Garde du pont','Veilleur des chemins','Éclaireur du nord','Archer des collines','Gardien des remparts','Vétéran de l’avant-garde','Pisteur des frontières','Guetteur du val','Garde des portes','Capitaine du bastion','Tireur des hautes terres','Sentinelle du col'][i];}
vm.runInContext('makePrint(dense,"compact")',ctx);assert.equal((elements['print-area'].innerHTML.match(/class="battle-roster-row"/g)||[]).length,15);
const render=(name,content)=>fs.writeFileSync(path.join(path.dirname(out),name),html.replace(first,content));
render('preview-dense.html',elements['print-area'].innerHTML);
vm.runInContext('makePrint(fixture,"cards")',ctx);assert.equal((elements['print-area'].innerHTML.match(/class="battle-card"/g)||[]).length,4);render('preview-detailed.html',elements['print-area'].innerHTML);
console.log('Contrôle des modèles : 4 groupes, 24 blessures, 15 lignes distinctes et cartes détaillées OK.');

