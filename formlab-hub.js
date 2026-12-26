/* Standalone FormLab UI. Local preferences only; four exact public aggregate GETs across Hub. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),model=window.FormLabRank,cards=[...document.querySelectorAll('.catalog-card')],views=[...document.querySelectorAll('[data-view]')],modes=[...document.querySelectorAll('#filters [data-mode]')],search=$('search');
 const labels={home:'모든 게임',game:'모든 게임',create:'창작 프로젝트',tool:'도구',event:'이벤트'},map=new Map(cards.map(c=>[c.href,c]));
 const state={view:'home',mode:'all',sort:'default',difficulty:'all',collection:'all'};
 let ranking={rows:new Map(),picks:[],fresh:false,at:null},rankLoaded=false,rankFailed=false,trigger=null,dailySignature='';
 const rankViews=new Map();
 function getLocal(key){try{const v=JSON.parse(localStorage.getItem('formlab-hub:'+key)||'[]');return Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&map.has(x)))].slice(0,73):[]}catch{return []}}
 function saveLocal(key,value){try{localStorage.setItem('formlab-hub:'+key,JSON.stringify(value))}catch{/* usable in-memory */}}
 let favorites=getLocal('favorites'),recent=getLocal('recent');
 // The view preference is local-only and independent of sorting, filtering or ranking.
 const layoutKey='formlab-hub:layout',layoutDialog=$('layout-dialog'),settingsButton=$('layout-settings'),layoutInputs=[...layoutDialog.querySelectorAll('[name="hub-layout"]')];
 let layoutStorageAvailable=true;function readLayout(){try{const value=localStorage.getItem(layoutKey);layoutStorageAvailable=true;return value==='list'?'list':'grid'}catch{layoutStorageAvailable=false;return 'grid'}}
 function applyLayout(value,persist=false){const layout=value==='list'?'list':'grid';document.documentElement.dataset.layout=layout;layoutInputs.forEach(input=>input.checked=input.value===layout);let saved=layoutStorageAvailable;if(persist){try{localStorage.setItem(layoutKey,layout);saved=layoutStorageAvailable=true}catch{saved=layoutStorageAvailable=false}}$('layout-feedback').textContent=(layout==='list'?'리스트형':'그리드형')+' 적용 중 · '+(saved?'이 브라우저에 저장됩니다.':'저장할 수 없어 이번 방문에만 적용됩니다.')}
 applyLayout(readLayout());settingsButton.hidden=false;settingsButton.addEventListener('click',()=>{layoutDialog.showModal();layoutInputs.find(input=>input.checked)?.focus()});layoutInputs.forEach(input=>input.addEventListener('change',()=>{if(input.checked)applyLayout(input.value,true)}));layoutDialog.addEventListener('close',()=>settingsButton.focus());layoutDialog.addEventListener('click',e=>{if(e.target===layoutDialog)layoutDialog.close()});window.addEventListener('storage',e=>{if(e.key===layoutKey||e.key===null)applyLayout(readLayout())});

 const el=(tag,cls,content)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(content!=null)n.textContent=content;return n};
 const info=url=>model?.project(url),score=url=>ranking.rows.get(url),fmt=n=>n.toLocaleString('ko-KR',{maximumFractionDigits:2}),signed=n=>(n>0?'+':'')+fmt(n);
 function miniLink(url,sub){const c=map.get(url),p=info(url);if(!c)return null;const a=el('a');a.href=url;a.referrerPolicy='no-referrer';a.append(el('span','mini-icon',p?.icon||c.querySelector('.thumb-icon')?.textContent||'✦'));const body=el('span','mini-copy');body.append(el('strong','',c.querySelector('strong').textContent));if(sub)body.append(el('small','',sub));a.append(body);return a}
 function shelf(){const urls=[...new Set([...favorites,...recent])].slice(0,4);$('shelf-list').replaceChildren(...urls.map(url=>miniLink(url,favorites.includes(url)?'즐겨찾기':'최근 연 프로젝트')).filter(Boolean));$('shelf').hidden=!urls.length||state.view!=='home'}
 function remember(url){if(!map.has(url))return;recent=[url,...recent.filter(x=>x!==url)].slice(0,12);saveLocal('recent',recent);shelf()}
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&map.has(a.href))remember(a.href)});
 function favorite(url,button){const had=favorites.includes(url);favorites=had?favorites.filter(x=>x!==url):[url,...favorites];saveLocal('favorites',favorites);button.setAttribute('aria-pressed',String(!had));button.textContent=had?'☆':'★';shelf();if(state.collection==='favorite')sync()}
 function renderRank(){
  const t=ranking.at?new Date(ranking.at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}):'';
  $('rank-source').textContent=ranking.fresh?'FORM RANK · 정식 모델 '+ranking.model+' · '+t+' KST · HUB 전체 기준 · 카탈로그 스냅샷'+(rankFailed?' · 갱신 지연':''):'FORM RANK · '+(rankLoaded?'최신 집계 대기 (점수 미표시)':'정식 공개 집계 확인 중…');
  $('sort').querySelector('[value="rank"]').disabled=!ranking.fresh;
  const rankSort=state.sort==='rank';if(!ranking.fresh&&rankSort){state.sort='default';$('sort').value='default'}
  for(const [url,view] of rankViews){const row=score(url),value=row?fmt(row.score)+'점':'· 대기';if(view.value&&view.value.textContent!==value){view.value.textContent=value;view.button.setAttribute('aria-label',view.name+' FormRank '+value+' · 상세 보기')}}
  const signature=ranking.picks.map(p=>p.project.url+':'+p.slot+':'+p.bonus).join('|');if(signature!==dailySignature){dailySignature=signature;$('daily-list').replaceChildren(...ranking.picks.map(p=>miniLink(p.project.url,p.slot+'픽 · +'+p.bonus+'점')).filter(Boolean))}
  $('daily-status').textContent=ranking.picks.length===4?'정식 공개 추천 · 매일 00:00 KST':rankLoaded?'오늘의 공개 추천 집계 대기 · 점수는 임의로 만들지 않아요.':'정식 HUB 공개 추천 확인 중…';
  if(rankSort)sync();
 }
 function showRank(card,button){
  trigger=button;const url=card.href,p=info(url),row=score(url),name=card.querySelector('strong').textContent,box=$('dialog-body');box.replaceChildren();
  const head=el('div','dialog-header'),copy=el('div');copy.append(el('p','eyebrow','FORM RANK · PROJECT DETAIL'));const title=el('h2','',name);title.id='dialog-title';copy.append(title);const close=el('button','','×');close.type='button';close.setAttribute('aria-label','상세 닫기');close.addEventListener('click',()=>$('rank-dialog').close());head.append(copy,close);box.append(head);
  if(row){box.append(el('div','rank-big',fmt(row.score)+'점'),el('p','small-note',(row.tied?'공동 ':'')+row.rank+'위 · 정식 전체 카탈로그'+(row.delta==null?'':' · 전일 대비 '+signed(row.delta)+'점')+(row.rankDelta==null?'':row.rankDelta===0?' · 순위 유지':' · 순위 '+signed(row.rankDelta))));
   const parts=el('div','rank-parts');for(const part of [{label:'기본 점수',points:100},...row.parts]){const r=el('div');r.append(el('span','',part.label),el('b',part.points<0?'negative':'positive',part.label==='기본 점수'?'100':signed(part.points)));parts.append(r)}box.append(parts,el('p','small-note','동점 기준 · 감점 합계 '+fmt(row.penalty)+'점 · 가산 항목 '+row.positiveCount+'개'));
   if(row.visitorCounts)box.append(el('p','small-note','누적 고유 방문 '+fmt(row.visitorCounts.unique)+'명 · 누적 방문 '+fmt(row.visitorCounts.visits)+'회'));
   if(!row.activityKnown)box.append(el('p','small-note','활동 지표 집계 대기 · 5명 미만 또는 미수집 데이터는 비공개'));
  }else box.append(el('p','small-note',p?'최신 공개 FormRank 점수 조회 대기 중입니다.':'이 이벤트는 정식 FormRank 카탈로그에 포함되지 않습니다.'));
  if(p){const fw=model.fwes(p.name),q=el('div','quality-box');q.append(el('strong','',fw==null?'FWES 품질 · 평가 대기':'FWES 잠정 품질 '+fw.toFixed(2)+'/10'));if(fw!=null){const bar=el('progress');bar.max=10;bar.value=fw;bar.setAttribute('aria-label','FWES 잠정 품질 점수');q.append(bar,el('p','','정적 소스 평가 · 배점 14%만 검증 · 실제 실행 미검증'))}else q.append(el('p','','점수 없음 · 전체 실행 미검증'));box.append(q);const review=model.review(p.name);if(review)box.append(el('div','notice','Firebase '+review.stage+' · '+review.description+' (정식 허브 공지 스냅샷)'));box.append(el('p','small-note','난이도: '+(p.difficulty||'미분류')+' · 등록: '+(p.addedAt?.slice(0,10)||'미확인')))}
  const a=el('a','simple-link','정식 프로젝트 열기 ↗');a.href=url;a.referrerPolicy='no-referrer';box.append(a);$('rank-dialog').showModal();close.focus();
 }
 $('rank-dialog').addEventListener('close',()=>{trigger?.focus();trigger=null});$('rank-dialog').addEventListener('click',e=>{if(e.target===$('rank-dialog'))$('rank-dialog').close()});
 // Only published FWES source-review values get a determinate progress bar.
 function qualityCard(project){
  const fw=project?model.fwes(project.name):null,quality=el('div','quality-card'),head=el('div','quality-head');
  const known=Number.isFinite(fw)&&fw>=0&&fw<=10;
  head.append(el('span','',known?'FWES 잠정':'FWES'),el('strong','',known?fw.toFixed(2)+'/10':project?'평가 대기':'평가 대상 아님'));quality.append(head);
  if(known){const bar=el('progress','quality-track');bar.max=10;bar.value=fw;bar.setAttribute('aria-label',project.name+' FWES 잠정 품질');bar.setAttribute('aria-valuetext',fw.toFixed(2)+'/10 · 정적 검증 배점 14% · 실행 미검증');quality.append(bar,el('small','quality-note','정적 평가 14% · 실행 미검증'));quality.dataset.status='reviewed'}
  else{const track=el('span','quality-track quality-pending');track.setAttribute('aria-hidden','true');quality.append(track,el('small','quality-note',project?'점수 없음 · 실행 미검증':'정식 FWES 목록 외'));quality.dataset.status='pending'}
  return quality;
 }
 // Hydrate the static catalog when present. Fallback builds actions if a later
 // catalog snapshot contains bare links instead of pre-rendered item wrappers.
 for(const card of cards){
  const p=info(card.href),name=card.querySelector('strong').textContent;
  let wrap=card.closest('.catalog-item'),rank=wrap?.querySelector('.rank-info'),star=wrap?.querySelector('.favorite');
  if(!wrap||!rank||!star){
   if(!wrap){wrap=el('div','catalog-item');wrap.dataset.category=card.dataset.category;card.before(wrap);wrap.append(card)}
   wrap.querySelector('.card-actions')?.remove();
   const actions=el('div','card-actions');rank=el('button','rank-info');star=el('button','favorite');rank.type=star.type='button';rank.setAttribute('aria-haspopup','dialog');
   if(p)rank.append(el('span','rank-label','FormRank '),el('span','rank-value','· 대기'));else rank.textContent='상세 정보';
   rank.setAttribute('aria-label',name+' '+rank.textContent+' · 상세 보기');
   star.setAttribute('aria-label',name+' 즐겨찾기');actions.append(rank,star,qualityCard(p));wrap.append(actions);
  }
  const isFavorite=favorites.includes(card.href);star.textContent=isFavorite?'★':'☆';star.setAttribute('aria-pressed',String(isFavorite));
  rank.addEventListener('click',()=>showRank(card,rank));star.addEventListener('click',()=>favorite(card.href,star));
  rankViews.set(card.href,{button:rank,value:rank.querySelector('.rank-value'),name});
 }
 function sync(){const {view,mode,sort,difficulty,collection}=state,q=search.value.trim().toLocaleLowerCase(),query=q.split(/\s+/).filter(Boolean);$('welcome').hidden=!!q||view!=='home';$('discovery').hidden=!!q||!['home','event'].includes(view);$('daily-panel').hidden=view!=='home';$('event-panel').hidden=!['home','event'].includes(view);$('filters').hidden=!!q||!['home','game'].includes(view);$('clear-search').hidden=!q;$('browse-title').textContent=q?'검색 결과':collection==='favorite'?'즐겨찾기':collection==='recent'?'최근 연 프로젝트':labels[view];views.forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.view===view)));modes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  let matched=cards.filter(c=>{const d=c.dataset;if(collection==='favorite'&&!favorites.includes(c.href)||collection==='recent'&&!recent.includes(c.href))return false;if(difficulty!=='all'&&info(c.href)?.difficulty!==difficulty)return false;if(q)return query.every(t=>d.search.toLocaleLowerCase().includes(t));if(collection!=='all')return true;if(view==='event')return d.event==='true';if(d.category!==(view==='home'?'game':view))return false;return mode==='all'||!['home','game'].includes(view)||(mode==='offline'?d.offline==='offline':d.mode===mode||d.mode==='both')});
  if(sort==='rank')matched.sort((a,b)=>(score(a.href)?.displayOrder??Infinity)-(score(b.href)?.displayOrder??Infinity));else if(sort==='name')matched.sort((a,b)=>a.querySelector('strong').textContent.localeCompare(b.querySelector('strong').textContent,'ko'));else if(sort==='new')matched.sort((a,b)=>(Date.parse(info(b.href)?.addedAt)||0)-(Date.parse(info(a.href)?.addedAt)||0));else if(collection==='recent')matched.sort((a,b)=>recent.indexOf(a.href)-recent.indexOf(b.href));
  const set=new Set(matched),catalog=$('catalog');for(const c of cards)c.parentElement.hidden=!set.has(c);
  // Keep every match in the list. Only move nodes whose order actually changes.
  const visible=[...catalog.children].filter(item=>!item.hidden);if(matched.some((c,i)=>c.parentElement!==visible[i])){const fragment=document.createDocumentFragment();for(const c of matched)fragment.append(c.parentElement);catalog.prepend(fragment)}
  $('result').textContent=matched.length+'개 프로젝트';$('empty').hidden=matched.length!==0;shelf();
 }
 function reset(v='home'){Object.assign(state,{view:v,mode:'all',sort:'default',difficulty:'all',collection:'all'});for(const id of ['sort','difficulty','collection'])$(id).value=state[id];search.value='';sync();window.scrollTo(0,0)}
 views.forEach(b=>b.addEventListener('click',()=>reset(b.dataset.view)));modes.forEach(b=>b.addEventListener('click',()=>{state.mode=b.dataset.mode;sync()}));for(const id of ['sort','difficulty','collection'])$(id).addEventListener('change',()=>{state[id]=$(id).value;sync()});search.addEventListener('input',()=>{sync()});search.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;const q=search.value.trim().toLocaleLowerCase();const exact=cards.filter(c=>c.querySelector('strong').textContent.toLocaleLowerCase()===q);if(exact.length===1){e.preventDefault();remember(exact[0].href);location.assign(exact[0].href)}});$('clear-search').addEventListener('click',()=>{search.value='';sync();search.focus()});$('reset').addEventListener('click',()=>reset());$('random').addEventListener('click',()=>{const pool=cards.filter(c=>c.dataset.category==='game'&&c.dataset.offline==='offline'&&c.dataset.mode!=='multi');if(pool.length){const url=pool[Math.floor(Math.random()*pool.length)].href;remember(url);location.assign(url)}});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!$('rank-dialog').open&&!layoutDialog.open){e.preventDefault();search.focus()}});
 $('browse-extras').hidden=false;$('rank-source').hidden=false;sync();delete document.documentElement.dataset.catalogBoot;renderRank();
 let snapshot=null,loading=false,lastTry=0;
 function reconcile(){ranking=model?.calculate(snapshot)||{rows:new Map(),picks:[],fresh:false,at:null};renderRank()}
 async function refreshRank(){if(loading||document.hidden||Date.now()-lastTry<30000)return;lastTry=Date.now();loading=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),5000);try{const res=await fetch('https://formwheel-default-rtdb.firebaseio.com/formwheelV2/publicVisitorCounts/formRank.json',{method:'GET',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal});if(!res.ok)throw Error('unavailable');const data=await res.json();if(!model?.validSnapshot(data,Date.now()))throw Error('invalid');snapshot=data;rankFailed=false}catch{rankFailed=true}finally{clearTimeout(timer);loading=false;rankLoaded=true;reconcile()}}
 refreshRank();setInterval(refreshRank,300000);setInterval(reconcile,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){reconcile();refreshRank()}});
})();
