"use strict";
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const F=require('../src/core.js'),{synchronize,makeStore}=require('../backend.cjs');
function fixture(){
 return {uid:'demo-id',gameSystemId:5,official:true,name:'Bande de test (fictive)',versionString:'test-1',units:[
 {id:'a',name:'Éclaireurs de test',size:3,cost:60,quality:4,defense:5,weapons:[{name:'Sword',count:3,attacks:1,range:0}],rules:[{name:'Scout'}],items:[],upgrades:['pack'],disabledUpgradeSections:['disabled']},
 {id:'b',name:'Chevalier de test',size:1,cost:30,quality:3,defense:4,weapons:[],rules:[],upgrades:[]}
 ],upgradePackages:[{uid:'pack',sections:[
 {uid:'weapons',label:'Replace any swords',variant:'replace',affects:{type:'any'},targets:['Swords'],options:[
 {uid:'spear',label:'Spear',cost:20,costs:[{unitId:'a',cost:5}],gains:[{type:'ArmyBookWeapon',name:'Spear',attacks:1,count:1,specialRules:[]}]},
 {uid:'bow',label:'Bow',cost:2,gains:[{type:'ArmyBookWeapon',name:'Bow',range:18,attacks:1,count:1}]}
 ]},
 {uid:'mount',label:'Upgrade with mount',variant:'upgrade',select:{type:'exactly',value:1},options:[
 {uid:'horse',label:'Horse',costs:[{unitId:'a',cost:15}],gains:[{type:'ArmyBookItem',name:'Horse',content:[{type:'ArmyBookRule',name:'Fast'}]}]},
 {uid:'wolf',label:'Wolf',cost:20,gains:[{type:'ArmyBookItem',name:'Wolf',content:[{type:'ArmyBookRule',name:'Impact',rating:2,label:'Impact(2)'}]}]}
 ]},
 {uid:'disabled',label:'Disabled upgrade',variant:'upgrade',options:[]},
 {uid:'missingcost',label:'No price',variant:'upgrade',options:[{uid:'unknown',label:'Unpriced',gains:[]}]}
 ]}]};
}
test('normalisation garde les prix par unité et exclut les sections désactivées',()=>{const b=F.normalizeBook(fixture());assert.equal(b.units.length,2);assert.equal(b.units[0].sections.length,3);assert.equal(b.units[0].sections[0].options[0].cost,5);assert.equal(b.units[0].sections[2].options[0].cost,null);assert.ok(b.alerts.length)});
test('remplacements partiels, coût exact et choix exclusif',()=>{const u=F.normalizeBook(fixture()).units[0];let choices=F.changeSelection(u,{},'weapons','spear',2);choices=F.changeSelection(u,choices,'weapons','bow',1);assert.throws(()=>F.changeSelection(u,choices,'weapons','bow',2));choices=F.changeSelection(u,choices,'mount','horse',1);choices=F.changeSelection(u,choices,'mount','wolf',1);const p=F.compile(u,choices);assert.equal(p.cost,92);assert.deepEqual(p.weapons.map(x=>[x.name,x.count]),[['Spear',2],['Bow',1]]);assert.ok(p.rules.includes('Impact(2)'));assert.ok(!p.rules.includes('Fast'));assert.equal(p.warnings.length,0)});
test('une liste conserve son livre d’origine et ses points',()=>{const b=F.normalizeBook(fixture()),a=F.newArmy('Test',100);F.addUnit(a,b,b.units[0]);F.addUnit(a,b,b.units[1]);b.units[0].base=999;assert.equal(F.summarize(a).total,90);assert.equal(F.summarize(JSON.parse(JSON.stringify(a))).models,4)});
test('autre système rejeté et prix absent non sélectionnable',()=>{const invalid=fixture();invalid.gameSystemId=4;assert.throws(()=>F.normalizeBook(invalid));const u=F.normalizeBook(fixture()).units[0];assert.equal(F.selectionLimit(u.sections[2],u,u.sections[2].options[0]),0)});
test('synchro pagination, version et import complets avec API simulée',async()=>{const visited=[];const mock=async url=>{visited.push(url);const u=new URL(url);let data;if(u.pathname.endsWith('/army-books'))data=u.searchParams.get('page')==='1'?[{uid:'demo-id',official:true,name:'Demo'}]:[];else if(u.pathname.endsWith('/demo-id'))data=fixture();else data={rules:[]};return {ok:true,json:async()=>data}};const c=await synchronize(mock);assert.equal(c.expected,1);assert.equal(c.books[0].id,'demo-id');assert.ok(visited.some(u=>u.includes('page=2')));assert.ok(visited.some(u=>u.includes('gameSystem=5')))});
test('une synchronisation partielle échoue sans prétendre être complète',async()=>{const mock=async url=>{const u=new URL(url);if(u.pathname.endsWith('/army-books'))return {ok:true,json:async()=>u.searchParams.get('page')==='1'?[{uid:'demo-id'},{uid:'broken'}]:[]};if(u.pathname.endsWith('/broken'))return {ok:false,status:503};return {ok:true,json:async()=>fixture()}};await assert.rejects(()=>synchronize(mock),/incomplète/)});
test('un livre officiel explicitement vide est identifié et ne masque pas les livres jouables',async()=>{const empty={...fixture(),uid:'empty',name:'Livre vide',units:[]};const mock=async url=>{const u=new URL(url);if(u.pathname.endsWith('/army-books'))return {ok:true,json:async()=>u.searchParams.get('page')==='1'?[{uid:'demo-id'},{uid:'empty'}]:[]};if(u.pathname.endsWith('/empty'))return {ok:true,json:async()=>empty};return {ok:true,json:async()=>u.pathname.endsWith('/demo-id')?fixture():{rules:[]}}};const c=await synchronize(mock);assert.equal(c.books.length,2);assert.equal(c.emptyBooks.length,1);assert.equal(c.books.find(b=>b.id==='empty').empty,true);assert.equal(c.failures.length,0)});
test('les remplacements conditionnels s’appliquent uniquement après acquisition de la cible',()=>{const raw=fixture();raw.upgradePackages[0].sections.unshift({uid:'later',label:'Replace bow',variant:'replace',targets:['Bow'],options:[{uid:'crossbow',label:'Crossbow',cost:7,gains:[{type:'ArmyBookWeapon',name:'Crossbow',count:1,attacks:1,range:24}]}]});const u=F.normalizeBook(raw).units[0],s=u.sections[0],o=s.options[0];assert.equal(F.availableQuantity(s,u,o,{}),0);assert.throws(()=>F.changeSelection(u,{},s.id,o.id,1));assert.equal(F.compile(u,{later:{crossbow:1}}).cost,60);let picks=F.changeSelection(u,{},'weapons','bow',1);assert.equal(F.availableQuantity(s,u,o,picks),1);picks=F.changeSelection(u,picks,'later','crossbow',1);const result=F.compile(u,picks);assert.equal(result.cost,69);assert.deepEqual(result.weapons.map(w=>[w.name,w.count]),[['Sword',2],['Crossbow',1]]);assert.equal(result.warnings.length,0)});
test('le choix « up to » permet plusieurs figurines sans dépasser le nombre autorisé',()=>{const raw=fixture();raw.upgradePackages[0].sections.push({uid:'drones',label:'Upgrade up to two models with one each',variant:'upgrade',affects:{type:'up to',value:2},select:{type:'exactly',value:1},model:true,options:[{uid:'a',label:'Drone A',cost:5,gains:[{type:'ArmyBookWeapon',name:'Drone A',attacks:1,count:1}]},{uid:'b',label:'Drone B',cost:10,gains:[{type:'ArmyBookWeapon',name:'Drone B',attacks:1,count:1}]}]});const u=F.normalizeBook(raw).units[0];let picks=F.changeSelection(u,{},'drones','a',1);picks=F.changeSelection(u,picks,'drones','b',1);assert.throws(()=>F.changeSelection(u,picks,'drones','b',2));const p=F.compile(u,picks);assert.equal(p.cost,75);assert.equal(p.weapons.find(w=>w.name==='Drone A').count,1);assert.equal(p.weapons.find(w=>w.name==='Drone B').count,1)});
test('les pluriels irréguliers des cibles correspondent sans confondre des armes différentes',()=>{assert.equal(F.matchTarget('Throwing Knives','Throwing Knife'),true);assert.equal(F.matchTarget('Poisoned Knives','Poisoned Knife'),true);assert.equal(F.matchTarget('Heavy Tusks','Heavy Tusk'),true);assert.equal(F.matchTarget('Dual Hand Weapons','Hand Weapon'),false)});
test('stockage local atomique et sauvegardes successives sans perte',async()=>{const dir=await fs.mkdtemp(path.join(os.tmpdir(),'wargame-test-'));try{const store=makeStore(dir);assert.equal((await store.get()).armies.length,0);await Promise.all([store.update({armies:[{id:'x'}]}),store.update({translations:{a:'b'}})]);const d=await store.get();assert.equal(d.armies[0].id,'x');assert.equal(d.translations.a,'b')}finally{await fs.rm(dir,{recursive:true,force:true})}});

test('composition v3.6.1 à 300 et 600 pts : seuils du document officiel',()=>{
 const make=(id,name,cost,size,rules)=>({id,name,cost,size,quality:4,defense:5,upgrades:[],rules:rules.map(name=>({name})),weapons:[],items:[]});
 const raw={uid:'rules',gameSystemId:5,versionString:'test',name:'Faction fictive',units:[make('h','Chef',80,1,['Hero','Tough(9)']),make('u','Soldat',35,1,['Tough(3)']),make('m','Monstre',120,1,['Tough(30)']),make('g','Groupe',90,3,['Tough(3)'])],upgradePackages:[]};
 const b=F.normalizeBook(raw),a=F.newArmy('300',300);F.addUnit(a,b,b.units[0]);F.addUnit(a,b,b.units[1]);F.addUnit(a,b,b.units[1]);
 let v=F.summarize(a).validation;assert.deepEqual(v.limits,{heroes:1,copies:2,unitPoints:105,units:5,tough:30});assert.equal(v.totalTough,15);assert.equal(v.valid,true);
 F.addUnit(a,b,b.units[0]);F.addUnit(a,b,b.units[1]);F.addUnit(a,b,b.units[2]);
 v=F.summarize(a).validation;for(const code of ['budget','heroes','copies','units','unitPoints','tough','monsters'])assert.ok(v.issues.some(i=>i.code===code),code);
 a.budget=600;a.monsters=true;v=F.summarize(a).validation;assert.deepEqual(v.limits,{heroes:2,copies:3,unitPoints:210,units:10,tough:60});assert.equal(v.valid,true);
 a.budget=300;a.forceOrg=false;assert.deepEqual(F.summarize(a).validation.issues.map(i=>i.code),['budget']);
});
test('les unités uniques comptent aussi comme héros ; la règle monstres utilise les seuils convertis',()=>{
 const raw={...fixture(),units:[{id:'unique',name:'Héros unique fictif',size:1,cost:45,quality:4,defense:4,rules:['Unique Hero','Tough(9)'],weapons:[],upgrades:[]},{id:'normal',name:'Fictif',size:1,cost:45,quality:4,defense:4,rules:['Tough(9)'],weapons:[],upgrades:[]},{id:'large',name:'Grand fictif',size:1,cost:45,quality:4,defense:4,rules:['Tough(18)'],weapons:[],upgrades:[]}]};
 const b=F.normalizeBook(raw),a=F.newArmy('Test',600);
 F.addUnit(a,b,b.units[0]);F.addUnit(a,b,b.units[0]);F.addUnit(a,b,b.units[1]);F.addUnit(a,b,b.units[2]);
 const s=F.summarize(a);assert.equal(s.validation.heroes,2);assert.equal(s.validation.issues.filter(i=>i.code==='monsters').length,1);assert.ok(s.validation.issues.some(i=>i.code==='unique'));
});
test('le lexique préserve les valeurs chiffrées et collecte les descriptions et sorts',()=>{
 const fr=require('../src/fr.js');assert.equal(fr.translate('Tough(9)'), 'Résistance(9)');assert.equal(fr.translate('Ferocious'),'Féroce');assert.equal(fr.translate('Iron Guard'),'Garde de fer');assert.ok(fr.known('Tough(9)'));assert.ok(!fr.known('Unknown spell text'));
 const b=F.normalizeBook({...fixture(),spells:[{name:'Test Spell',threshold:2,effect:'One test effect'}],specialRules:[{name:'Test Rule',description:'One test description'}]});const all=fr.collect({books:[b],commonRules:[]});assert.ok(all.includes('One test effect'));assert.ok(all.includes('One test description'));assert.ok(all.includes('Spear'));
});
test('traductions en contexte : accords, ordre français, locutions et valeurs de jeu',()=>{
 const fr=require('../src/fr.js');
 for(const [source,expected] of Object.entries({
  'Battle Master':'Maître de bataille','Weapon Master':'Maître d’armes',
  'Heavy Crossbow':'Arbalète lourde','Great Mace':'Grande masse','Dual Daggers':'Deux dagues',
  'Change Barbarian Champion':'Champion barbare du changement',
  'Scout Aura':'Aura : éclaireur','Enhanced Scout Aura':'Aura améliorée : éclaireur',
  'Abyssal Mortar (24", A1, AP(2), Deadly(6), Indirect)':'Mortier abyssal (24", A1, PA(2), Mortel(6), Indirect)',
  'Tough(9)':'Résistance(9)','Haki, Patient Spotter':'Haki, observateur patient',
  'Master Great Weapon':'Arme lourde de maître'
 }))assert.equal(fr.translate(source),expected,source);
 assert.equal(fr.translate('Unreviewed Warrior'),'Unreviewed Warrior');
 assert.equal(fr.translate('This unit may Move 6" and attack.'),'This unit may Move 6" and attack.');
 assert.equal(fr.translate('Battle Master',{'Battle Master':'Battle Maître'}),'Maître de bataille');
 assert.equal(fr.translate('Battle Master',{'manual:Battle Master':'Maître du champ de bataille'}),'Maître du champ de bataille');
 assert.equal(fr.quality('Battle Master',{'Battle Master':'Battle Maître'}),'reviewed');
 assert.ok(fr.known('Endless Horde (Spawn(Stitched Zombies [3]))'));
 assert.ok(fr.validateDescription('Roll a D6. On 4+, it moves 3".','Lancez un D6. Sur 4+, déplacez-la de 3″.'));
 assert.ok(!fr.validateDescription('Roll a D6. On 4+, it moves 3".','Lancez un D6. Sur 5+, déplacez-la de 3″.'));
 assert.equal(fr.contextualDescription('Les unités secouées effectuent un jet de morale.'),'Les unités ébranlées effectuent un test de moral.');
});

test('une monture ajoute sa Résistance et une armure améliore la Défense sans compter deux fois',()=>{
 const raw={uid:'mount-test',gameSystemId:5,name:'Fictif',units:[{id:'h',name:'Chef fictif',size:1,cost:60,quality:4,defense:5,rules:['Hero','Tough(9)'],weapons:[],items:[],upgrades:['pack']}],upgradePackages:[{id:'pack',sections:[{id:'m',variant:'upgrade',label:'Monture',options:[{id:'mount',label:'Monture fictive',cost:40,gains:[{type:'ArmyBookItem',name:'Monture fictive',content:[{type:'ArmyBookRule',name:'Tough',rating:9},{type:'ArmyBookRule',name:'Defense',rating:3}]}]}]}]}]};
 const b=F.normalizeBook(raw),u=b.units[0];let p=F.compile(u,{m:{mount:1}});assert.equal(p.cost,100);assert.equal(p.defense,3);assert.equal(p.toughness,18);assert.equal(p.totalTough,18);assert.ok(p.rules.includes('Tough(18)'));assert.ok(!p.rules.includes('Tough(9)'));
 p=F.compile(u,{});assert.equal(p.defense,5);assert.equal(p.toughness,9);
});

test('résistance de monture intégrée au profil de base et sort spécifique à Skirmish',()=>{
 const raw={uid:'base-mounted',gameSystemId:5,name:'Fictif',units:[{id:'h',name:'Chef monté fictif',size:1,cost:100,quality:4,defense:5,rules:['Hero','Tough(9)'],weapons:[],items:[{type:'ArmyBookItem',name:'Monture fictive',content:[{type:'ArmyBookRule',name:'Tough',rating:9},{type:'ArmyBookRule',name:'Defense',rating:4}]}],upgrades:[]}],upgradePackages:[],spells:[{name:'Sort fictif',cost:18,threshold:2,effect:'Effet grand jeu',effectSkirmish:'Effet escarmouche'}]};
 const b=F.normalizeBook(raw);const p=F.compile(b.units[0],{});assert.equal(p.toughness,18);assert.equal(p.defense,4);assert.equal(p.cost,100);assert.equal(b.spells[0].threshold,2);assert.equal(b.spells[0].effect,'Effet escarmouche');
});

test('les URL de figurines sont limitées aux visuels raster du CDN officiel',()=>{
 const relative='army-books/unitProduct/test-book/test-image.png',url='https://army-forge.opr-cdn.com/'+relative;
 const raw=fixture();raw.units[0].product={avatarImageUrl:relative,imageUrls:[relative,'army-books/unitProduct/test-book/vue-2.webp','https://example.com/photo.png','https://army-forge.opr-cdn.com/army-books/unitProduct/test-book/test.svg']};
 const v=F.normalizeBook(raw).units[0].visuals;assert.equal(v.thumbnail,url);assert.equal(v.images.length,2);assert.equal(F.safeImageURL(url),url);
 for(const invalid of ['http://army-forge.opr-cdn.com/'+relative,'https://army-forge.opr-cdn.com.evil.test/'+relative,'https://army-forge.opr-cdn.com/'+relative+'?x=1','https://user@army-forge.opr-cdn.com/'+relative,'file:///C:/private.png','//evil.test/'+relative,'data:image/png;base64,aaaa','army-books/unitProduct/test-book/../private.png'])assert.equal(F.safeImageURL(invalid),null,invalid);
 assert.deepEqual(F.normalizeProduct(null),{thumbnail:null,images:[]});
});
test('la description des capacités utilise la définition du livre en priorité avec paramètres et alias',()=>{
 const book={rules:[{name:'Rule Local',alias:'Local',description:'Règle du livre.'},{name:'Scout',description:'Définition spécifique.'}]};
 const common=[{name:'Scout',description:'Définition générique.'},{name:'AP',description:'Perforation.'}];
 assert.equal(F.lookupRule('SCOUT',book,common).description,'Définition spécifique.');
 assert.equal(F.lookupRule('Local(2)',book,common).description,'Règle du livre.');
 assert.equal(F.lookupRule('AP(+3)',book,common).description,'Perforation.');
 assert.equal(F.lookupRule('Inconnue',book,common),null);
});
test('les images sont mises en cache à la demande, les hôtes étrangers et SVG sont refusés',async()=>{
 const {makeImageCache}=require('../backend.cjs');const dir=await fs.mkdtemp(path.join(os.tmpdir(),'wargame-image-test-'));
 const url='https://army-forge.opr-cdn.com/army-books/unitProduct/fictif/vignette.png';
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=','base64');
 let calls=0;
 try{
 const cache=makeImageCache(dir,async (got,options)=>{calls++;assert.equal(got,url);assert.equal(options.redirect,'error');return new Response(png,{headers:{'content-type':'image/png'}})});
 const [a,b]=await Promise.all([cache.get(url),cache.get(url)]);assert.equal(calls,1);assert.deepEqual(a.bytes,b.bytes);assert.equal(a.type,'image/png');
 const offline=makeImageCache(dir,async()=>{throw Error('offline')});assert.equal((await offline.get(url)).cached,true);assert.equal(calls,1);
 await assert.rejects(()=>cache.get('https://example.com/test.png'),/non autorisée/);
 const bad=makeImageCache(dir,async()=>new Response('<svg/>',{headers:{'content-type':'image/svg+xml'}}));
 await assert.rejects(()=>bad.get('army-books/unitProduct/fictif/incorrect.png'),/non reconnu/);
 }finally{await fs.rm(dir,{recursive:true,force:true})}
});
test('le lanceur exécute un pull fast-forward avant démarrage et préserve les fichiers en cas d’échec',()=>{
 const {updateRepository}=require('../scripts/start.cjs');let calls=[],logs=[];
 assert.equal(updateRepository({cwd:'demo',exists:()=>true,run:(cmd,args,opts)=>{calls.push([cmd,args,opts.cwd]);return {status:0}},log:x=>logs.push(x)}),true);
 assert.deepEqual(calls,[['git',['pull','--ff-only'],'demo']]);
 assert.equal(updateRepository({cwd:'demo',exists:()=>true,run:()=>({status:1}),log:x=>logs.push(x)}),false);
 assert.ok(logs.some(x=>x.includes('version existante')));
 assert.equal(updateRepository({cwd:'demo',exists:()=>false,run:()=>{throw Error('ne doit pas appeler Git')},log:()=>{}}),false);
});

test('les aides de jeu intégrées sont prioritaires et refusent une règle source modifiée',()=>{
 const fr=require('../src/fr.js'),notes=require('../src/fr-rules.js');
 assert.equal(Object.keys(notes).length,520);assert.ok(Object.keys(globalThis.FrenchRuleLinks).length>=200);for(const links of Object.values(globalThis.FrenchRuleLinks))for(const l of links)if(l.key)assert.ok(fr.noteByKey(l.key));
 assert.equal(fr.translate('AP'),'PA');
 const source='Once a model has taken as many wounds as its Tough value, it is killed (remove from play).';
 assert.equal(fr.quality(source),'game-aid');
 assert.match(fr.describe(source,{[source]:'ancienne traduction'}),/retirez-la du jeu/);
 assert.equal(fr.describe(source,{['manual:'+source]:'Texte personnel'}),'Texte personnel');
 assert.equal(fr.ruleNote(source+' Nouveau.'),null);
 assert.equal(F.lookupRule('AP(1)',{rules:[{name:'AP',description:'AP'}]},[{name:'AP',description:'Perforation.'}]).description,'Perforation.');
});

