"use strict";
const fs=require('node:fs/promises'),path=require('node:path');
const {normalizeBook,safeImageURL}=require('./src/core.js');
const {createHash}=require('node:crypto');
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
const MAX_IMAGE_BYTES=12*1024*1024;
function rasterType(bytes){
 if(bytes.length>=8&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'image/png';
 if(bytes.length>=3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'image/jpeg';
 if(bytes.length>=12&&bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')return 'image/webp';
 if(bytes.length>=6&&['GIF87a','GIF89a'].includes(bytes.toString('ascii',0,6)))return 'image/gif';
 if(bytes.length>=12&&bytes.toString('ascii',4,8)==='ftyp'&&['avif','avis'].includes(bytes.toString('ascii',8,12)))return 'image/avif';
 return null;
}
// Cache local à la demande, distinct du dépôt et des données d'armée.
// Les redirections et les hôtes arbitraires ne sont jamais suivis.
function makeImageCache(directory,fetcher=fetch){
 const root=path.join(directory,'images'),pending=new Map();
 async function load(url){
  const file=path.join(root,createHash('sha256').update(url).digest('hex'));
  try{const stat=await fs.stat(file);if(stat.size<=MAX_IMAGE_BYTES){const bytes=await fs.readFile(file),type=rasterType(bytes);if(type)return {bytes,type,cached:true}}}catch(e){if(e.code!=='ENOENT')throw e}
  const res=await fetcher(url,{signal:AbortSignal.timeout(12000),redirect:'error',headers:{Accept:'image/png,image/jpeg,image/webp,image/gif,image/avif'}});
  if(!res.ok||Number(res.headers.get('content-length'))>MAX_IMAGE_BYTES)throw Error('Visuel indisponible.');
  const chunks=[];let size=0;const reader=res.body?.getReader();if(!reader)throw Error('Visuel vide.');
  try{for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_IMAGE_BYTES){await reader.cancel();throw Error('Visuel trop volumineux.')}chunks.push(Buffer.from(value))}}finally{reader.releaseLock()}
  const bytes=Buffer.concat(chunks),type=rasterType(bytes);if(!type)throw Error('Format de visuel non reconnu.');
  await fs.mkdir(root,{recursive:true});const temp=file+'.'+process.pid+'.tmp';await fs.writeFile(temp,bytes);await fs.rename(temp,file);
  return {bytes,type,cached:false};
 }
 return {get(value){const url=safeImageURL(value);if(!url)return Promise.reject(Error('Référence de visuel non autorisée.'));if(!pending.has(url)){const promise=load(url).finally(()=>pending.delete(url));pending.set(url,promise)}return pending.get(url)}};
}
module.exports={synchronize,makeStore,makeImageCache,rasterType};
