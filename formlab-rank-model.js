/* FormLab read-only replica. Pure ranking calculation and public project metadata
 * from Formwheel/assets/app.js @ 07be93a56b0ea405b0e3f71bc2d4c2164bc83b72. No production runtime/SDK. */
(()=>{
'use strict';
const projects=[{"name":"FORM PARKING","url":"https://semicolonxss.github.io/Formwheel/parking.html","addedAt":"2026-12-20T02:00:00Z","difficulty":"보통","recent":true,"icon":"🚗"},{"name":"FORM NEXUS","url":"https://semicolonxss.github.io/Formwheel/nexus.html","addedAt":"2026-12-19T10:15:00Z","difficulty":"쉬움","recent":true,"icon":"✦"},{"name":"FORMWHEEL CTF","url":"https://semicolonxss.github.io/Formwheel/CTF.html","addedAt":"2026-12-19T06:00:00Z","difficulty":"보통","recent":true,"icon":"🔐"},{"name":"억까 맞추기.io","url":"https://semicolonxss.github.io/Formwheel/eokgga.html","addedAt":"2026-12-18T04:00:00Z","difficulty":"어려움","recent":true,"icon":"🤯"},{"name":"Escape","url":"https://semicolonxss.github.io/Formwheel/escape.html","addedAt":"2026-12-15T01:21:00Z","difficulty":"보통","recent":true,"icon":"🧭"},{"name":"TWO","url":"https://semicolonxss.github.io/Formwheel/two.html","addedAt":"2026-12-05T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"💬"},{"name":"DUAL ORBIT","url":"https://semicolonxss.github.io/Formwheel/dual-orbit.html","addedAt":"2026-12-03T00:00:00Z","difficulty":"어려움","recent":true,"icon":"🪐"},{"name":"Polyrhythm","url":"https://semicolonxss.github.io/Formwheel/polyrhythm.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"어려움","recent":true,"icon":"🌀"},{"name":"Pulse","url":"https://semicolonxss.github.io/Formwheel/pulse.html","addedAt":"2026-12-02T00:00:00Z","difficulty":"어려움","recent":true,"icon":"⚡"},{"name":"TIME CAPSULE","url":"https://semicolonxss.github.io/Formwheel/time-capsule.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"⏳"},{"name":"UNITE FINALE","url":"https://semicolonxss.github.io/Formwheel/unite.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"✨"},{"name":"SECOL LAB","url":"https://semicolonxss.github.io/Formwheel/secol-lab.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"보통","recent":true,"icon":"🔬"},{"name":"PLAY PASSPORT","url":"https://semicolonxss.github.io/Formwheel/passport.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🛂"},{"name":"명예의 전당","url":"https://semicolonxss.github.io/Formwheel/hall-of-fame.html","addedAt":"2026-11-21T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🏆"},{"name":"AFTERBEAT","url":"https://semicolonxss.github.io/Formwheel/afterbeat.html","addedAt":"2026-11-20T00:00:00Z","difficulty":"어려움","recent":true,"icon":"🎵"},{"name":"Workshop","url":"https://semicolonxss.github.io/Formwheel/workshop/","addedAt":"2026-11-19T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🎨"},{"name":"Typing Lab","url":"https://semicolonxss.github.io/Formwheel/typing.html","addedAt":"2026-11-18T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"⌨️"},{"name":"CITY TYCOON","url":"https://semicolonxss.github.io/Formwheel/tycoon/","addedAt":"2026-11-17T03:51:00Z","difficulty":"쉬움","recent":true,"icon":"🏙️"},{"name":"RULETORY","url":"https://semicolonxss.github.io/Formwheel_Ruletory/","addedAt":"2026-11-17T00:00:00Z","difficulty":"보통","recent":true,"icon":"🏭"},{"name":"Grid","url":"https://semicolonxss.github.io/Formwheel/grid.html","addedAt":"2026-11-16T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🧩"},{"name":"PIXEL WAR","url":"https://semicolonxss.github.io/Formwheel/pixel-war.html","addedAt":"2026-11-15T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🎨"},{"name":"Optical Chaos","url":"https://semicolonxss.github.io/Formwheel/optical-chaos-v4.html","addedAt":"2026-11-09T00:00:00Z","difficulty":"보통","recent":true,"icon":"🌈"},{"name":"Random Lab","url":"https://semicolonxss.github.io/Formwheel/random-lab.html","addedAt":"2026-12-02T05:06:13Z","indexedAt":"2026-12-02T05:06:13Z","difficulty":"보통","recent":false,"icon":"🎲"},{"name":"CODE","url":"https://semicolonxss.github.io/Formwheel/code.html","addedAt":"2026-12-02T05:06:13Z","indexedAt":"2026-12-02T05:06:13Z","difficulty":"보통","recent":false,"icon":"💻"},{"name":"DAILY CHALLENGE","url":"https://semicolonxss.github.io/Formwheel/daily-challenge.html","addedAt":"2026-12-02T05:06:13Z","indexedAt":"2026-12-02T05:06:13Z","difficulty":"보통","recent":false,"icon":"📅"},{"name":"Formwheel SNS","url":"https://semicolonxss.github.io/Formwheel/sns.html","addedAt":"2026-11-11T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"💬"},{"name":"BETA LAB","url":"https://semicolonxss.github.io/Formwheel/beta-lab.html","addedAt":"2026-11-10T00:00:00Z","difficulty":"보통","recent":true,"icon":"🧪"},{"name":"Rapid 2.0","url":"https://semicolonxss.github.io/Formwheel/rapid-2.html","addedAt":"2026-11-08T00:00:00Z","difficulty":"보통","recent":true,"icon":"🪙"},{"name":"Game Festival","url":"https://semicolonxss.github.io/Formwheel/festival.html","addedAt":"2026-11-08T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"🎮"},{"name":"Party","url":"https://semicolonxss.github.io/Formwheel/party.html","addedAt":"2026-11-08T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"👥"},{"name":"Sudoku","url":"https://semicolonxss.github.io/Formwheel/sudoku.html","addedAt":"2026-11-04T03:50:00Z","difficulty":"보통","recent":true,"icon":"🧩"},{"name":"Calendar","url":"https://semicolonxss.github.io/Formwheel/calendar.html","addedAt":"2026-10-31T00:00:00Z","difficulty":"쉬움","recent":true,"icon":"📅"},{"name":"EDU","url":"https://semicolonxss.github.io/Formwheel/edu.html","addedAt":"2026-10-30T00:00:00Z","difficulty":"보통","recent":true,"icon":"🎓"},{"name":"Sports","url":"https://semicolonxss.github.io/Formwheel/sports/","addedAt":"2026-10-24T06:45:00Z","difficulty":"쉬움","recent":true,"icon":"⚽"},{"name":"Board","url":"https://semicolonxss.github.io/Formwheel/board/","addedAt":"2026-10-24T05:30:00Z","difficulty":"보통","recent":true,"icon":"♟️"},{"name":"SYNC","url":"https://semicolonxss.github.io/Formwheel_Sync/","addedAt":"2026-10-22T06:00:00Z","difficulty":"쉬움","recent":true,"icon":"🧠"},{"name":"Scribble","url":"https://semicolonxss.github.io/Formwheel_Scribble/","addedAt":"2026-10-22T04:00:00Z","difficulty":"쉬움","recent":true,"icon":"🎨"},{"name":"Paint","url":"https://semicolonxss.github.io/Formwheel_Paint/","addedAt":"2026-10-21T04:26:00Z","difficulty":"쉬움","recent":true,"icon":"🎨"},{"name":"Mix","url":"https://semicolonxss.github.io/Formwheel_Mix/","addedAt":"2026-10-21T00:30:00Z","difficulty":"쉬움","recent":true,"icon":"🎲"},{"name":"Glitch","url":"https://semicolonxss.github.io/Formwheel_Glitch/","addedAt":"2026-10-21T00:00:00Z","difficulty":"보통","recent":true,"icon":"⚡"},{"name":"Maze","url":"https://semicolonxss.github.io/Formwheel_Maze/","addedAt":"2026-10-19T04:40:00Z","difficulty":"어려움","recent":true,"icon":"🌀"},{"name":"Form","url":"https://semicolonxss.github.io/Formwheel_Form/","addedAt":"2026-09-07T10:49:23Z","difficulty":"쉬움","recent":false,"icon":"📝"},{"name":"Wheel","url":"https://semicolonxss.github.io/Formwheel_Wheel/?v=20261008-logo2","addedAt":"2026-09-06T07:44:57Z","difficulty":"쉬움","recent":false,"icon":"🎡"},{"name":"Quiz","url":"https://semicolonxss.github.io/Formwheel_Quiz/","addedAt":"2026-09-08T05:27:28Z","difficulty":"보통","recent":false,"icon":"🧠"},{"name":"Edit","url":"https://semicolonxss.github.io/Formwheel_Edit/","addedAt":"2026-09-24T08:11:08Z","difficulty":"보통","recent":false,"icon":"✏️"},{"name":"Tool","url":"https://semicolonxss.github.io/Formwheel_Tool/?v=20261008-logo2","addedAt":"2026-09-30T00:12:47Z","difficulty":"쉬움","recent":false,"icon":"🛠️"},{"name":"Check","url":"https://semicolonxss.github.io/Formwheel_Check/","addedAt":"2026-10-04T05:19:59Z","difficulty":"쉬움","recent":false,"icon":"✅"},{"name":"Note","url":"https://semicolonxss.github.io/Formwheel_Note/","addedAt":"2026-10-18T07:30:00Z","difficulty":"쉬움","recent":true,"icon":"📔"},{"name":"Chat","url":"https://semicolonxss.github.io/Formwheel_Chat/","addedAt":"2026-09-28T01:14:36Z","difficulty":"보통","recent":false,"icon":"💬"},{"name":"AI","url":"https://semicolonxss.github.io/Formwheel_AI/","addedAt":"2026-10-02T02:27:02Z","difficulty":"어려움","recent":false,"icon":"🤖"},{"name":"Wiki","url":"https://semicolonxss.github.io/Formwheel_Wiki/","addedAt":"2026-10-17T00:00:00Z","difficulty":"보통","recent":true,"icon":"📚"},{"name":"AQS","url":"https://semicolonxss.github.io/Formwheel_AQS/","addedAt":"2026-10-17T00:00:00Z","difficulty":"보통","recent":true,"icon":"🏆"},{"name":"Story","url":"https://semicolonxss.github.io/Formwheel_Story/","addedAt":"2026-10-17T00:00:00Z","difficulty":"보통","recent":true,"icon":"📖"},{"name":"PVP","url":"https://semicolonxss.github.io/Formwheel_PVP/","addedAt":"2026-10-17T11:30:00Z","difficulty":"보통","recent":true,"icon":"⚔️"},{"name":"Territory","url":"https://semicolonxss.github.io/Formwheel_Territory/","addedAt":"2026-10-11T04:20:00Z","difficulty":"보통","recent":true,"icon":"🗺️"},{"name":"Cook","url":"https://semicolonxss.github.io/Formwheel_Cook/","addedAt":"2026-10-07T02:19:49Z","difficulty":"보통","recent":false,"icon":"🍳"},{"name":"Bomb","url":"https://semicolonxss.github.io/Formwheel_Bomb/","addedAt":"2026-09-10T00:28:18Z","difficulty":"보통","recent":false,"icon":"💣"},{"name":"Wheel Battle","url":"https://semicolonxss.github.io/Formwheel_WheelB/","addedAt":"2026-09-10T00:41:31Z","difficulty":"보통","recent":false,"icon":"⚔️"},{"name":"Reflex","url":"https://semicolonxss.github.io/Formwheel_Reflex/","addedAt":"2026-09-10T11:26:35Z","difficulty":"쉬움","recent":false,"icon":"⚡"},{"name":"Spy","url":"https://semicolonxss.github.io/Formwheel_Spy/","addedAt":"2026-09-10T11:18:07Z","difficulty":"보통","recent":false,"icon":"🕵️"},{"name":"Clicker","url":"https://semicolonxss.github.io/Formwheel_Clicker/","addedAt":"2026-09-15T12:00:53Z","difficulty":"쉬움","recent":false,"icon":"🖱️"},{"name":"Dice Duel","url":"https://semicolonxss.github.io/Formwheel_DiceDuel/","addedAt":"2026-09-13T05:53:08Z","difficulty":"보통","recent":false,"icon":"🎲"},{"name":"Marble","url":"https://semicolonxss.github.io/Formwheel_Marble/","addedAt":"2026-09-14T02:03:31Z","difficulty":"보통","recent":false,"icon":"🎱"},{"name":"GCrown","url":"https://semicolonxss.github.io/Formwheel_GCrown/","addedAt":"2026-09-22T02:36:07Z","difficulty":"어려움","recent":false,"icon":"👑"},{"name":"Fate","url":"https://semicolonxss.github.io/Formwheel_Fate/","addedAt":"2026-09-17T00:37:08Z","difficulty":"보통","recent":false,"icon":"🎡"},{"name":"Time","url":"https://semicolonxss.github.io/Formwheel_Time/?v=20261008-logo2","addedAt":"2026-09-22T01:28:52Z","difficulty":"보통","recent":false,"icon":"⏱️"},{"name":"Music","url":"https://semicolonxss.github.io/Formwheel_Music/","addedAt":"2026-09-26T09:38:35Z","difficulty":"어려움","recent":false,"icon":"🎵"},{"name":"Piano","url":"https://semicolonxss.github.io/Formwheel_Piano/","addedAt":"2026-09-21T01:16:37Z","difficulty":"보통","recent":false,"icon":"🎹"},{"name":"Balance","url":"https://semicolonxss.github.io/Formwheel_Balance/","addedAt":"2026-09-20T08:29:49Z","difficulty":"어려움","recent":false,"icon":"⚖️"},{"name":"Vault","url":"https://semicolonxss.github.io/Formwheel_Vault/","addedAt":"2026-09-21T05:21:53Z","difficulty":"보통","recent":false,"icon":"🔒"},{"name":"Risk","url":"https://semicolonxss.github.io/Formwheel_Risk/","addedAt":"2026-09-10T04:38:03Z","difficulty":"어려움","recent":false,"icon":"🎲"}];
const constructionWarnings = {
    "Battle": "온라인 방 만들기·참가와 퀴즈 목록 불러오기",
  "Risk": "온라인 방 만들기·참가",
  "GCrown": "온라인 방 만들기·참가",
  "Time": "온라인 방 만들기·참가와 순위표 조회",
  "Chat": "채팅방·사용자 목록·실시간 메시지",
  "Dice Duel": "온라인 대결 방 만들기·참가",
  "Fate": "온라인 대전과 전체 선택 통계",
  "Quiz": "일반 퀴즈 기록 저장·공유 및 클래식 Battle 방 연결",
  "Spy": "온라인 방 만들기·참가",
  "Wheel Battle": "온라인 방 만들기·참가",
  "Scribble": "라운드 확장 후 문장·그림 릴레이 재검사",
  "Vault": "온라인 금고 조회·저장",
  "Marble": "온라인 구슬 대전",
  "PVP": "온라인 모션·이펙트 및 전리품 재검사",
};
const projectMaturity = {
  // 2026-11-29: partial commit-based reassessment; runtime not verified.
  Sports: 70,
  Board: 70,
  SYNC: 71,
  Scribble: 70,
  Whiteboard: 70,
  Paint: 74,
  Animation: 70,
  Mix: 72,
  Glitch: 70,
  Maze: 72,
  Form: 80,
  Wheel: 84,
  Quiz: 77,
  Decode: 83,
  Edit: 70,
  Tool: 75,
  Vote: 72,
  Check: 75,
  Note: 78,
  Chat: 70,
  AI: 70,
  Wiki: 78,
  AQS: 72,
  Spotlight: 73,
  Story: 70,
  PVP: 72,
  Territory: 70,
  Cook: 79,
  Battle: 73,
  Bomb: 75,
  "Wheel Battle": 70,
  Reflex: 84,
  Spy: 70,
  Clicker: 72,
  "Dice Duel": 70,
  Marble: 70,
  GCrown: 70,
  Fate: 73,
  Time: 77,
  Music: 75,
  Piano: 70,
  Balance: 70,
  Vault: 75,
  Risk: 70,
  EDU: 70,
  // Provisional catalogue/source review, 2026-11-24; runtime not verified.
  "LOOP": 76,
  "Polyrhythm": 72,
  "TIME CAPSULE": 74,
  "FORK LAB": 70,
  "IMPACT MAP": 70,
  "PROJECT RUSH": 72,
  "UNITE FINALE": 75,
  "SECOL LAB": 70,
  "PLAY PASSPORT": 77,
  "명예의 전당": 70,
  "AFTERBEAT": 75,
  "Workshop": 70,
  "Typing Lab": 77,
  "CITY TYCOON": 72,
  "RULETORY": 70,
  "Grid": 72,
  "PIXEL WAR": 70,
  "Atom": 75,
  "Optical Chaos": 70,
  "Formwheel SNS": 75,
  "BETA LAB": 78,
  "Rapid 2.0": 70,
  "Game Festival": 72,
  "Party": 74,
  "Factor Lab": 72,
  "Sudoku": 78,
  "Calendar": 74,
  // 2026-12-02: provisional source review of newly indexed cards; runtime unverified.
  "TWO": 40,
  "Pulse": 65,
  "DUAL ORBIT": 55,
  "ALARM": 67,
  "Text Sorter": 70,
  "Random Lab": 60,
  "Random Mission": 60,
  "CODE": 68,
  "BOSS WORKSHOP": 45,
  "GHOST RACE": 65,
  "DAILY CHALLENGE": 60,
  "COMFORT MODE": 55,
  "COMMUNITY PULSE": 50,
  "FEATURE DNA": 60,
  "MICRO PATCH": 45,
  "MOOD ROUTER": 65,
  "PERFORMANCE DNA": 60,
  "REPLAY TRACE": 58,
  "SAVE VAULT": 62,
  "SEED LINK": 65,
  "SIGNAL BOARD": 62,
  "SKILL ATLAS": 50,
  "TIME TRAVEL": 45,
};
const maturityScore = name => {
  const score = Object.hasOwn(projectMaturity, name) ? projectMaturity[name] : null;
  return Number.isFinite(score) && score >= 0 && score <= 100 ? score : null;
};

const projectFwesReview = Object.freeze({
  "CODE": 893,
  "Reflex": 893,
  "Note": 893,
  "Board": 893,
  "Mix": 893,
  "FORM NEXUS": 857,
  "EDU": 857,
  "LOOP": 857,
  "Form": 857,
  "Party": 857,
  "Escape": 857,
  "Polyrhythm": 857,
  "Pulse": 857,
  "FORM PARKING": 850,
  "DUAL ORBIT": 850,
  "Cook": 814,
  "Paint": 814,
  "Clicker": 793,
  "Sudoku": 786,
  "AFTERBEAT": 786,
  "Sports": 786,
  "Optical Chaos": 750,
  "PVP": 750,
  "Music": 750,
  "Tool": 750,
  // 2026-12-23: same six-criterion FWES subset; source UI only.
  // CTF: dashboard hierarchy, progress/status, instructions, scope, links, landmarks.
  "FORMWHEEL CTF": 829,
  // Quiz: example/rules, round modes, answer/results feedback, labels and hub link.
  "억까 맞추기.io": 893,
  // Prompt: engine guidance, form labels, result status, limitations and hub link.
  "PROMPT": 893
});
const formRankRoutes={"/formwheel/parking.html":"parking","/formwheel/ctf.html":"ctf","/formwheel/eokgga.html":"eokgga","/formwheel/escape.html":"escape","/formwheel/prompt.html":"prompt","/formwheel/two.html":"two","/formwheel/dual-orbit.html":"dual-orbit","/formwheel/loop.html":"loop","/formwheel/polyrhythm.html":"polyrhythm","/formwheel/pulse.html":"pulse","/formwheel/fork-lab.html":"fork-lab","/formwheel/impact-map.html":"impact-map","/formwheel/project-rush.html":"project-rush","/formwheel/unite.html":"unite","/formwheel/secol-lab.html":"secol-lab","/formwheel/afterbeat.html":"afterbeat","/formwheel/workshop":"workshop","/formwheel/typing.html":"typing","/formwheel/tycoon":"tycoon","/formwheel_ruletory":"ruletory","/formwheel/grid.html":"grid","/formwheel/pixel-war.html":"pixel-war","/formwheel/atom.html":"atom","/formwheel/optical-chaos-v4.html":"optical-chaos-v4","/formwheel/alarm.html":"alarm","/formwheel/random-lab.html":"random-lab","/formwheel/code.html":"code","/formwheel/daily-challenge.html":"daily-challenge","/formwheel/beta-lab.html":"beta-lab","/formwheel/festival.html":"festival","/formwheel/party.html":"party","/formwheel/sudoku.html":"sudoku","/formwheel/calendar.html":"calendar","/formwheel/edu.html":"edu","/formwheel/sports":"sports","/formwheel/board":"board","/formwheel_sync":"sync","/formwheel_scribble":"scribble","/formwheel_whiteboard":"whiteboard","/formwheel_paint":"paint","/formwheel_animation":"animation","/formwheel_mix":"mix","/formwheel_glitch":"glitch","/formwheel_maze":"maze","/formwheel_wheel":"wheel","/formwheel_quiz":"quiz","/formwheel_decode":"decode","/formwheel_edit":"edit","/formwheel_tool":"tool","/formwheel_vote":"vote","/formwheel_check":"check","/formwheel_ai":"ai","/formwheel_wiki":"wiki","/formwheel_aqs":"aqs","/formwheel_spotlight":"spotlight","/formwheel_story":"story","/formwheel_pvp":"pvp","/formwheel_territory":"territory","/formwheel_cook":"cook","/formwheel_battle":"battle","/formwheel_bomb":"bomb","/formwheel_reflex":"reflex","/formwheel_spy":"spy","/formwheel_clicker":"clicker","/formwheel_marble":"marble","/formwheel_gcrown":"gcrown","/formwheel_time":"time","/formwheel_music":"music","/formwheel_piano":"piano","/formwheel_balance":"balance","/formwheel_vault":"vault","/formwheel/optical-chaos.html":"optical-chaos-v4","/formwheel/optical-chaos-v2.html":"optical-chaos-v4","/formwheel/optical-chaos-v3.html":"optical-chaos-v4"};
// Score weights must exist before the first guest/default FormRank render.
const pickWeights=[3,2,2,1];
let formRankSnapshot=null;
let formRankView=new Map();
function formRankKey(project){
  try{return formRankRoutes[new URL(project.url).pathname.toLowerCase().replace(/\/index\.html$/,"").replace(/\/$/,"")]||null}catch{return null}
}
function dailyPickHash(value,day){
  // Deterministic daily recommendation seed; independent of FormRank ordering.
  let h=2166136261;
  for(const c of String(day)+":"+value){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
  return h>>>0;
}
function formRankMaturityPoints(value){
  if(value==null||!Number.isFinite(value)||value<0||value>100)return -1;
  return value>=50?Math.min(5,Math.floor((value-50)/10)+1):-Math.min(5,Math.ceil((50-value)/10));
}
function formRankFwesPoints(reviewed){
  // FWES is a provisional /10 static review covering 14% of the standard, not a full runtime rating.
  // Reuse the existing bounded -5..+5 score bands; no score means no adjustment.
  return Number.isSafeInteger(reviewed)&&reviewed>=0&&reviewed<=1000?formRankMaturityPoints(reviewed/10):0;
}
const reviewStages={
  test:{label:"실전 테스트",points:-2,bg:"#e6f8f4",ink:"#075c51",border:"#70c3b3"},
  yellow:{label:"노랑 · 검증 중",points:-7,bg:"#fff8dc",ink:"#694600",border:"#dbb440"},
  red:{label:"빨강 · 수정 필요",points:-15,bg:"#fff0f0",ink:"#962332",border:"#e88f98"}
};
function reviewStage(name){
  if(!Object.hasOwn(constructionWarnings,name))return "clear";
  if(["PVP","Scribble"].includes(name))return "test";
  if(name==="Piano")return "red";
  return "yellow";
}
function matchesReview(name,filter){
  const stage=reviewStage(name);
  return filter==="all" || (filter==="review" ? stage!=="clear" : stage===filter);
}
function formRankEvaluate(project,at,picks,signals,model=4,qualityMode="fwes"){
  const parts=[];
  const add=(label,points)=>parts.push({label,points});
  const bonus=picks.get?.(project.url);
  if(bonus?.past)add("4 PICK 누적 · 어제까지",bonus.past);
  if(bonus?.today)add("오늘의 4 PICK",bonus.today);
  if(qualityMode==="legacy-maturity"){
    // Keep the independent DAILY PICK selection inputs unchanged.
    const maturity=maturityScore(project.name);
    add(maturity==null?"개발 진행률 평가 대기":"개발 진행률 추정 · "+maturity+"%",formRankMaturityPoints(maturity));
  }else{
    const reviewed=Object.hasOwn(projectFwesReview,project.name)?projectFwesReview[project.name]:null;
    const known=Number.isSafeInteger(reviewed)&&reviewed>=0&&reviewed<=1000;
    add(known?"FWES 잠정 품질 · "+(reviewed/100).toFixed(2)+"/10":"FWES 품질 · 평가 대기",formRankFwesPoints(reviewed));
  }
  // The existing Hub Firebase review notice is a status penalty, not a measured outage.
  const review=reviewStages[reviewStage(project.name)];
  if(review)add("Firebase 점검 공지 · "+review.label,review.points);
  const age=at-Date.parse(project.addedAt);
  if(!project.indexedAt&&Number.isFinite(age)&&age>=0){
    if(age<7*86400000)add("최근 허브 등록",5);
    else if(age<14*86400000)add("14일 내 허브 등록",2);
  }
  const key=formRankKey(project),row=key?signals?.[key]:null;
  const updateAge=at-row?.updatedAt;
  if(Number.isFinite(updateAge)&&updateAge>=0){
    if(updateAge<86400000)add("24시간 내 업데이트",4);
    else if(updateAge<3*86400000)add("3일 내 업데이트",3);
    else if(updateAge<7*86400000)add("7일 내 업데이트",2);
    else if(updateAge<14*86400000)add("14일 내 업데이트",1);
    else if(updateAge>=90*86400000)add("90일 이상 미업데이트",-8);
    else if(updateAge>=60*86400000)add("60일 이상 미업데이트",-6);
    else if(updateAge>=30*86400000)add("30일 이상 미업데이트",-3);
    else if(updateAge>=21*86400000)add("21일 이상 미업데이트",-1);
  }
  // Older aggregates remain readable during the transition to model 4.
  if(![2,3,4].includes(model)){
    const b=row?.bonuses;
    if([3,5].includes(b?.weekly))add(b.weekly===5?"주간 활동 TOP 10%":"주간 활동 TOP 30%",b.weekly===5?8:5);
    if(b?.growth===4)add("주간 활동 50% 이상 상승",4);
    if(b?.streak===3)add("COMBO · 3일 연속 성장",3);
    if([3,5].includes(b?.live))add("최근 5분 접속 보너스",b.live===5?12:8);
  }else{
    const b=row?.points;
    const band=(key,label,allowed)=>{if(allowed.includes(b?.[key]))add(label,b[key])};
    const visitorBand=(key,label,allowed)=>{
      const value=b?.[key],top=allowed[allowed.length-1];
      const maxBonus=Math.floor(4*Math.log2(Number.MAX_SAFE_INTEGER/50));
      const decimalMax=Math.round((top+4*Math.log2(Number.MAX_SAFE_INTEGER/40))*100)/100;
      const validDecimal=model===4&&Number.isFinite(value)&&value>top&&value<=decimalMax&&Math.round(value*100)/100===value;
      if(allowed.includes(value)||(model===3&&Number.isSafeInteger(value)&&value>top&&value<=top+maxBonus)||validDecimal)add(label,value);
    };
    visitorBand("weekUsers","최근 7일 이용자",[6,10,14,18]);
    visitorBand("todayUsers","오늘 이용자",[3,6,9]);
    band("returning","최근 30일 재방문율",[6,10,14,18]);
    band("live","최근 5분 실시간 접속",[8,12,18]);
    if([5,8].includes(b?.weekly))add(b.weekly===8?"주간 활동 TOP 10%":"주간 활동 TOP 30%",b.weekly);
    band("lifetime","누적 이용자",[2,3,4,5]);
    band("monthUsers","최근 30일 이용자",[1,2,3]);
    band("sessions","최근 30일 세션 수",[1,2,3]);
    band("engagement","최근 30일 참여 활동",[1,2,3]);
    band("consistency","최근 7일 이용 꾸준함",[1,2,3]);
    if([2,4,6,-2].includes(b?.growth))add(b.growth<0?"주간 활동 감소":"주간 활동 증가",b.growth);
    if([1,2,3].includes(b?.streak))add("COMBO · "+b.streak+"일 연속 성장",b.streak);
  }
  return {score:Math.round((100+parts.reduce((sum,p)=>sum+p.points,0))*100)/100,parts};
}
// Score parts, excluding the base 100, are the only tie-break inputs.
function formRankTieMetrics(parts){
  return {
    penalty:Math.round(parts.reduce((sum,p)=>sum+Math.max(0,-p.points),0)*100)/100,
    positiveCount:parts.filter(p=>p.points>0).length
  };
}
function formRankCompare(a,b){
  return b.score-a.score||a.penalty-b.penalty||a.positiveCount-b.positiveCount;
}
// Random display order is assigned once per page load, and never decides the rank.
const formRankDisplayKeys=new Map();
function formRankDisplayKey(url){
  if(!formRankDisplayKeys.has(url))formRankDisplayKeys.set(url,Math.random());
  return formRankDisplayKeys.get(url);
}
function formRankAssignRanks(rows){
  const sorted=rows.map(row=>({...row,...formRankTieMetrics(row.parts),
    displayKey:formRankDisplayKey(row.project?.url??row.url)
  })).sort((a,b)=>formRankCompare(a,b)||a.displayKey-b.displayKey);
  let rank=0;
  return sorted.map((row,i)=>{
    if(i===0||formRankCompare(sorted[i-1],row)!==0)rank=i+1;
    const tied=(i>0&&formRankCompare(sorted[i-1],row)===0)||
      (i+1<sorted.length&&formRankCompare(row,sorted[i+1])===0);
    return {...row,rank,tied,displayOrder:i};
  });
}
function formRankBuildView(at=Date.now()){
  const day=kstDay(at);
  const picks=pickScores(day);
  const fresh=formRankSnapshot&&at-formRankSnapshot.updatedAt<=3600000&&formRankSnapshot.league?.day===day;
  const league=fresh?formRankSnapshot.league:null;
  const previous=[2,3,4].includes(league?.model)&&league.previous?.model===league.model&&league.previous.day===day-1?league.previous:null;
  const makeRows=(time,pickSet,signals,history=false,model=4)=>projects.filter(project=>!project.mergedInto&&(!history||!Number.isFinite(Date.parse(project.addedAt))||Date.parse(project.addedAt)<=time)).map(project=>({
    project,...formRankEvaluate(project,time,pickSet,signals,model)
  }));
  const assignRanks=rows=>new Map(formRankAssignRanks(rows).map(row=>[row.project.url,row]));
  const current=assignRanks(makeRows(at,picks,league?.projects,false,league?.model||1));
  let prior=null;
  if(previous){
    const end=(day*86400000)-9*3600000-1;
    const priorAt=Number.isFinite(previous.snapshotAt)&&kstDay(previous.snapshotAt)===day-1?previous.snapshotAt:end;
    const priorPicks=pickScores(day-1);
    prior=assignRanks(makeRows(priorAt,priorPicks,previous.projects,true,previous.model));
  }
  const book=formRankSnapshot?.picks;
  const priorPickKnown=book?.day!==day||book.previous?.day===day-1||
    !Array.from(pickScores(day-1).values()).some(b=>b.past>0);
  for(const [key,row] of current){
    const old=prior?.get(key);
    // Do not claim day-over-day change for a project not yet in the Hub yesterday.
    const existed=Date.parse(row.project.addedAt)<day*86400000-9*3600000;
    row.delta=old&&existed?Math.round((row.score-old.score)*100)/100:null;
    // A legacy pick book has no previous-day slot breakdown. Wait for a verified
    // breakdown before claiming movement that depends on the positive-item count.
    row.rankDelta=old&&existed&&priorPickKnown?old.rank-row.rank:null;
    row.serverKnown=!!(league&&formRankKey(row.project)&&league.projects?.[formRankKey(row.project)]);
    row.activityKnown=league?.projects?.[formRankKey(row.project)]?.activityQualified===true;
    const metrics=fresh?formRankSnapshot.projects?.[formRankKey(row.project)]:null;
    row.visitorCounts=row.activityKnown&&Number.isSafeInteger(metrics?.unique)&&metrics.unique>=5&&Number.isSafeInteger(metrics?.visits)&&metrics.visits>=metrics.unique?{unique:metrics.unique,visits:metrics.visits}:null;
  }
  return current;
}
function pickScores(day){
 const book=formRankSnapshot?.picks;
 // A local suggestion is not an earned award; only the trusted published book counts.
 const ids=book?.day===day&&Array.isArray(book.ids)?book.ids:
   book?.previous?.day===day&&Array.isArray(book.previous.ids)?book.previous.ids:[];
 return new Map(projects.map(p=>{
  const id=formRankKey(p),total=book?.totals?.[id]||0;
  const today=pickWeights[ids.indexOf(id)]||0;
  const later=book?.day>day?pickWeights[book.ids?.indexOf(id)]||0:0;
  return [p.url,{past:total-later-today,today}];
 }));
}
function kstDay(ms){return Math.floor((ms+9*3600000)/86400000);}

const lookup=new Map(projects.map(p=>[p.url,p]));
function validSnapshot(data, at){return !!data&&data.schema===2&&Number.isSafeInteger(data.updatedAt)&&data.updatedAt>0&&data.updatedAt<=at+60000&&(!data.picks||(Number.isSafeInteger(data.picks.day)&&Array.isArray(data.picks.ids)&&data.picks.ids.length===4&&new Set(data.picks.ids).size===4&&data.picks.ids.every(id=>typeof id==='string')))}
function calculate(data,at=Date.now()){
  if(!validSnapshot(data,at))return {rows:new Map(),picks:[],fresh:false,at:null};
  formRankSnapshot=data;
  const day=kstDay(at),fresh=at-data.updatedAt<=3600000&&data.league?.day===day&&[2,3,4].includes(data.league?.model)&&!!data.league.projects&&typeof data.league.projects==='object'&&!Array.isArray(data.league.projects);
  const published=data.picks?.day===day?data.picks.ids.map((id,i)=>({project:projects.find(p=>formRankKey(p)===id),bonus:pickWeights[i],slot:i+1})).filter(p=>p.project):[];
  return {rows:fresh?formRankBuildView(at):new Map(),picks:published.length===4?published:[],fresh,at:data.updatedAt,model:data.league?.model};
}
window.FormLabRank=Object.freeze({source:'07be93a56b0ea405b0e3f71bc2d4c2164bc83b72',calculate,validSnapshot,project:url=>lookup.get(url),fwes:name=>Object.hasOwn(projectFwesReview,name)?projectFwesReview[name]/100:null,review:name=>Object.hasOwn(constructionWarnings,name)?{stage:reviewStages[reviewStage(name)]?.label,description:constructionWarnings[name]}:null});
})();
