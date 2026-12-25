'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const allowed=new Set(['hub.html','assets/formwheel-favicon.svg']);
const server=http.createServer((req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.replace(/^\/FormLab\//,'');
 if(!allowed.has(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',file.endsWith('.svg')?'image/svg+xml':'text/html; charset=utf-8');
 res.end(fs.readFileSync(path.join(root,file)));
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true,...(process.env.FORMLAB_CHROMIUM?{executablePath:process.env.FORMLAB_CHROMIUM}:{})});
 try{
  const url='http://127.0.0.1:'+server.address().port+'/FormLab/hub.html';
  for(const width of [320,390,768,1280]){
   const context=await browser.newContext({viewport:{width,height:844},isMobile:width<600,hasTouch:width<600});
   const external=[],errors=[];
   await context.route('**/*',route=>{
    const u=new URL(route.request().url());
    if(u.hostname==='127.0.0.1')return route.continue();
    external.push(u.href);return route.fulfill({status:200,contentType:'text/html',body:'Official destination mock'});
   });
   const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto(url,{waitUntil:'networkidle'});
   assert.equal(external.length,0,'no background production traffic');
   assert.equal(await page.locator('.featured-card:visible').count(),4);
   assert.equal(await page.locator('.catalog-card:visible').count(),12);
   assert.equal(await page.locator('#result').textContent(),'43개 프로젝트');
   const metrics=await page.evaluate(()=>({width:document.documentElement.clientWidth,total:document.documentElement.scrollWidth,first:document.querySelector('.featured-card').getBoundingClientRect().top,viewport:innerHeight,links:[...document.querySelectorAll('.catalog-card')].map(a=>a.href)}));
   assert.ok(metrics.total<=metrics.width+1,JSON.stringify(metrics));
   assert.ok(metrics.first<metrics.viewport/2+20,'game cards should start near top of viewport');
   assert.equal(metrics.links.length,73);
   assert.equal(new Set(metrics.links).size,73);
   assert.ok(metrics.links.every(h=>/^https:\/\/semicolonxss\.github\.io\/Formwheel/.test(h)));
   if(process.env.FORMLAB_SCREENSHOTS)await page.screenshot({path:'/tmp/formlab-'+width+'.png',fullPage:false});
   await page.locator('#more').click();assert.equal(await page.locator('.catalog-card:visible').count(),24);
   await page.locator('[data-mode="offline"]').click();
   assert.ok(await page.locator('.catalog-card:visible').count()>0);
   assert.equal(await page.locator('.catalog-card:visible:not([data-offline="offline"])').count(),0);
   await page.locator('[data-view="create"]').click();
   assert.equal(await page.locator('#welcome').isVisible(),false);
   assert.equal(await page.locator('.catalog-card:visible').count(),7);
   await page.locator('[data-view="tool"]').click();assert.equal(await page.locator('#result').textContent(),'21개 프로젝트');
   await page.locator('[data-view="event"]').click();assert.equal(await page.locator('.catalog-card:visible').count(),4);
   await page.locator('#search').fill('주차');assert.equal(await page.locator('.catalog-card:visible').count(),1);
   assert.equal(await page.locator('.catalog-card:visible strong').textContent(),'FORM PARKING');
   await page.locator('#search').fill('unfindable-florb');assert.equal(await page.locator('#empty').isVisible(),true);
   await page.locator('#reset').click();assert.equal(await page.locator('#welcome').isVisible(),true);
   assert.deepEqual(errors,[]);assert.equal(external.length,0);
   await page.locator('.featured-card.parking').click();assert.equal(page.url(),'https://semicolonxss.github.io/Formwheel/parking.html');
   await page.goto(url);await page.locator('#random').click();await page.waitForURL(/semicolonxss.github.io\/Formwheel/);
   assert.ok(metrics.links.includes(page.url()));
   await context.close();console.log('PASS FormLab Hub '+width+'px: launch, categories, search, filters, pagination, no background production traffic');
  }
  const c=await browser.newContext({javaScriptEnabled:false});const page=await c.newPage();await page.goto(url);
  assert.equal(await page.locator('.catalog-card:visible').count(),73);await c.close();
  console.log('PASS no-JS catalog remains usable');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
