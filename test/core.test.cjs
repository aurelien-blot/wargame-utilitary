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
test('stockage local atomique et sauvegardes successives sans perte',async()=>{const dir=await fs.mkdtemp(path.join(os.tmpdir(),'wargame-test-'));try{const store=makeStore(dir);assert.equal((await store.get()).armies.length,0);await Promise.all([store.update({armies:[{id:'x'}]}),store.update({translations:{a:'b'}})]);const d=await store.get();assert.equal(d.armies[0].id,'x');assert.equal(d.translations.a,'b')}finally{await fs.rm(dir,{recursive:true,force:true})}});
