'use strict';
const F=window.Forge;
const $=id=>document.getElementById(id);
const esc=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const attr=esc;
const tr=s=>window.French.translate(s,state.translations);
const label=s=>`<span title="${attr(s)}">${esc(tr(s))}</span>`;
const bookKey=b=>b.id+'@'+b.version;
const budget=n=>Number.isFinite(Number(n))?Number(n):0;
let state={catalog:{books:[],commonRules:[]},armies:[],translations:{}},current=null,activeEntry=null,filter='',factionFilter='all',busy=false,importType='',saveTimer,modalMode='';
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
function say(message){const toast=$('toast');toast.textContent=message;toast.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>toast.hidden=true,7000)}
function markSave(){clearTimeout(saveTimer);saveTimer=setTimeout(save,100)}
function save(){return api.saveState({armies:state.armies,translations:state.translations}).catch(e=>say('Échec de sauvegarde : '+e.message))}
function showModal(content,mode=''){modalMode=mode;$('dialog').innerHTML=content;$('modal').hidden=false}
function hideModal(){modalMode='';$('modal').hidden=true}
function modalFooter(primary,action){return `<div class="footer"><button class="outline" data-action="close">Annuler</button><button class="primary" data-action="${action}">${primary}</button></div>`}
function confirmDialog(title,body,action){showModal(`<h2>${esc(title)}</h2><p>${esc(body)}</p>${modalFooter('Confirmer',action)}`)}
function sourceText(){const c=state.catalog;return busy?'Téléchargement des armées…':c.books.length?`${c.books.filter(b=>b.units.length).length}/${c.expected??c.books.length} factions jouables · ${c.books.reduce((n,b)=>n+b.units.length,0)} profils · ${c.updatedAt?'MAJ '+new Date(c.updatedAt).toLocaleDateString('fr-CA'):'import local'}`:'Catalogue local vide'}
function renderSidebar(){
 $('source').textContent=sourceText();
 document.querySelector('[data-action="sync"]').disabled=busy;
 $('lists').innerHTML=state.armies.length?state.armies.map(a=>{const s=F.summarize(a);return `<button class="litem ${a.id===current?'active':''}" data-action="select-army" data-id="${attr(a.id)}"><span>${esc(a.name)}</span><small>${esc(a.player? a.player+' · ':'')}${s.total} / ${a.budget} pts · ${s.models} fig.</small></button>`}).join(''):'<p class="muted">Aucune armée enregistrée.</p>';
}
function stats(u){return `<b>${u.size} fig.</b><b>Q ${u.quality}+</b><b>D ${u.defense}+</b>`}
function render(){
 renderSidebar();const a=army();const main=$('main');main.className='main';
 if(!a){main.innerHTML=`<div class="intro empty"><div class="crest">⚔</div><h2>Compose ta première armée</h2><p>Choisis tes factions, recrute des figurines, équipe-les et imprime ta feuille de bataille.</p>${!state.catalog.books.length?'<p>Commence par télécharger les livres d’armée officiels ou importe un livre JSON. Les données resteront sur ce PC.</p><button class="primary" data-action="sync">Télécharger les armées officielles</button> ':''}<button class="${state.catalog.books.length?'primary':'outline'}" data-action="new">＋ Créer une armée</button></div>`;return}
 const s=F.summarize(a),over=s.total>a.budget,n=a.budget>0?Math.min(100,s.total/a.budget*100):0;
 const editor=s.entries.find(x=>x.entry.id===activeEntry),catalogAlerts=a.books.flatMap(b=>(b.alerts??[]).map(alert=>b.name+' : '+alert));
 main.innerHTML=`<div class="hero-line"><div><input aria-label="Nom de l’armée" class="title-input" id="army-name" value="${attr(a.name)}" maxlength="100"><div class="row"><div class="field"><label for="player">Joueur</label><input id="player" class="player" placeholder="Prénom" value="${attr(a.player)}"></div><div class="field"><label for="budget">Budget</label><input type="number" id="budget" min="1" max="100000" value="${a.budget}"> pts</div></div></div><div class="points"><div class="points-main ${over?'over':''}">${s.total} <small>/ ${a.budget} pts</small></div><div class="progress ${over?'over':''}"><span style="width:${n}%"></span></div><div class="muted">${over?`Dépassement de ${s.total-a.budget} pts`:`${a.budget-s.total} pts disponibles`} · ${s.models} figurines</div></div></div>
 <div class="toolbar"><div class="row"><button class="primary" data-action="factions">＋ Choisir les factions (${a.books.length})</button><button class="outline" data-action="duplicate-army">Dupliquer</button><button class="outline" data-action="export-army">Exporter</button></div><div class="row"><button class="outline" data-action="print">▤ PDF / Imprimer</button><button class="danger small" data-action="delete-army">Supprimer</button></div></div>
 ${over?'<div class="alert">Le budget est dépassé. Retire une unité ou modifie un équipement.</div>':''}
 ${s.warnings.length?`<div class="alert">${s.warnings.length} vérification(s) de configuration requise(s). Détails dans les profils.</div>`:''}
 ${catalogAlerts.length?`<div class="alert">${catalogAlerts.length} anomalie(s) dans les livres sélectionnés. <button class="outline small" data-action="catalog-alerts">Voir les détails</button></div>`:''}
 <div class="columns"><div class="panel"><div class="panel-head"><h2>Recruter</h2><span id="recruit-count" class="muted"></span></div><div class="chips"><button class="chip ${factionFilter==='all'?'active':''}" data-action="filter-faction" data-id="all">Toutes</button>${a.books.map(b=>`<button class="chip ${factionFilter===bookKey(b)?'active':''}" data-action="filter-faction" data-id="${attr(bookKey(b))}" title="${attr(b.name+' · '+b.version)}">${esc(tr(b.name))}</button>`).join('')}</div><input id="search" class="search" type="search" placeholder="Rechercher une unité…" value="${attr(filter)}"><div id="recruits" class="unit-list"></div></div>
 <div class="panel"><div class="panel-head"><h2>Mon armée</h2><span class="muted">${s.entries.length} unités</span></div>${s.entries.length?s.entries.map(x=>entryHTML(x)).join(''):'<div class="empty"><h3>Ta troupe attend !</h3><p>Ajoute une unité depuis le catalogue.</p></div>'}
 ${editor?.unit?editorHTML(editor):s.entries.length?'<p class="muted">Clique sur une unité pour changer son équipement.</p>':''}</div></div>`;
 renderRecruits();
}
function renderRecruits(){
 const a=army();if(!a||!$('recruits'))return;
 const q=filter.trim().toLowerCase(),books=a.books.filter(b=>factionFilter==='all'||bookKey(b)===factionFilter);
 const options=books.flatMap(b=>b.units.map(u=>({b,u}))).filter(({b,u})=>!q||[u.name,tr(u.name),b.name,tr(b.name),...u.rules,...u.rules.map(tr)].some(v=>String(v).toLowerCase().includes(q)));
 $('recruit-count').textContent=options.length+' profils';
 $('recruits').innerHTML=options.length?options.map(({b,u})=>`<div class="recruit"><div class="text"><span class="name">${label(u.name)}</span><div class="stats">${stats(u)} <span>${esc(tr(b.name))}</span></div>${!u.valid?'<span class="muted">Profil à vérifier</span>':''}</div><span class="cost">${u.base} pts</span><button class="plus" data-action="recruit" data-book="${attr(bookKey(b))}" data-id="${attr(u.id)}" title="Ajouter cette unité">＋</button></div>`).join(''):`<div class="empty"><p>${a.books.length?'Aucune unité ne correspond.':'Choisis au moins une faction.'}</p>${!a.books.length?'<button class="primary" data-action="factions">Choisir mes factions</button>':''}</div>`
}
function entryHTML(x){
 const {entry,book,unit,profile}=x;if(!unit)return '<div class="alert">Profil manquant.</div>';
 let name=entry.alias||tr(unit.name);
 return `<div class="entry ${entry.id===activeEntry?'selected':''}" data-action="edit-unit" data-id="${attr(entry.id)}" role="button" tabindex="0"><div class="text"><span class="name" title="${attr(unit.name)}">${esc(name)}</span><div class="stats">${stats(unit)} · ${esc(tr(book.name))}</div>${profile.picks.length?`<div class="muted">${profile.picks.length} option(s)</div>`:''}</div><div class="entry-action"><span class="cost">${profile.cost} pts</span><button data-action="copy-unit" data-id="${attr(entry.id)}" title="Dupliquer">Copier</button></div></div>`
}
const weaponText=w=>`${w.count>1?w.count+' × ':''}${esc(tr(w.name))} · ${w.range&&Number(w.range)!==0?esc(w.range)+'″ · ':''}A${esc(w.attacks)}${w.rules.length?' · '+w.rules.map(r=>esc(tr(r))).join(', '):''}`;
function editorHTML(x){
 const {entry,unit,book,profile}=x;
 return `<div class="editor" id="editor"><div class="panel-head"><div><div class="editor-title">${label(unit.name)}</div><span class="muted">${esc(tr(book.name))} · ${esc(book.version)}</span></div><span class="cost">${profile.cost} pts</span></div><div class="field"><label for="alias">Surnom</label><input id="alias" value="${attr(entry.alias)}" placeholder="Nom de ma figurine"></div>
 <div class="profile"><div class="stats">${stats(unit)}</div>${profile.weapons.map(w=>`<div class="weapon">${weaponText(w)}</div>`).join('')}<div class="chips">${profile.rules.map(r=>`<span class="chip">${label(r)}</span>`).join('')}</div>${profile.items.map(i=>`<div class="weapon">${i.count>1?i.count+' × ':''}${label(i.label)}</div>`).join('')}</div>
 ${profile.warnings.map(w=>`<div class="alert">${esc(w)}</div>`).join('')}
 <h3>Équipement et options</h3>${unit.sections.length?unit.sections.map(s=>sectionHTML(s,unit,entry)).join(''):'<p class="muted">Aucune option supplémentaire pour cette unité.</p>'}
 <div class="toolbar" style="margin-top:16px"><button class="outline" data-action="reset-unit">Réinitialiser</button><button class="danger" data-action="remove-unit" data-id="${attr(entry.id)}">Retirer l’unité</button></div></div>`
}
function sectionHTML(s,u,e){
 const selected=e.selections[s.id]??{};
 return `<div class="section"><h4 title="${attr(s.label)}">${esc(tr(s.label))}</h4>${s.select?.type==='exactly'&&s.select.value>1?`<div class="muted">Sélectionner ${s.select.value} options si utilisée.</div>`:''}${!s.supported?'<div class="alert">Type de choix non interprété : les options restent visibles mais ne sont pas sélectionnables.</div>':''}${s.options.map(o=>{const max=F.availableQuantity(s,u,o,e.selections),q=selected[o.id]??0,disabled=max===0,why=disabled&&s.variant==='replace'&&o.cost!==null&&s.supported?`Nécessite : ${s.targets.map(tr).join(' / ')}`:'';return `<div class="option"><input aria-label="${attr(tr(o.label))}" data-section="${attr(s.id)}" data-option="${attr(o.id)}" ${max>1?`type="number" min="0" max="${max}" value="${q}"`:`type="checkbox" ${q?'checked':''}`} ${disabled?'disabled':''}><span title="${attr(o.label)}">${esc(tr(o.label))}${why?`<small class="muted"> — ${esc(why)}</small>`:''}</span><strong class="${o.cost===null?'unpriced':''}">${o.cost===null?'Prix inconnu':(o.cost>=0?'+':'')+o.cost+' pts'}</strong></div>`}).join('')}</div>`
}
function factionModal(){
 const a=army(),choices=[...a.books,...state.catalog.books.filter(b=>!a.books.some(old=>bookKey(old)===bookKey(b)))].sort((x,y)=>tr(x.name).localeCompare(tr(y.name)));
 const existing=new Set(a.books.map(bookKey));
 if(!choices.length){showModal(`<h2>Choisir tes factions</h2><p>Le catalogue est vide. Télécharge les livres officiels, ou importe un fichier JSON.</p><div class="footer"><button class="outline" data-action="close">Fermer</button><button class="primary" data-action="sync">Télécharger</button></div>`);return}
 showModal(`<h2>Choisir tes factions</h2><p class="muted">Tu peux combiner plusieurs armées. Une faction utilisée ne peut pas être retirée tant que ses unités sont dans la liste.</p><div class="faction-grid">${choices.map(b=>`<label><input type="checkbox" data-book-choice="${attr(bookKey(b))}" ${existing.has(bookKey(b))?'checked':''} ${(!b.units.length&&!existing.has(bookKey(b)))||a.units.some(u=>u.bookId===b.id&&u.bookVersion===b.version)?'disabled':''}><div><strong title="${attr(b.name)}">${esc(tr(b.name))}</strong><small>${b.units.length?`${b.units.length} profils · ${esc(b.version)}`:'Pas encore de profils dans Army Forge'}</small></div></label>`).join('')}</div>${modalFooter('Valider mes factions','save-factions')}`,'factions');
}
function download(name,obj){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'});const href=URL.createObjectURL(blob);const link=document.createElement('a');link.href=href;link.download=name.replace(/[<>:"/\\|?*]/g,'_')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(href),1000)}
function makePrint(a,format){
 const s=F.summarize(a),entries=s.entries.filter(x=>x.unit);const usedRules=new Set();
 for(const x of entries){for(const r of x.profile.rules)usedRules.add(r);for(const w of x.profile.weapons)for(const r of w.rules)usedRules.add(r)}
 const baseName=r=>String(r).replace(/\(.*\)$/,'').trim();const definitions=[...a.books.flatMap(b=>b.rules??[]),...(state.catalog.commonRules??[])];const glossary=[...usedRules].map(r=>({r,def:definitions.find(d=>d.name===baseName(r)||d.alias===baseName(r))})).filter(x=>x.def?.description);
 const header=`<div class="print-head"><h1>${esc(a.name)}</h1><div class="print-meta"><span>Joueur : ${esc(a.player||'_________________')} · Skirmish</span><strong>${s.total} / ${a.budget} pts · ${s.models} figurines · ${entries.length} unités</strong></div><p>${a.books.map(b=>esc(tr(b.name))+' v'+esc(b.version)).join(' · ')}</p></div>`;
 const table=`<table class="print-table"><thead><tr><th>Unité</th><th>Fig.</th><th>Q / D</th><th>Armes & règles</th><th>Pts</th><th>Activ.</th></tr></thead><tbody>${entries.map(({entry,unit,profile})=>`<tr><td><strong>${esc(entry.alias||tr(unit.name))}</strong>${entry.alias?'<div>'+esc(tr(unit.name))+'</div>':''}${profile.picks.map(p=>`<div>${p.qty>1?p.qty+' × ':''}${esc(tr(p.label))}</div>`).join('')}</td><td>${profile.size}</td><td>${profile.quality}+ / ${profile.defense}+</td><td>${profile.weapons.map(weaponText).join('<br>')}<br>${profile.rules.map(r=>esc(tr(r))).join(', ')}</td><td><b>${profile.cost}</b></td><td>□ □ □ □</td></tr>`).join('')}</tbody></table>`;
 const cards=`<div class="print-cards">${entries.map(({entry,unit,book,profile})=>`<article class="print-card"><h3>${esc(entry.alias||tr(unit.name))} · ${profile.cost} pts</h3><p>${esc(tr(book.name))}${entry.alias?' · '+esc(tr(unit.name)):''}</p><p class="print-stat">${profile.size} fig. · Q ${profile.quality}+ · D ${profile.defense}+</p><p><b>Armes</b></p>${profile.weapons.map(w=>`<p>${weaponText(w)}</p>`).join('')}<p><b>Règles :</b> ${profile.rules.map(r=>esc(tr(r))).join(', ')||'—'}</p>${profile.picks.length?`<p><b>Options :</b> ${profile.picks.map(p=>esc(tr(p.label))+' ('+p.cost+' pts)').join(' ; ')}</p>`:''}<div class="checks">Activations ${[1,2,3,4].map(n=>`<span>${n} <i class="tick"></i></span>`).join('')}</div><div class="checks">Ébranlée <i class="tick"></i> Fatiguée <i class="tick"></i></div><p>Figurines / blessures : ____________________</p>${profile.warnings.length?`<p><b>À vérifier :</b> ${profile.warnings.map(esc).join(' ; ')}</p>`:''}</article>`).join('')}</div>`;
 const rules=format==='cards'&&glossary.length?`<h2>Référence des règles (texte source si non traduit)</h2><div class="glossary">${glossary.map(({r,def})=>`<p><b>${esc(tr(r))}</b> : ${esc(state.translations[def.description]??def.description)}</p>`).join('')}</div>`:'';
 const warnings=s.warnings.length||s.total>a.budget?`<p><b>À contrôler avant la partie :</b> ${s.total>a.budget?'Budget dépassé. ':''}${s.warnings.map(esc).join(' ; ')}</p>`:'';
 $('print-area').innerHTML=`<div class="print-sheet">${header}${warnings}${format==='cards'?cards:table}${rules}<p class="print-foot">Wargame Utilitary · outil indépendant · données importées d’Army Forge · vérification des règles d’organisation non exhaustive.</p></div>`;
}
async function sync(){
 if(busy)return;hideModal();busy=true;renderSidebar();say('Téléchargement du catalogue officiel en cours…');
 try{state.catalog=await api.sync();say(`${state.catalog.books.length} livres téléchargés.`);render();if(army()&&!army().books.length)factionModal()}catch(e){say('Synchronisation impossible. Le catalogue local est conservé.');showModal(`<h2>Téléchargement impossible</h2><p>${esc(e.message)}</p><p>Tu peux réessayer quand Internet est disponible, ou importer un livre JSON.</p><div class="footer"><button class="outline" data-action="close">Fermer</button><button class="primary" data-action="import-catalog">Importer un livre</button></div>`)}finally{busy=false;renderSidebar()}
}
document.addEventListener('click',async event=>{
 const el=event.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,a=army(),id=el.dataset.id;
 try{
 switch(action){
 case 'sync':await sync();break;
 case 'new':showModal(`<h2>Nouvelle armée</h2><div class="field"><label for="new-name">Nom</label><input id="new-name" value="Nouvelle armée"></div><div class="field"><label for="new-player">Joueur</label><input id="new-player" placeholder="Prénom"></div><div class="field"><label for="new-budget">Budget</label><select class="select" id="new-budget"><option>300</option><option selected>600</option><option>450</option><option>750</option><option>1000</option></select> pts</div>${modalFooter('Créer','create-army')}`);$('new-name').focus();$('new-name').select();break;
 case 'create-army':{const b=F.newArmy($('new-name').value.trim()||'Nouvelle armée',Number($('new-budget').value));b.player=$('new-player').value.trim();state.armies.push(b);current=b.id;activeEntry=null;filter='';factionFilter='all';hideModal();render();markSave();factionModal();break}
 case 'select-army':current=id;activeEntry=null;filter='';factionFilter='all';render();break;
 case 'factions':factionModal();break;
 case 'catalog-alerts':showModal('<h2>Vérification des livres</h2>'+a.books.flatMap(b=>(b.alerts??[]).map(w=>'<p class="alert">'+esc(b.name+' : '+w)+'</p>')).join('')+'<div class="footer"><button class="outline" data-action="close">Fermer</button></div>');break;
 case 'save-factions':{const keys=[...document.querySelectorAll('[data-book-choice]:checked')].map(x=>x.dataset.bookChoice);const sources=[...a.books,...state.catalog.books];a.books=keys.map(k=>F.clone(sources.find(b=>bookKey(b)===k))).filter(Boolean);factionFilter='all';hideModal();render();markSave();break}
 case 'filter-faction':factionFilter=id;render();break;
 case 'recruit':{const b=a.books.find(b=>bookKey(b)===el.dataset.book),u=b.units.find(u=>u.id===id);const e=F.addUnit(a,b,u);activeEntry=e.id;render();markSave();say(tr(u.name)+' ajouté(e).');break}
 case 'edit-unit':activeEntry=id;render();break;
 case 'copy-unit':{const copy=F.clone(a.units.find(u=>u.id===id));copy.id=F.uid();a.units.push(copy);activeEntry=copy.id;render();markSave();break}
 case 'reset-unit':{a.units.find(u=>u.id===activeEntry).selections={};render();markSave();break}
 case 'remove-unit':a.units=a.units.filter(u=>u.id!==id);activeEntry=null;render();markSave();break;
 case 'duplicate-army':{const copy=F.clone(a);copy.id=F.uid();copy.name+=' (copie)';state.armies.push(copy);current=copy.id;activeEntry=null;render();markSave();break}
 case 'delete-army':confirmDialog('Supprimer cette armée ?','Cette liste sera définitivement supprimée du PC.','confirm-delete');break;
 case 'confirm-delete':state.armies=state.armies.filter(x=>x.id!==current);current=state.armies[0]?.id??null;activeEntry=null;hideModal();render();markSave();break;
 case 'export-army':download(a.name,{type:'wargame-utilitary-list',version:1,army:a});break;
 case 'import-army':case 'import-catalog':importType=action;hideModal();$('file').multiple=action==='import-catalog';$('file').value='';$('file').click();break;
 case 'translations':showModal(`<h2>Traductions personnalisées</h2><p>Saisis le nom ou texte original et son équivalent français. La traduction sera utilisée dans toutes les armées, sans modifier les données sources.</p><div class="field"><label>Original</label><input id="translation-key" placeholder="Ex. Iron Master"></div><div class="field"><label>Français</label><input id="translation-value" placeholder="Ex. Maître de fer"></div><div class="footer"><button class="outline" data-action="close">Fermer</button><button class="primary" data-action="save-translation">Enregistrer</button></div>${Object.entries(state.translations).length?`<h3>Traductions enregistrées</h3>${Object.entries(state.translations).map(([k,v])=>`<p>${esc(k)} → ${esc(v)}</p>`).join('')}`:''}`);break;
 case 'save-translation':{const k=$('translation-key').value.trim(),v=$('translation-value').value.trim();if(k&&v){state.translations=Object.assign(Object.create(null),state.translations,{[k]:v});markSave();hideModal();render();say('Traduction enregistrée.')}break}
 case 'print':if(!a.units.length){say('Ajoute une unité avant d’imprimer.');break}showModal(`<h2>Imprimer ma feuille de bataille</h2><p>Choisis le format A4.</p><div class="faction-grid"><label><input type="radio" name="format" value="compact" checked><div><strong>Liste compacte</strong><small>Statistiques, armes, règles, points et activations.</small></div></label><label><input type="radio" name="format" value="cards"><div><strong>Fiches par unité</strong><small>Cases de suivi et référence des règles disponibles.</small></div></label></div>${modalFooter('Créer le PDF','generate-pdf')}`);break;
 case 'generate-pdf':{const format=document.querySelector('[name="format"]:checked').value;hideModal();makePrint(a,format);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const ok=await api.pdf(a.name+' - '+(format==='cards'?'fiches':'liste'));if(ok)say('PDF enregistré.');break}
 case 'close':hideModal();break;
 }
 }catch(e){say(e.message)}
});
document.addEventListener('input',event=>{const a=army(),t=event.target;if(t.id==='search'){filter=t.value;renderRecruits();return}if(!a)return;if(t.id==='army-name'){a.name=t.value;renderSidebar();markSave()}if(t.id==='player'){a.player=t.value;renderSidebar();markSave()}if(t.id==='alias'){const e=a.units.find(x=>x.id===activeEntry);if(e){e.alias=t.value;markSave()}}});
document.addEventListener('change',event=>{
 const a=army(),t=event.target;if(!a)return;
 if(t.id==='budget'){a.budget=Math.max(1,Math.min(100000,Number(t.value)||600));render();markSave()}
 if(t.id==='alias'){render();markSave()}
 if(t.dataset.section){const e=a.units.find(x=>x.id===activeEntry),{unit}=F.getUnit(a,e);try{e.selections=F.changeSelection(unit,e.selections,t.dataset.section,t.dataset.option,t.type==='checkbox'?Number(t.checked):Number(t.value));markSave()}catch(err){say(err.message)}render()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)hideModal();if(e.key==='Enter'&&e.target.matches('.entry')){activeEntry=e.target.dataset.id;render()}});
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
