'use strict';
const {synchronize}=require('../backend.cjs');
(async()=>{
 const catalog=await synchronize(fetch,p=>console.log(`${p.done+1}/${p.total} ${p.name}`));
 const units=catalog.books.flatMap(b=>b.units),sections=units.flatMap(u=>u.sections);
 const unknown=sections.filter(s=>!s.supported),unpriced=sections.flatMap(s=>s.options).filter(o=>o.cost===null);
 console.log(JSON.stringify({books:catalog.books.length,profiles:units.length,sections:sections.length,options:sections.reduce((n,s)=>n+s.options.length,0),unknownSections:unknown.length,unpricedOptions:unpriced.length,alerts:catalog.books.reduce((n,b)=>n+b.alerts.length,0)},null,2));
 if(unknown.length||unpriced.length)process.exitCode=2;
})().catch(e=>{console.error(e.message);process.exitCode=1});
