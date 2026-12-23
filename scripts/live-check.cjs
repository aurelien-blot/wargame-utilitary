'use strict';
const {synchronize}=require('../backend.cjs');
const F=require('../src/core.js');
const increment=(map,key)=>{map[key]=(map[key]??0)+1};
(async()=>{
 const catalog=await synchronize(fetch,p=>console.log(`${p.done+1}/${p.total} ${p.name}`),{allowPartial:true});
 const units=catalog.books.flatMap(b=>b.units),sections=units.flatMap(u=>u.sections);
 const unknown=sections.filter(s=>!s.supported),unpriced=sections.flatMap(s=>s.options).filter(o=>o.cost===null);
 const patterns={},gainTypes={},warnings={},examples=[],bookCounts=[];
 let tested=0,priceMismatches=0;
 const inspectGain=g=>{increment(gainTypes,g.type);for(const child of g.content??[])inspectGain(child)};
 for(const b of catalog.books){
  bookCounts.push({name:b.name,version:b.version,units:b.units.length,sections:b.units.reduce((n,u)=>n+u.sections.length,0),alerts:b.alerts.length});
  for(const u of b.units)for(const s of u.sections){
   increment(patterns,JSON.stringify({variant:s.variant,affects:s.affects?.type??null,affectsValue:s.affects?.value??null,select:s.select?.type??null,selectValue:s.select?.value??null,model:s.model}));
   for(const o of s.options){
    for(const g of o.gains)inspectGain(g);
    if(!s.supported||o.cost===null)continue;
    const limit=F.selectionLimit(s,u,o);
    if(limit<1){increment(warnings,'Option impossible à sélectionner');continue}
    const p=F.compile(u,{[s.id]:{[o.id]:1}});tested++;
    if(p.cost!==u.base+o.cost)priceMismatches++;
    for(const warning of p.warnings){
     if(warning.startsWith('Sélection incomplète')||warning.startsWith('Profil signalé'))continue;
     const type=warning.split(':')[0];increment(warnings,type);
     if(examples.length<25)examples.push({book:b.name,unit:u.name,section:s.variant,affects:s.affects,select:s.select,targets:s.targets,option:o.id,warning});
    }
   }
  }
 }
 console.log(JSON.stringify({books:catalog.books.length,expected:catalog.expected,emptyBooks:catalog.emptyBooks,failures:catalog.failures,profiles:units.length,sections:sections.length,options:sections.reduce((n,s)=>n+s.options.length,0),commonRules:catalog.commonRules.length,unknownSections:unknown.length,unpricedOptions:unpriced.length,alerts:catalog.books.reduce((n,b)=>n+b.alerts.length,0),tested,priceMismatches,patterns,gainTypes,warnings,bookCounts,examples},null,2));
 if(catalog.failures.length||unknown.length||unpriced.length||priceMismatches||Object.keys(warnings).length)process.exitCode=2;
})().catch(e=>{console.error(e.message,e.cause?.message??'');process.exitCode=1});
