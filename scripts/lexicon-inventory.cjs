'use strict';
const {synchronize}=require('../backend.cjs');
const French=require('../src/fr.js');
(async()=>{const catalog=await synchronize(fetch,()=>{}, {allowPartial:true});
const sets={unit:new Set(),weapon:new Set(),section:new Set(),option:new Set(),rule:new Set(),spell:new Set(),item:new Set(),target:new Set()};
const add=(type,s)=>{if(typeof s==='string'&&s.trim())sets[type].add(s.trim())};
const weapon=w=>{add('weapon',w.name);(w.rules??[]).forEach(r=>add('rule',r))};
const gain=g=>{add('item',g.name);add('item',g.label);if(g.weapon)weapon(g.weapon);(g.content??[]).forEach(gain)};
for(const b of catalog.books){for(const r of b.rules??[])add('rule',r.name);for(const s of b.spells??[])add('spell',s.name);
for(const u of b.units){add('unit',u.name);u.rules.forEach(r=>add('rule',r));u.weapons.forEach(weapon);u.items.forEach(gain);for(const s of u.sections){add('section',s.label);s.targets.forEach(t=>add('target',t));for(const o of s.options){add('option',o.label);o.gains.forEach(gain)}}}}
catalog.commonRules.forEach(r=>add('rule',r.name));
console.log('COUNTS '+JSON.stringify(Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,v.size]))));
for(const [type,set] of Object.entries(sets)){const arr=[...set].sort();for(let i=0;i<arr.length;i+=50)console.log('INVENTORY '+type+' '+JSON.stringify(arr.slice(i,i+50)));}
console.log('COVERAGE '+JSON.stringify({books:catalog.books.length,failures:catalog.failures.length,terms:French.collect(catalog).length,missing:French.collect(catalog).filter(s=>!French.known(s)).length}));
})().catch(err=>{console.error(err);process.exitCode=1});