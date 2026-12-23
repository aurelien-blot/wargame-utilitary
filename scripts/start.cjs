'use strict';
// Lanceur du dépôt source : mise à jour non destructive, puis serveur local.
const path=require('node:path'),fs=require('node:fs'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
function updateRepository({cwd=root,run=spawnSync,exists=fs.existsSync,log=console.log}={}){
 if(!exists(path.join(cwd,'.git'))){log('Dépôt Git absent : démarrage sans mise à jour. Clonez le dépôt pour activer git pull.');return false}
 log('Recherche des mises à jour (git pull --ff-only)…');
 const result=run('git',['pull','--ff-only'],{cwd,stdio:'inherit',windowsHide:true});
 if(result.status!==0||result.error){
  log('Mise à jour impossible. Les fichiers locaux ne sont pas réinitialisés ; démarrage de la version existante.');
  if(result.error)log(result.error.message);
  return false;
 }
 log('Dépôt à jour.');return true;
}
function start(){
 updateRepository();
 const child=spawnSync(process.execPath,[path.join(root,'server.cjs'),'--open',...process.argv.slice(2)],{cwd:root,stdio:'inherit',windowsHide:true});
 if(child.error){console.error(child.error.message);process.exitCode=1}
 else process.exitCode=child.status??1;
}
if(require.main===module)start();
module.exports={updateRepository,start};
