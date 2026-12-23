'use strict';
// Test de bout en bout sur données fictives, sans copier de visuels OPR.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path'),{spawn}=require('node:child_process');
const F=require('../src/core.js');
(async()=>{
 const root=path.resolve(__dirname,'..'),dir=await fs.mkdtemp(path.join(os.tmpdir(),'wargame-ui-'));
 const raw={uid:'fiction',gameSystemId:5,name:'Faction de test',versionString:'1',units:[{id:'u',name:'Battle Master',size:1,cost:40,quality:4,defense:5,rules:[{name:'Scout'},{name:'Tough',rating:3},{name:'Hero'}],weapons:[{name:'Sword',attacks:2,rules:[{name:'AP',rating:1}]}],items:[],upgrades:['p'],product:{avatarImageUrl:'army-books/unitProduct/fiction/portrait.png',imageUrls:['army-books/unitProduct/fiction/view-1.png','army-books/unitProduct/fiction/view-2.png']}},{id:'v',name:'Heavy Gunner',size:1,cost:30,quality:5,defense:5,rules:[],weapons:[{name:'Crossbow',attacks:2,rules:[]}],items:[],upgrades:[]}],upgradePackages:[{id:'p',sections:[{id:'s',variant:'upgrade',label:'Upgrade with one',options:[{id:'a',label:'War Horse',cost:5,gains:[{type:'ArmyBookRule',name:'Scout'}]}]}]}],customRules:[{name:'Scout',description:'Source rule description.'}]};
 const book=F.normalizeBook(raw),army=F.newArmy('Armée test',300);F.addUnit(army,book,book.units[0]);
 const state={catalog:{books:[book],commonRules:[{name:'AP',description:'Source weapon rule.'},{name:'Tough',description:'Once a model has taken as many wounds as its Tough value, it is killed (remove from play).'}]},armies:[army],translations:{'Battle Master':'Battle Maître','Source rule description.':'Description française de la capacité test.','Source weapon rule.':'Description française de la capacité de l’arme.'}};
 await fs.writeFile(path.join(dir,'wargame.json'),JSON.stringify(state),'utf8');
 const port=38519,url='http://127.0.0.1:'+port;
 const child=spawn(process.execPath,[path.join(root,'server.cjs')],{cwd:root,env:{...process.env,WARGAME_PORT:String(port),WARGAME_DATA_DIR:dir},stdio:'ignore',windowsHide:true});
 let browser;
 try{
  let started=false;for(let i=0;i<60;i++){try{if((await fetch(url+'/api/state')).ok){started=true;break}}catch{}await new Promise(r=>setTimeout(r,100))}
  assert.ok(started,'serveur prêt');
  browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1440,height:950}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1sAAAAASUVORK5CYII=','base64');
  await page.route('**/api/image?*',route=>route.fulfill({status:200,contentType:'image/png',body:png}));
  await page.addInitScript(()=>{window.print=()=>{window.__printCalled=true}});
  await page.goto(url);
  await page.locator('.recruit .miniature img').waitFor();assert.ok((await page.request.get(url+'/battlefield.jpg')).ok());assert.match(await page.locator('.hero-line').evaluate(el=>getComputedStyle(el).backgroundImage),/battlefield.jpg/);assert.equal(await page.locator('.recruit .miniature img').count(),1);
  assert.equal(await page.locator('.columns>.panel').count(),3);
  assert.equal(await page.locator('.recruit').count(),2);
  await page.locator('#search').fill('maitre');assert.equal(await page.locator('.recruit').count(),1);assert.match(await page.locator('.recruit .name').textContent(),/Maître de bataille/);
  await page.locator('#search').fill('');await page.locator('#only-heroes').check();assert.equal(await page.locator('.recruit').count(),1);await page.locator('#only-heroes').uncheck();
  await page.locator('#recruit-sort').selectOption('cost');assert.match(await page.locator('.recruit .name').first().textContent(),/Artilleur lourd/);
  await page.locator('#recruit-sort').selectOption('name');
  await page.locator('.recruit .ability').first().hover();
  await page.locator('#ability-tooltip:not([hidden])').waitFor();
  assert.equal(await page.locator('#ability-tooltip-description').textContent(),'Description française de la capacité test.');
  await page.keyboard.press('Escape');assert.equal(await page.locator('#ability-tooltip').isVisible(),false);await page.locator('.recruit .ability').filter({hasText:'Résistance'}).first().hover();await page.locator('#ability-tooltip:not([hidden])').waitFor();assert.match(await page.locator('#ability-tooltip-description').textContent(),/retirez-la du jeu/);await page.keyboard.press('Escape');
  await page.locator('.recruit .miniature').click();await page.locator('.miniature-gallery').waitFor();assert.equal(await page.locator('.miniature-gallery img').count(),2);
  await page.locator('#dialog [data-action="close"]').click();
  await page.locator('.entry .text').click();await page.locator('.editor').waitFor();
  const weapon=page.locator('.editor .weapon .ability').first();await weapon.focus();
  await page.locator('#ability-tooltip:not([hidden])').waitFor();assert.equal(await page.locator('#ability-tooltip-description').textContent(),'Description française de la capacité de l’arme.');
  await page.keyboard.press('Escape');
  const option=page.locator('.editor .option .ability').first();await option.scrollIntoViewIfNeeded();await option.hover();
  await page.locator('#ability-tooltip:not([hidden])').waitFor();assert.equal(await page.locator('#ability-tooltip-description').textContent(),'Description française de la capacité test.');
  await page.keyboard.press('Escape');
  await page.locator('.editor .option-name label').first().click();assert.equal(await page.locator('.editor .option input').first().isChecked(),true);assert.match(await page.locator('.points-main').textContent(),/45/);
  assert.equal(await page.evaluate(()=>document.body.scrollWidth<=window.innerWidth),true);
  if(process.env.WARGAME_SCREENSHOT_DIR){await fs.mkdir(process.env.WARGAME_SCREENSHOT_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.WARGAME_SCREENSHOT_DIR,'desktop.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(process.env.WARGAME_SCREENSHOT_DIR,'mobile.png'),fullPage:true});assert.equal(await page.evaluate(()=>document.body.scrollWidth<=window.innerWidth),true);await page.setViewportSize({width:1440,height:950})}
  await page.locator('[data-action="print"]').click();assert.equal(await page.locator('#print-visuals').isChecked(),false);await page.locator('#print-visuals').check();
  await page.locator('[data-action="generate-pdf"]').click();await page.waitForFunction(()=>window.__printCalled===true);
  assert.equal(await page.locator('#print-area .battle-miniature').count(),1);assert.equal(await page.locator('#print-area .battle-miniature').evaluate(i=>i.naturalWidth),1);
  assert.deepEqual(errors,[]);console.log('Contrôle web : traduction prioritaire, recherche sans accents, filtres, tri, trois panneaux, options cliquables, points, mobile, galerie, infobulles et PDF illustré OK.');
 }finally{await browser?.close();child.kill();await fs.rm(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});

