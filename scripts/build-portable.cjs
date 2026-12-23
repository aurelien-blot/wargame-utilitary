'use strict';
// Build a Windows standalone executable with Node 26+; no network/download required.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),build=path.join(root,'build-sea');
fs.mkdirSync(build,{recursive:true});
const source=n=>fs.readFileSync(path.join(root,n),'utf8').replace(/^\uFEFF/,'');
const core=source('src/core.js'),backend=source('backend.cjs').replace("require('./src/core.js')","core");
let server=source('server.cjs').replace("require('./backend.cjs')","backend").replace("const root=path.join(__dirname,'src'),dir=", "const dir=").replace("const f=path.join(root,files[url.pathname]);res.writeHead(200,{'content-type':type[path.extname(f)],'cache-control':'no-store'});return res.end(await fs.readFile(f))", "const f=files[url.pathname];res.writeHead(200,{'content-type':type[path.extname(f)],'cache-control':'no-store'});return res.end(Buffer.from(require('node:sea').getAsset(f)))");
server=server.replace("server.listen(port,'127.0.0.1',()=>console.log(`Wargame Utilitary : http://127.0.0.1:${port}`));", "server.listen(port,'127.0.0.1',()=>{const url='http://127.0.0.1:'+port; console.log('Wargame Utilitary : '+url+'\\nConservez cette fenêtre ouverte pendant l’utilisation.'); if(!process.argv.includes('--no-open')) require('node:child_process').spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true,detached:true,stdio:'ignore'}).unref();});");
const script=`const core=(()=>{const module={exports:{}};\n${core}\nreturn module.exports})();\nconst backend=(()=>{const module={exports:{}};\n${backend}\nreturn module.exports})();\nif(process.argv.includes('--self-test')){const assert=require('node:assert/strict'); const b=core.normalizeBook({uid:'test',name:'Fictif',gameSystemId:5,units:[{id:'a',name:'Test',size:1,cost:20,quality:4,defense:4}],upgradePackages:[]});const a=core.newArmy();core.addUnit(a,b,b.units[0]);assert.equal(core.summarize(a).total,20);assert.ok(require('node:sea').getAsset('index.html','utf8').includes('Wargame Utilitary')); console.log('Autotest portable OK');}else{\n${server}\n}`;
const out=path.resolve(process.argv[2]||path.join(root,'release','Wargame-Utilitary-Portable.exe'));fs.mkdirSync(path.dirname(out),{recursive:true});
const main=path.join(build,'main.cjs');fs.writeFileSync(main,script);
const assets=Object.fromEntries(['index.html','style.css','core.js','fr.js','app.js'].map(n=>[n,path.join(root,'src',n)]));
const config=path.join(build,'sea.json');fs.writeFileSync(config,JSON.stringify({main,output:out,disableExperimentalSEAWarning:true,assets,execArgvExtension:'none'},null,2));
const result=cp.spawnSync(process.execPath,['--build-sea',config],{stdio:'inherit'});if(result.status!==0)process.exit(result.status??1);
console.log('Portable : '+out);
