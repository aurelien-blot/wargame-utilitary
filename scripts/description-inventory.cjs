'use strict';
const fs=require('node:fs/promises'),{synchronize}=require('../backend.cjs');
(async()=>{const catalog=await synchronize(fetch,()=>{},{allowPartial:false});const entries=new Map();
const add=(name,value)=>{if(typeof value==='string'&&value.trim()){const text=value.trim();const names=entries.get(text)??new Set();names.add(name);entries.set(text,names)}};
for(const b of catalog.books){for(const r of b.rules??[])add(r.name,r.description);for(const s of b.spells??[])add(s.name,s.effect)}for(const r of catalog.commonRules)add(r.name,r.description);
await fs.writeFile(process.argv[2],JSON.stringify([...entries].map(([text,names])=>({text,names:[...names]})),null,2));console.log('Descriptions distinctes : '+entries.size)})().catch(err=>{console.error(err);process.exitCode=1});
