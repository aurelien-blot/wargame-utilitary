const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('desktop',{
 getState:()=>ipcRenderer.invoke('get-state'),
 saveState:p=>ipcRenderer.invoke('save-state',p),
 saveCatalog:c=>ipcRenderer.invoke('save-catalog',c),
 sync:()=>ipcRenderer.invoke('sync-catalog'),
 onProgress:fn=>ipcRenderer.on('sync-progress',(_,p)=>fn(p)),
 pdf:name=>ipcRenderer.invoke('save-pdf',name)
});
