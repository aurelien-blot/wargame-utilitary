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
const counts=Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,{total:v.size,reviewed:[...v].filter(s=>French.known(s)).length,missing:[...v].filter(s=>!French.known(s))}]));
const descriptions=French.descriptions(catalog),descSet=new Set(descriptions),labels=French.collect(catalog).filter(x=>!descSet.has(x));const missingLabels=labels.filter(x=>!French.known(x));
console.log('LABEL_COVERAGE '+JSON.stringify(counts));console.log('COVERAGE '+JSON.stringify({books:catalog.books.length,failures:catalog.failures.length,labels:labels.length,missingLabels,descriptions:descriptions.length,descriptionsWithoutTranslation:descriptions.filter(s=>!French.known(s)).length}));
if(catalog.failures.length||missingLabels.length||Object.values(counts).some(x=>x.missing.length)||descriptions.some(s=>!French.known(s)))process.exitCode=2;
})().catch(err=>{console.error(err);process.exitCode=1});

