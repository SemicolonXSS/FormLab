'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const allowed=new Set(['hub.html','assets/formwheel-favicon.svg','formlab-hub.js','formlab-rank-model.js']);
const server=http.createServer((req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.replace(/^\/FormLab\//,'');
 if(!allowed.has(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',file.endsWith('.svg')?'image/svg+xml':file.endsWith('.js')?'application/javascript; charset=utf-8':'text/html; charset=utf-8');
 res.end(fs.readFileSync(path.join(root,file)));
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true,...(process.env.FORMLAB_CHROMIUM?{executablePath:process.env.FORMLAB_CHROMIUM}:{})});
 try{
  const url='http://127.0.0.1:'+server.address().port+'/FormLab/hub.html';
  for(const width of [320,390,768,1280]){
   const context=await browser.newContext({viewport:{width,height:844},isMobile:width<600,hasTouch:width<600});
   const external=[],errors=[],aggregateReads=[];
   await context.addInitScript(()=>{window.__formLabInitialShifts=[];if('PerformanceObserver' in window)new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__formLabInitialShifts.push(entry.value)}).observe({type:'layout-shift',buffered:true})});
   await context.route('**/*',async route=>{
    const u=new URL(route.request().url());
    if(u.hostname==='127.0.0.1')return route.continue();
    if(u.hostname==='formwheel-default-rtdb.firebaseio.com'){
     const key=u.pathname.split('/').pop(),allowed={'live.json':1,'total.json':1227,'livePeak.json':12,'formRank.json':true};
     assert.ok(Object.hasOwn(allowed,key));
     assert.equal(route.request().method(),'GET');
     assert.equal(route.request().headers().authorization,undefined);
     assert.equal(route.request().headers().cookie,undefined);
     aggregateReads.push(u.pathname);
     // Slow first set of aggregates on purpose: space should already be reserved.
     if(aggregateReads.length<=4)await new Promise(resolve=>setTimeout(resolve,800));
     const at=Date.now()-(width===320&&key==='live.json'?600000:0);
     if(key==='formRank.json'){const day=Math.floor((at+32400000)/86400000);return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({schema:2,updatedAt:at,league:{day,model:4,projects:{parking:{activityQualified:true,updatedAt:at-1000,points:{weekUsers:24,todayUsers:15,lifetime:5}}}},projects:{parking:{unique:80,visits:120}},picks:{day,ids:['grid','balance','wiki','paint'],totals:{grid:3,balance:2,wiki:2,paint:1}}})})}
     return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(key==='livePeak.json'?{count:allowed[key],recordedAt:at}:{count:allowed[key],updatedAt:at})});
    }
    external.push(u.href);return route.fulfill({status:200,contentType:'text/html',body:'Official destination mock'});
   });
   const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url,{waitUntil:'networkidle'});
   assert.equal(external.length,0,'no unrelated background production traffic');
   assert.equal(aggregateReads.length,4);
   assert.ok(await page.evaluate(()=>window.__formLabInitialShifts.reduce((total,value)=>total+value,0)<=0.02),'delayed counts/ranks must not cause appreciable initial layout shift');
   assert.equal(await page.locator('#daily-list a').count(),4);
   assert.match(await page.locator('#rank-source').textContent(),/모델 4/);
   assert.equal(await page.locator('#goal-progress').getAttribute('value'),'1227');
   assert.equal(await page.locator('#visitor-total').textContent(),'1,227명');
   assert.equal(await page.locator('#visitor-peak').textContent(),'12명');
   assert.equal(await page.locator('#visitor-live').textContent(),'1명');
   if(width===320)assert.match(await page.locator('#visitor-source').textContent(),/지연/);
   assert.equal(await page.locator('.catalog-thumb:visible').count(),43);
   const parking=page.locator('.catalog-item').filter({has:page.locator('.catalog-card[href$="/parking.html"]')});
   const grid=page.locator('.catalog-item').filter({has:page.locator('.catalog-card[href$="/grid.html"]')});
   assert.equal(await parking.locator('progress.quality-track').getAttribute('max'),'10');
   assert.equal(await parking.locator('progress.quality-track').evaluate(p=>p.value),8.5);
   assert.match(await parking.locator('.quality-head').textContent(),/8\.50\/10/);
   assert.match(await parking.locator('.quality-note').textContent(),/14% · 실행 미검증/);
   assert.equal(await grid.locator('progress.quality-track').count(),0);
   assert.match(await grid.locator('.quality-card').textContent(),/평가 대기.*점수 없음/);
   const expected=await page.evaluate(()=>[...document.querySelectorAll('.catalog-item')].every(item=>{const url=item.querySelector('.catalog-card').href,p=window.FormLabRank.project(url),fw=p?window.FormLabRank.fwes(p.name):null,bar=item.querySelector('progress.quality-track');return fw==null?!bar:bar?.value===fw&&bar?.max===10}));assert.ok(expected,'every progress bar uses exact FWES metadata, pending is not zero');

   assert.equal(await page.locator('[data-view="home"]').getAttribute('aria-pressed'),'true');
   const layout=()=>page.locator('html').getAttribute('data-layout');
   const columns=()=>page.locator('#catalog').evaluate(n=>getComputedStyle(n).gridTemplateColumns.split(' ').length);
   const cardDirection=()=>page.locator('.catalog-card:visible').first().evaluate(n=>getComputedStyle(n).flexDirection);
   const openSettings=()=>page.locator('#layout-settings').click();
   const closeSettings=()=>page.locator('#layout-dialog .layout-done').click();
   const assertNoOverflow=async()=>{const sizes=await page.evaluate(()=>({view:document.documentElement.clientWidth,page:document.documentElement.scrollWidth,actions:[...document.querySelectorAll('.catalog-item:not([hidden]) .card-actions')].map(x=>[x.clientWidth,x.scrollWidth])}));assert.ok(sizes.page<=sizes.view+1,JSON.stringify(sizes));assert.ok(sizes.actions.every(([a,b])=>b<=a+1),JSON.stringify(sizes))};
   assert.equal(await layout(),'grid');assert.equal(await columns(),width<=850?2:3);assert.equal(await cardDirection(),'column');await assertNoOverflow();
   // Changing the layout does not discard active search or catalog filters.
   await page.locator('#search').fill('주차');await openSettings();assert.equal(await page.locator('#layout-dialog').isVisible(),true);
   assert.equal(await page.locator('[name="hub-layout"][value="grid"]').isChecked(),true);
   await page.locator('[name="hub-layout"][value="list"]').check();assert.equal(await layout(),'list');assert.equal(await columns(),1);assert.equal(await cardDirection(),'row');
   await closeSettings();assert.equal(await page.locator('#layout-dialog').isVisible(),false);assert.equal(await page.locator('#layout-settings').evaluate(n=>n===document.activeElement),true);
   assert.equal(await page.locator('#search').inputValue(),'주차');assert.equal(await page.locator('.catalog-card:visible').count(),1);await assertNoOverflow();
   await page.reload({waitUntil:'networkidle'});assert.equal(await layout(),'list');assert.equal(await columns(),1);assert.equal(await page.locator('.featured-card').first().evaluate(n=>getComputedStyle(n).display),'flex');
   await page.locator('.catalog-item:visible').first().locator('.rank-info').click();assert.equal(await page.locator('#rank-dialog').isVisible(),true);await page.locator('#rank-dialog button').click();
   assert.equal(await parking.locator('progress.quality-track').evaluate(p=>p.value),8.5);await assertNoOverflow();if(process.env.FORMLAB_SCREENSHOTS){await page.locator('#browse').scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/formlab-list-'+width+'.png'})}
   await openSettings();assert.equal(await page.locator('[name="hub-layout"][value="list"]').isChecked(),true);await page.locator('[name="hub-layout"][value="grid"]').check();await closeSettings();assert.equal(await columns(),width<=850?2:3);assert.equal(await layout(),'grid');await assertNoOverflow();
   if(process.env.FORMLAB_SCREENSHOTS){await page.locator('#browse').scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/formlab-grid-'+width+'.png'})}
   await page.reload({waitUntil:'networkidle'});assert.equal(await layout(),'grid');

   if(width<700)assert.equal(await page.locator('.nav').evaluate(el=>getComputedStyle(el).position),'fixed');
   await page.locator('[data-view="game"]').click();
   assert.equal(await page.locator('#welcome').isVisible(),false);
   await page.locator('[data-view="home"]').click();
   assert.equal(await page.locator('.featured-card:visible').count(),4);
   assert.equal(await page.locator('.catalog-card:visible').count(),43);
   assert.equal(await page.locator('#result').textContent(),'43개 프로젝트');
   const metrics=await page.evaluate(()=>({width:document.documentElement.clientWidth,total:document.documentElement.scrollWidth,first:document.querySelector('.featured-card').getBoundingClientRect().top,viewport:innerHeight,links:[...document.querySelectorAll('.catalog-card')].map(a=>a.href)}));
   assert.ok(metrics.total<=metrics.width+1,JSON.stringify(metrics));
   assert.ok(metrics.first<metrics.viewport/2+30,'game cards should start near top of viewport');
   assert.equal(metrics.links.length,73);
   assert.equal(new Set(metrics.links).size,73);
   assert.ok(metrics.links.every(h=>/^https:\/\/semicolonxss\.github\.io\/Formwheel/.test(h)));
   if(process.env.FORMLAB_SCREENSHOTS)await page.screenshot({path:'/tmp/formlab-'+width+'.png',fullPage:false});
   await page.locator('#sort').selectOption('rank');
   assert.equal(await page.locator('.catalog-card:visible').first().locator('strong').textContent(),'FORM PARKING');
   const rank=page.locator('.catalog-item:visible').first().locator('.rank-info');
   assert.match(await rank.textContent(),/FormRank 1[3456]\d점/);
   await rank.click();assert.equal(await page.locator('#rank-dialog').isVisible(),true);
   assert.match(await page.locator('#dialog-body').textContent(),/최근 7일 이용자/);
   assert.match(await page.locator('#dialog-body').textContent(),/80명/);
   assert.match(await page.locator('#dialog-body').textContent(),/14%/);
   await page.locator('#rank-dialog button').click();assert.equal(await page.locator('#rank-dialog').isVisible(),false);
   assert.equal(await rank.evaluate(e=>e===document.activeElement),true);
   await page.locator('.catalog-item:visible').first().locator('.favorite').click();
   await page.locator('#collection').selectOption('favorite');assert.equal(await page.locator('.catalog-card:visible').count(),1);
   await page.reload({waitUntil:'networkidle'});await page.locator('#collection').selectOption('favorite');assert.equal(await page.locator('.catalog-card:visible').count(),1);
   assert.equal(await page.locator('.catalog-item:visible .favorite').getAttribute('aria-pressed'),'true');
   await page.locator('[data-view="home"]').click();
   await page.locator('#difficulty').selectOption('어려움');assert.ok(await page.locator('.catalog-card:visible').count()>0);
   await page.locator('#difficulty').selectOption('all');
   assert.equal(await page.locator('.catalog-card:visible').count(),43);assert.equal(await page.locator('#more').count(),0);
   await page.locator('[data-mode="offline"]').click();
   assert.ok(await page.locator('.catalog-card:visible').count()>0);
   assert.equal(await page.locator('.catalog-card:visible:not([data-offline="offline"])').count(),0);
   await page.locator('[data-view="create"]').click();assert.equal(await page.locator('#event-panel').isVisible(),false);assert.equal(await page.locator('#daily-panel').isVisible(),false);
   assert.equal(await page.locator('#welcome').isVisible(),false);
   assert.equal(await page.locator('.catalog-card:visible').count(),7);
   await page.locator('[data-view="tool"]').click();assert.equal(await page.locator('#result').textContent(),'21개 프로젝트');assert.equal(await page.locator('.catalog-card:visible').count(),21);
   await page.locator('[data-view="event"]').click();assert.equal(await page.locator('#event-panel').isVisible(),true);assert.equal(await page.locator('#daily-panel').isVisible(),false);assert.equal(await page.locator('.catalog-card:visible').count(),4);
   await page.locator('#search').fill('Formwheel');const matches=await page.locator('.catalog-card').evaluateAll(cards=>cards.filter(c=>c.dataset.search.toLocaleLowerCase().includes('formwheel')).length);assert.ok(matches>12);assert.equal(await page.locator('.catalog-card:visible').count(),matches);await page.locator('#search').fill('주차');assert.equal(await page.locator('.catalog-card:visible').count(),1);
   assert.equal(await page.locator('.catalog-card:visible strong').textContent(),'FORM PARKING');
   await page.locator('#search').fill('unfindable-florb');assert.equal(await page.locator('#empty').isVisible(),true);
   await page.locator('#reset').click();assert.equal(await page.locator('#welcome').isVisible(),true);
   assert.deepEqual(errors,[]);assert.equal(external.length,0);
   await page.locator('.featured-card.parking').click();assert.equal(page.url(),'https://semicolonxss.github.io/Formwheel/parking.html');
   await page.goto(url);await page.locator('#collection').selectOption('recent');assert.equal(await page.locator('.catalog-card:visible').count(),1);await page.locator('[data-view="home"]').click();await page.locator('#random').click();await page.waitForURL(/semicolonxss.github.io\/Formwheel/);
   assert.ok(metrics.links.includes(page.url()));
   await context.close();console.log('PASS FormLab Hub '+width+'px: FWES bars, grid/list settings, persistence, launch, categories, search, filters, all matching cards, public aggregate reads');
  }
  const failed=await browser.newContext();
  await failed.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
  const offline=await failed.newPage();await offline.goto(url,{waitUntil:'networkidle'});
  for(const key of ['live','peak','total'])assert.equal(await offline.locator('#visitor-'+key).textContent(),'조회 불가');
  assert.equal(await offline.locator('.featured-card:visible').count(),4);assert.equal(await offline.locator('#sort [value=rank]').evaluate(option=>option.disabled),true);assert.match(await offline.locator('#rank-source').textContent(),/최신 집계 대기/);
  await failed.close();console.log('PASS failed count reads retain playable Hub');
  const c=await browser.newContext({javaScriptEnabled:false});const page=await c.newPage();await page.goto(url);
  assert.equal(await page.locator('.catalog-card:visible').count(),73);assert.equal(await page.locator('html').getAttribute('data-layout'),'grid');assert.equal(await page.locator('#layout-settings').isVisible(),false);await c.close();
  console.log('PASS no-JS catalog remains usable');
  const blocked=await browser.newContext({viewport:{width:390,height:844}});await blocked.addInitScript(()=>{Storage.prototype.getItem=function(){throw Error('blocked')};Storage.prototype.setItem=function(){throw Error('blocked')}});await blocked.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());const bp=await blocked.newPage();await bp.goto(url,{waitUntil:'networkidle'});assert.equal(await bp.locator('html').getAttribute('data-layout'),'grid');await bp.locator('#layout-settings').click();await bp.locator('[name="hub-layout"][value="list"]').check();assert.equal(await bp.locator('html').getAttribute('data-layout'),'list');assert.match(await bp.locator('#layout-feedback').textContent(),/이번 방문에만/);await blocked.close();console.log('PASS storage blocked: layout still switches in session');

 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
