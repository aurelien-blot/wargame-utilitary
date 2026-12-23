'use strict';
const http=require('node:http'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {makeStore,synchronize,makeImageCache}=require('./backend.cjs');
const root=path.join(__dirname,'src'),dir=process.env.WARGAME_DATA_DIR||path.join(os.homedir(),'AppData','Local','Wargame-Utilitary');
const store=makeStore(dir);
const imageCache=makeImageCache(dir);
const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/core.js':'core.js','/fr.js':'fr.js','/fr-rules.js':'fr-rules.js','/style.css':'style.css','/battlefield.jpg':'battlefield.jpg'};
const type={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg'};
let busy=false;
const port=Number(process.env.WARGAME_PORT||38471);
const server=http.createServer(async(req,res)=>{
 const json=(status,data)=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))};
 try{
  if(req.headers.host!==`127.0.0.1:${port}`)return json(403,{error:'Hôte invalide.'});
  const url=new URL(req.url,`http://127.0.0.1:${port}`);
  if(req.method==='GET'&&Object.hasOwn(files,url.pathname)){const f=path.join(root,files[url.pathname]);res.writeHead(200,{'content-type':type[path.extname(f)],'cache-control':'no-store'});return res.end(await fs.readFile(f))}
  if(req.method==='GET'&&url.pathname==='/api/state')return json(200,await store.get());
  if(req.method==='GET'&&url.pathname==='/api/image'){
   try{const image=await imageCache.get(url.searchParams.get('url'));res.writeHead(200,{'content-type':image.type,'content-length':image.bytes.length,'cache-control':'private, max-age=86400','x-content-type-options':'nosniff','cross-origin-resource-policy':'same-origin'});return res.end(image.bytes)}
   catch{return json(404,{error:'Visuel indisponible.'})}
  }
  if(req.method!=='POST'||req.headers.origin!==`http://127.0.0.1:${port}`)return json(403,{error:'Requête refusée.'});
  let body='';for await(const chunk of req){body+=chunk;if(body.length>60_000_000)throw Error('Fichier trop volumineux.')}
  const patch=JSON.parse(body);
  if(url.pathname==='/api/state')return json(200,await store.update({armies:patch.armies,translations:patch.translations}));
  if(url.pathname==='/api/catalog')return json(200,await store.update({catalog:patch}));
  if(url.pathname==='/api/sync'){
   if(busy)return json(409,{error:'Synchronisation déjà en cours.'});busy=true;
   try{const catalog=await synchronize();await store.update({catalog});return json(200,catalog)}finally{busy=false}
  }
  json(404,{error:'Adresse inconnue.'});
 }catch(e){json(500,{error:e.message})}
});
server.listen(port,'127.0.0.1',()=>{
 const url='http://127.0.0.1:'+port;console.log('Wargame Utilitary : '+url+'\nConservez cette fenêtre ouverte pendant l’utilisation.');
 if(process.argv.includes('--open')&&!process.argv.includes('--no-open')){
  const cmd=process.platform==='win32'?'rundll32.exe':process.platform==='darwin'?'open':'xdg-open',args=process.platform==='win32'?['url.dll,FileProtocolHandler',url]:[url];
  const child=require('node:child_process').spawn(cmd,args,{windowsHide:true,detached:true,stdio:'ignore'});child.on('error',()=>console.log('Ouvrez '+url+' dans votre navigateur.'));child.unref();
 }
});
server.on('error',e=>{console.error(e.message);process.exitCode=1});

