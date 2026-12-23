'use strict';
const {synchronize,makeImageCache}=require('../backend.cjs');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const F=require('../src/core.js');
const increment=(map,key)=>{map[key]=(map[key]??0)+1};
const id=x=>String(typeof x==='object'&&x!==null?(x.uid??x.id??''):(x??''));
const arr=x=>Array.isArray(x)?x:[];
const key=(s,o)=>JSON.stringify([s.id,o.id]);
const stateKey=state=>JSON.stringify(Object.keys(state).sort().flatMap(s=>Object.keys(state[s]).sort().filter(o=>state[s][o]>0).map(o=>[s,o,state[s][o]])));
function countSource(raw,book,source){
 const packages=new Map(arr(raw.upgradePackages).map(p=>[id(p),p]));
 if(raw.units.length!==book.units.length)source.errors.push(book.name+': écart de profils');
 for(const orig of raw.units){
  const uid=String(orig.id??orig.uid??''),u=book.units.find(x=>x.id===uid);
  if(!u){source.errors.push(book.name+': profil absent '+uid);continue}
  if(Number(orig.cost)!==u.base||Number(orig.size)!==u.size||Number(orig.quality)!==u.quality||Number(orig.defense)!==u.defense)source.errors.push(book.name+': écart de caractéristiques '+uid);
  source.profiles++;
  const disabled=new Set([...arr(orig.disabledUpgradeSections),...arr(orig.disabledSections)].map(id));
  for(const ref of arr(orig.upgrades)){
   const pack=packages.get(id(ref));if(!pack){source.errors.push(book.name+': groupe introuvable '+id(ref));continue}
   for(const s of arr(pack.sections)){
    if(disabled.has(id(s))||disabled.has(String(s.id)))continue;
    source.sections++;
    const normalized=u.sections.find(x=>x.id===id(s));
    if(!normalized){source.errors.push(book.name+': section absente '+id(s));continue}
    if(normalized.options.length!==arr(s.options).length)source.errors.push(book.name+': nombre d’options différent '+id(s));
    for(const o of arr(s.options)){
     source.options++;
     const actual=normalized.options.find(x=>x.id===id(o));
     const expected=arr(o.costs).find(x=>String(x.unitId)===uid)?.cost??o.cost;
     if(!actual||expected===null||expected===undefined||Number(expected)!==actual.cost)source.errors.push(book.name+': prix différent ou absent '+id(o));else source.pricesMatched++;
    }
   }
  }
 }
}
// Explore uniquement les choix susceptibles de fournir les équipements préalables.
// La recherche est bornée, les options non démontrées restent signalées.
function auditUnit(u,stats,examples,bookName){
 const choices=u.sections.flatMap(s=>s.options.map(o=>({s,o,k:key(s,o)}))).filter(x=>x.s.supported&&x.o.cost!==null);
 const direct=new Set(),connected=new Set(),states=[{}],seen=new Set(['[]']);let truncated=false;
 function check(state,choice){
  try{
   const {s,o}=choice;const candidate=F.candidateSelection(u,state,s.id,o.id,1);
   const profile=F.compile(u,candidate);
   if(!profile.picks.some(p=>p.sectionId===s.id&&p.optionId===o.id))return null;
   if(profile.cost!==u.base+profile.picks.reduce((n,p)=>n+p.cost,0))stats.costMismatches++;
   return {candidate,profile};
  }catch{return null}
 }
 for(const c of choices){if(check({},c)){direct.add(c.k);connected.add(c.k)}}
 stats.direct+=direct.size;
 if(connected.size<choices.length){
  const targets=choices.filter(c=>!direct.has(c.k)).flatMap(c=>c.s.targets??[]);
  const provides=(g,t)=>[g.name,g.weapon?.name,g.weapon?.genericName,g.weapon?.id,g.weapon?.weaponId].some(n=>n&&F.matchTarget(n,t))||arr(g.content).some(c=>provides(c,t));
  const producers=choices.filter(c=>c.o.gains.some(g=>targets.some(t=>provides(g,t))));
  for(let i=0;i<states.length&&connected.size<choices.length;i++){
   if(i>=400){truncated=true;break}
   const state=states[i];
   for(const c of choices){if(connected.has(c.k))continue;if(check(state,c))connected.add(c.k)}
   for(const c of producers){
    if(state[c.s.id]?.[c.o.id])continue;
    const link=check(state,c);if(!link)continue;
    const effective={};for(const p of link.profile.picks){effective[p.sectionId]??={};effective[p.sectionId][p.optionId]=p.qty}
    const hash=stateKey(effective);if(seen.has(hash))continue;seen.add(hash);states.push(effective);
   }
  }
 }
 stats.conditional+=connected.size-direct.size;
 stats.unreachable+=choices.length-connected.size;
 if(truncated)stats.boundedUnits++;
 for(const {s,o,k} of choices)if(!connected.has(k)&&examples.length<35){
  const flatten=g=>[g.name,...arr(g.content).flatMap(flatten)].filter(Boolean);
  const graph=examples.some(x=>x.book===bookName&&x.unit===u.name)?undefined:u.sections.map(src=>({variant:src.variant,targets:src.targets,gains:[...new Set(src.options.flatMap(v=>v.gains.flatMap(flatten)))]}));
  examples.push({book:bookName,unit:u.name,section:s.label,targets:s.targets,available:[...u.weapons,...u.items].map(w=>w.name),option:o.label,reason:truncated?'Recherche bornée':'Aucun chemin trouvé avec ces données',graph});
 }
}
(async()=>{
 const source={profiles:0,sections:0,options:0,pricesMatched:0,errors:[]}; const rawKeys=new Set(),unitKeys=new Set(),rawMeta=[]; const statGains={},spellKeys=new Set(),itemKeys=new Set(),spellPatterns={},baseStatItems={},statRuleDescriptions={};
 const catalog=await synchronize(fetch,p=>console.log(`${p.done+1}/${p.total} ${p.name}`),{allowPartial:true,onRawBook:(raw,book)=>{countSource(raw,book,source);Object.keys(raw).forEach(k=>rawKeys.add(k));for(const u of raw.units)Object.keys(u).forEach(k=>unitKeys.add(k)); for(const sp of raw.spells??[]){Object.keys(sp).forEach(k=>spellKeys.add(k));increment(spellPatterns,JSON.stringify({cost:sp.cost,threshold:sp.threshold,effectType:typeof sp.effect,skirmishType:typeof sp.effectSkirmish,same:sp.effect===sp.effectSkirmish}));}for(const r of [...(raw.specialRules??[]),...(raw.customRules??[])])if(["Defense","Tough"].includes(r.name)&&r.description)statRuleDescriptions[r.name]=r.description; for(const u of raw.units)for(const i of u.items??[]){Object.keys(i).forEach(k=>itemKeys.add(k));const find=g=>{if(["Defense","Tough"].includes(g.name)){const k=JSON.stringify({name:g.name,rating:g.rating,baseDefense:u.defense,baseTough:u.rules.find(r=>r.name==="Tough")?.rating});increment(baseStatItems,k)}for(const c of g.content??[])find(c)};find(i)} const inspect=g=>{if(/^(Defense|Quality|Tough|Hero|Unique Hero)$/i.test(g.name??"")){const key=g.name+" "+g.rating;statGains[key]??={label:g.label,rating:g.rating,count:g.count,type:g.type,name:g.name};} for(const c of g.content??[])inspect(c)};for(const p of raw.upgradePackages??[])for(const se of p.sections??[])for(const o of se.options??[])for(const g of o.gains??[])inspect(g); if(book.name==="Ogres")rawMeta.push(...raw.units.slice(0,2).map(u=>({name:u.name,rules:u.rules,upgrades:u.upgrades,disabled:u.disabledUpgradeSections})));}});
 const units=catalog.books.flatMap(b=>b.units),sections=units.flatMap(u=>u.sections);
 const imageCoverage={profiles:units.length,withThumbnail:units.filter(u=>u.visuals?.thumbnail).length,withoutThumbnail:units.filter(u=>!u.visuals?.thumbnail).length,galleryViews:units.reduce((n,u)=>n+(u.visuals?.images?.length??0),0),checked:0,errors:[]};
 const sample=catalog.books.filter(b=>b.units.some(u=>u.visuals?.thumbnail)).filter((b,i)=>i%8===0).slice(0,6).map(b=>({book:b.name,unit:b.units.find(u=>u.visuals?.thumbnail)}));
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),"wargame-images-audit-"));try{const cache=makeImageCache(temp);for(const x of sample){try{const result=await cache.get(x.unit.visuals.thumbnail);if(!result.bytes.length)throw Error("Image vide");imageCoverage.checked++;}catch(err){imageCoverage.errors.push({book:x.book,unit:x.unit.name,error:err.message})}}}finally{await fs.rm(temp,{recursive:true,force:true})}
 const unknown=sections.filter(s=>!s.supported),unpriced=sections.flatMap(s=>s.options).filter(o=>o.cost===null);
 const stats={direct:0,conditional:0,unreachable:0,boundedUnits:0,costMismatches:0},patterns={},gainTypes={},examples=[],bookCounts=[];
 const inspectGain=g=>{increment(gainTypes,g.type);for(const child of g.content??[])inspectGain(child)};
 for(const b of catalog.books){
  const before={...stats};
  for(const u of b.units){
   for(const s of u.sections){increment(patterns,JSON.stringify({variant:s.variant,affects:s.affects?.type??null,select:s.select?.type??null,model:s.model}));for(const o of s.options)for(const g of o.gains)inspectGain(g)}
   auditUnit(u,stats,examples,b.name);
  }
  bookCounts.push({name:b.name,version:b.version,units:b.units.length,options:b.units.flatMap(u=>u.sections).reduce((n,s)=>n+s.options.length,0),alerts:b.alerts.length,direct:stats.direct-before.direct,conditional:stats.conditional-before.conditional,unreachable:stats.unreachable-before.unreachable});
 }
 console.log("SCHEMA "+JSON.stringify({rawKeys:[...rawKeys],unitKeys:[...unitKeys],rawMeta,common:catalog.commonRules.map(r=>r.name),statGains,spellPatterns,baseStatItems,statRuleDescriptions,spellKeys:[...spellKeys],itemKeys:[...itemKeys]})); console.log(JSON.stringify({books:catalog.books.length,expected:catalog.expected,emptyBooks:catalog.emptyBooks,failures:catalog.failures,imageCoverage,profiles:units.length,sections:sections.length,options:sections.reduce((n,s)=>n+s.options.length,0),commonRules:catalog.commonRules.length,unknownSections:unknown.length,unpricedOptions:unpriced.length,alerts:catalog.books.reduce((n,b)=>n+b.alerts.length,0),source,stats,patterns,gainTypes,bookCounts,examples},null,2));
 if(catalog.failures.length||unknown.length||unpriced.length||stats.costMismatches||stats.unreachable||source.errors.length)process.exitCode=2;
})().catch(e=>{console.error(e.message,e.cause?.message??'');process.exitCode=1});
