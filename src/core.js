/* Modèle indépendant du catalogue. Pas de données OPR intégrées au dépôt. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Forge=api})(globalThis,function(){
"use strict";
const arr=x=>Array.isArray(x)?x:[], asId=x=>String(typeof x==='object'&&x!==null?(x.uid??x.id??''):(x??'')), number=x=>x!==null&&x!==undefined&&x!==''&&Number.isFinite(Number(x))?Number(x):null;
const uid=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
const clone=x=>JSON.parse(JSON.stringify(x));
const ruleName=r=>typeof r==='string'?r:(r?.label??(r?.rating!=null?`${r.name}(${r.rating})`:r?.name??''));
const weapon=w=>({id:asId(w),weaponId:w.weaponId??null,name:String(w.name??w.label??'?'),genericName:w.genericName??null,count:number(w.count)??1,range:w.range??0,attacks:w.attacks??'?',attacksMultiplier:w.attacksMultiplier??null,rules:arr(w.specialRules??w.rules).map(ruleName),originalCount:number(w.originalCount)??number(w.count)??1});
const gain=g=>({type:g.type??(g.attacks!=null?'ArmyBookWeapon':'ArmyBookRule'),name:g.name??g.label??'?',label:g.label??ruleName(g),count:number(g.count)??1,weapon:g.type==='ArmyBookWeapon'||g.attacks!=null?weapon(g):null,content:arr(g.content).map(gain),bases:g.bases??null});
function normalizeBook(raw){
 if(!raw||!Array.isArray(raw.units))throw Error('Structure de livre invalide : tableau units absent.');
 if(raw.gameSystemId!=null&&Number(raw.gameSystemId)!==5||raw.gameSystemSlug&&raw.gameSystemSlug!=='age-of-fantasy-skirmish')throw Error('Ce livre ne concerne pas Skirmish.');
 const id=asId(raw);if(!id)throw Error('Identifiant de livre absent.');
 const packages=new Map(arr(raw.upgradePackages).map(p=>[asId(p),p]));
 const alerts=raw.units.length?[]:['Ce livre officiel ne contient actuellement aucun profil dans le catalogue source.'];
 const units=raw.units.map(u=>{
  const unitId=String(u.id??u.uid??'');const base=number(u.cost);
  if(!unitId||base===null||number(u.size)===null||number(u.quality)===null||number(u.defense)===null)throw Error('Profil incomplet : '+(u.name??unitId));
  const disabled=new Set([...arr(u.disabledUpgradeSections),...arr(u.disabledSections)].map(asId));
  const sections=[];
  for(const ref of arr(u.upgrades)){
   const pack=packages.get(asId(ref));if(!pack){alerts.push(u.name+': groupe absent '+asId(ref));continue}
   for(const s of arr(pack.sections)){
    const sid=asId(s);if(disabled.has(sid)||disabled.has(String(s.id)))continue;
    const variants=['replace','upgrade'];
    const supported=variants.includes(s.variant)&&[undefined,'any','all','exactly','upTo','up to','atMost'].includes(s.affects?.type)&&[undefined,'any','exactly','upTo','up to','atMost'].includes(s.select?.type);
    if(!supported)alerts.push(u.name+': configuration à vérifier ('+s.label+')');
    sections.push({id:sid,label:s.label??s.variant,variant:s.variant,affects:s.affects??null,select:s.select??null,model:!!s.model,targets:arr(s.targets).map(t=>typeof t==='string'?t:(t.name??t.label??asId(t))),supported,options:arr(s.options).map(o=>{
     const specific=arr(o.costs).find(c=>String(c.unitId)===unitId);const cost=number(specific?.cost??o.cost);
     if(cost===null)alerts.push(u.name+': prix absent pour '+o.label);
     return {id:asId(o),label:o.label??arr(o.gains).map(ruleName).join(', '),cost,gains:arr(o.gains).map(gain)};
    })});
   }
  }
  return {id:unitId,name:String(u.name),genericName:u.genericName??null,base,size:Number(u.size),quality:Number(u.quality),defense:Number(u.defense),weapons:arr(u.weapons??u.loadout).map(weapon),items:arr(u.items).map(gain),rules:arr(u.rules).map(ruleName),sections,bases:u.bases??null,valid:u.valid!==false&&!u.hasBalanceInvalid};
 });
 return {id,name:String(raw.name??raw.factionName??id),version:String(raw.versionString??raw.version??'non indiquée'),importedAt:new Date().toISOString(),official:raw.official===true,source:'Army Forge',units,empty:units.length===0,alerts,spells:arr(raw.spells).map(s=>({name:s.name,threshold:s.threshold??s.cost??null,effect:s.effect??s.description??''})),rules:[...arr(raw.specialRules),...arr(raw.customRules)].map(r=>({name:r.name,description:r.description??'',alias:r.originalName??null}))};
}
const normalized=s=>String(s).toLowerCase().trim().replace(/^\d+\s*x\s*/,'').replace(/[^a-z0-9 ]/g,'');
function forms(s){const n=normalized(s);return new Set([n,n.replace(/s$/,''),n.replace(/es$/,''),n.replace(/ies$/,'y'),n.replace(/ves$/,'f'),n.replace(/ves$/,'fe'),n.replace(/\bteeth$/,'tooth'),n.replace(/\bfeet$/,'foot'),n.replace(/\bstaves$/,'staff')])}
function matchTarget(n,t){const a=forms(n),b=forms(t);return [...a].some(x=>b.has(x))}
const limitedAffects=s=>['upTo','up to','atMost'].includes(s.affects?.type);
function selectionLimit(section,unit,option){
 if(!section.supported||option?.cost===null)return 0;
 if(section.affects?.type==='any')return unit.size;
 if(limitedAffects(section))return Math.min(unit.size,number(section.affects.value)??0);
 if(section.select?.type==='any'&&!section.model)return 1;
 return 1;
}
function maxForSection(section,unit){
 if(section.affects?.type==='any')return unit.size;
 if(limitedAffects(section))return Math.min(unit.size,number(section.affects.value)??0);
 if(section.select?.type==='any')return section.options.length;
 return number(section.select?.value)??1;
}
function candidateSelection(unit,previous,sectionId,optionId,quantity){
 const s=unit.sections.find(x=>x.id===sectionId),o=s?.options.find(x=>x.id===optionId);if(!s||!o)throw Error('Option inconnue.');
 const picks=clone(previous??{});picks[s.id]??={};const q=Math.max(0,Math.min(selectionLimit(s,unit,o),Math.trunc(Number(quantity)||0)));
 if(maxForSection(s,unit)===1&&q)picks[s.id]={};
 picks[s.id][o.id]=q;
 const sum=Object.values(picks[s.id]).reduce((a,b)=>a+b,0);
 if(sum>maxForSection(s,unit))throw Error('Nombre maximal de choix atteint.');
 if(!q)delete picks[s.id][o.id];return picks;
}
function changeSelection(unit,previous,sectionId,optionId,quantity){
 const candidate=candidateSelection(unit,previous,sectionId,optionId,quantity);
 if(candidate[sectionId]?.[optionId]&&!compile(unit,candidate).picks.some(p=>p.sectionId===sectionId&&p.optionId===optionId))throw Error('Cette option nécessite un équipement qui n’est pas encore disponible.');
 return candidate;
}
function availableQuantity(section,unit,option,selections={}){
 const current=Number(selections[section.id]?.[option.id]??0);
 for(let q=selectionLimit(section,unit,option);q>0;q--){try{const candidate=candidateSelection(unit,selections,section.id,option.id,q);const p=compile(unit,candidate);if(p.picks.some(x=>x.sectionId===section.id&&x.optionId===option.id))return Math.max(q,current)}catch{}}
 return current;
}
function compile(unit,selections={}){
 let cost=unit.base;const weapons=clone(unit.weapons),items=clone(unit.items),rules=[...unit.rules],picks=[],warnings=[];
 if(!unit.valid)warnings.push('Profil signalé non valide dans le catalogue.');
 function addWeapon(w,n){const count=w.count*n;const found=weapons.find(x=>x.name===w.name&&x.range===w.range&&x.attacks===w.attacks&&JSON.stringify(x.rules)===JSON.stringify(w.rules));if(found)found.count+=count;else weapons.push({...clone(w),count})}
 function addGain(g,n){if(g.weapon)addWeapon(g.weapon,n);else if(g.type==='ArmyBookItem'){items.push({...clone(g),count:g.count*n});for(const c of g.content){if(c.weapon)addWeapon(c.weapon,n*g.count);else if(c.type==='ArmyBookRule')rules.push(c.label)}}else if(g.type==='ArmyBookRule')rules.push(g.label);else warnings.push('Effet non reconnu : '+g.type+' — '+g.label)}
 const pending=[];
 for(const s of unit.sections){const chosen=selections[s.id]??{};const qsum=Object.values(chosen).reduce((a,b)=>a+Number(b),0);if(qsum>maxForSection(s,unit)){warnings.push('Limite dépassée : '+s.label);continue}
  for(const o of s.options){const qty=Number(chosen[o.id]??0);if(!qty)continue;
   if(!Number.isInteger(qty)||qty<1||qty>selectionLimit(s,unit,o)){warnings.push('Option invalide : '+o.label);continue}
   if(s.select?.type==='exactly'&&s.select.value>1&&qsum!==s.select.value)warnings.push('Sélection incomplète : '+s.label);
   const affected=s.affects?.type==='all'?unit.size:s.affects?.type==='exactly'?Number(s.affects.value??1)*qty:qty;
   pending.push({s,o,qty,affected});
  }
 }
 // Les remplacements ne deviennent applicables que lorsque la cible figure dans l'équipement.
 // Un autre choix peut fournir cette cible : on reporte alors le remplacement au passage suivant.
 const available=(w,t)=>[w.name,w.genericName,w.id,w.weaponId].filter(Boolean).some(n=>matchTarget(n,t));
 function removalPlan(s,affected){
  if(s.variant!=='replace')return new Map();if(!s.targets.length)return null;
  const plan=new Map();
  for(const t of s.targets){
   const pool=[...weapons,...items].filter(w=>available(w,t)&&w.count>(plan.get(w)??0));
   const total=pool.reduce((n,w)=>n+w.count-(plan.get(w)??0),0);
   let remove=s.affects?.type==='all'?total:affected;
   if(!remove||total<remove)return null;
   for(const w of pool){const n=Math.min(w.count-(plan.get(w)??0),remove);plan.set(w,(plan.get(w)??0)+n);remove-=n;if(!remove)break}
  }
  return plan;
 }
 let remaining=pending;
 for(let pass=0;remaining.length&&pass<=pending.length;pass++){
  const deferred=[];let applied=0;
  for(const {s,o,qty,affected} of remaining){const plan=removalPlan(s,affected);if(plan===null){deferred.push({s,o,qty,affected});continue}
   for(const [w,n] of plan)w.count-=n;
   const delta=o.cost*qty;cost+=delta;applied++;
   picks.push({sectionId:s.id,optionId:o.id,section:s.label,label:o.label,qty,affected,cost:delta});
   for(const g of o.gains)addGain(g,affected);
  }
  remaining=deferred;if(!applied)break;
 }
 for(const {s,o} of remaining)warnings.push('Équipement préalable indisponible : '+s.targets.join(' / ')+' ('+o.label+')');
 for(const key of Object.keys(selections))if(!unit.sections.some(s=>s.id===key))warnings.push('Groupe devenu indisponible : '+key);
 return {cost,size:unit.size,quality:unit.quality,defense:unit.defense,weapons:weapons.filter(w=>w.count>0),items:items.filter(i=>i.count>0),rules:[...new Set(rules.filter(Boolean))],picks,warnings};
}
const newArmy=(name='Nouvelle armée',budget=600)=>({id:uid(),name,budget,player:'',books:[],units:[],createdAt:new Date().toISOString()});
const addUnit=(army,book,unit)=>{if(!army.books.some(b=>b.id===book.id&&b.version===book.version))army.books.push(clone(book));const entry={id:uid(),bookId:book.id,bookVersion:book.version,unitId:unit.id,alias:'',selections:{}};army.units.push(entry);return entry};
const getUnit=(army,entry)=>{const book=army.books.find(b=>b.id===entry.bookId&&b.version===entry.bookVersion);return {book,unit:book?.units.find(u=>u.id===entry.unitId)}};
function summarize(army){const entries=army.units.map(entry=>{const {book,unit}=getUnit(army,entry);return {entry,book,unit,profile:unit?compile(unit,entry.selections):null}});return {entries,total:entries.reduce((s,x)=>s+(x.profile?.cost??0),0),models:entries.reduce((s,x)=>s+(x.profile?.size??0),0),warnings:entries.flatMap(x=>x.profile?.warnings??['Profil manquant'])}}
return {normalizeBook,compile,newArmy,addUnit,getUnit,summarize,changeSelection,candidateSelection,selectionLimit,availableQuantity,maxForSection,uid,clone,matchTarget,ruleName};
});
