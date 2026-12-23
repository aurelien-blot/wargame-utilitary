"use strict";
const fs=require('node:fs/promises'),path=require('node:path');
const {normalizeBook}=require('./src/core.js');
const BASE='https://army-forge.onepagerules.com/api/';
const SLUG='age-of-fantasy-skirmish';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function request(url,fetcher=fetch){
 const res=await fetcher(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(25000)});
 if(!res.ok)throw Error('Army Forge : HTTP '+res.status);return res.json();
}
function resultArray(r){return Array.isArray(r)?r:r.books??r.armyBooks??r.results??r.data??r.items??null}
async function synchronize(fetcher=fetch,onProgress=()=>{},{allowPartial=false,onRawBook=()=>{}}={}){
 const ids=new Map();
 for(let page=1;page<=100;page++){
  const q=new URLSearchParams({filters:'official',gameSystemSlug:SLUG,searchText:'',page:String(page),unitCount:'0',balanceValid:'false',customRules:'true',fans:'false',sortBy:'null'});
  let raw=await request(BASE+'army-books?'+q,fetcher), list=resultArray(raw);
  if(!Array.isArray(list))throw Error('Format du catalogue non reconnu.');
  let added=0;
  for(const item of list){
   const id=item.uid??item.id??item.armyId??item.flavouredUid;if(!id)throw Error('Identifiant de livre absent.');
   if(item.official===false)continue;
   if(!ids.has(String(id))){ids.set(String(id),item);added++}
  }
  if(!list.length||!added)break;
  if(raw.totalPages!=null&&page>=Number(raw.totalPages)||raw.hasNextPage===false||raw.nextPage===null)break;
  if(page===100)throw Error('Pagination non terminée.');
 }
 if(!ids.size)throw Error('Aucune armée officielle trouvée.');
 const books=[],failures=[],emptyBooks=[];let done=0;
 for(const [id,item] of ids){
  onProgress({done,total:ids.size,name:item.name??id});
  let raw;
  try{
   raw=await request(BASE+'army-books/'+encodeURIComponent(id)+'?gameSystem=5',fetcher);
   const book=normalizeBook(raw);
   onRawBook(raw,book);
   books.push(book);
   if(book.empty)emptyBooks.push({id,name:book.name,version:book.version,reason:'Le tableau units du livre est vide dans la source.'});
  }catch(err){failures.push({id,name:item.name??id,error:err.message,sourceKeys:raw&&typeof raw==='object'?Object.keys(raw):[],unitsType:Array.isArray(raw?.units)?`array:${raw.units.length}`:typeof raw?.units,metadataKeys:Object.keys(item)})}
  done++;if(fetcher===fetch)await wait(180);
 }
 if(failures.length&&!allowPartial){const err=Error(`Synchronisation incomplète : ${books.length}/${ids.size} livres. ${failures.map(f=>f.name+' : '+f.error).join(' ; ')}`);err.failures=failures;throw err}
 if(!books.some(b=>b.units.length))throw Error('Aucun profil jouable reçu du catalogue.');
 let commonRules=[];
 try{const raw=await request(BASE+'rules/common/5',fetcher);commonRules=(Array.isArray(raw)?raw:raw.rules??raw.specialRules??[]).map(r=>({name:r.name,description:r.description??r.effect??''}))}catch{}
 return {books:books.sort((a,b)=>a.name.localeCompare(b.name)),commonRules,updatedAt:new Date().toISOString(),source:'Army Forge — catalogue officiel',expected:ids.size,emptyBooks,failures};
}
function makeStore(directory){
 const file=path.join(directory,'wargame.json');let queue=Promise.resolve();
 const blank=()=>({catalog:{books:[],commonRules:[],updatedAt:null},armies:[],translations:{}});
 const get=async()=>{try{return {...blank(),...JSON.parse(await fs.readFile(file,'utf8'))}}catch(e){if(e.code==='ENOENT')return blank();throw e}};
 function update(patch){const op=queue.then(async()=>{const old=await get();const data={...old,...patch};await fs.mkdir(directory,{recursive:true});const temp=file+'.tmp';await fs.writeFile(temp,JSON.stringify(data,null,2),'utf8');await fs.rename(temp,file);return data});queue=op.catch(()=>{});return op}
 return {get,update,file};
}
module.exports={synchronize,makeStore};
