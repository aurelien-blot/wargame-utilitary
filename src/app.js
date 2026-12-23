'use strict';
const F=window.Forge;
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const attr=esc;
const tr=s=>window.French.translate(s,state.translations);
const describe=s=>window.French.describe(s,state.translations);
function describedEffects(source,book){
 return window.French.links(source).map(({name,key})=>{const def=F.lookupRule(name,book,state.catalog.commonRules);const note=def?.description?describe(def.description):window.French.noteByKey(key);return note?tr(name)+' : '+note:null}).filter(Boolean);
}
const label=s=>`<span title="${attr(s)}">${esc(tr(s))}</span>`;
const bookKey=b=>b.id+'@'+b.version;
const budget=n=>Number.isFinite(Number(n))?Number(n):0;
let state={catalog:{books:[],commonRules:[]},armies:[],translations:{}},current=null,activeEntry=null,filter='',factionFilter='all',sortBy='name',onlyHeroes=false,validationExpanded=false,busy=false,importType='',saveTimer,modalMode='',translating=false,stopTranslation=false;
const api=window.desktop??{
 getState:()=>fetch('/api/state').then(r=>r.json()),
 saveState:p=>post('/api/state',p),
 saveCatalog:p=>post('/api/catalog',p),
 sync:()=>post('/api/sync',{}),
 onProgress:()=>{},
 pdf:async()=>{window.print();return false}
};
async function post(url,body){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const v=await r.json();if(!r.ok)throw Error(v.error??'Erreur de communication');return v}
const army=()=>state.armies.find(a=>a.id===current);
// Résolution du visuel dans le livre conservé ou dans son équivalent synchronisé.
// Aucune approximation par nom ni visuel d'une autre unité.
function visualsFor(unit,book){
 const latest=state.catalog.books.find(b=>bookKey(b)===bookKey(book))?.units.find(u=>u.id===unit.id);
 const v=unit.visuals?.thumbnail?unit.visuals:latest?.visuals??unit.visuals??{},images=[...new Set((Array.isArray(v.images)?v.images:[]).map(F.safeImageURL).filter(Boolean))];
 return {thumbnail:F.safeImageURL(v.thumbnail)??images[0]??null,images};
}
const miniatureSrc=url=>{const safe=F.safeImageURL(url);return safe?(window.desktop?safe:'/api/image?url='+encodeURIComponent(safe)):''};
function imageTag(url,name,cls='',lazy=true){
 const src=miniatureSrc(url);return src?`<img class="${attr(cls)}" data-miniature src="${attr(src)}" alt="${attr(name)}" ${lazy?'loading="lazy"':'loading="eager"'} decoding="async" referrerpolicy="no-referrer">`:'';
}
function miniatureHTML(unit,book,large=false){
 const v=visualsFor(unit,book);
 if(!v.thumbnail)return `<div class="miniature-placeholder ${large?'large':''}" title="Aucun visuel officiel associé à ce profil" aria-label="Aucun visuel officiel">—</div>`;
 return `<button type="button" class="miniature ${large?'large':''}" data-action="show-visuals" data-id="${attr(unit.id)}" data-book="${attr(bookKey(book))}" aria-label="Voir les visuels de ${attr(tr(unit.name))}">${imageTag(v.thumbnail,tr(unit.name))}<span class="miniature-unavailable" hidden>Visuel<br>indisponible</span>${v.images.length>1?`<span class="miniature-count">${v.images.length}</span>`:''}</button>`;
}
function gallery(unit,book){
 const v=visualsFor(unit,book),images=v.images.length?v.images:v.thumbnail?[v.thumbnail]:[];
 showModal(`<div class="panel-head"><div><h2>${esc(tr(unit.name))}</h2><p class="muted">${esc(tr(book.name))} · Visuels officiels du profil</p></div><button class="outline" data-action="close">Fermer</button></div><div class="miniature-gallery">${images.map((url,i)=>`<figure>${imageTag(url,tr(unit.name)+' — visuel '+(i+1),'gallery-img')}<span class="miniature-unavailable" hidden>Visuel indisponible</span></figure>`).join('')}</div><p class="muted">Source : Army Forge / One Page Rules. Les visuels illustrent le profil ; les variantes d’équipement peuvent différer de ta configuration.</p>`,'visuals');
}
function ruleChip(rule,book,extra=''){
 const def=F.lookupRule(rule,book,state.catalog.commonRules);
 return descriptionChip(tr(rule),def?.description,extra,book);
}
function descriptionChip(title,source,extra='',book=null){
 const quality=source&&window.French.quality(source,state.translations);
 const description=source?(quality!=='missing'?[describe(source),...describedEffects(source,book)].join('\n\n'):source):'Description non disponible dans le catalogue synchronisé.';
 const note=source?(quality==='missing'?'Nouvelle règle source : français à compléter.':quality==='local'?'Traduction locale · à relire':'Aide de jeu française · non officielle'):'Actualise le catalogue pour vérifier cette règle.';
 return `<button type="button" class="ability ${extra}" data-rule-title="${attr(title)}" data-rule-description="${attr(description)}" data-rule-note="${attr(note)}" aria-label="${attr(title+' : afficher la règle')}">${esc(title)}</button>`;
}
let tooltipTarget=null;
function hideAbility(){
 if(tooltipTarget)tooltipTarget.removeAttribute('aria-describedby');
 tooltipTarget=null;$('ability-tooltip').hidden=true;
}
function showAbility(target){
 if(!target)return;
 if(tooltipTarget!==target)hideAbility();
 const tip=$('ability-tooltip');tooltipTarget=target;
 $('ability-tooltip-title').textContent=target.dataset.ruleTitle;
 $('ability-tooltip-description').textContent=target.dataset.ruleDescription;
 $('ability-tooltip-note').textContent=target.dataset.ruleNote;
 tip.hidden=false;target.setAttribute('aria-describedby','ability-tooltip');
 positionAbility();
}
function positionAbility(){
 const target=tooltipTarget,tip=$('ability-tooltip');
 if(!target?.isConnected){hideAbility();return}
 const r=target.getBoundingClientRect(),t=tip.getBoundingClientRect(),pad=12;
 if(r.bottom<0||r.top>window.innerHeight||r.right<0||r.left>window.innerWidth){hideAbility();return}
 tip.style.left=Math.max(pad,Math.min(r.left,window.innerWidth-t.width-pad))+'px';
 const below=r.bottom+8,above=r.top-t.height-8;
 tip.style.top=Math.max(pad,below+t.height<=window.innerHeight-pad?below:(above>=pad?above:window.innerHeight-t.height-pad))+'px';
}
function gainRules(g){return [...(g.type==='ArmyBookRule'?[g.label??g.name]:[]),...(g.weapon?.rules??[]),...(g.content??[]).flatMap(gainRules)].filter(Boolean)}
function say(message){const toast=$('toast');toast.textContent=message;toast.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>toast.hidden=true,7000)}
function markSave(){clearTimeout(saveTimer);saveTimer=setTimeout(save,100)}
function save(){return api.saveState({armies:state.armies,translations:state.translations}).catch(e=>say('Échec de sauvegarde : '+e.message))}
function showModal(content,mode=''){modalMode=mode;$('dialog').innerHTML=content;$('modal').hidden=false}
function hideModal(){modalMode='';$('modal').hidden=true}
function modalFooter(primary,action){return `<div class="footer"><button class="outline" data-action="close">Annuler</button><button class="primary" data-action="${action}">${primary}</button></div>`}
function confirmDialog(title,body,action){showModal(`<h2>${esc(title)}</h2><p>${esc(body)}</p>${modalFooter('Confirmer',action)}`)}
function sourceText(){const c=state.catalog;return busy?'Téléchargement des armées…':c.books.length?`${c.books.filter(b=>b.units.length).length}/${c.expected??c.books.length} factions jouables · ${c.books.reduce((n,b)=>n+b.units.length,0)} profils · ${c.updatedAt?'MAJ '+new Date(c.updatedAt).toLocaleDateString('fr-CA'):'import local'}`:'Catalogue local vide'}
let languageCache=null;
function translationSummary(){
 const signature=state.armies.map(a=>a.books.map(bookKey).join(',')).join(';');
 if(languageCache?.catalog===state.catalog&&languageCache.translations===state.translations&&languageCache.signature===signature)return languageCache;
 const terms=window.French.collect(state.catalog,state.armies),descriptions=window.French.descriptions(state.catalog,state.armies),descSet=new Set(descriptions),labels=terms.filter(s=>!descSet.has(s)),missing=terms.filter(s=>!window.French.known(s,state.translations));
 return languageCache={catalog:state.catalog,translations:state.translations,signature,terms,descriptions,descSet,labels,missing,missingLabels:missing.filter(s=>!descSet.has(s)),missingDescriptions:missing.filter(s=>descSet.has(s))};
}
const translationTerms=()=>translationSummary().terms;
const translationMissing=()=>translationSummary().missing;
function translationDialog(){
 const {terms,missing,labels,descriptions,missingLabels,missingDescriptions}=translationSummary();
 showModal(`<h2>Catalogue en français</h2><div class="language-status"><div><strong>${labels.length-missingLabels.length} / ${labels.length}</strong><span>Figurines, armes, capacités et équipements</span></div><div><strong>${descriptions.length-missingDescriptions.length} / ${descriptions.length}</strong><span>Descriptions des capacités et sorts</span></div></div><p>Les libellés du lexique révisé sont prioritaires sur les anciennes traductions automatiques. Les capacités et les sorts du catalogue de référence disposent d’aides de jeu françaises intégrées, même hors connexion. Les textes modifiés ou nouveaux sont détectés et signalés.</p><p class="muted">Le traducteur de Chrome ou Edge est facultatif et réservé aux entrées nouvelles. Les aides intégrées restent prioritaires ; les corrections personnelles sont conservées.</p><div class="row"><button class="primary" data-action="translate-all" ${!missing.length||translating?'disabled':''}>Traduire ${missing.length} textes restants</button><button class="outline" data-action="retranslate-descriptions" ${!missingDescriptions.length||translating?'disabled':''}>Traduire les nouvelles descriptions</button><button class="ghost" data-action="export-translations">Exporter le lexique</button></div><p id="translation-progress" role="status">${translating?'Traduction en cours…':''}</p><hr><h3>Corriger une traduction</h3><div class="field"><label for="translation-key">Original</label><input id="translation-key" list="translation-suggestions" placeholder="Nom, option ou règle"></div><datalist id="translation-suggestions">${[...missing,...terms.filter(x=>!missing.includes(x))].slice(0,1000).map(s=>`<option value="${attr(s)}"></option>`).join('')}</datalist><div class="field"><label for="translation-value">Français</label><textarea id="translation-value" placeholder="Ta traduction prioritaire"></textarea></div><div class="footer"><button class="outline" data-action="close">Fermer</button>${translating?'<button class="outline" data-action="stop-translation">Arrêter</button>':''}<button class="primary" data-action="save-translation">Enregistrer</button></div>`,'translations');
}
async function translateAll(refreshDescriptions=false){
 if(translating)return;
 if(!globalThis.Translator){say('Le traducteur local est indisponible. Ouvre cette application dans Chrome ou Edge récent.');return}
 translating=true;stopTranslation=false;let translator,done=0,failed=0;
 const summary=translationSummary(),missing=refreshDescriptions?summary.descriptions.filter(s=>['local','missing'].includes(window.French.quality(s,state.translations))):summary.missing,progress=s=>{const p=$('translation-progress');if(p)p.textContent=s;$('source').textContent=s};
 try{
  // create() must follow the user click; the runtime requests the language model if needed.
  translator=await globalThis.Translator.create({sourceLanguage:'en',targetLanguage:'fr',monitor(m){m.addEventListener('downloadprogress',e=>progress('Téléchargement du modèle français : '+Math.round(e.loaded*100)+' %'))}});
  translationDialog();
  for(const original of missing){
   if(stopTranslation)break;
   if(!refreshDescriptions&&window.French.known(original,state.translations)){done++;continue}
   try{let result=(await translator.translate(original)).trim();if(summary.descSet.has(original)){result=window.French.contextualDescription(result);if(!window.French.validateDescription(original,result))throw Error('Valeurs numériques modifiées')}if(result)state.translations=Object.assign(Object.create(null),state.translations,{[original]:result});else failed++}catch{failed++}
   done++;if(done%25===0){await save();progress(`Traduction : ${done}/${missing.length} · ${failed} échec(s)`)}
  }
  await save();say(`Traduction : ${done-failed} textes traités. ${translationMissing().length} restent à traduire.`);
 }catch(e){say('Traducteur local non disponible : '+e.message)}
 finally{translator?.destroy?.();translating=false;render();if(modalMode==='translations')translationDialog()}
}
function renderSidebar(){
 $('source').textContent=sourceText();
 document.querySelector('[data-action="sync"]').disabled=busy; const lang=document.querySelector('[data-action="translations"]'); if(lang){const remaining=translationMissing().length;lang.textContent=remaining?'✎ Français : '+remaining+' à traduire':'✎ Catalogue en français';}
 $('lists').innerHTML=state.armies.length?state.armies.map(a=>{const s=F.summarize(a);return `<button class="litem ${a.id===current?'active':''}" data-action="select-army" data-id="${attr(a.id)}"><span>${esc(a.name)}</span><small>${esc(a.player? a.player+' · ':'')}${s.total} / ${a.budget} pts · ${s.models} fig.</small></button>`}).join(''):'<p class="muted">Aucune armée enregistrée.</p>';
}
function stats(u){return `<b>${u.size} fig.</b><b>Q ${u.quality}+</b><b>D ${(u.defenseValues??[u.defense]).map(d=>d+"+").join("/")}</b>${u.toughness!=null?`<b>R ${(u.toughnessValues??[u.toughness]).join("/")}</b>`:''}`}
function render({resetScroll=false}={}){
 const positions=resetScroll?{}:Object.fromEntries(['recruits','army-units','editor-scroll'].map(id=>[id,$(id)?.scrollTop??0]));
 hideAbility();renderSidebar();const a=army();const main=$('main');main.className='main';
 if(!a){main.innerHTML=`<div class="intro empty"><div class="crest">⚔</div><h2>Compose ta première armée</h2><p>Choisis tes factions, recrute des figurines, équipe-les et imprime ta feuille de bataille.</p>${!state.catalog.books.length?'<p>Commence par télécharger les livres d’armée officiels ou importe un livre JSON. Les données resteront sur ce PC.</p><button class="primary" data-action="sync">Télécharger les armées officielles</button> ':''}<button class="${state.catalog.books.length?'primary':'outline'}" data-action="new">＋ Créer une armée</button></div>`;return}
 const s=F.summarize(a),over=s.total>a.budget,n=a.budget>0?Math.min(100,s.total/a.budget*100):0;
 const editor=s.entries.find(x=>x.entry.id===activeEntry),catalogAlerts=a.books.flatMap(b=>(b.alerts??[]).map(alert=>b.name+' : '+alert));
 const validation=s.validation,issueText=i=>i.unitName?i.message.replace(i.unitName,tr(i.unitName)):i.message;
 main.innerHTML=`<div class="hero-line"><div><input aria-label="Nom de l’armée" class="title-input" id="army-name" value="${attr(a.name)}" maxlength="100"><div class="row"><div class="field"><label for="player">Joueur</label><input id="player" class="player" placeholder="Prénom" value="${attr(a.player)}"></div><div class="field"><label for="budget">Budget</label><input type="number" id="budget" min="1" max="100000" value="${a.budget}"> pts</div></div></div><div class="points"><div class="points-main ${over?'over':''}">${s.total} <small>/ ${a.budget} pts</small></div><div class="progress ${over?'over':''}"><span style="width:${n}%"></span></div><div class="muted">${over?`Dépassement de ${s.total-a.budget} pts`:`${a.budget-s.total} pts disponibles`} · ${s.models} figurine${s.models===1?'':'s'}</div></div></div>
 <div class="toolbar"><div class="row"><button class="outline" data-action="factions">＋ Factions (${a.books.length})</button><button class="ghost" data-action="duplicate-army">Dupliquer</button><button class="ghost" data-action="export-army">Exporter</button></div><div class="row"><button class="primary print-button" data-action="print">▤ Imprimer / PDF</button><button class="danger small" data-action="delete-army">Supprimer</button></div></div>
 <section class="validation ${validation.valid?'valid':'invalid'}"><div class="validation-head"><strong>${validation.valid?(s.entries.length?'✓ Aucune infraction détectée':'Prêt à composer'):'⚠ Armée non conforme'}</strong><span class="muted">Organisation v${F.FORCE_ORG.version}</span></div><div class="limits"><span>Héros <b>${validation.heroes}/${validation.limits.heroes}</b></span><span>Exemplaires identiques <b>max. ${validation.limits.copies}</b></span><span>Coût par unité <b>max. ${validation.limits.unitPoints} pts</b></span>${validation.limits.units!=null?`<span>Unités <b>${s.entries.length}/${validation.limits.units}</b></span>`:''}${validation.limits.tough!=null?`<span>Résistance totale <b>${validation.totalTough}/${validation.limits.tough}</b></span>`:''}</div><details class="validation-settings" ${validationExpanded?'open':''}><summary>Paramètres de composition</summary><div class="row"><label class="check-label"><input id="force-org" type="checkbox" ${validation.enabled?'checked':''}> Appliquer l’organisation des forces</label><label class="check-label"><input id="monsters" type="checkbox" ${validation.monsters?'checked':''}> Monstres et véhicules autorisés</label></div></details>${validation.issues.length?`<ul class="violations">${validation.issues.map(i=>`<li>${esc(issueText(i))}</li>`).join('')}</ul>`:''}</section>
 ${catalogAlerts.length?`<div class="alert">${catalogAlerts.length} anomalie(s) dans les livres sélectionnés. <button class="outline small" data-action="catalog-alerts">Voir les détails</button></div>`:''}
 <div class="columns">
 <section class="panel recruit-panel"><div class="panel-head"><div><h2>Recruter</h2><span id="recruit-count" class="muted"></span></div><button class="icon-button" data-action="factions" title="Choisir les factions" aria-label="Choisir les factions">＋</button></div>
 <div class="recruit-tools"><input id="search" class="search" type="search" aria-label="Rechercher une unité" placeholder="Rechercher une unité…" value="${attr(filter)}">
 <div class="filter-row"><select id="faction-filter" aria-label="Filtrer par faction"><option value="all">Toutes les factions</option>${a.books.map(b=>`<option value="${attr(bookKey(b))}" ${factionFilter===bookKey(b)?'selected':''}>${esc(tr(b.name))}</option>`).join('')}</select><select id="recruit-sort" aria-label="Trier les unités"><option value="name" ${sortBy==='name'?'selected':''}>Nom A–Z</option><option value="cost" ${sortBy==='cost'?'selected':''}>Points croissants</option><option value="cost-desc" ${sortBy==='cost-desc'?'selected':''}>Points décroissants</option></select></div>
 <label class="check-label hero-filter"><input type="checkbox" id="only-heroes" ${onlyHeroes?'checked':''}> Héros uniquement</label></div><div id="recruits" class="unit-list"></div></section>
 <section class="panel army-panel"><div class="panel-head"><div><h2>Ma troupe</h2><span class="muted">${s.entries.length} unité${s.entries.length===1?'':'s'} · ${s.models} figurine${s.models===1?'':'s'}</span></div><span class="army-total">${s.total} pts</span></div><div id="army-units" class="army-units">${s.entries.length?s.entries.map(x=>entryHTML(x)).join(''):'<div class="empty"><h3>Ta troupe est vide</h3><p>Ajoute une unité avec le bouton + du catalogue.</p></div>'}</div></section>
 <section class="panel equipment-panel"><div class="panel-head"><h2>Équiper</h2>${editor?.unit?'<button class="icon-button" data-action="close-editor" aria-label="Fermer les options" title="Fermer">×</button>':''}</div><div id="editor-scroll">${editor?.unit?editorHTML(editor):'<div class="empty"><h3>Choisis une unité</h3><p>Sélectionne une figurine de ta troupe pour personnaliser son équipement, ses armes et ses montures.</p></div>'}</div></section>
 </div>`;
 renderRecruits();
 for(const [id,top] of Object.entries(positions))if($(id))$(id).scrollTop=top;
}
function renderRecruits(){
 const a=army();if(!a||!$('recruits'))return;
 hideAbility();
 const fold=s=>String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
 const q=fold(filter.trim()),books=a.books.filter(b=>factionFilter==='all'||bookKey(b)===factionFilter);
 const options=books.flatMap(b=>b.units.map(u=>({b,u}))).filter(({b,u})=>(!onlyHeroes||F.hasRule(u.rules,'Hero')||F.hasRule(u.rules,'Unique Hero'))&&(!q||[u.name,tr(u.name),b.name,tr(b.name),...u.rules,...u.rules.map(tr)].some(v=>fold(v).includes(q)))).sort((a,b)=>sortBy==='cost'?a.u.base-b.u.base:sortBy==='cost-desc'?b.u.base-a.u.base:tr(a.u.name).localeCompare(tr(b.u.name),'fr'));
 $('recruit-count').textContent=options.length+' profils';
 $('recruits').innerHTML=options.length?options.map(({b,u})=>`<div class="recruit">${miniatureHTML(u,b)}<div class="text"><span class="name">${label(u.name)}</span><div class="stats">${stats(u)} <span>${esc(tr(b.name))}</span></div><div class="mini-abilities">${u.rules.map(r=>ruleChip(r,b,'tiny')).join('')}</div>${!u.valid?'<span class="muted">Profil à vérifier</span>':''}</div><span class="cost">${u.base} pts</span><button class="plus" data-action="recruit" data-book="${attr(bookKey(b))}" data-id="${attr(u.id)}" aria-label="Ajouter ${attr(tr(u.name))}" title="Ajouter à ma troupe">＋</button></div>`).join(''):`<div class="empty"><p>${a.books.length?'Aucune unité ne correspond.':'Choisis au moins une faction.'}</p>${!a.books.length?'<button class="primary" data-action="factions">Choisir mes factions</button>':''}</div>`
}
function entryHTML(x){
 const {entry,book,unit,profile}=x;if(!unit)return '<div class="alert">Profil manquant.</div>';
 let name=entry.alias||tr(unit.name);
 return `<div class="entry ${entry.id===activeEntry?'selected':''}" data-action="edit-unit" data-id="${attr(entry.id)}" role="button" tabindex="0">${miniatureHTML(unit,book)}<div class="text"><span class="name" title="${attr(unit.name)}">${esc(name)}</span><div class="stats">${stats(profile)} · ${esc(tr(book.name))}</div>${profile.picks.length?`<div class="muted">${profile.picks.length} option(s)</div>`:''}</div><div class="entry-action"><span class="cost">${profile.cost} pts</span><button data-action="copy-unit" data-id="${attr(entry.id)}" title="Dupliquer cette unité" aria-label="Dupliquer ${attr(name)}">＋1</button></div></div>`
}
const weaponText=(w,book)=>`${w.count>1?w.count+' × ':''}${esc(tr(w.name))} · ${w.range&&Number(w.range)!==0?esc(w.range)+'″ · ':''}A${esc(w.attacks)}${w.rules.length?' · '+w.rules.map(r=>ruleChip(r,book,'tiny')).join(' '):''}`;
function editorHTML(x){
 const {entry,unit,book,profile}=x;
 return `<div class="editor" id="editor"><div class="panel-head editor-heading"><div class="editor-identity">${miniatureHTML(unit,book,true)}<div><div class="editor-title">${label(unit.name)}</div><span class="muted">${esc(tr(book.name))} · ${esc(book.version)}</span></div></div><span class="cost">${profile.cost} pts</span></div><div class="field"><label for="alias">Surnom</label><input id="alias" value="${attr(entry.alias)}" placeholder="Nom de ma figurine"></div>
 <div class="profile"><div class="stats">${stats(profile)}</div>${profile.weapons.map(w=>`<div class="weapon">${weaponText(w,book)}</div>`).join('')}<div class="chips">${profile.rules.map(r=>ruleChip(r,book)).join('')}</div>${profile.items.map(i=>`<div class="weapon">${i.count>1?i.count+' × ':''}${label(i.label)} <span class="mini-abilities">${[...new Set(gainRules(i))].map(r=>ruleChip(r,book,'tiny')).join('')}</span></div>`).join('')}</div>
 ${F.hasRule(profile.rules,'Caster')&&book.spells?.length?`<details class="spellbook" open><summary>Grimoire · sorts de la faction</summary><div class="mini-abilities">${book.spells.map(sp=>descriptionChip(tr(sp.name)+(sp.threshold!=null?' ('+sp.threshold+')':''),sp.effect,'',book)).join('')}</div></details>`:''}
 ${profile.warnings.map(w=>`<div class="alert">${esc(w)}</div>`).join('')}
 <h3>Équipement et options</h3>${unit.sections.length?unit.sections.map(s=>sectionHTML(s,unit,entry,book)).join(''):'<p class="muted">Aucune option supplémentaire pour cette unité.</p>'}
 <div class="toolbar" style="margin-top:16px"><button class="outline" data-action="reset-unit">Réinitialiser</button><button class="danger" data-action="remove-unit" data-id="${attr(entry.id)}">Retirer l’unité</button></div></div>`
}
function sectionHTML(s,u,e,book){
 const selected=e.selections[s.id]??{};
 return `<div class="section"><h4 title="${attr(s.label)}">${esc(tr(s.label))}</h4>${s.select?.type==='exactly'&&s.select.value>1?`<div class="muted">Sélectionner ${s.select.value} options si utilisée.</div>`:''}${!s.supported?'<div class="alert">Type de choix non interprété : les options restent visibles mais ne sont pas sélectionnables.</div>':''}${s.options.map(o=>{const max=F.availableQuantity(s,u,o,e.selections),q=selected[o.id]??0,disabled=max===0,why=disabled&&s.variant==='replace'&&o.cost!==null&&s.supported?`Nécessite : ${s.targets.map(tr).join(' / ')}`:'';return `<div class="option ${q?'chosen':''} ${disabled?'unavailable':''}"><input id="opt-${attr(s.id)}-${attr(o.id)}" aria-label="${attr(tr(o.label))}" data-section="${attr(s.id)}" data-option="${attr(o.id)}" ${max>1?`type="number" min="0" max="${max}" value="${q}"`:`type="checkbox" ${q?'checked':''}`} ${disabled?'disabled':''}><div class="option-name"><label for="opt-${attr(s.id)}-${attr(o.id)}" title="${attr(o.label)}">${esc(tr(o.label))}${why?`<small class="muted"> — ${esc(why)}</small>`:''}</label><div class="mini-abilities">${[...new Set(o.gains.flatMap(gainRules))].map(r=>ruleChip(r,book,'tiny')).join('')}</div></div><strong class="${o.cost===null?'unpriced':''}">${o.cost===null?'Prix inconnu':(o.cost>=0?'+':'')+o.cost+' pts'}</strong></div>`}).join('')}</div>`
}
function factionModal(){
 const a=army(),choices=[...a.books,...state.catalog.books.filter(b=>!a.books.some(old=>bookKey(old)===bookKey(b)))].sort((x,y)=>tr(x.name).localeCompare(tr(y.name)));
 const existing=new Set(a.books.map(bookKey));
 if(!choices.length){showModal(`<h2>Choisir tes factions</h2><p>Le catalogue est vide. Télécharge les livres officiels, ou importe un fichier JSON.</p><div class="footer"><button class="outline" data-action="close">Fermer</button><button class="primary" data-action="sync">Télécharger</button></div>`);return}
 showModal(`<h2>Choisir tes factions</h2><p class="muted">Tu peux combiner plusieurs armées. Une faction utilisée ne peut pas être retirée tant que ses unités sont dans la liste.</p><input id="faction-search" class="search" type="search" placeholder="Rechercher une faction…" aria-label="Rechercher une faction"><div class="faction-grid">${choices.map(b=>`<label data-search="${attr((b.name+' '+tr(b.name)).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase())}"><input type="checkbox" data-book-choice="${attr(bookKey(b))}" ${existing.has(bookKey(b))?'checked':''} ${(!b.units.length&&!existing.has(bookKey(b)))||a.units.some(u=>u.bookId===b.id&&u.bookVersion===b.version)?'disabled':''}><div><strong title="${attr(b.name)}">${esc(tr(b.name))}</strong><small>${b.units.length?`${b.units.length} profils · ${esc(b.version)}`:'Pas encore de profils dans Army Forge'}</small></div></label>`).join('')}</div>${modalFooter('Valider mes factions','save-factions')}`,'factions');
}
function download(name,obj){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});const href=URL.createObjectURL(blob);const link=document.createElement('a');link.href=href;link.download=name.replace(/[<>:"/\\|?*]/g,'_')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(href),1000)}
function makePrint(a,format,withImages=false,withRules=true){
 const s=F.summarize(a),entries=s.entries.filter(x=>x.unit),compact=format==='compact',usedRules=new Map(),groups=new Map();
 const baseName=r=>String(r).replace(/\s*\([^)]*\)\s*$/,'').trim();
 const lookupRule=(r,b)=>F.lookupRule(r,b,state.catalog.commonRules);
 for(const x of entries){
  const {book,unit,entry,profile}=x;
  const key=JSON.stringify([book.id,book.version,unit.id,entry.alias,profile.cost,profile.picks.map(p=>[p.sectionId,p.optionId,p.qty]).sort()]);
  if(!groups.has(key))groups.set(key,{...x,count:0});groups.get(key).count++;
  for(const r of [...profile.rules,...profile.weapons.flatMap(w=>w.rules),...profile.items.flatMap(gainRules)]){
   const def=lookupRule(r,book),key=(def?.name??baseName(r))+'|'+(def?.description??'');if(!usedRules.has(key))usedRules.set(key,{r:baseName(r),def,book});
  }
 }
 const cards=[...groups.values()];
 const definitions=[...usedRules.values()].sort((x,y)=>tr(x.r).localeCompare(tr(y.r),'fr'));
 const header=`<header class="battle-header"><div><div class="battle-kicker">AGE OF FANTASY · SKIRMISH</div><h1>${esc(a.name)}</h1><div class="battle-factions">${a.books.map(b=>esc(tr(b.name))+' · v'+esc(b.version)).join(' / ')}</div><div class="battle-meta">${entries.length} unité${entries.length===1?'':'s'} · ${s.models} figurine${s.models===1?'':'s'}${a.player?' · Joueur : '+esc(a.player):''}</div></div><div class="battle-total"><strong>${s.total} PTS</strong><span>Format prévu : ${a.budget} pts</span></div></header>`;
 const warnings=s.validation.issues.length?`<aside class="battle-warning"><strong>À VÉRIFIER · LISTE NON CONFORME</strong><ul>${s.validation.issues.map(i=>`<li>${esc(i.unitName?i.message.replace(i.unitName,tr(i.unitName)):i.message)}</li>`).join('')}</ul></aside>`:`<aside class="battle-ok">${s.validation.enabled?'Organisation v'+F.FORCE_ORG.version+' : aucune infraction détectée':'Organisation des forces désactivée'}${s.validation.monsters?' · Monstres autorisés':''}</aside>`;
 const stat=(name,value)=>`<div><span>${name}</span><strong>${value}</strong></div>`;
 const wounds=(profile,count)=>{
  const tough=profile.toughness??F.toughness(profile.rules),rows=[];
  // Une ligne par figurine, y compris lorsque plusieurs unités identiques sont regroupées.
  for(let n=0;n<count;n++)for(let m=0;m<profile.size;m++){
   const label=count>1&&profile.size>1?`${n+1}.${m+1}`:count*profile.size>1?String(n*profile.size+m+1):'';
   rows.push(`<div class="wound-row">${label?`<span>${label}</span>`:''}<div class="wound-cells">${Array.from({length:profile.modelStats?.[m]?.toughness??tough},()=>'<i class="wound-box"></i>').join('')}</div></div>`)
  }return `<div class="wound-label">BLESSURES · ${(profile.toughnessValues??[tough]).join("/")} / figurine</div>${rows.join('')}`
 };
 function weaponTable(profile){return `<table class="battle-weapons"><thead><tr><th>ARME</th><th>PORTÉE</th><th>ATT.</th><th>PA</th><th>RÈGLE</th></tr></thead><tbody>${profile.weapons.map(w=>{
  const ap=w.rules.find(r=>/^AP\(/i.test(r)),others=w.rules.filter(r=>!/^AP\(/i.test(r));return `<tr><td>${w.count>1?w.count+' × ':''}${esc(tr(w.name))}</td><td>${w.range&&Number(w.range)!==0?esc(String(w.range).replace(/["”]$/,'')+'"'):'—'}</td><td>A${esc(w.attacks)}</td><td>${ap?esc(ap.match(/\((.*?)\)/)?.[1]??'—'):'—'}</td><td>${others.map(r=>esc(tr(r))).join(', ')||'—'}</td></tr>`
 }).join('')}</tbody></table>`}
 const cardsHtml=`<div class="battle-cards ${compact?'battle-compact':'battle-detailed'}">${cards.map(({entry,unit,book,profile,count})=>{
  const rules=profile.rules.filter(r=>F.baseRule(r)!=='tough');const name=entry.alias||tr(unit.name);
  return `<article class="battle-card"><div class="battle-card-top"><div class="battle-identity">${withImages&&visualsFor(unit,book).thumbnail?imageTag(visualsFor(unit,book).thumbnail,tr(unit.name),'battle-miniature',false):''}<div><h3>${count>1?count+' × ':''}${esc(name)}</h3><small>${esc(tr(book.name))} · ${profile.size} fig./unité</small></div></div><div class="battle-price"><strong>${profile.cost} pts${count>1?'/u.':''}</strong>${count>1?`<small>${profile.cost*count} pts total</small>`:''}</div></div><div class="battle-stats">${stat('QUALITÉ',profile.quality+'+')}${stat('DÉFENSE',(profile.defenseValues??[profile.defense]).map(n=>n+'+').join('/'))}${stat('RÉSISTANCE',(profile.toughnessValues??[profile.toughness]).join('/'))}</div><div class="battle-rules">${rules.map(r=>esc(tr(r))).join(' · ')||'Aucune règle spéciale'}</div>${weaponTable(profile)}${profile.items.length?`<p class="battle-equipment"><b>Équipement :</b> ${profile.items.map(i=>esc(tr(i.name))).join(' · ')}</p>`:''}${!compact&&profile.picks.length?`<p class="battle-equipment"><b>Options :</b> ${profile.picks.map(p=>esc(tr(p.label))+' ('+p.cost+' pts)').join(' · ')}</p>`:''}${wounds(profile,count)}${!compact?`<div class="battle-turns">${Array.from({length:count},(_,i)=>`<div>${count>1?'Unité '+(i+1)+' · ':''} Tours ${[1,2,3,4].map(n=>`${n}<i class="wound-box"></i>`).join(' ')} · Ébranlée <i class="wound-box"></i> · Fatiguée <i class="wound-box"></i></div>`).join('')}</div>`:''}</article>`
 }).join('')}</div>`;
 const rosterHtml=`<table class="battle-roster"><colgroup><col style="width:22%"><col style="width:11%"><col style="width:28%"><col style="width:23%"><col style="width:16%"></colgroup><thead><tr><th>UNITÉ / POINTS</th><th>Q / D / R</th><th>ARMES · PORTÉE / ATTAQUES</th><th>CAPACITÉS / ÉQUIPEMENT</th><th>BLESSURES</th></tr></thead><tbody>${cards.map(({entry,unit,book,profile,count})=>{
  const name=entry.alias||tr(unit.name),rules=profile.rules.filter(r=>F.baseRule(r)!=='tough').map(tr),items=profile.items.map(i=>(i.count>1?i.count+' × ':'')+tr(i.name)),picks=profile.picks.map(p=>(p.qty>1?p.qty+' × ':'')+tr(p.label));
  return `<tr class="battle-roster-row"><td><div class="battle-identity">${withImages&&visualsFor(unit,book).thumbnail?imageTag(visualsFor(unit,book).thumbnail,tr(unit.name),'battle-miniature',false):''}<div><b>${count>1?count+' × ':''}${esc(name)}</b><small>${profile.size} fig./u. · ${count>1?profile.cost+' × '+count+' = ':''}${profile.cost*count} pts</small>${a.books.length>1?`<small>${esc(tr(book.name))}</small>`:''}</div></div></td><td class="battle-roster-stats">${profile.quality}+ / ${(profile.defenseValues??[profile.defense]).map(n=>n+'+').join('/')} / ${(profile.toughnessValues??[profile.toughness]).join('/')}</td><td>${profile.weapons.map(w=>`<div class="roster-weapon"><b>${w.count>1?w.count+' × ':''}${esc(tr(w.name))}</b> · ${w.range&&Number(w.range)!==0?esc(String(w.range).replace(/["”]$/,'')+'″'):'mêlée'} · A${esc(w.attacks)}${w.rules.length?` · ${esc(w.rules.map(tr).join(', '))}`:''}</div>`).join('')}</td><td>${esc(rules.join(' · '))}${items.length?`<div class="roster-items">${esc(items.join(' · '))}</div>`:''}${picks.length?`<div class="roster-items">${esc(picks.join(' · '))}</div>`:''}</td><td>${wounds(profile,count)}</td></tr>`
 }).join('')}</tbody></table>`;
 const printTerms=[...a.books.map(b=>b.name),...entries.flatMap(x=>[x.unit.name,...x.profile.rules,...x.profile.weapons.flatMap(w=>[w.name,...w.rules]),...x.profile.items.map(i=>i.name),...(!compact?x.profile.picks.map(p=>p.label):[])])];const frenchMissing=[...new Set([...printTerms,...definitions.flatMap(x=>[x.r,x.def?.description].filter(Boolean))])].filter(t=>!window.French.known(t,state.translations)).length;const frenchNotice=frenchMissing?`<div class="battle-translation-note">${frenchMissing} terme(s) ou règle(s) restent à traduire dans le catalogue français.</div>`:"";const glossary=definitions.length?`<section class="battle-glossary"><h2>RÈGLES SPÉCIALES</h2><div class="battle-defs">${definitions.map(({r,def,book})=>`<div class="battle-def"><b>${esc(tr(r))}</b><p>${def?.description?esc([describe(def.description),...describedEffects(def.description,book)].join(" · ")):'Description non disponible dans le catalogue.'}${def?.description&&!window.French.known(def.description,state.translations)?' <em>[Traduction à compléter]</em>':''}</p></div>`).join('')}</div></section>`:'';
 const casterBooks=[...new Set(entries.filter(x=>F.hasRule(x.profile.rules,'Caster')).map(x=>x.book))];
 const spells=casterBooks.flatMap(b=>(b.spells??[]).map(sp=>({b,sp})));
 const spellHtml=spells.length?`<section class="battle-glossary"><h2>SORTS</h2><div class="battle-defs">${spells.map(({b,sp})=>`<div class="battle-def"><b>${esc(tr(sp.name))} ${sp.threshold!=null?'('+esc(sp.threshold)+')':''}</b><p>${esc([describe(sp.effect),...describedEffects(sp.effect,b)].join(" · "))}</p></div>`).join('')}</div></section>`:'';
 $('print-area').innerHTML=`<div class="print-sheet battle-sheet ${compact?'battle-sheet-compact':''}">${header}${warnings}${frenchNotice}${compact?rosterHtml:cardsHtml}${withRules?glossary+spellHtml:''}<footer class="battle-foot">Wargame Utilitary · Aide de jeu française non officielle · Source des données : Army Forge · Une case par blessure subie${withImages?' · Visuels : One Page Rules':''}</footer></div>`;
}
async function sync(){
 if(busy)return;hideModal();busy=true;renderSidebar();say('Téléchargement du catalogue officiel en cours…');
 try{state.catalog=await api.sync();for(const a of state.armies)for(const b of a.books){const latest=state.catalog.books.find(x=>bookKey(x)===bookKey(b));if(latest){b.spells=F.clone(latest.spells??[]);b.rules=F.clone(latest.rules??[]);for(const u of b.units){const match=latest.units.find(x=>x.id===u.id);if(match)u.visuals=F.clone(match.visuals)}}}await save();say(`${state.catalog.books.length} livres téléchargés.`);render();if(army()&&!army().books.length)factionModal()}catch(e){say('Synchronisation impossible. Le catalogue local est conservé.');showModal(`<h2>Téléchargement impossible</h2><p>${esc(e.message)}</p><p>Tu peux réessayer quand Internet est disponible, ou importer un livre JSON.</p><div class="footer"><button class="outline" data-action="close">Fermer</button><button class="primary" data-action="import-catalog">Importer un livre</button></div>`)}finally{busy=false;renderSidebar()}
}
async function preparePrintImages(){
 const images=[...$('print-area').querySelectorAll('img[data-miniature]')];if(!images.length)return;
 let timer;
 const loading=Promise.allSettled(images.map(i=>i.decode?.()??Promise.resolve()));
 await Promise.race([loading,new Promise(resolve=>{timer=setTimeout(resolve,8000)})]);clearTimeout(timer);
 let missing=0;for(const i of images)if(!i.complete||!i.naturalWidth){i.hidden=true;missing++}
 if(missing)say(`${missing} visuel(s) indisponible(s) : le PDF reste imprimable sans ces images.`);
}
document.addEventListener('pointerover',event=>{const target=event.target.closest?.('.ability');if(target&&!target.contains(event.relatedTarget))showAbility(target)});
document.addEventListener('pointerout',event=>{const target=event.target.closest?.('.ability');if(target&&target===tooltipTarget&&!target.contains(event.relatedTarget))hideAbility()});
document.addEventListener('focusin',event=>{const target=event.target.closest?.('.ability');if(target)showAbility(target)});
document.addEventListener('focusout',event=>{if(tooltipTarget&&event.target===tooltipTarget)hideAbility()});
document.addEventListener('scroll',()=>{if(tooltipTarget)positionAbility()},true);
document.addEventListener('error',event=>{
 const img=event.target;if(!img.matches?.('img[data-miniature]'))return;
 img.hidden=true;const fallback=img.parentElement?.querySelector('.miniature-unavailable');if(fallback)fallback.hidden=false;
},true);
window.addEventListener?.('resize',()=>{if(tooltipTarget)positionAbility()});
document.addEventListener('click',async event=>{
 const ability=event.target.closest('.ability');if(ability){event.stopPropagation();showAbility(ability);return}
 hideAbility();const el=event.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,a=army(),id=el.dataset.id;
 try{
 switch(action){
 case 'sync':await sync();break;
 case 'new':showModal(`<h2>Nouvelle armée</h2><div class="field"><label for="new-name">Nom</label><input id="new-name" value="Nouvelle armée"></div><div class="field"><label for="new-player">Joueur</label><input id="new-player" placeholder="Prénom"></div><div class="field"><label for="new-budget">Budget</label><select class="select" id="new-budget"><option selected>300</option><option>600</option><option>450</option><option>750</option><option>1000</option></select> pts</div>${modalFooter('Créer','create-army')}`);$('new-name').focus();$('new-name').select();break;
 case 'create-army':{const b=F.newArmy($('new-name').value.trim()||'Nouvelle armée',Number($('new-budget').value));b.player=$('new-player').value.trim();state.armies.push(b);current=b.id;activeEntry=null;filter='';factionFilter='all';hideModal();render();markSave();factionModal();break}
 case 'select-army':current=id;activeEntry=null;filter='';factionFilter='all';onlyHeroes=false;render({resetScroll:true});break;
 case 'factions':factionModal();break;
 case 'catalog-alerts':showModal('<h2>Vérification des livres</h2>'+a.books.flatMap(b=>(b.alerts??[]).map(w=>'<p class="alert">'+esc(b.name+' : '+w)+'</p>')).join('')+'<div class="footer"><button class="outline" data-action="close">Fermer</button></div>');break;
 case 'save-factions':{const keys=[...document.querySelectorAll('[data-book-choice]:checked')].map(x=>x.dataset.bookChoice);const sources=[...a.books,...state.catalog.books];a.books=keys.map(k=>F.clone(sources.find(b=>bookKey(b)===k))).filter(Boolean);factionFilter='all';hideModal();render();markSave();break}
 case 'filter-faction':factionFilter=id;render();break;
 case 'close-editor':activeEntry=null;render();break;
 case 'recruit':{const b=a.books.find(b=>bookKey(b)===el.dataset.book),u=b.units.find(u=>u.id===id);const e=F.addUnit(a,b,u);activeEntry=e.id;render();$('editor-scroll').scrollTop=0;markSave();say(tr(u.name)+' : unité ajoutée.');break}
 case 'show-visuals':{const book=a?.books.find(b=>bookKey(b)===el.dataset.book)??state.catalog.books.find(b=>bookKey(b)===el.dataset.book);const u=book?.units.find(u=>u.id===id);if(u)gallery(u,book);break}
 case 'edit-unit':activeEntry=id;render();$('editor-scroll').scrollTop=0;if(window.innerWidth<1180)$('editor-scroll').closest('.equipment-panel').scrollIntoView({block:'nearest',behavior:'smooth'});break;
 case 'copy-unit':{const copy=F.clone(a.units.find(u=>u.id===id));copy.id=F.uid();a.units.push(copy);activeEntry=copy.id;render();markSave();break}
 case 'reset-unit':{a.units.find(u=>u.id===activeEntry).selections={};render();markSave();break}
 case 'remove-unit':a.units=a.units.filter(u=>u.id!==id);activeEntry=null;render();markSave();break;
 case 'duplicate-army':{const copy=F.clone(a);copy.id=F.uid();copy.name+=' (copie)';state.armies.push(copy);current=copy.id;activeEntry=null;render();markSave();break}
 case 'delete-army':confirmDialog('Supprimer cette armée ?','Cette liste sera définitivement supprimée du PC.','confirm-delete');break;
 case 'confirm-delete':state.armies=state.armies.filter(x=>x.id!==current);current=state.armies[0]?.id??null;activeEntry=null;hideModal();render();markSave();break;
 case 'export-army':download(a.name,{type:'wargame-utilitary-list',version:1,army:a});break;
 case 'import-army':case 'import-catalog':importType=action;hideModal();$('file').multiple=action==='import-catalog';$('file').value='';$('file').click();break;
 case 'translations':translationDialog();break;
 case 'translate-all':await translateAll();break;
 case 'retranslate-descriptions':await translateAll(true);break;
 case 'stop-translation':stopTranslation=true;say('Arrêt demandé. Les traductions déjà effectuées sont conservées.');break;
 case 'export-translations':download('Lexique-Wargame-FR',state.translations);break;
 case 'save-translation':{const k=$('translation-key').value.trim(),v=$('translation-value').value.trim();if(k&&v){state.translations=Object.assign(Object.create(null),state.translations,{['manual:'+k]:v});markSave();hideModal();render();say('Correction personnelle enregistrée.')}break}
 case 'print':if(!a.units.length){say('Ajoute une unité avant d’imprimer.');break}showModal(`<h2>Imprimer ma feuille de bataille</h2><p>Choisis le format A4.</p><div class="faction-grid"><label><input type="radio" name="format" value="compact" checked><div><strong>Liste compacte</strong><small>Tableau dense : unités identiques regroupées, profils, armes, options et cases de blessures.</small></div></label><label><input type="radio" name="format" value="cards"><div><strong>Fiches par unité</strong><small>Cartes détaillées avec options, activations, états, blessures et règles.</small></div></label></div><label class="check-label print-image-choice"><input type="checkbox" id="print-visuals"> Inclure les visuels officiels (si disponibles)</label><label class="check-label print-image-choice"><input type="checkbox" id="print-rules" checked> Inclure les explications des capacités et des sorts</label>${modalFooter('Créer le PDF','generate-pdf')}`);break;
 case 'generate-pdf':{const format=document.querySelector('[name="format"]:checked').value,withImages=!!$('print-visuals')?.checked;hideModal();makePrint(a,format,withImages,!!$('print-rules')?.checked);if(withImages)await preparePrintImages();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const ok=await api.pdf(a.name+' - '+(format==='cards'?'fiches':'liste'));if(ok)say('PDF enregistré.');break}
 case 'close':hideModal();break;
 }
 }catch(e){say(e.message)}
});
document.addEventListener('input',event=>{const a=army(),t=event.target;if(t.id==='faction-search'){const q=t.value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();for(const l of document.querySelectorAll('.faction-grid label[data-search]'))l.hidden=!l.dataset.search.includes(q);return}if(t.id==='search'){filter=t.value;renderRecruits();return}if(!a)return;if(t.id==='army-name'){a.name=t.value;renderSidebar();markSave()}if(t.id==='player'){a.player=t.value;renderSidebar();markSave()}if(t.id==='alias'){const e=a.units.find(x=>x.id===activeEntry);if(e){e.alias=t.value;markSave()}}});
document.addEventListener('toggle',event=>{if(event.target.matches?.('.validation-settings'))validationExpanded=event.target.open},true);
 document.addEventListener('change',event=>{
 const a=army(),t=event.target;if(!a)return;
 if(t.id==='faction-filter'){factionFilter=t.value;renderRecruits();return}
 if(t.id==='recruit-sort'){sortBy=t.value;renderRecruits();return}
 if(t.id==='only-heroes'){onlyHeroes=t.checked;renderRecruits();return}
 if(t.id==='budget'){a.budget=Math.max(1,Math.min(100000,Number(t.value)||300));render();markSave()}
 if(t.id==='force-org'){a.forceOrg=t.checked;render();markSave()}
 if(t.id==='monsters'){a.monsters=t.checked;render();markSave()}
 if(t.id==='alias'){render();markSave()}
 if(t.dataset.section){const e=a.units.find(x=>x.id===activeEntry),{unit}=F.getUnit(a,e);try{e.selections=F.changeSelection(unit,e.selections,t.dataset.section,t.dataset.option,t.type==='checkbox'?Number(t.checked):Number(t.value));markSave()}catch(err){say(err.message)}render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(tooltipTarget){hideAbility();return}if(!$('modal').hidden)hideModal()}if(e.key==='Enter'&&e.target.matches('.entry')){activeEntry=e.target.dataset.id;render()}});
$('file').addEventListener('change',async()=>{
 try{const files=[...$('file').files];if(!files.length)return;
 if(importType==='import-army'){const raw=JSON.parse(await files[0].text());if(raw.type!=='wargame-utilitary-list'||!Array.isArray(raw.army?.books)||!Array.isArray(raw.army?.units)||!Number.isFinite(raw.army.budget))throw Error('Format de liste non reconnu.');F.summarize(raw.army);raw.army.id=F.uid();state.armies.push(raw.army);current=raw.army.id;activeEntry=null;render();markSave();say('Liste restaurée.');return}
 const all=[...state.catalog.books];let imported=0;
 for(const file of files){const raw=JSON.parse(await file.text());for(const b of (Array.isArray(raw)?raw:[raw])){const normalized=F.normalizeBook(b);const i=all.findIndex(x=>bookKey(x)===bookKey(normalized));if(i>=0)all[i]=normalized;else all.push(normalized);imported++}}
 state.catalog={...state.catalog,books:all.sort((a,b)=>a.name.localeCompare(b.name)),source:'Import local'};await api.saveCatalog(state.catalog);render();say(imported+' livre(s) importé(s).');if(army())factionModal();
 }catch(e){say('Import impossible : '+e.message)}
});
api.onProgress(p=>{$('source').textContent=`Téléchargement ${p.done}/${p.total} · ${tr(p.name)}`});
(async()=>{try{state=await api.getState();current=state.armies[0]?.id??null;render()}catch(e){$('main').innerHTML=`<div class="alert">Impossible de lire les données : ${esc(e.message)}</div>`;renderSidebar()}})();

