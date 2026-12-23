'use strict';
const {app,BrowserWindow,ipcMain,dialog}=require('electron');
const path=require('node:path'),fs=require('node:fs/promises');
const {makeStore,synchronize}=require('./backend.cjs');
let window,store,busy=false;
app.whenReady().then(()=>{
 // Données dans le dossier utilisateur Windows : elles survivent au remplacement du portable.
 store=makeStore(path.join(app.getPath('userData'),'data'));
 window=new BrowserWindow({width:1440,height:940,minWidth:920,minHeight:680,title:'Wargame Utilitary',backgroundColor:'#f4f1e8',webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
 window.loadFile('src/index.html');window.removeMenu();window.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 window.webContents.on('will-navigate',(event)=>event.preventDefault());
 ipcMain.handle('get-state',()=>store.get());
 ipcMain.handle('save-state',(_,patch)=>store.update({armies:patch.armies,translations:patch.translations}));
 ipcMain.handle('save-catalog',(_,catalog)=>store.update({catalog}));
 ipcMain.handle('sync-catalog',async()=>{
  if(busy)throw Error('Synchronisation déjà en cours.');busy=true;
  try{const catalog=await synchronize(fetch,p=>window.webContents.send('sync-progress',p));await store.update({catalog});return catalog}finally{busy=false}
 });
 ipcMain.handle('save-pdf',async(_,name)=>{
  const picked=await dialog.showSaveDialog(window,{title:'Enregistrer la feuille PDF',defaultPath:name.replace(/[<>:"/\\|?*]/g,'_')+'.pdf',filters:[{name:'PDF',extensions:['pdf']}]});
  if(picked.canceled)return false;
  const buffer=await window.webContents.printToPDF({pageSize:'A4',printBackground:true,preferCSSPageSize:true});
  await fs.writeFile(picked.filePath,buffer);return true;
 });
});
app.on('window-all-closed',()=>app.quit());
