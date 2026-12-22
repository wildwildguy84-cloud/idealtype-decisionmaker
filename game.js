/* 웹사이트판: Pogl 개선사항 이식 (언어·사건·오류수정), 유료 상점/코스튬 구매 제외, 무료 선물로 조정 */

/* ===== Supabase 이벤트 수집 (복희: URL/KEY만 넣어주세요) ===== */
const TT={gid:'idealtype',url:'https://bszikuqbrelwjmwcpkgd.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzemlrdXFicmVsd2ptd2Nwa2dkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTc0MDYsImV4cCI6MjExMTg5MzQwNn0.ng1OTlHEHbM9tDNJp3mkXK6qupdC8J3cjzs4gjrTtuA',sid:(window.crypto&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random()),
send(d){if(!this.url||this.url.startsWith('__'))return;try{fetch(this.url+'/rest/v1/game_events',{method:'POST',headers:{'apikey':this.key,'Content-Type':'application/json'},body:JSON.stringify(Object.assign({game_id:this.gid,session_id:this.sid},d))})}catch(e){}}};

/* ===== BGM 엔진: 상황별 가사 없는 배경음악 4트랙 + 크로스페이드 =====
   (복희: Netlify 배포 시 아래 URL 4개만 호스팅 파일 경로로 교체하면 됩니다) */
const BGM={};/* Pogl 패키지에는 BGM 파일을 올리지 않음 (음악 제거 결정) */
let bgmCurName=null,bgmActive=0,bgmFade=null,bgmMuted=false,lastScreenBGM='morning';
let bgmVol=0.25;/* v7.5 */
const bgmEls=(typeof Audio!=='undefined')?[new Audio(),new Audio()]:[];
bgmEls.forEach(a=>{if(a)a.loop=true;});
function playBGM(name){lastScreenBGM=name;return;/* 음악 제거 — 재생하지 않음 */
 if(!bgmEls.length||bgmMuted)return;
 const url=BGM[name];if(!url)return;
 const a=bgmEls[bgmActive],b=bgmEls[1-bgmActive];
 b.src=url;b.volume=0;try{b.play().catch(()=>{});}catch(e){}
 if(bgmFade)clearInterval(bgmFade);
 const t0=Date.now();
 bgmFade=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/1200);
  b.volume=bgmVol*p;a.volume=bgmVol*(1-p);
  if(p>=1){try{a.pause();}catch(e){}bgmActive=1-bgmActive;if(bgmFade)clearInterval(bgmFade);}},50);}
function toggleMute(){bgmMuted=!bgmMuted;const btn=document.getElementById('muteBtn2');
 if(bgmMuted){bgmEls.forEach(a=>{try{a.pause();}catch(e){}});if(btn)btn.textContent=__L('🔇 소리 끔');}
 else{bgmCurName=null;playBGM(lastScreenBGM);if(btn)btn.textContent=__L('🔊 소리 켬');}}/* v7.5: 음량·음소거는 내서랍으로 */
function updMonth(){const b=document.getElementById('yearBadge');if(b)b.textContent=(20+G.year)+__L('살 · ')+(G.year+1)+__L('년차 · ')+(G.month||1)+__L('월');}
const PLACEN={band:__L('🎸 밴드동아리'),book:__L('📚 독서모임'),code:__L('💻 코딩스터디'),cafe:__L('☕ 카페'),gym:__L('🏋️ 체육관'),store:__L('🏪 편의점'),tut:__L('📖 과외'),model:__L('⭐ 모델'),quick:__L('🧹 단기알바'),home:__L('🏠 집'),fest:__L('🎪 축제'),festival:__L('🎪 축제'),library:__L('📚 도서관'),hometown:__L('🏠 고향'),cafestreet:__L('☕ 카페거리')};
function setVol(v){bgmVol=v/100;const a=bgmEls[bgmActive];if(a&&!bgmMuted)a.volume=bgmVol;}
function getOwned(){try{return JSON.parse(window.__poglMem.getItem('it_owned')||'[]');}catch(e){return [];}}
function openDrawer(){const d=document.getElementById('drawer');if(!d)return;d.style.display='block';
 const lb=document.getElementById('muteBtn2');if(lb)lb.textContent=bgmMuted?__L('🔇 소리 켜기'):__L('🔊 소리 끄기');}
function closeDrawer(){const d=document.getElementById('drawer');if(d)d.style.display='none';}

const ILLUST={adam:'assets/illust/adam.webp',chloe:'assets/illust/chloe.webp',derek:'assets/illust/derek.webp',gangsan:'assets/illust/gangsan.webp',hadi:'assets/illust/hadi.webp',hayoon:'assets/illust/hayoon.webp',jiho:'assets/illust/jiho.webp',jiyu:'assets/illust/jiyu.webp',kai:'assets/illust/kai.webp',luca:'assets/illust/luca.webp',luna:'assets/illust/luna.webp',maru:'assets/illust/maru.webp',mia:'assets/illust/mia.webp',nana:'assets/illust/nana.webp',orion:'assets/illust/orion.webp',rachel:'assets/illust/rachel.webp',sera:'assets/illust/sera.webp',sion:'assets/illust/sion.webp',soeun:'assets/illust/soeun.webp',teo:'assets/illust/teo.webp'};

ILLUST.kangsan=ILLUST.gangsan;ILLUST.theo=ILLUST.teo;/* v6.3: 캐릭터키(gangsan/teo)와 일러스트키(kangsan/theo) 불일치 보정 */
const STATN={s:__L('재력'),e:__L('외모'),b:__L('두뇌'),c:__L('화술'),h:__L('교양'),i:__L('직관'),f:__L('체력')};
const CLUBN={band:__L('🎸 밴드동아리'),book:__L('📚 독서모임'),code:__L('💻 코딩스터디')};
/* 변화량 표시: "호감도 12 → 14 (+2)" */
function deltaTxt(label,before,after){const d=after-before;if(!d)return '';return label+' '+before+' → '+after+' ('+(d>0?'+':'')+d+')';}
function bondDeltaTxt(c,before,after){return c.n+' '+deltaTxt(__L('호감도'),before,after);}
/* QC 2026-12-22: 한국어 조사 자동 적용 (받침 유무). EN/JA에서는 빈 문자열 */
function __josa(word,pair){if(window.__LANG&&window.__LANG!=='ko')return '';
 const w=String(word||'').replace(/<[^>]*>/g,'').trim();const ch=w.charCodeAt(w.length-1);
 const batchim=(ch>=0xAC00&&ch<=0xD7A3)?(ch-0xAC00)%28:0;
 const P={'이가':['이','가'],'은는':['은','는'],'을를':['을','를'],'과와':['과','와'],'으로':[batchim===8?'로':'으로','로']};
 const t=P[pair];return t?(batchim?t[0]:t[1]):'';}
function compatScore(c){const pv=G.stats[c.pref[0]]||0,need=c.pref[1]||1;
 return Math.min(100,Math.round(Math.min(pv,need)/need*50+Math.min(G.meets[c.k]||0,3)/3*30+Math.min(G.bonds[c.k]||0,50)/50*20));}

/* 군 복무 시스템 (남성) — 복무기간은 실제 기준(육군·해병 18개월, 해군 20개월, 공군 21개월)
   휴가 현실화: 육군·해병은 훈련소 수료 휴가 없음, 해군·공군은 기초훈련 후 5일,
   1년차 일병 정기휴가 8일 / 2년차 상병 진급휴가 5일 + 정기 5일 = 10일 */
const MILS={
army:{n:__L('육군'),m:__L('18개월'),l1:8,l2:10,y1:__L('부대 배치 후 군 생활 1년차. 훈련소 수료 휴가는 없지만, 일병 여름 정기휴가 8일이 잡혔다.'),y2:__L('상병 진급. 진급휴가 5일에 정기 5일이 더해져 10일의 휴가가 생겼다. 만기 출투입도 머지않았다.')},
marine:{n:__L('해병대'),m:__L('18개월'),l1:8,l2:10,y1:__L('박지훈련 완료 후 군 생활 1년차. 해병의 여름 정기휴가 8일이 잡혔다.'),y2:__L('상병 진급. 진급휴가 5일 + 정기 5일 = 10일. 만기 출투입이 눈앞이다.')},
navy:{n:__L('해군'),m:__L('20개월'),l1:8,l2:10,y1:__L('기초군사훈련 수료 후 5일 휴가를 다녀왔다. 1년차 여름엔 정기휴가 8일도 있다.'),y2:__L('상병 진급 휴가 5일 + 정기 5일 = 10일. 승선 일정 사이에 나오는 소중한 휴가다.')},
air:{n:__L('공군'),m:__L('21개월'),l1:8,l2:10,y1:__L('기초군사훈련 수료 후 5일 휴가를 다녀왔다. 1년차 여름엔 정기휴가 8일도 있다.'),y2:__L('상병 진급 휴가 5일 + 정기 5일 = 10일. 비행장 일과 사이에 나오는 휴가다.')}};

/* 휴가 목적지 × 만나는 캐릭터 (이성 전용: F 플레이어→남성 캐릭, M 플레이어→여성 캐릭) */
const VACMAP={hong:{F:'derek',M:'chloe'},gang:{F:'orion',M:'luna'},home:{F:'jiho',M:'soeun'},book:{F:'adam',M:'rachel'},festival:{F:'sion',M:'hadi'},library:{F:'gangsan',M:'hayoon'}};

/* 스타일 상점 아이템 12종 (옷·머리·스타일) — 구매 시 스탯 영구 상승 + 일러스트 슬롯 연결 */
const ITEMS=[
{id:'suit',n:__L('맞춤 정장'),cat:__L('옷'),cost:60,fx:{c:1,e:1},art:'🤵'},
{id:'hoodie',n:__L('오버핏 후디'),cat:__L('옷'),cost:25,fx:{f:1},art:'🧥'},
{id:'dress',n:__L('플로럴 원피스'),cat:__L('옷'),cost:50,fx:{e:2},art:'👗'},
{id:'tux',n:__L('초타 턱시도'),cat:__L('옷'),cost:120,fx:{e:1,c:1,s:1},art:'🕴️'},
{id:'bangs',n:__L('앞머리 내리기'),cat:__L('머리'),cost:30,fx:{e:1},art:'💇'},
{id:'perm',n:__L('볼륨 펌'),cat:__L('머리'),cost:45,fx:{e:1,c:1},art:'💇‍♂️'},
{id:'short',n:__L('두툼 숏컷'),cat:__L('머리'),cost:35,fx:{i:1,e:1},art:'✂️'},
{id:'glasses',n:__L('빈티지 안경'),cat:__L('스타일'),cost:40,fx:{b:1,h:1},art:'👓'},
{id:'watch',n:__L('클래식 시계'),cat:__L('스타일'),cost:90,fx:{s:1,e:1},art:'⌚'},
{id:'sneakers',n:__L('한정판 스니커즈'),cat:__L('스타일'),cost:70,fx:{f:1,e:1},art:'👟'},
{id:'perfume',n:__L('시그니처 향수'),cat:__L('스타일'),cost:55,fx:{c:2},art:'🧴'},
{id:'gymfit',n:__L('트레이닝복 세트'),cat:__L('스타일'),cost:30,fx:{f:2},art:'🎽'}];

/* 인연 캐릭터: place=만나는 장소, cond=내 스탯에서 관심 조건 */
/* v6.3: cond=만남 조건(특수스탯 화술c·교양h·직관i), pref=호감 조건[선호스탯 외모e·재력s·두뇌b, 기준치] → 데이트 성공·엔딩 연인 후보 */
const CHARS={
F:[{k:'soeun',n:__L('소은'),r:__L('인간(동양)'),mbti:'ENFJ',age:20,job:__L('국문과 · 작가 지망'),art:'🌸',place:'book',
    q:__L('따뜻한 뇌섹남이 좋아! 옆에 있으면 마음이 편안해지는 사람.'),cond:s=>s.h>=3,pref:['b',4]},
   {k:'chloe',n:__L('클로이'),r:__L('인간(서구)'),mbti:'ESFP',age:21,job:__L('연극영화과 · 감성 텃밭'),art:'🌻',place:'band',
    q:__L('나는 시원시원하게 웃는 사람이 좋더라! 함께 있으면 하루가 짧아.'),cond:s=>s.c>=3,pref:['e',3]},
   {k:'luna',n:__L('루나'),r:__L('외계인(엘프계)'),mbti:'INFP',age:19,job:__L('우주 유학생 · 밤하늘 수집가'),art:'🌌',place:'gym',
    q:__L('스펙보다 눈빛이 좋은 사람이 좋아~ 포근한 사람.'),cond:s=>s.i>=3,pref:['e',4]},
   {k:'rachel',n:__L('레이첼'),r:__L('인조인간(안드로이드)'),mbti:'INTJ',age:22,job:__L('정보과 · 시스템 설계 인재'),art:'🤖',place:'code',
    q:__L('지적이고 차분한 사람이 내 이상형이야. 논리 없는 대화는 거부한다.'),cond:s=>s.h>=4,pref:['b',5]},
   {k:'mia',n:__L('미아'),r:__L('인조인간(바리스타 모델)'),mbti:'ISFP',age:20,job:__L('카페 알바 로봇 · 라떼 아트 1등'),art:'☕',place:'cafe',
    q:__L('손님들의 하루를 지켜보는 게 취미예요. 여유 있는 사람이 좋아.'),cond:s=>s.i>=2,pref:['s',3]},
   {k:'hayoon',n:__L('하윤'),r:__L('인간(동양)'),mbti:'ISTJ',age:21,job:__L('사학과 · 큐레이터 지망'),art:'🏺',place:'library',
    q:__L('기록을 남기는 사람이 좋아요. 시간을 견디는 것만큼 멋진 일은 없죠.'),cond:s=>s.h>=4,pref:['b',4]},
   {k:'sera',n:__L('세라'),r:__L('인간(서구)'),mbti:'ENTP',age:22,job:__L('경영학과 · 마케팅 신동'),art:'📈',place:'tut',
    q:__L('같이 커서 성장할 사람이 좋아. 재능은 부려먹어야 맛있지!'),cond:s=>s.c>=4,pref:['b',4]},
   {k:'nana',n:__L('나나'),r:__L('인간'),mbti:'ESFJ',age:19,job:__L('미디어커뮤니케이션과 · 콘텐츠 크리에이터'),art:'📸',place:'model',
    q:__L('빛나는 사람이 좋아~ 일상의 재미를 콘텐츠로 만드는 트렌드 메이커!'),cond:s=>s.i>=4,pref:['e',5]},
   {k:'hadi',n:__L('하디'),r:__L('외계인(수성계)'),mbti:'ISTP',age:23,job:__L('우주선 정비사 · 페스티벌 스태프'),art:'🔧',place:'festival',
    q:__L('말보다 손이 먼저 가는 사람이 좋아. 부러지면 고쳐줄게.'),cond:s=>s.i>=3,pref:['s',3]},
   {k:'jiyu',n:__L('지유'),r:__L('인간(동양)'),mbti:'INFP',age:20,job:__L('심리학과 · 밤샘 상담러'),art:'🌙',place:'store',
    q:__L('말 안 해도 알아채는 사람이 좋아. 새벽편의점이 내 소울푸드야.'),cond:s=>s.i>=4,pref:['b',3]}],
M:[{k:'jiho',n:__L('지호'),r:__L('인간(동양)'),mbti:'ISFJ',age:20,job:__L('경영학과 · 택스 완주형'),art:'🌿',place:'store',
    q:__L('세심하게 챙겨주는 사람이 좋아. 밥 같이 먹어주는 것만으로 큰 행운이야.'),cond:s=>s.i>=3,pref:['s',3]},
   {k:'derek',n:__L('데릭'),r:__L('인간(서구)'),mbti:'ESTP',age:21,job:__L('체육과 · 잘생긴 테토남'),art:'🔥',place:'band',
    q:__L('나가주는 테토남! 같이 놀 사람 찾았어.'),cond:s=>s.c>=3,pref:['e',4]},
   {k:'orion',n:__L('오리온'),r:__L('외계인(성운계)'),mbti:'ENTP',age:19,job:__L('행성 간 교환학생 · 별 수집가'),art:'🪐',place:'model',
    q:__L('정해진 틀은 싫어. 함께 있으면 시간이 멈추는 사람이 좋아.'),cond:s=>s.i>=3,pref:['e',4]},
   {k:'adam',n:__L('아담'),r:__L('인조인간(휴노이드)'),mbti:'ENTJ',age:23,job:__L('AI공학과 · 설계된 완벽남'),art:'⚙️',place:'tut',
    q:__L('목표를 같이하는 사람이 좋아. 재능은 노력보다 방향이야.'),cond:s=>s.h>=4,pref:['b',5]},
   {k:'gangsan',n:__L('강산'),r:__L('인간(동양)'),mbti:'INTP',age:21,job:__L('물리학과 · 우주 토론러'),art:'🔭',place:'library',
    q:__L('질문 많은 사람이 좋아. 답은 같이 찾으면 되니까.'),cond:s=>s.h>=4,pref:['b',4]},
   {k:'luca',n:__L('루카'),r:__L('인간(서구)'),mbti:'ESFP',age:22,job:__L('요리학원 수강생 · 브런치 장인'),art:'🍝',place:'cafe',
    q:__L('같이 먹으면 세상 다 먹는 거야! 내 브런치 세트 어때?'),cond:s=>s.c>=2,pref:['s',3]},
   {k:'teo',n:__L('테오'),r:__L('인조인간(휴노이드)'),mbti:'ENTJ',age:22,job:__L('데이터과 · 시스템 설계자'),art:'📊',place:'code',
    q:__L('효율적인 인연을 찾고 있어. 네 로직이 궁금하다.'),cond:s=>s.i>=3,pref:['b',5]},
   {k:'maru',n:__L('마루'),r:__L('외계인(목성계)'),mbti:'ESTP',age:20,job:__L('행성 체육동아리장'),art:'⚽',place:'gym',
    q:__L('몸 움직이는 사람이 좋아! 가끔 쉬어가는 것도 재능이야.'),cond:s=>s.c>=3,pref:['e',4]},
   {k:'sion',n:__L('시온'),r:__L('인간(동양)'),mbti:'ISFP',age:21,job:__L('인디뮤지션 · 축제 버스킹'),art:'🎧',place:'festival',
    q:__L('내 노래에 네 하루를 얹어줄래? 감성 있는 사람이 좋아.'),cond:s=>s.i>=3,pref:['e',3]},
   {k:'kai',n:__L('카이'),r:__L('인간(서구)'),mbti:'ESTJ',age:23,job:__L('스타트업 인턴 · 새벽 메일러'),art:'💼',place:'book',
    q:__L('목표를 같이 그리는 사람이 좋아. 계획은 곧 다정함이야.'),cond:s=>s.c>=3,pref:['s',4]}]
};

const INITIAL_STAT_POINTS=10;
let G={g:null,stats:{s:0,e:0,b:0,c:0,h:0,i:0,f:0},left:INITIAL_STAT_POINTS,gold:20,hp:15,year:0,bonds:{},meets:{},club:null,enc:0,items:{},plan:[],afterEnc:null,schedN:{},tenFired:{},month:1,fVacDone:false};

/* === 영속 저장: 아이템·코스튬·진행은 새 플레이와 분리해 보관 ===
   웹사이트는 localStorage, Pogl은 pogl.save(__poglMem)에 저장된다.
   스타일 아이템/착용/무료 소모품/코스튬 보유 캐시는 진행을 지워도 남는다. */
const PERSIST_KEY='it_persist_v1',PROGRESS_KEY='it_progress_v1';
let PERSIST={styleItems:{},roomWear:{},freeItems:null,costumes:{},invCache:{}};
try{const _pp=JSON.parse(window.__poglMem.getItem(PERSIST_KEY)||'null');if(_pp&&typeof _pp==='object')PERSIST=Object.assign(PERSIST,_pp);}catch(e){}
if(!PERSIST.freeItems){try{PERSIST.freeItems=JSON.parse(window.__poglMem.getItem('it_free_items')||'{}')||{};}catch(e){PERSIST.freeItems={};}}
PERSIST.styleItems=PERSIST.styleItems||{};PERSIST.roomWear=PERSIST.roomWear||{};PERSIST.costumes=PERSIST.costumes||{};PERSIST.invCache=PERSIST.invCache||{};
function savePersist(){try{window.__poglMem.setItem(PERSIST_KEY,JSON.stringify(PERSIST));window.__poglMem.setItem('it_free_items',JSON.stringify(PERSIST.freeItems||{}));}catch(e){}}
function syncPersistFromG(){let ch=false;if(G.items)for(const id in G.items)if(G.items[id]&&!PERSIST.styleItems[id]){PERSIST.styleItems[id]=true;ch=true;}
 if(G.g&&G.roomWear&&PERSIST.roomWear[G.g]!==G.roomWear){PERSIST.roomWear[G.g]=G.roomWear;ch=true;}if(ch)savePersist();}
function applyPersistToG(){G.items=Object.assign({},PERSIST.styleItems,G.items||{});
 if(G.g&&PERSIST.roomWear[G.g])G.roomWear=PERSIST.roomWear[G.g];}
function applyPersistFx(){if(G._persistFx)return;G._persistFx=1;ITEMS.forEach(it=>{if(PERSIST.styleItems[it.id])for(const k in it.fx)G.stats[k]=(G.stats[k]||0)+it.fx[k];});}
applyPersistToG();
let _progressCleared=false;
function clearProgress(){_progressCleared=true;try{window.__poglMem.removeItem(PROGRESS_KEY);}catch(e){}}
function saveProgress(force){if(_progressCleared)return;if(!G||(!G.dreamStarted&&!G.dreamAwake))return;
 if(G.year>=7||G.end){clearProgress();return;}
 const scr=document.querySelector('.screen.on');const scrId=scr?scr.id:null;
 if(!force&&scrId&&!['s0','s1','s7'].includes(scrId))return; /* 만남·실행 중에는 마지막 안전 지점 유지 */
 try{syncPersistFromG();
  const snap={v:1,at:Date.now(),screen:scrId,G:JSON.parse(JSON.stringify(G,(k,v)=>typeof v==='function'?undefined:v))};
  snap.G.afterEnc=null;snap.G.briefingOpen=false;snap.G.restPending=false;snap.G._safeScreen=scrId;
  window.__poglMem.setItem(PROGRESS_KEY,JSON.stringify(snap));}catch(e){}}
window.__saveProgress=saveProgress;window.__clearProgressKeepItems=clearProgress;
setInterval(()=>saveProgress(false),2500);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveProgress(false);});
window.addEventListener('pagehide',()=>saveProgress(false));
function loadProgress(){try{const s=JSON.parse(window.__poglMem.getItem(PROGRESS_KEY)||'null');
 if(s&&s.G&&(s.G.dreamStarted||s.G.dreamAwake)&&!(s.G.year>=7)&&!s.G.end)return s;}catch(e){}return null;}
function restoreProgress(){const s=loadProgress();if(!s)return false;
 G=Object.assign(G,s.G);G.afterEnc=null;G.briefingOpen=false;G.restPending=false;
 applyPersistToG();_progressCleared=false;if(typeof migrateSave==='function')migrateSave();
 if(s.screen==='s2'||s.screen==='s8'){G.plan=[];if(typeof hpMax==='function')G.hp=Math.max(G.hp||0,hpMax());}
 if(G.dreamAwake){if(!G.otDone&&G.year===0&&typeof orientation==='function')orientation();else yearScreen();}
 else{G.dreamStarted=true;renderDream();}
 return true;}
function hpMax(){return 15+(G.stats&&G.stats.f||0)*2;}/* v7.3: 체력 스탯 1당 최대 행동력 +2 (기본 15) */

/* 연간 상황 서사 (7년 = 20~26살) */
const YEARSTORY=[
__L('오늘은 대학 첫 수업 날. 캠퍼스에 신입생들의 목소리가 가득하다.'),
__L('기말이 끝나고 길고 긴 방학이 시작됐다. 작년보다 나아진 나여야 하는데.'),
__L('봄이 왔다. 벚꽃 아래에서 다들 누군가를 보고 있다. 나는?'),
__L('캠퍼스에 소문이 돈다. "요즘 뜨는 사람" 리스트에 내 이름이… 있을지도?'),
__L('중반전. 스펙이 쌓이기 시작하면 세상이 조금씩 넓어진다.'),
__L('무덤덤하게 지나가던 어느 날, 누군가 내게 먼저 말을 걸어온다.'),
__L('7년차 마지막 해. 돌아보면 아쉬움, 앞을 보면 떨림. 마지막 선택을 해보자.')];

/* 초반 이탈 개선: 천사 질문 5개→3개, 짧게. 스탯 총량 10점 유지(+4/+3/+3) */
const DREAM_QUESTIONS=[ /* 선택지는 두 개만 (2026-12-23) */
 [__L('갑자기 100만원이 생겼다!'), [['s',__L('일단 저축·투자'),4],['e',__L('옷이랑 머리부터 바꾼다'),4]]],
 [__L('축제에서 내 자리는?'), [['b',__L('기획·동선 담당'),3],['s',__L('부스 돈 계산 담당'),3]]],
 [__L('7년 뒤 나는?'), [['e',__L('어딜 가도 눈에 띄는 사람'),3],['b',__L('뭐든 해내는 사람'),3]]]
];
function setGender(g){if(g!=='M'&&g!=='F')return;G.g=g;applyPersistToG();saveProgress(true);TT.send({event_type:'start',question_text:'gender',choice_text:g});}
function toggleOpeningAudio914(){if(G.dreamStarted)return;const v=document.getElementById('openingVideo');v.muted=!v.muted;document.getElementById('openingAudio').textContent=v.muted?__L('소리 켜기'):__L('소리 끄기');if(v.play){const playback=v.play();if(playback?.catch)playback.catch(()=>{});}}
function beginDream914(){if(G.dreamStarted)return;const v=document.getElementById('openingVideo');if(v&&v.pause)v.pause();clearProgress();_progressCleared=false;if(!G.g)setGender(window.__openingGender||'M');G.dreamStarted=true;G.dreamStep=0;saveProgress(true);playBGM('morning');renderDream();}
function setOpeningGender(g,btn){if(g!=='M'&&g!=='F')return;window.__openingGender=g;document.querySelectorAll('.gender-toggle button').forEach(b=>b.classList.toggle('on',b.dataset.g===g));if(typeof G!=='undefined'&&!G.dreamStarted)setGender(g);}
function renderDream(){const story=document.getElementById('dreamStory'),box=document.getElementById('dreamChoices');box.innerHTML='';
 const state=G, opening=document.getElementById('opening914'),scene=document.getElementById('dreamQuestionScene');setLandBg('opening914','dream');
 opening.hidden=!!state.dreamStarted;scene.hidden=!state.dreamStarted;
 if(!state.dreamStarted){const video=document.getElementById('openingVideo');if(video){video.muted=true;if(video.play){const playback=video.play();if(playback?.catch)playback.catch(()=>{});}}return;}
 const i=state.dreamStep;
 if(i<DREAM_QUESTIONS.length){const [q,opts]=DREAM_QUESTIONS[i];story.textContent=__L('천사의 질문 ')+(i+1)+'/3 · “'+q+'”';for(const [k,label,pts] of opts)dreamButton(label,()=>{if(G!==state||state.dreamStep!==i)return;const v0=state.stats[k]||0;state.stats[k]=v0+pts;state._lastGain=deltaTxt(STATN[k],v0,state.stats[k]);state.left-=pts;state.dreamStep++;saveProgress(true);renderDream();});return;}
 /* 질문 끝: 눈뜨기 버튼 없이 바로 학교에서 깨어난다 (옛 5문항 저장도 여기서 합류) */
 if(!state.g){story.textContent=__L('“마지막으로, 당신의 성별은?”');for(const [g,label] of [['M',__L('남자')],['F',__L('여자')]])dreamButton(label,()=>{setGender(g);renderDream();});return;}
 state.left=0;start();
 function dreamButton(label,fn){const b=document.createElement('button');b.type='button';b.className='btn main';b.textContent=label;b.onclick=()=>{if(b.disabled||G!==state)return;b.disabled=true;fn();};box.appendChild(b);}}
function start(){if(!G.g||G.dreamStep!==DREAM_QUESTIONS.length||G.left!==0||G.dreamAwake)return;G.dreamAwake=true;applyPersistToG();applyPersistFx();saveProgress(true);
 G.startRich=G.stats.s>=7;G.lotto=false;G.gold=G.startRich?200:20;/* v6.3: 재력 7 이상 시작 시 초기 자본 200(기본 20), 아니면 7 달성 시 로또 100골드 */playBGM('morning');if(!G.otDone)orientation();else yearScreen();}
const LAND_ART={"campus":'assets/land/campus.webp',"class":'assets/land/class.webp',"band":'assets/land/band.webp',"book_club":'assets/land/book_club.webp',"code":'assets/land/code.webp',"gym":'assets/land/gym.webp',"cafe":'assets/land/cafe.webp',"clean":'assets/land/clean.webp',"store":'assets/land/store.webp',"tutor":'assets/land/tutor.webp',"model":'assets/land/model.webp',"home":'assets/land/home.webp',"style":'assets/land/style.webp',"library":'assets/land/library.webp',"festival":'assets/land/festival.webp',"enlist":'enlist.webp',"army":'army.webp',"marine":'assets/land/marine.webp',"navy":'assets/land/navy.webp',"air":'assets/land/air.webp',"leave_hongdae":'assets/land/leave_hongdae.webp',"leave_gangneung":'assets/land/leave_gangneung.webp',"leave_hometown_cafe":'assets/land/leave_hometown_cafe.webp',"leave_bookstore":'assets/land/leave_bookstore.webp',"leave_festival":'assets/land/leave_festival.webp',"leave_library":'assets/land/leave_library.webp',"dream":'assets/land/dream.webp',"shop":'assets/land/shop.webp',"graduation":'assets/land/graduation.webp',"office":'assets/land/office.webp',"ending":'assets/land/ending.webp'};
const LOCATION_ART={band:'band',book:'book_club',code:'code',gym:'gym',cafe:'cafe',store:'store',tut:'tutor',model:'model',library:'library',festival:'festival'};
const LEAVE_ART={hong:'leave_hongdae',gang:'leave_gangneung',home:'leave_hometown_cafe',book:'leave_bookstore',festival:'leave_festival',library:'leave_library'};
function setLandBg(id,key){const n=document.getElementById(id);if(!n)return;
 const url=LAND_ART[key];const token=(n.dataset.bgToken=(+n.dataset.bgToken||0)+1);
 if(!url){n.style.backgroundImage='';return;}
 const im=new Image();im.onload=()=>{if(+n.dataset.bgToken===token)n.style.backgroundImage='url('+url+')';};
 im.onerror=()=>{if(+n.dataset.bgToken===token)n.style.backgroundImage='';};
 im.src=url;if(im.complete&&im.naturalWidth)n.style.backgroundImage='url('+url+')';}
function eventBackdrop(key,portrait=false){const vn=document.getElementById('vn');if(vn)vn.style.backgroundImage='none';setLandBg('eventArt',key);const n=document.getElementById('eventArt');if(n)n.hidden=!!portrait||!LAND_ART[key];}
function show(id){if(id==='s2')eventBackdrop(null);const b={s3:'graduation',s4:'ending',s5:'ending',s6:'ending',s7:'shop'}[id];if(b)setLandBg(id,b);document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));const el=document.getElementById(id);if(el){el.classList.remove('hidden');el.classList.add('on');}
 if(id==='s2'){const v=document.getElementById('vn');if(v)v.style.display='none';const vt=document.getElementById('vnTag');if(vt)vt.style.display='none';const es=document.getElementById('encStory');if(es){es.classList.remove('vnstory');es.textContent='';}
  const eb=document.getElementById('encBadge');if(eb)eb.textContent='';const ec=document.getElementById('encChoices');if(ec)ec.innerHTML='';
  const vi=document.getElementById('vnImg');if(vi)vi.style.opacity='0';
  const vn2=document.getElementById('vnName');if(vn2)vn2.textContent='';const vs=document.getElementById('vnSub');if(vs)vs.textContent='';}
 try{window.scrollTo(0,0);}catch(e){}}/* v6.3: s3 hidden 해제(리빌 미표시 버그), 화면 전환 시 스크롤 상단, VN 초기화 */

function renderGauges(){let h='';for(const k in STATN){const v=G.stats[k];
 h+='<div class="gauge"><div class="gt"><span>'+({s:'💰',e:'✨',b:'🧠',c:'🗣️',h:'📖',i:'💡',f:'💪'}[k])+' '+STATN[k]+'</span><b>'+v+'</b></div><div class="bar"><i style="width:'+Math.min(100,v*10)+'%"></i></div></div>';}
 document.getElementById('gauges').innerHTML=h;}
function renderRight(){const _pj=(G.plan||[]).reduce((a,p)=>a+(p.earn||0)-(p.cost||0),0);/* v6.3: 예약된 스케줄 비용을 반영한 사용가능 골드 표시 */
 if(document.getElementById('apNow')){document.getElementById('apNow').textContent=G.hp;document.getElementById('apMax').textContent=hpMax();}/* v7.3: 상단 행동력 바 동기화 */
 document.getElementById('gold').innerHTML=G.gold+__L('만원')+(_pj?__L('<small style="display:block;font-size:11px;color:var(--sub);font-weight:400">예약 반영 시 ')+(G.gold+_pj)+__L('만원</small>'):'');
 let h='';if(G.club)h+=__L('<div class="sched-item">소속: <b>')+(CLUBN[G.club]||G.club)+'</b></div>';
 if(G.stats.e>=7)h+=__L('<div class="sched-item">⭐ 모델 섭외 제안 옴</div>');
 if(G.stats.b>=7)h+=__L('<div class="sched-item">⭐ 고소득 과외 가능</div>');
 if(G.stats.h+G.stats.b>=10)h+=__L('<div class="sched-item">🎓 학위 준비 중</div>');
 if(G.mil&&G.milY<2)h+='<div class="sched-item">🪖 '+MILS[G.mil].n+__L(' 복무 중 (')+MILS[G.mil].m+')</div>';
 if(G.plan&&G.plan.length)h+=__L('<div class="sched-item">📋 등록된 스케줄:<br>')+G.plan.map((p,i)=>'• <b>'+p.label.split(' — ')[0].split(' · ')[0]+'</b> <span style="cursor:pointer;color:#D4577A" onclick="cancelPlan('+i+__L(')">✕취소</span>')).join('<br>')+'</div>';/* v7.7: 줄바꿈+✕취소(행동력 복구) */
 const nItems=G.items?Object.keys(G.items).length:0;
 if(nItems)h+=__L('<div class="sched-item">🛍️ 보유 스타일 아이템 <b>')+nItems+__L('종</b></div>');
 document.getElementById('schedList').innerHTML=h;}

/* === v8.2: 메뉴 점진 해금 — 첫 판은 최소 메뉴만(선택장애 방지), 연차마다 해금 · 재시작에도 유지(window.__poglMem) === */
const ROUTE=[['edu',__L('교육')],['club',__L('동아리')],['shop',__L('스타일 상점')],['gym',__L('체육관')]];
function datePool(){return CHARS[G.g==='M'?'F':'M'];}
function activeContacts(){const saved=G.activeContacts||(G.activeContacts={});for(const c of datePool())if((G.meets[c.k]||0)>=2&&(G.bonds[c.k]||0)>0)saved[c.k]=true;return datePool().filter(c=>saved[c.k]);}
function isUnlocked(k){return true;}/* 대화 구조: 메뉴 격자 제거로 해금 개념 폐지 */
function relationshipMatch(c){return (G.meets[c.k]||0)>=3&&(G.bonds[c.k]||0)>=50&&(G.stats[c.pref[0]]||0)>=c.pref[1];}
/* v8.2: 특급인연(외계인) 게이트 — 기능이 전부 열린 뒤에만 만날 수 있고, 기본 스탯 5 이상이 3개 필요 */
const SPECIAL=new Set(['luna','hadi','orion','maru']);
function SPECIAL_OK(){const cnt=['s','e','b','c','h','i','f'].filter(k=>(G.stats[k]||0)>=5).length;return cnt>=2;}/* 대화 구조: 메뉴 해금 없이 스탯 조건만 */

const ROOM_ART={"heroine_default": 'assets/room/heroine_default.webp', "heroine_campus": 'assets/room/heroine_campus.webp', "heroine_dress": 'heroine_dress.webp', "heroine_sleep": 'assets/room/heroine_sleep.webp', "hero_default": 'assets/room/hero_default.webp', "hero_date": 'assets/room/hero_date.webp', "hero_suit": 'hero_suit.webp'};
const ROOM_LABEL={"heroine_default": __L("기본 흰 티셔츠와 청바지"), "heroine_campus": __L("캠퍼스룩"), "heroine_dress": __L("아이보리 드레스"), "heroine_sleep": __L("슬립 잠옷"), "hero_default": __L("기본 흰 티셔츠와 청바지"), "hero_date": __L("니트와 재킷 데이트룩"), "hero_suit": __L("정장")};
function roomOutfits(){const prefix=G.g==='M'?'hero_':'heroine_';return Object.keys(ROOM_ART).filter(key=>key.startsWith(prefix));}
function swapImg(img,url){if(!img||!url)return;if(img.getAttribute('src')===url){img.style.opacity='1';return;}
 img.style.opacity='0';img.onload=()=>{if(img.getAttribute('src')===url)img.style.opacity='1';};
 img.onerror=()=>{img.style.opacity='1';};img.src=url;
 if(img.complete&&img.naturalWidth)img.style.opacity='1';}
function __trimCheck(img){if(!img)return;const m=(img.getAttribute('src')||'').match(/(hero_suit|heroine_dress|chloe|soeun|luna)\.webp/);img.className=img.className.replace(/\btrim-\w+/g,'').trim();if(m&&img.naturalWidth===512&&img.naturalHeight===512)img.classList.add('trim-'+({hero_suit:'suit',heroine_dress:'dress'}[m[1]]||m[1]));}
function renderRoomAvatar(){const keys=roomOutfits(),key=keys.includes(G.roomWear)?G.roomWear:keys.find(k=>k.endsWith('_default'));const avatar=document.getElementById('roomAvatar');const stage=document.getElementById('roomHome');if(stage){stage.style.backgroundImage='none';stage.style.setProperty('--stage-img','url('+ROOM_ART[key]+')');}avatar.addEventListener('load',()=>__trimCheck(avatar));swapImg(avatar,ROOM_ART[key]);__trimCheck(avatar);document.getElementById('roomLook').textContent=ROOM_LABEL[key];}
function focusSchedule(){const panel=document.getElementById('schedulePanel');if(panel?.scrollIntoView)panel.scrollIntoView({block:'start',behavior:'smooth'});}
function openWardrobe(){if(document.getElementById('wardrobeSheet'))return;
 const d=document.createElement('dialog');d.id='wardrobeSheet';d.setAttribute('aria-label',__L('나의 옷장'));const app=document.getElementById('app');let fallback=false,prior;
 const close=()=>{if(fallback)app.inert=prior;if(d.close&&d.open)d.close();d.remove();};
 const head=document.createElement('h2');head.textContent=__L('나의 옷장');d.appendChild(head);
 const info=document.createElement('p');info.textContent=__L('기본 의상은 무료예요. 마음에 드는 옷을 골라 입어보세요.');d.appendChild(info);
 const grid=document.createElement('div');grid.className='wardrobe-grid';d.appendChild(grid);
 for(const key of roomOutfits()){const b=document.createElement('button');b.type='button';const img=document.createElement('img');img.addEventListener('load',()=>__trimCheck(img));img.src=ROOM_ART[key];img.alt='';b.appendChild(img);const name=document.createElement('span');name.textContent=ROOM_LABEL[key]+(G.roomWear===key?__L(' · 착용 중'):'');b.appendChild(name);b.onclick=()=>{G.roomWear=key;syncPersistFromG();saveProgress(true);renderRoomAvatar();close();};grid.appendChild(b);}
 const store=document.createElement('button');store.className='btn main';store.disabled=!isUnlocked('shop');store.textContent=store.disabled?__L('🔒 스타일 상점 해금 후 구매 가능'):__L('스타일 상점 열기');store.onclick=()=>{if(!isUnlocked('shop'))return;close();shop();};d.appendChild(store);
 const done=document.createElement('button');done.className='btn ghost';done.textContent=__L('닫기');done.onclick=close;d.appendChild(done);d.addEventListener('cancel',e=>{e.preventDefault();close();});document.body.appendChild(d);try{d.showModal();}catch(e){fallback=true;prior=app.inert;app.inert=true;d.setAttribute('open','');}}
function yearScreen(){migrateSave();saveProgress(true);const y=G.year;
 if(y>=7){reveal();return;}
 if(y===5&&!G.briefingDone){showYearFiveBriefing();return;}
 playBGM('shop');show('s1');G.afterEnc=null;
 document.getElementById('yearBadge').textContent=(20+y)+__L('살 · ')+(y+1)+__L('년차');
 const pill=document.getElementById('apPill');
 if(pill)pill.innerHTML='<span class="scene-dots-label">'+T('올해 이야기','Stories','今年の物語')+'</span> <span class="scene-dots">'+sceneDots()+'</span>';
 if(window.__poglFreeMilestone)__poglFreeMilestone();
 renderRoomAvatar();renderGauges();renderRight();renderStatStrip();
 const pe=document.getElementById('prevEcho');if(pe)pe.style.display='none';
 const matched=datePool().filter(relationshipMatch);
 const story=document.getElementById('story');
 story.textContent=matched.length
  ? '✔ '+T('인연 매치 클리어 · ','Match cleared · ','縁マッチ達成 · ')+matched.map(c=>c.n).join(', ')+' · '+T('이야기는 계속됩니다','the story goes on','物語は続く')
  : (YEARSTORY[y]||'');
 const box=document.getElementById('choices');box.innerHTML='';box.style.gridTemplateColumns='';
 const done=G.sceneN||0,last=done>=sceneMax();
 const start=document.createElement('button');start.className='btn main story-start';start.id='storyStartBtn';
 start.innerHTML=(last?T('🌙 연말 장면으로','🌙 To the year-end scene','🌙 年末の場面へ')
   :done===0?T('이야기 시작','Begin the story','物語を始める')
   :T('다음 이야기','Next story','次の物語'))
  +'<small>'+(last?T('한 해를 닫는 밤','The night that closes the year','一年を閉じる夜')
   :T('올해 남은 이야기 ','Stories left this year ','今年残りの物語 ')+(sceneMax()-done)+T('개','','つ'))+'</small>';
 start.onclick=()=>{if(start.disabled)return;start.disabled=true;startScene();};
 box.appendChild(start);
 const replay=document.getElementById('tourReplay');
 if(replay)replay.onclick=()=>startDashboardTour(null,null,null,true);
}
function renderStatStrip(){const el=document.getElementById('statStrip');if(!el)return;
 el.innerHTML=Object.keys(STATN).map(k=>'<span class="ss"><b>'+STATN[k]+'</b><i><em style="width:'+Math.min(100,(G.stats[k]||0)*10)+'%"></em></i><u>'+(G.stats[k]||0)+'</u></span>').join('');}
function edu(){const box=document.getElementById('choices');box.innerHTML='';
 document.getElementById('story').textContent=__L('【학원 등록】 무엇을 배워볼까? 7년 후의 나를 위해.');
 [['c',__L('스피치 학원')],['h',__L('독서·전시')],['i',__L('트렌드 분석')],['f',__L('헬스장 PT')],['b',__L('인강·스터디')]].forEach(([k,t])=>{
  const n=3;/* v8.0: 유료 교육(30만원)은 전 항목 +3 */
  const b=document.createElement('button');b.className='btn act-btn';b.innerHTML='<span class="act-name">'+t+'</span><span class="act-fx">'+STATN[k]+' +'+n+' · -30'+__L('만원')+'</span>';
  b.onclick=()=>addPlan({cost:30,fx:{[k]:n},label:t});if(planAvail()<30)b.disabled=true;box.appendChild(b);});
 backBtn(box);gateSubmenu(box);}
function club(){const box=document.getElementById('choices');box.innerHTML='';
 if(G.club){document.getElementById('story').textContent=__L('이미 ')+(CLUBN[G.club]||G.club)+__L(' 소속이다. 활동을 이어가며 유대를 깊게 한다.');}
 else document.getElementById('story').textContent=__L('【동아리】 어디에 몸을 담아볼까? 동료들이 곧 인연이 되기도 한다.');
 const opts=[['band',__L('🎸 밴드동아리'),__L('화술+2 · -10만원')],['book',__L('📚 독서모임'),__L('교양+2 · -10만원')],['code',__L('💻 코딩스터디'),__L('두뇌+2 · -10만원')]];
 opts.forEach(([k,t,info])=>{const b=document.createElement('button');b.className='btn act-btn';b.innerHTML='<span class="act-name">'+t.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]+\s*/u,'')+'</span><span class="act-fx">'+info+'</span>';
  const clubFx={band:{c:2},book:{h:2},code:{b:2}}[k]||{c:1};/* v8.0: 동아리 활동 시 연관 기본 스탯 +2 */
  b.onclick=()=>{G.club=k;addPlan({cost:10,fx:clubFx,label:t,place:k});};if(planAvail()<10)b.disabled=true;box.appendChild(b);});
 backBtn(box);gateSubmenu(box);}
function alba(){const box=document.getElementById('choices');box.innerHTML='';
 document.getElementById('story').textContent=__L('【알바】 돈을 벌어 스펙에 투자한다. 일터에서 인연이 생기기도 한다.');
 const opts=[['quick',__L('🧹 단기 알바(청소)'),__L('+10만원 · 체력+1')],['store',__L('🏪 편의점 알바'),__L('+30만원 · 재력+1')],['tut',__L('📖 과외'),__L('+70만원 · 두뇌+2 · 두뇌 3↑')],['model',__L('⭐ 모델 일'),__L('+100만원 · 외모+2 · 외모 5↑')]];
 opts.forEach(([k,a,b2])=>{const b=document.createElement('button');b.className='btn act-btn';b.innerHTML='<span class="act-name">'+a.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]+\s*/u,'')+'</span><span class="act-fx">'+b2+'</span>';
  if(k==='tut'&&G.stats.b<3)b.disabled=true;if(k==='model'&&G.stats.e<5)b.disabled=true;
  b.onclick=()=>{if(k==='tut'&&G.stats.b<3){window.__poglAlert(__L('두뇌 3점 이상 필요합니다.'));return;}if(k==='model'&&G.stats.e<5){window.__poglAlert(__L('외모 5점 이상 필요합니다.'));return;}
   addPlan({earn:{quick:10,store:30,tut:70,model:100}[k],fx:{quick:{f:1},store:{s:1},tut:{b:2},model:{e:2}}[k],label:a,place:k==='quick'?null:k});};box.appendChild(b);});
 backBtn(box);gateSubmenu(box);}
function gym(){addPlan({cost:20,fx:{f:1,e:2},label:__L('🏋️ 체육관 훈련'),place:'gym'});}

function enlist(){show('s2');eventBackdrop('enlist');
 document.getElementById('encBadge').textContent=__L('🪖 입영 통지서');
 document.getElementById('encStory').textContent=__L('22살, 입영 통지서가 도착했다. 남자는 간다 — 어디로 갈까? (복무기간은 실제 기준)');
 const box=document.getElementById('encChoices');box.innerHTML='';
 [['army',__L('🪖 육군 · 18개월')],['marine',__L('⚓ 해병대 · 18개월')],['navy',__L('🚢 해군 · 20개월')],['air',__L('✈️ 공군 · 21개월')]].forEach(([k,t])=>{
  const b=document.createElement('button');b.className='btn';b.textContent=t;
  b.onclick=()=>{G.mil=k;G.milY=0;TT.send({event_type:'answer',question_id:'mil',question_text:'enlist',choice_text:k});yearScreen();};
  box.appendChild(b);});}

function milYear(){G.milY++;milEvent(()=>milYearChoices());}
function milYearChoices(){
 const mil=MILS[G.mil];show('s2');eventBackdrop(G.mil);
 document.getElementById('encBadge').textContent='🪖 '+mil.n+__L(' 복무 ')+(G.milY===1?__L('1년차'):__L('2년차'));
 document.getElementById('encStory').textContent=G.milY===1?mil.y1:mil.y2;
 const box=document.getElementById('encChoices');box.innerHTML='';
 const days=G.milY===1?mil.l1:mil.l2;
 const b=document.createElement('button');b.className='btn';
 b.innerHTML=__L('🏖️ 휴가 계획 세우기<small>')+days+__L('일 — 가는 곳에 따라 사람을 만난다</small>');
 b.onclick=()=>vacation();box.appendChild(b);
 const b2=document.createElement('button');b2.className='btn';
 b2.innerHTML=__L('💪 휴가를 아껴 복무에 집중한다<small>체력+1 · 복무금 +30만원</small>');
  b2.onclick=()=>{const f0=G.stats.f||0,g0=G.gold;G.stats.f=f0+1;G.gold+=30;G.lastChoice=__L('복무 집중');
  if(typeof showStamp==='function')showStamp('up',deltaTxt(STATN.f,f0,G.stats.f)+' · '+deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));
  TT.send({event_type:'answer',question_id:'milY'+G.milY,question_text:'military',choice_text:'focus'});
  endYearCheck();};
 box.appendChild(b2);}

function vacation(){show('s2');eventBackdrop(G.mil);const mil=MILS[G.mil];
 const days=G.milY===1?mil.l1:mil.l2;
 document.getElementById('encBadge').textContent='🏖️ '+mil.n+__L(' 휴가 ')+days+__L('일');
 document.getElementById('encStory').textContent=G.milY===1?__L('일병 계급장을 달고 나온 휴가다. 세상이 반갑다. 어디로 갈까?'):__L('상병이 되어 나온 휴가다. 만기를 앞두고 오는 마지막 긴 휴가일 수도 있다. 어디로 갈까?');
 const box=document.getElementById('encChoices');box.innerHTML='';
 [['hong',__L('🎶 홍대 거리'),__L('오랜만에 친구랑 홍대를 가볼까… 저멀리 버스킹하는 사람이 보인다. 발소리가 멈춘다.')],
 ['gang',__L('🌊 강릉 바닷가'),__L('밤바다 앞에서 파도 소리를 듣는데, 옆에서 누군가 별을 세고 있다.')],
 ['home',__L('☕ 고향 뒷길 카페'),__L('동네 카페에서 휴대폰을 보고 있는데, 낯익은 얼굴이 문을 연다.')],
 ['book',__L('📚 서울의 큰 서점'),__L('만원 안에서 딱 한 권, 그 사람 손에 들린 책이 눈에 들어온다.')],
 ['festival',__L('🎪 대학로 축제'),__L('막이 내려간 축제장, 무대 뒤 어딘가에서 기타 소리가 들린다.')],
 ['library',__L('🏛️ 대형 도서관'),__L('휴가 중에도 공부는 해야지… 하고 들어간 도서관, 맞은편에 누군가 앉아 있다.')]].forEach(([k,t,fl])=>{
  const b=document.createElement('button');b.className='btn';
  b.innerHTML=t+__L('<small>동선에 겹치는 사람이 있다</small>');
  b.onclick=()=>{const ck=VACMAP[k][G.g];const c=datePool().find(x=>x.k===ck);const backup=c&&!availableContact(c)?venueBackup(k):null;G.afterEnc=endYearCheck;if(backup)encounter(backup.c,backup.line,LEAVE_ART[k]);else if(c)encounter(c,fl,LEAVE_ART[k]);else endYearCheck();};
  box.appendChild(b);});}

function hobby(){const box=document.getElementById('choices');box.innerHTML='';
 document.getElementById('story').textContent=__L('【취미 등록】 돈은 들지만 나는 넓어진다. 취미가 인연을 부르기도 한다.');
 /* v6.3: 재테크(재력)·피부관리(외모) 추가 */
 const opts=[[__L('🎸 기타 독학'),__L('화술+1 체력+1'),'band',{c:1,f:1}],[__L('✍️ 블로그 쓰기'),__L('교양+1 직관+1'),'book',{h:1,i:1}],[__L('☕ 카페 투어'),__L('직관+1 화술+1'),'cafe',{i:1,c:1}],[__L('📈 재테크 공부'),__L('재력+2 직관+1'),null,{s:2,i:1}],[__L('💄 피부·스타일 관리'),__L('외모+2'),null,{e:2}],[__L('📖 도서관 데이트'),__L('교양+1 두뇌+1'),'library',{h:1,b:1}],[__L('🎪 축제 스태프'),__L('직관+1 화술+1'),'festival',{i:1,c:1}]];/* v7.6: 도서관·축제 장소 추가 — 하윤·강산·시온·하디 도달 가능화 */
 opts.forEach(([t,fx,place,fxs])=>{const b=document.createElement('button');b.className='btn act-btn';b.innerHTML='<span class="act-name">'+t.replace(/^[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]+\s*/u,'')+'</span><span class="act-fx">'+fx+'</span>';
  b.onclick=()=>addPlan({cost:10,fx:fxs,label:t,place});if(planAvail()<10)b.disabled=true;box.appendChild(b);});
 backBtn(box);gateSubmenu(box);}

const REST_OPTIONS={home:{name:__L('🏠 집에서 쉬기'),cost:0},cafe:{name:__L('☕ 커피숍에서 쉬기'),cost:10},hotel:{name:__L('🏨 호텔에서 쉬기'),cost:30,recover:10},luxury:{name:__L('✨ 특급호텔에서 쉬기'),cost:60,full:true}};/* QC 밸런스: 호텔 휴식 비용 상향 */
function choosePostScheduleRest(){if(G.restPending)return;G.restPending=true;show('s2');eventBackdrop('home');
 document.getElementById('encBadge').textContent=__L('🌙 스케줄 완료 · 휴식 선택');
 const story=document.getElementById('encStory');story.textContent=__L('쉴 곳을 하나 고르면 즉시 회복하고 다음으로 넘어가요. 휴식은 스케줄 칸을 쓰지 않아요.');
 const balance=document.createElement('strong');balance.style.display='block';balance.textContent=__L('💰 잔여 금액: ')+G.gold+__L('만원');story.appendChild(balance);
 const box=document.getElementById('encChoices');box.innerHTML='';
 for(const [key,o] of Object.entries(REST_OPTIONS)){const b=document.createElement('button');b.className='btn';b.disabled=G.gold<o.cost;
 b.innerHTML=o.name+'<small>'+o.cost+__L('만원 · ')+(o.full?__L('행동력 전부 회복'):__L('행동력 +')+(o.recover||5))+(key==='hotel'?__L(' · 외모 +1 · 체력 +1'):key==='cafe'?__L(' · 외모 7 이상이면 인연 이벤트 기회'):'')+(b.disabled?__L(' · 잔액 부족'):'')+'</small>';
 b.onclick=()=>takeRest(key,b);box.appendChild(b);}}
function takeRest(key,button){const o=REST_OPTIONS[key];if(!G.restPending||!o||(button&&button.disabled)||G.gold<o.cost)return;
 G.restPending=false;G.restCompletedYear=G.year;if(button)button.disabled=true;
 const g0=G.gold,h0=G.hp,e0=G.stats.e||0,f0=G.stats.f||0;
 G.gold-=o.cost;if(key==='hotel'){G.stats.e=e0+1;G.stats.f=f0+1;}
 G.hp=o.full?hpMax():Math.min(hpMax(),G.hp+(o.recover||5));renderGauges();renderRight();
 if(typeof showStamp==='function'){const parts=[deltaTxt(__L('행동력'),h0,G.hp)];
  if(key==='hotel')parts.push(deltaTxt(STATN.e,e0,G.stats.e),deltaTxt(STATN.f,f0,G.stats.f));
  if(o.cost)parts.push(deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));
  showStamp('up',parts.filter(Boolean).join(' · '));}
 if(key==='cafe'&&(G.stats.e||0)>=7&&Math.random()<0.5){const c=datePool().find(x=>x.place==='cafe'&&availableContact(x)&&x.cond(G.stats));
  if(c){G.afterEnc=()=>endYearCheck(false);encounter(c,__L('커피를 마시며 쉬는데, 옆자리에서 반가운 목소리가 들렸다.'));return;}}
 endYearCheck(false);}

function planAvail(){return G.gold+(G.plan||[]).reduce((s,p)=>s+(p.earn||0)-(p.cost||0),0);}
function gateSubmenu(box,cost){/* 행동력 5 미만이면 등록 불가 안내 + 버튼 비활성 */
 if(G.hp>=5)return;
 const note=document.createElement('div');note.className='story';note.style.cssText='grid-column:1/-1;margin:0 0 4px';
 note.textContent=__L('행동력이 부족해요. 돌아가서 등록한 스케줄을 실행하고 휴식으로 회복하세요.');
 box.insertBefore(note,box.firstChild);
 box.querySelectorAll('.btn:not(.back-btn)').forEach(b=>b.disabled=true);}
function backBtn(box){const b=document.createElement('button');b.className='btn back-btn';b.textContent=secretTxt('← 내 방으로','← Back to my room','← 部屋に戻る');b.onclick=()=>yearScreen();box.appendChild(b);}
function addPlan(o){/* v7.9: 연간 3개 제한 삭제 — 행동력으로 횟수 제어 */
 if(G.hp<5){window.__poglAlert(__L('행동력이 5 이상 있어야 활동을 등록할 수 있어요. 등록한 스케줄을 먼저 실행하고, 끝나면 휴식을 골라 회복하세요.'));return;}/* v7.8: 차단 후 등록 진단(return 복원) */
 const proj=G.plan.reduce((s,p)=>s+(p.earn||0)-(p.cost||0),0);
 if((o.cost||0)>0&&G.gold+proj-(o.cost||0)<0){window.__poglAlert(__L('잔액이 부족합니다. (예약된 스케줄 비용 포함 사용 가능 ')+(G.gold+proj)+__L('만원 / 필요 ')+o.cost+__L('만원)\n🧹 단기 알바를 먼저 등록해 모으면 됩니다.'));return;}
 /* QC 밸런스: 같은 활동 반복 시 수익·스탯 체감 (단일 반복이 유리하지 않게) */
 const _lk=o.label.split(' — ')[0].split(' · ')[0];
 const _rep=((G.schedN&&G.schedN[_lk])||0)+G.plan.filter(p=>p.label.split(' — ')[0].split(' · ')[0]===_lk).length;
 if(_rep>=2){o.dim=_rep;if(o.earn)o.earn=Math.max(5,Math.round(o.earn*(_rep>=5?0.25:0.5)));
  if(o.fx){o.fx=Object.assign({},o.fx);for(const k in o.fx)if(o.fx[k]>0)o.fx[k]=Math.max(_rep>=5?0:1,o.fx[k]-1);}}
 G.hp-=5;/* v7.7: 등록 즉시 행동력 -5 (⚡배지에 바로 반영) */
 G.plan.push(o);
 TT.send({event_type:'answer',question_id:'plan'+(G.year+1),question_text:'plan',choice_text:o.label});
 yearScreen();}
function runPlan(i){if(i>=G.plan.length){G.lastChoice=G.plan.map(p=>p.label).join(' + ');G.plan=[];choosePostScheduleRest();return;}
 const o=G.plan[i];G.month=4*i+1;updMonth();/* v7.5: 1스케줄=4개월 */
 /* v7.7: 행동력은 등록 시 차감 — 실행 시 재차 차감 없음 */
 G.gold=Math.max(0,G.gold+(o.earn||0)-(o.cost||0));
 if(o.fx)for(const k in o.fx)G.stats[k]+=o.fx[k];
 G.schedN=G.schedN||{};const sl=o.label.split(' — ')[0].split(' · ')[0];G.schedN[sl]=(G.schedN[sl]||0)+1;/* v7.3: 스케줄 반복 카운트 */
 renderGauges();renderRight();
 maybeScheduleEvent(i,o,()=>runPlanRest(i,o,sl));}
function runPlanRest(i,o,sl){
 if(o.place&&Math.random()<0.5){const hit=scheduleContact(o.place);
  if(hit){G.afterEnc=()=>runPlan(i+1);encounter(hit.c,hit.line,LOCATION_ART[o.place]);return;}}
 if(G.schedN[sl]>=3&&Math.random()<0.5){let pool=CHARS[G.g==='M'?'F':'M'].filter(c=>availableContact(c)&&c.cond(G.stats));if(!pool.length)pool=datePool().filter(availableContact);/* v7.7: 조건 미충족이면 전원 풀 폴백 */const c=pool[Math.floor(Math.random()*pool.length)];/* v7.3: 같은 스케줄 3회 반복 시 50% 확률로 랜덤 인연 조우 */
  if(c){G.afterEnc=()=>runPlan(i+1);encounter(c);return;}}
 if(G.schedN[sl]>=10&&!G.tenFired[sl]){G.tenFired[sl]=true;G.afterEnc=()=>runPlan(i+1);hintEvent();return;}/* v7.4: 같은 스케줄 10회 이상 — 임계당 1회 인연 재출현 */
 G.month=4*i+4;updMonth();
 try{setTimeout(()=>runPlan(i+1),500);}catch(e){runPlan(i+1);}/* v8.0: 진행 실패 시 즉시 재시도 폴백 */}
function endYearCheck(recover=true){if(G.year===5&&G.restCompletedYear!==G.year){yearEndScene();return;}if(recover)G.hp=Math.min(hpMax(),G.hp+10+((G.stats.f||0)>0?G.stats.f+1:0));G.month=1;G.sceneN=0;updMonth();G.year++;if(G.year>=7)reveal();else yearEnd();/* v8.3: 7년 단축 */}/* v8.0: 연말 회복(+10+체력(>0)이면 체력+1 추가) + 연도 진행·인연 조우 복원 */
const HINT_CAST=['soeun','chloe','luna','rachel','mia','hayoon','sera','nana','hadi','jiyu','jiho','derek','orion','adam','gangsan','luca','teo','maru','sion','kai'];/* v7.6: 20명 전원 */
const HINTS={soeun:{line:__L('"이번 학기, 늘 같은 자리에서 책 읽던 사람… 나야. 다음엔 인사할게."'),hint:__L('📚 독서모임·도서관 쪽에서 마주칠 수 있어')},chloe:{line:__L('"방금 그 리프, 음정 좋았어! 합주실 밖에서 듣고 있었지."'),hint:__L('🎸 밴드동아리에서 만날 수 있어')},luna:{line:__L('"러닝머신 옆 사람, 숨 하나 안 차리나? 같이 달릴래?"'),hint:__L('🏋️ 체육관 등록에서 만날 수 있어')},jiho:{line:__L('"새벽 편의점 단골이시죠? 오늘도 캔커피 챙겨가세요."'),hint:__L('🏪 편의점 알바에서 만날 수 있어')},luca:{line:__L('"오늘 브런치는 내가 살게. 대신 다음엔 얘기 좀 해줘."'),hint:__L('☕ 카페 투어 취미에서 만날 수 있어')},rachel:{line:__L('"그 코드, 한 줄이면 고쳐져. 코딩스터디에서 보겠어?"'),hint:__L('💻 코딩스터디에서 만날 수 있어')},sera:{line:__L('"이 문제 3분 안에 풀면 과외해줄게. 도전해볼래?"'),hint:__L('📖 과외 알바에서 만날 수 있어')},nana:{line:__L('"카메라 앞에서 저런 눈 처음이야. 다음 촬영에서 또 보자."'),hint:__L('⭐ 모델 일에서 만날 수 있어')},
 hayoon:{line:__L('"연대기 노트 정리하는데… 옆자리, 비어 있어."'),hint:__L('📚 도서관 데이트 취미에서 만날 수 있어')},
 mia:{line:__L('"오늘의 라떼 아트, 네 얼굴로 갈까? 농담 반 진심 반."'),hint:__L('☕ 카페 투어 취미에서 만날 수 있어')},
 hadi:{line:__L('"스피커가 또 꺼졌다면 불러줘. 10초면 고쳐줄게."'),hint:__L('🎪 축제 스태프 취미에서 만날 수 있어')},
 jiyu:{line:__L('"새벽엔 우유가 약이다. 오늘도 잘 부탁해요, 단골님."'),hint:__L('🏪 편의점 알바에서 만날 수 있어')},
 kai:{line:__L('"새벽에 읽은 페이지, 아침 메일로 보낼게. 같이 읽을래?"'),hint:__L('📚 독서모임·도서관에서 만날 수 있어')},
 jiho:{line:__L('"캔커피 하나 얹어갔어요. 편의점에서 또 보겠어요."'),hint:__L('🏪 편의점 알바에서 만날 수 있어')},
 derek:{line:__L('"오늘 드럼 비트, 네 심장 박동이랑 딱 맞던데?"'),hint:__L('🎸 밴드동아리에서 만날 수 있어')},
 orion:{line:__L('"지구의 밤하늘, 심심하네. 내 별자리 보여줄까?"'),hint:__L('⭐ 모델 일에서 만날 수 있어')},
 adam:{line:__L('"너의 7년 계획표, 한 줄 비워뒀다. 무엇을 적을래?"'),hint:__L('📖 과외 알바에서 만날 수 있어')},
 gangsan:{line:__L('"왜 그렇게 생각해? — 그 질문에 답하는 사람이 좋아."'),hint:__L('📚 도서관 데이트 취미에서 만날 수 있어')},
 teo:{line:__L('"너의 코드 리뷰, 7장 보고서로 준비해왔어."'),hint:__L('💻 코딩스터디에서 만날 수 있어')},
 sion:{line:__L('"다음 곡 제목, 네 별명으로 짓고 싶은데 — 듣고 있을래?"'),hint:__L('🎪 축제 스태프 취미에서 만날 수 있어')},
 maru:{line:__L('"스쿼트 랙, 나란히 쓸래? 강도는 내가 맞춰줄게."'),hint:__L('🏋️ 체육관 등록에서 만날 수 있어')}};/* v7.6: 20명 전원 대사 */
const OT_KEYS=['jiyu','jiho'];
const IDEAL_LINE={s:__L('나는 내일을 차근차근 준비하는 여유 있는 사람이 좋아.'),e:__L('나는 자기한테 어울리는 분위기를 아는 사람이 좋아.'),b:__L('나는 궁금한 게 생기면 답을 끝까지 찾아보는 사람이 좋아.'),c:__L('나는 처음 만난 사람도 편하게 웃게 해주는 사람이 좋아.'),h:__L('나는 책 한 권을 읽고도 오래 이야기할 수 있는 사람이 좋아.'),i:__L('나는 말하지 않아도 분위기의 변화를 먼저 알아채는 사람이 좋아.'),f:__L('나는 같이 오래 걸어도 즐거워하는 사람이 좋아.')};
const FIRST_IMPRESSION={soeun:'h',chloe:'c',luna:'i',rachel:'h',mia:'i',hayoon:'h',sera:'c',nana:'i',hadi:'i',jiyu:'i',jiho:'i',derek:'c',orion:'i',adam:'h',gangsan:'h',luca:'c',teo:'i',maru:'c',sion:'i',kai:'c'};
const BASIC_OT={jiyu:__L('저기, 괜찮아? 얼굴이 하얗게 질렸어. 나 지유야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.'),jiho:__L('저기, 괜찮아? 멍하니 서 있길래. 나 지호야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.')};
function availableContact(c){return !SPECIAL.has(c.k)||SPECIAL_OK();}
// Ordinary encounters keep these venues useful without revealing a locked special character.
const VENUE_BACKUP={gym:{M:{key:'chloe',line:__L('운동을 끝내고 나오는데, 체육관 로비에서 클로이가 다음 공연 안무를 맞추고 있었다.')},F:{key:'derek',line:__L('체육관에서 데릭이 운동 기구를 정리하다가 먼저 인사를 건넸다.')}},festival:{M:{key:'chloe',line:__L('축제 무대 뒤에서 공연 소품을 정리하던 클로이와 마주쳤다.')}}};
function venueBackup(place){const b=VENUE_BACKUP[place]?.[G.g];const c=b&&datePool().find(x=>x.k===b.key&&availableContact(x));return c?{c,line:b.line}:null;}
function scheduleContact(place){const c=datePool().find(c=>c.place===place&&availableContact(c)&&(c.cond(G.stats)||place==='store'&&OT_KEYS.includes(c.k)));return c?{c}:venueBackup(place);}
function writeHints(c){const story=document.getElementById('encStory');const hint=document.createElement('small');hint.style.display='block';hint.style.marginTop='8px';hint.textContent=__L('💡 장소 힌트: ')+(BASIC_OT[c.k]?secretTxt('이야기를 이어가다 보면 다시 만날 수 있어.','Keep the story going and you will meet again.','物語を続けていればまた会える。'):HINTS[c.k]?.hint||PLACEN[c.place]||secretTxt('다음 이야기에서 만날 수도 있어.','You may meet in the next story.','次の物語で会えるかもしれない。'));story.appendChild(hint);
 const clue=document.createElement('small');clue.style.display='block';clue.style.marginTop='6px';clue.textContent='“'+IDEAL_LINE[c.pref[0]]+'”'+(FIRST_IMPRESSION[c.k]!==c.pref[0]?__L(' “그리고 ')+IDEAL_LINE[FIRST_IMPRESSION[c.k]].replace(/^나는 /,'').replace(/좋아\.$/,__L('마음이 가.'))+'”':'');story.appendChild(clue);}
/* 암전 연출: 천사 질문이 끝나면 화면이 검게 닫히고, 복선 목소리가 멀어진 뒤
   눈꺼풀이 깜빡이며 열리면서 학교의 지유/지호가 드러난다. 탭하면 건너뛴다. */
function wakeBlackout(reveal){
 const old=document.getElementById('wakeBlackout');if(old)old.remove();
 const o=document.createElement('div');o.id='wakeBlackout';o.setAttribute('aria-hidden','true');
 o.innerHTML='<div class="wake-lid top"></div><div class="wake-lid bottom"></div><p class="wake-whisper"></p>';
 o.querySelector('.wake-whisper').textContent=__L('멀어지는 목소리 — “마지막 밤에 다시 만나자. 네 선택, 지켜볼게.”');
 document.body.appendChild(o);
 let revealed=false,done=false;
 const revealOnce=()=>{if(!revealed){revealed=true;reveal();}};
 const finish=()=>{if(done)return;done=true;revealOnce();o.classList.add('open');setTimeout(()=>o.remove(),700);};
 o.onclick=finish;
 setTimeout(()=>{if(done)return;revealOnce();o.classList.add('open');},1200);
 setTimeout(()=>{if(!done){done=true;o.remove();}},3500);
}
function orientation(step=0){
 if(step===0&&!G.wakeShown&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
  G.wakeShown=true;wakeBlackout(()=>orientationScene(step));return;}
 orientationScene(step);}
function orientationScene(step=0){const key=step===0?(G.g==='M'?'jiyu':'jiho'):null;if(!key){G.otDone=true;yearScreen();return;}const c=[...CHARS.F,...CHARS.M].find(x=>x.k===key);
 const romance=datePool().includes(c);show('s2');showVN(c);eventBackdrop('campus',true);
 /* 눈떠보니 학교: 천사 질문 직후 갑자기 스무 살 학교에 떨어진 장면.
    천사의 마지막 말(마지막 밤 복선)이 멀어지며 지유/지호가 말을 건다. */
 document.getElementById('encBadge').textContent=__L('☀️ 눈떠보니 학교 · 스무 살 첫날');
 const story=document.getElementById('encStory');story.textContent='';
 const wake=document.createElement('p');wake.textContent=__L('…어? 여긴 어디지. 분명 어제까지는… 거울 속 얼굴이 스무 살이다. 학교? 진짜로 돌아온 거야?');story.appendChild(wake);
 /* 복선 목소리는 암전 연출에서 이미 보여줬다 */
 const line=document.createElement('p');line.textContent=romance?BASIC_OT[key]:(__L('안녕, 나는 ')+c.n+__L('야. 같은 과 동기네! 수업 시간에 또 보자.'));story.appendChild(line);
 const box=document.getElementById('encChoices');box.innerHTML='';const b=document.createElement('button');b.className='btn main';b.textContent=__L('따라가기 · 첫날 시작');
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;if(romance)recordMeet(c);orientation(step+1);};box.appendChild(b);}
function pickHintChar(){const pool=datePool().filter(availableContact);const starter=pool.find(c=>OT_KEYS.includes(c.k));if(starter&&!isUnlocked('edu'))return starter;const fresh=pool.filter(c=>!(G.meets[c.k]||0));const list=fresh.length?fresh:pool;return list[Math.floor(Math.random()*list.length)];}
function showYearFiveBriefing(){
 const run=G;if(run.briefingOpen)return;run.briefingOpen=true;show('s2');
 document.getElementById('encBadge').textContent=__L('📖 5년차 마무리 · 앞으로 2년');
 const story=document.getElementById('encStory');story.textContent='';story.setAttribute('aria-live','polite');
 const candidates=datePool().filter(c=>(G.meets[c.k]||0)>0).sort((a,b)=>Number(relationshipMatch(b))-Number(relationshipMatch(a))||(G.bonds[b.k]||0)-(G.bonds[a.k]||0)||G.meets[b.k]-G.meets[a.k]).slice(0,3);
 const lines=[__L('이제 2년 남았다.'),__L('졸업 전에 꼭 애인을 만든다.'),candidates.length?__L('가능성 있는 인연은… ')+candidates.map(c=>c.n).join(', ')+'.':__L('가능성 있는 인연은… 아직 없네. 남은 2년 동안 먼저 말을 걸어보자.')];
 const box=document.getElementById('encChoices');box.innerHTML='';const next=document.createElement('button');next.className='btn main';next.textContent=__L('브리핑 읽는 중…');next.disabled=true;box.appendChild(next);
 const drawerButton=document.getElementById('muteBtn');drawerButton.disabled=true;
 let i=0;const step=()=>{if(G!==run)return;if(i===lines.length){next.disabled=false;next.textContent=__L('읽었어 · 남은 2년 시작');return;}const row=document.createElement('p');row.textContent=lines[i++];story.appendChild(row);setTimeout(step,Math.max(950,Math.min(2400,row.textContent.length*54)));};
 next.onclick=()=>{if(next.disabled||G!==run)return;run.briefingOpen=false;run.briefingDone=true;drawerButton.disabled=false;story.removeAttribute('aria-live');yearScreen();};step();
}
const GUIDE_COPY={alba:[__L('첫 스케줄 등록'),__L('알바를 골라 활동을 등록해요. 등록할 때 행동력 5가 들고, 실제 보상은 스케줄을 실행한 뒤 받아요.')],edu:[__L('교육이 열렸어요'),__L('돈을 내고 고른 기본 스탯을 키워요.')],club:[__L('동아리가 열렸어요'),__L('관심 있는 동아리에서 스탯을 키우고 새 인연을 만나 보세요.')],hobby:[__L('취미로 첫 스케줄 등록'),__L('취미를 골라 스탯을 키우고 도서관이나 축제에서 인연을 만나 보세요. 돈이 필요하면 알바를 선택해도 돼요.')],shop:[__L('스타일 상점이 열렸어요'),__L('아이템과 에너지 드링크를 즉시 구매할 수 있어요.')],gym:[__L('체육관이 열렸어요'),__L('운동을 스케줄에 등록해 체력과 외모를 키워요.')]};
const guideSession=new Set();
function guideSeen(key){if(guideSession.has(key))return true;try{return window.__poglMem.getItem('it_tutorial_v89_'+key)==='1';}catch(e){return false;}}
function markGuide(key){guideSession.add(key);try{window.__poglMem.setItem('it_tutorial_v89_'+key,'1');}catch(e){}}
function showRetryTourOffer(buttons,run,box){
 if(G.year!==0||!G.isRetry||G.tourOfferHandled)return false;
 if(document.getElementById('tourOffer'))return true;
 const d=document.createElement('dialog');d.id='tourOffer';d.setAttribute('aria-labelledby','tourOfferTitle');
 const title=document.createElement('strong');title.id='tourOfferTitle';title.textContent=__L('튜토리얼 볼까요?');d.appendChild(title);
 const actions=document.createElement('div');actions.className='tourOfferActions';d.appendChild(actions);
 const app=document.getElementById('app');const wasInert=app.inert;let fallback=false;
 const exit=()=>{G.tourOfferHandled=true;if(fallback)app.inert=wasInert;if(d.close&&d.open)d.close();d.remove();};
 const add=(text,kind,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn '+kind;b.textContent=text;b.onclick=()=>{exit();fn();};actions.appendChild(b);};
 const play=()=>scheduleGuide(buttons,run,box);
 add(__L('튜토리얼 보기'),'main',()=>startDashboardTour(buttons,run,box,true));add(__L('바로 플레이'),'ghost',play);
 d.addEventListener('cancel',e=>{e.preventDefault();exit();play();});document.body.appendChild(d);
 try{if(!d.showModal)throw Error('dialog unsupported');d.showModal();}catch(e){fallback=true;app.inert=true;d.setAttribute('open','');}return true;
}
function startDashboardTour(buttons,run,box,replay=false){
 if(document.getElementById('dashboardTour'))return true;
 if(!replay&&(G.year!==0||G.isRetry||G.tourOfferHandled))return false;
 const g=id=>document.getElementById(id);
 const steps=[
 [secretTxt('이야기 시작','Begin the story','物語を始める'),secretTxt('누르면 바로 다음 대화 장면으로 가요. 답을 고르면 사건이 일어나요.','Tap to jump into the next dialogue scene. Your reply triggers an event.','押すとすぐ次の会話場面へ。答えを選ぶと事件が起きる。'),g('storyStartBtn')],
 [secretTxt('올해 이야기','Stories this year','今年の物語'),secretTxt('점 하나가 이야기 하나예요. 한 해에 세 번, 끝나면 연말 장면이 와요.','Each dot is one story. Three per year, then the year-end scene.','点一つが物語一つ。1年に三回、終わると年末の場面。'),g('apPill')],
 [secretTxt('스탯','Stats','ステータス'),secretTxt('답 선택으로 스탯이 올라요. 스탯이 높으면 특별한 답이 열려요.','Replies raise stats. High stats unlock special replies.','答えでステータスが上がる。高いと特別な答えが開く。'),g('statStrip')],
 [secretTxt('잔액','Balance','残高'),secretTxt('지금 가진 돈이에요. 재력이 높으면 이야기가 넘어갈 때마다 수입이 들어와요.','Your money. High Wealth brings income as stories pass.','今のお金。財力が高いと物語が進むたび収入が入る。'),g('gold')],
 [secretTxt('만난 인연','People met','出会った縁'),secretTxt('만난 사람과 호감도를 확인해요. 세 번 만나면 데이트를 신청할 수 있어요.','Check people and affection. Dates unlock at the third meeting.','出会った人と好感度を確認。三回会うとデートできる。'),g('metButton')],
 [secretTxt('설정','Settings','設定'),secretTxt('언어를 바꾸는 곳이에요.','Change the language here.','言語を変更できます。'),g('muteBtn')]];
 let index=0,highlight;
 const spot=document.createElement('div');spot.id='dashboardSpotlight';spot.setAttribute('aria-hidden','true');document.body.appendChild(spot);
 const dialog=document.createElement('dialog');dialog.id='dashboardTour';dialog.setAttribute('aria-labelledby','tourTitle');dialog.setAttribute('aria-describedby','tourDescription');
 const title=document.createElement('strong');title.id='tourTitle';title.setAttribute('aria-live','polite');dialog.appendChild(title);
 const copy=document.createElement('div');copy.id='tourDescription';copy.style.marginTop='6px';dialog.appendChild(copy);
 const actions=document.createElement('div');actions.className='tour-actions';dialog.appendChild(actions);
 const make=(t,cls)=>{const b=document.createElement('button');b.type='button';b.className='btn '+cls;b.textContent=t;actions.appendChild(b);return b;};
 const skip=make(__L('끝내기'),'ghost'), prev=make(__L('이전'),'ghost'), next=make(__L('다음'),'main');
 const place=()=>{if(!highlight||!highlight.getBoundingClientRect||!dialog.getBoundingClientRect)return;
  const r=highlight.getBoundingClientRect(), gap=12, edge=10, vp=window.visualViewport, ox=vp?.offsetLeft||0, oy=vp?.offsetTop||0, vw=ox+(vp?.width||window.innerWidth), vh=oy+(vp?.height||window.innerHeight);
  const reserve=g('app').getBoundingClientRect(), appStyle=getComputedStyle(g('app'));
  const minX=Math.max(ox+edge,reserve.left+parseFloat(appStyle.paddingLeft)), maxX=Math.min(vw-edge,reserve.right-parseFloat(appStyle.paddingRight));
  dialog.style.maxWidth=Math.max(0,maxX-minX)+'px';
  const l=Math.max(ox,r.left-4), t=Math.max(oy,r.top-4), right=Math.min(vw,r.right+4), bottom=Math.min(vh,r.bottom+4);
  if(right<=l||bottom<=t)return;
  Object.assign(spot.style,{left:l+'px',top:t+'px',width:(right-l)+'px',height:(bottom-t)+'px'});
  const d=dialog.getBoundingClientRect(), mid=(l+right)/2;
  const x=Math.max(minX,Math.min(maxX-d.width,mid-d.width/2));
  const above=t-gap-d.height>=oy+edge||vh-bottom<t-oy;
  const y=Math.max(oy+edge,Math.min(vh-d.height-edge,above?t-gap-d.height:bottom+gap));
  dialog.dataset.side=above?'above':'below';dialog.style.left=x+'px';dialog.style.top=y+'px';
  if(dialog.style.setProperty)dialog.style.setProperty('--tour-tail',Math.max(14,Math.min(d.width-14,mid-x))+'px');
 };
 const app=g('app');let fallback=false,wasInert=false;
 const finish=()=>{if(fallback&&app)app.inert=wasInert;if(window.removeEventListener){window.removeEventListener('resize',place);window.visualViewport?.removeEventListener('resize',place);window.visualViewport?.removeEventListener('scroll',place);window.removeEventListener('scroll',place,true);}spot.remove();document.body.classList.remove('dashboard-tour-active');G.tourOfferHandled=true;markGuide('dashboard93');markGuide('met');markGuide('alba');if(dialog.close&&dialog.open)dialog.close();dialog.remove();try{window.scrollTo(0,0);}catch(e){}};
 const paint=()=>{const [t,d,node]=steps[index];highlight=node;
 title.textContent=(index+1)+'/'+steps.length+' · '+t;copy.textContent=d;prev.disabled=index===0;next.textContent=index===steps.length-1?__L('안내 완료'):__L('다음');
 if(node&&index>0&&node.scrollIntoView)node.scrollIntoView({block:'center',behavior:'instant'});place();requestAnimationFrame(()=>{place();requestAnimationFrame(place);});};
 prev.onclick=()=>{if(index>0){index--;paint();}};next.onclick=()=>{if(index===steps.length-1)finish();else{index++;paint();}};skip.onclick=finish;
 dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});document.body.appendChild(dialog);document.body.classList.add('dashboard-tour-active');
 try{if(!dialog.showModal)throw Error('dialog unsupported');dialog.showModal();}catch(e){fallback=true;if(app){wasInert=app.inert;app.inert=true;}dialog.setAttribute('open','');}if(window.addEventListener){window.addEventListener('resize',place);window.visualViewport?.addEventListener('resize',place);window.visualViewport?.addEventListener('scroll',place);window.addEventListener('scroll',place,true);}paint();const _pi=setInterval(place,120);setTimeout(()=>clearInterval(_pi),60000);if(next.focus)next.focus({preventScroll:true});return true;
}
function scheduleGuide(buttons,run,box){return;/* 대화 구조: 메뉴 안내 없음 */
 let key,subject,title,copy;
 if(!guideSeen('run')&&G.plan.length){key='run';subject=run;title=__L('등록한 스케줄 실행하기');copy=__L('등록은 계획만 잡아요. 실행을 누르면 등록한 활동을 차례로 하고, 마지막에 쉬는 곳을 골라요.');}
 else{key=Object.keys(buttons).find(k=>['edu','club','shop','gym'].includes(k)&&!guideSeen(k));if(!key)return;subject=buttons[key];[title,copy]=GUIDE_COPY[key];} /* 새 메뉴가 열릴 때만 한 줄 안내 */
 if(!subject)return;
 const card=document.createElement('div');card.className='story';card.style.cssText='margin-top:12px;border:2px solid #C9A24B';
 const h=document.createElement('strong');h.textContent='💡 '+title;card.appendChild(h);
 const text=document.createElement('p');text.textContent=copy;card.appendChild(text);
 const go=document.createElement('button');go.className='btn main';go.textContent=key==='met'?__L('만난 인연 확인하기'):key==='run'?__L('등록한 스케줄 실행하기'):key==='alba'?__L('알바로 첫 스케줄 정하기'):key==='hobby'?__L('취미 고르기'):__L('새 메뉴 열어보기');card.appendChild(go);
 const later=document.createElement('button');later.className='btn ghost';later.textContent=__L('안내 닫기');card.appendChild(later);
 box.insertBefore(card,box.firstChild||null);const old=key==='met'?()=>showCollection():subject.onclick;
 subject.style.outline='2px solid #C68D2A';
 const act=()=>{markGuide(key);card.remove();subject.style.outline='';subject.onclick=old;if(old)old();};
 subject.onclick=act;go.onclick=act;
 later.onclick=()=>{markGuide(key);yearScreen();};
}
function recordMeet(c){G.meets[c.k]=(G.meets[c.k]||0)+1;const b0=G.bonds[c.k]||0;G.bonds[c.k]=b0+2;
 if(typeof showStamp==='function')showStamp('up',bondDeltaTxt(c,b0,G.bonds[c.k]));
 if(window.__costumeBonus)window.__costumeBonus(c);}/* v7.7: 조우도 실제 만남 — 만난 인연 기록+호감도+2 */
const EPILOGUE={soeun:__L('도서관 사서가 됐다. 내가 읽어주는 책을 좋아하는 아이들이 생겼고, 퇴근길엔 여전히 세상 이야기를 나눈다. 꿈은 언제나 사람과 책 사이에 있었다.'),chloe:__L('무대 위 배우가 됐다. 작은 극장에서 시작한 연기가 이제는 내 이름이 걸린 공연이 됐고, 관객석에서 웃는 얼굴을 찾는 게 여전히 제일 좋다.'),luna:__L('고향 항성으로 돌아가 연구자가 됐다. 지구의 밤하늘을 사진 한 장으로 간직했고, 다시 오기로 약속했다.'),rachel:__L('시스템 설계자가 됐다. 도시의 흐름을 한 줄의 로직으로 정리하는 일 — 논리 없는 대화는 여전히 거부하지만, 네 일정표의 빈 칸만은 예외다.'),mia:__L('카페의 간판 바리스타가 됐다. 라떼 아트 1등은 여전하고, 손님들의 하루를 기억하는 게 내 취미이자 자랑이다. 네 잔만은 매일 얼굴로 그린다.'),hayoon:__L('박물관 큐레이터가 됐다. 시간을 견딘 물건들 곁에서 그 이야기를 기록하는 일 — 연대기 노트의 마지막 장에는 여전히 우리 이야기가 적혀 있다.'),sera:__L('마케팅 디렉터가 됐다. 브랜드를 키우는 캠페인마다 사람들이 같이 성장하는 모습을 본다. 재능은 부려먹어야 맛있다는 말, 아직도 유효하다.'),nana:__L('트렌드 메이커로 브랜드 하나를 만들었다. 일상의 재미를 기록하는 채널은 여전히 내 본업이다.'),hadi:__L('우주선 정비사로 지구와 수성계를 오간다. 부러지면 고쳐주는 손은 여전하고, 말보다 손이 먼저 가는 다정함은 고향에서도 통했다.'),jiyu:__L('밤의 상담사가 됐다. 말 안 해도 알아채는 일이 직업이 됐고, 새벽 편의점 우유 한 잔으로 시작된 인연은 지금 내 밤을 다 챙겨준다.'),jiho:__L('세무·재무 전문가가 됐다. 세심함이 숫자를 챙기는 직업이 됐지만, 밥 같이 먹어주는 사람을 챙기는 마음은 변한 게 없다.'),derek:__L('체육 지도자가 됐다. 테토는 유지 중이고, 같이 놀던 기운으로 이제는 남들의 몸을 깨운다. 시원시원하게 웃는 하루가 제일 좋다.'),orion:__L('행성 간 항로의 안내자가 됐다. 별 수집은 여전하고, 지구에서 모은 밤하늘 사진이 내 지도에 제일 먼저 붙어 있다. 정해진 틀은 여전히 싫다.'),adam:__L('논리와 성장의 공간에서 벗어나 나만의 연구실을 열었다. 질문은 여전히 많고, 답은 같이 찾는다.'),gangsan:__L('물리학 연구자가 됐다. 우주의 질문을 붙잡고 답을 같이 찾는 일 — 질문 많은 사람이 좋다는 말은 지금도 그대로다.'),luca:__L('브런치 카페의 셰프가 됐다. 같이 먹으면 세상 다 먹는 거라는 말대로, 내 브런치 세트는 이제 동네의 아침이 됐다.'),teo:__L('데이터 시스템 설계자가 됐다. 효율적인 인연을 찾던 로직은 여전하지만, 논리 바깥의 감정 하나만은 계산에서 빼두기로 했다.'),maru:__L('행성 체육대회 감독이 됐다. 몸 움직이는 사람이 좋다는 말대로 매일 뛰고, 쉬어가는 것도 재능이라는 말은 이제 선수들에게 해준다.'),sion:__L('인디뮤지션으로 첫 앨범을 냈다. 누군가의 하루를 내 멜로디에 얹는 일 — 축제 버스킹에서 시작한 노래가 이제는 사람들의 밤에 닿는다.'),kai:__L('스타트업 대표가 됐다. 새벽 메일로 시작된 계획은 회사가 됐고, 계획은 곧 다정함이라는 문장대로 오늘도 일정표를 채운다.')};
function hintEvent(){const c=pickHintChar();recordMeet(c);show('s2');showVN(c);eventBackdrop(LOCATION_ART[c.place]||'campus',true);
 document.getElementById('encBadge').textContent=__L('🌟 인연 조우');
 const hv=HINTS[c.k]||{line:__L('"우리 또 마주치게 될까?"'),hint:secretTxt('다음 이야기에서 만날 수도 있어.','You may meet in the next story.','次の物語で会えるかもしれない。')};
 document.getElementById('encStory').textContent=reunionLine(c,G.meets[c.k]||1)||hv.line;writeHints(c);/* v7.7: 학생 사진 아래 대사+힌트 */
 const box=document.getElementById('encChoices');box.innerHTML='';
 const b=document.createElement('button');b.className='btn main';b.textContent=__L('…다음에 또 보자');
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};box.appendChild(b);}
function yearEnd(){
 if(G.g==='F'&&!G.fVacDone&&G.year>=3){G.fVacDone=true;const pool=datePool().filter(availableContact);const c=pool[Math.floor(Math.random()*pool.length)];/* v8.3: 여캐 풀 랜덤 — 남캐 키 오타 수정 */
  if(c){G.afterEnc=()=>yearEnd();encounter(c,__L('🎖️ 휴가 — 휴가지에서 우연히 마주쳤다. 여행의 설렘이 대화를 부드럽게 만든다.'));return;}}/* v7.6: 여캐도 3년차 연말에 휴가 이벤트 1회 */
 G.afterEnc=()=>yearScreen();hintEvent();}

function discharge(){if(G.discharged){yearScreen();return;}show('s2');eventBackdrop(G.mil||'enlist');if(window.__poglDischargeGift)__poglDischargeGift();
 document.getElementById('encBadge').textContent=__L('🎖️ 전역');
 document.getElementById('encStory').textContent=__L('고생했다. 제대했다 — 다시 일상이 시작된다. 군대에서 쌓은 체력과 고집이 어디든 통할 거야. 어떻게 시작할까?');
 const box=document.getElementById('encChoices');box.innerHTML='';
 const b=document.createElement('button');b.className='btn';
 b.innerHTML=__L('💼 바로 알바 알아보기<small>일상 복귀 — 알바부터 다시 시작</small>');
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;b2.disabled=true;G.discharged=true;G.milY=2;G.lastChoice=__L('전역 후 알바');TT.send({event_type:'answer',question_id:'discharge',question_text:'military',choice_text:'job'});show('s1');alba();};
 box.appendChild(b);
 const b2=document.createElement('button');b2.className='btn';
 b2.innerHTML=__L('🏠 하루 쉬고 일상으로<small>스케줄 화면으로 복귀</small>');
 b2.onclick=()=>{if(b2.disabled)return;b.disabled=true;b2.disabled=true;G.discharged=true;G.milY=2;G.lastChoice=__L('전역');TT.send({event_type:'answer',question_id:'discharge',question_text:'military',choice_text:'rest'});show('s1');yearScreen();};/* QC P1: 전역 버튼 정체 방지 — 중복 클릭 차단·복귀 화면 명시 */
 box.appendChild(b2);}

function shop(){show('s7');document.getElementById('shopGold').textContent=G.gold;
 const box=document.getElementById('shopList');box.innerHTML='';
 ITEMS.forEach(it=>{const owned=G.items[it.id];
  const fxTxt=Object.keys(it.fx).map(k=>STATN[k]+'+'+it.fx[k]).join(' ');
  const b=document.createElement('button');b.className='btn'+(owned?' owned':'');
  b.innerHTML='<span class="ico">'+it.art+'</span><b>'+it.n+'</b><em>'+it.cat+'</em><span class="price">'+(owned?__L('✅ 보유'):it.cost+__L('만원'))+'</span><small>'+(owned?__L('착용 중'):fxTxt+__L(' 상승'))+'</small>';/* v6.3 상점 카드형 */
  if(!owned)b.onclick=()=>{if(G.gold<it.cost){window.__poglAlert(__L('잔액이 부족합니다 (')+it.cost+__L('만원 필요).'));return;}
   const g0=G.gold;G.gold-=it.cost;G.items[it.id]=true;PERSIST.styleItems[it.id]=true;savePersist();const fxTxt=[];
   for(const k in it.fx){const v0=G.stats[k]||0;G.stats[k]=v0+it.fx[k];fxTxt.push(deltaTxt(STATN[k],v0,G.stats[k]));}saveProgress(true);
   window.__poglAlert('🛍️ '+it.n+' · '+fxTxt.filter(Boolean).join(' · ')+' · '+deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));
   TT.send({event_type:'answer',question_id:'shop',question_text:'item',choice_text:it.id});
   renderGauges();renderRight();shop();};
  box.appendChild(b);});
 const dr=document.createElement('button');dr.className='btn main';
 dr.innerHTML=secretTxt('⚡ 에너지 드링크<small>즉시 체력 +1 · 외모 +1 · 20만원</small>','⚡ Energy Drink<small>+1 Fitness · +1 Looks · 200k won</small>','⚡ エナジードリンク<small>体力+1・外見+1・20万ウォン</small>');
 dr.onclick=()=>{if(G.gold<20){window.__poglAlert(__L('잔액이 부족합니다 (20만원 필요).'));return;}
  const g0=G.gold,f0=G.stats.f||0,e0=G.stats.e||0;G.gold-=20;G.stats.f=f0+1;G.stats.e=e0+1;renderGauges();renderRight();shop();
  TT.send({event_type:'answer',question_id:'shop',question_text:'item',choice_text:'energy_drink'});
  window.__poglAlert(__L('⚡ 에너지 드링크! ')+deltaTxt(STATN.f,f0,G.stats.f)+' · '+deltaTxt(STATN.e,e0,G.stats.e)+' · '+deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));};
 box.appendChild(dr);}


const GIFTS=[['cake',__L('🍰 케이크')],['flowers',__L('💐 꽃다발')],['book',__L('📚 책')]];
const GIFT_COST=30;
// Order per character: favorite (+10), liked (+5), disliked (refused).
const GIFT_TASTE={soeun:['book','flowers','cake'],chloe:['flowers','cake','book'],luna:['flowers','book','cake'],rachel:['book','cake','flowers'],mia:['cake','flowers','book'],hayoon:['book','flowers','cake'],sera:['book','cake','flowers'],nana:['flowers','cake','book'],hadi:['book','cake','flowers'],jiyu:['book','cake','flowers'],jiho:['cake','book','flowers'],derek:['cake','flowers','book'],orion:['flowers','book','cake'],adam:['book','flowers','cake'],gangsan:['book','cake','flowers'],luca:['cake','flowers','book'],teo:['book','cake','flowers'],maru:['cake','flowers','book'],sion:['flowers','book','cake'],kai:['book','cake','flowers']};
function giftValue(c,key){return [10,5,0][GIFT_TASTE[c.k]?.indexOf(key)]||0;}
function addGiftOptions(c,box){
 const launch=document.createElement('button');launch.className='btn';box.appendChild(launch);
 const options=document.createElement('div');options.hidden=true;box.appendChild(options);
 const result=document.createElement('div');result.setAttribute('aria-live','polite');box.appendChild(result);
 let attempted=false;const run=G,enc=G.enc;
 const ready=()=>!attempted&&(G.bonds[c.k]||0)>=5;
 const update=()=>{launch.disabled=!ready();launch.textContent=attempted?secretTxt('이번 만남의 선물은 끝났어요','Gift done for this meeting','今回のプレゼントは終了'):ready()?secretTxt('🎁 선물 고르기','🎁 Choose a gift','🎁 プレゼントを選ぶ'):secretTxt('🔒 선물하기','🔒 Give a gift','🔒 プレゼントする');};
 const choices=[];
 for(const [key,name] of GIFTS.slice().sort(()=>Math.random()-0.5).slice(0,2)){const b=document.createElement('button');b.className='btn';b.textContent=name;choices.push(b);options.appendChild(b);
  b.onclick=()=>{if(G!==run||G.enc!==enc||!ready()||options.hidden)return;if(G.gold<GIFT_COST){result.textContent=__L('잔액이 부족해요. (30만원 필요)');return;}
   attempted=true;const value=giftValue(c,key);
   if(value){const g0=G.gold,b0=G.bonds[c.k]||0;G.gold-=GIFT_COST;bondUp(c,value);result.innerHTML='';const _p=document.createElement('p');_p.textContent=c.n+__josa(c.n,'이가')+__L(' ')+(value===10?__L('정말 좋아해요!'):__L('기뻐하며 받았어요.'));result.appendChild(_p);const _bh=deltaBarsHTML([{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true}]);if(_bh){const _d=document.createElement('div');_d.innerHTML=_bh;result.appendChild(_d.firstChild);animateBars(result);}}
   else result.textContent=c.n+__josa(c.n,'이가')+__L(' 정중히 거절했어요. · 호감도 변화 없음 · 금액 차감 없음');
   options.hidden=true;for(const opt of choices)opt.disabled=true;update();
   TT.send({event_type:'answer',question_id:'gift'+G.enc,question_text:'gift:'+c.k,choice_text:key+':'+value});};}
 launch.onclick=()=>{if(ready())options.hidden=!options.hidden;};update();
}
function encounter(c,flavor,sceneKey){show('s2');eventBackdrop(sceneKey||LOCATION_ART[c.place]||'campus');
 /* v8.2: 특급인연(외계인)은 게임 기능이 전부 열린 뒤 + 기본 스탯 5 이상 3개 필요 — 그 전엔 존재 자체가 힌트만 */
 if(!availableContact(c)){document.getElementById('encBadge').textContent=__L('🌠 스쳐 간 인연');const _b=document.getElementById('encChoices');_b.innerHTML='';
  document.getElementById('encStory').innerHTML=__L('낯선 실루엣이 멀리 사라졌다. <small>특급 인연: 메뉴를 모두 열고 기본 스탯 3개를 각각 5 이상 키우면 만날 수 있어.</small>');
  const _bb=document.createElement('button');_bb.className='btn';_bb.textContent=__L('…눈이 마주치지 않았다');
  _bb.onclick=()=>{if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};_b.appendChild(_bb);return;}
 showVN(c);eventBackdrop(sceneKey||LOCATION_ART[c.place]||'campus',true);G.enc++;G.meets[c.k]=(G.meets[c.k]||0)+1;const n=G.meets[c.k];if(window.__costumeBonus)window.__costumeBonus(c);
 document.getElementById('encBadge').textContent='💕 '+(20+G.year)+__L('살, ')+c.n+__josa(c.n,'과와')+__L(' ')+(n===1?__L('첫 만남'):__L('재회 ')+n+__L('번째'))+' · '+n+'/3';
 const met={soeun:__L('독서모임에서 나란히 앉게 됐다. 그 사람이 읽던 책 제목을 나도 몰래 읽기 시작했다.'),
 chloe:__L('밴드 합주실에서 드럼을 치던 사람이 웃으며 드럼스틱을 내밀었다.'),
 luna:__L('체육관 러닝머신 옆에서 만났는데, 별 이야기를 하더니 갑자기 "내 행성에 올래?"라고 물었다.'),
 rachel:__L('코딩스터디에서 내 코드를 훑더니 "여기, 한 줄이면 된다"라고 말했다.'),
 jiho:__L('편의점 새벽 근무에서 매일 만났다. 어느 날 캔커피 하나가 계산대에 놓여 있었다.'),
 derek:__L('밴드동아리 신입회원 소개팅 같은 자리에서 등장했다. 웃는 게 스피커다.'),
 orion:__L('모델 촬영장에서 나란히 서게 됐다. 카메라가 두 명을 같이 담았다.'),
 adam:__L('과외 자리에서 만났다. 계획표를 보여주더니 빈 칸에 내 이름을 적어 넣었다.'),
 gangsan:__L('도서관에서 만났다. "왜 그렇게 생각해?"라는 질문으로 인사를 대신했다.'),
 luca:__L('카페에서 만났다. 먼저 와서 내 접시에 브런치를 얹어줬다.'),
 teo:__L('코딩스터디에서 만났다. 내 코드 리뷰를 7장짜리 보고서로 내밀었다.'),
 maru:__L('체육관에서 만났다. 스쿼트 랙을 나란히 쓰다가 친구가 됐다.'),
 sion:__L('축제에서 버스킹하다가 눈이 마주쳤다. 다음 곡 제목이 내 별명이었다.'),
 kai:__L('독서모임에서 만났다. 새벽에 읽은 책 페이지를 아침 메일로 보내왔다.'),
 mia:__L('카페 투어 중 라떼 아트에 내 얼굴이 올라와 있었다. 로봇도 심장이 있다던데.'),
 hayoon:__L('큰 도서관 자리에서 마주 앉았다. 그 사람이 정리해둔 연대기 노트가 놀라웠다.'),
 sera:__L('과외 자리에서 만났다. 내 풀이를 세 배속으로 뼈아프게 짚어주는 사람이었다.'),
 nana:__L('촬영장에서 링라이트를 들고 영상을 찍던 사람. "네 쪽이 더 잘 나와"라며 카메라를 돌려줬다.'),
 hadi:__L('축제 무대 뒤에서 만났다. 부서진 스피커를 십 초 만에 고쳐 보여줬다.'),
 jiyu:__L('새벽 편의점에서 만났다. 아무 말 없이 내 카트에서 우유를 빼줬다.')}[c.k];
 document.getElementById('encStory').textContent=(flavor||reunionLine(c,n)||met)+(n>=3?' — 「'+c.n+__josa(c.n,'과와')+__L('의 인연이 운명으로 이어질 준비가 됐다」'):__L(' (세 번째 만남부터 데이트 신청 · 현재 ')+n+__L('번째)'));writeHints(c);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const mk=(t,fx,bondFn)=>{const b=document.createElement('button');b.className='btn';b.innerHTML=t;
  b.onclick=()=>{if(b.disabled)return;for(const action of box.querySelectorAll("button"))action.disabled=true;b.disabled=true;const bond=(typeof bondFn==='function')?bondFn():bond;
   const b0=G.bonds[c.k]||0;const nb=Math.max(0,b0+bond);bondUp(c,nb-b0);const dl=(G.bonds[c.k]||0)-b0;const okk=bond>=2;/* v7.8: +2 성공/-1 실패·0 하한 클램프, 표시는 상한 적용 후 실제값 */
   const fxTxt=[];if(fx)for(const k in fx){const s0=G.stats[k]||0;G.stats[k]=s0+fx[k];fxTxt.push(deltaTxt(STATN[k],s0,G.stats[k]));}
   TT.send({event_type:'answer',question_id:'enc'+G.enc,question_text:'encounter:'+c.k,choice_text:t.split('<')[0]+':'+(okk?'success+2':'fail-1')});
   window.__poglAlert((okk?__L('💗 성공! '):__L('😬 실패… '))+bondDeltaTxt(c,b0,G.bonds[c.k]||0)+(fxTxt.length?' · '+fxTxt.filter(Boolean).join(' · '):'')+(okk?'':__L(' · 조금 더 서로를 알아가 보자')));
   if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};box.appendChild(b);};
 const prefK=c.pref[0];
 const pv=G.stats[prefK]||0;const pp=Math.min(90,50+(pv>=5?20:0)+(pv>=8?40:0));
 const bondRoll=()=>(Math.random()*100<pp)?2:-1;
 const encReact=(line,bars)=>{
  document.getElementById('encStory').textContent=c.n+': '+line;
  const box2=document.getElementById('encChoices');box2.innerHTML='';
  const bh=deltaBarsHTML(bars);
  if(bh){const d=document.createElement('div');d.innerHTML=bh;document.getElementById('encStory').appendChild(d.firstChild);animateBars(document.getElementById('encStory'));}
  const go=document.createElement('button');go.className='btn main';go.textContent=secretTxt('다음 ▶','Next ▶','次へ ▶');
  go.onclick=()=>{if(go.disabled)return;go.disabled=true;if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};
  box2.appendChild(go);};
 const mk2=(t,fx)=>{
  const b=document.createElement('button');b.className='btn';b.textContent=t;
  b.onclick=()=>{if(b.disabled)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);
   const bond=bondRoll();const b0=G.bonds[c.k]||0;bondUp(c,Math.max(0,b0+bond)-b0);
   const bars=[{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true}];
   if(fx)for(const k in fx){const s0=G.stats[k]||0;G.stats[k]=s0+fx[k];bars.push({label:STATN[k],before:s0,after:G.stats[k],max:10});}
   renderGauges();renderRight();
   TT.send({event_type:'answer',question_id:'enc'+G.enc,question_text:'encounter:'+c.k,choice_text:t+':'+(bond>=2?'success+2':'fail-1')});
   encReact(bond>=2?secretTxt('“오늘, 너랑 얘기해서 좋았어.”','“Talking with you today was nice.”','「今日、君と話せてよかった。」'):secretTxt('“음… 오늘은 여기까지 하자.”','“Hmm… let’s stop here today.”','「うーん…今日はここまでにしよう。」'),bars);};
  box.appendChild(b);};
 if((G.meets[c.k]||0)>=3){
  const need=c.pref[0],needV=c.pref[1];
  const dpv=G.stats[need]||0;const dp=Math.min(90,50+(dpv>=needV?20:0)+(dpv>=8?20:0));
  const b3=document.createElement('button');b3.className='btn main';b3.textContent=secretTxt('💝 데이트 신청해보기','💝 Ask for a date','💝 デートに誘う');
  b3.onclick=()=>{if(b3.disabled)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);G.hp=Math.max(0,G.hp-5);
   if(Math.random()*100<dp){const b0=G.bonds[c.k]||0;bondUp(c,20);
    TT.send({event_type:'answer',question_id:'date'+G.enc,question_text:'date:'+c.k,choice_text:'success@'+dp+'%'});
    encReact(secretTxt('“좋아. 그럼 우리, 데이트하는 거다?”','“Okay. So we’re dating now?”','「いいよ。じゃあ私たち、デートだね？」'),[{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true}]);return;}
   TT.send({event_type:'answer',question_id:'date'+G.enc,question_text:'date:'+c.k,choice_text:'fail@'+dp+'%'});
   const proceed=()=>{if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};
   if(window.pogl&&pogl.inShell&&typeof poglDateFailed==='function'){poglDateFailed(c,dp,proceed);return;}
   encReact(secretTxt('“…미안, 아직은 조금 어색해. 다음에 또 봐.”','“…Sorry, it still feels a bit awkward. See you again.”','「…ごめん、まだ少しぎこちない。また会おう。」'),[]);};
  box.appendChild(b3);
  mk2(__L('💗 조금 더 다가가 본다'),{c:1});
 }else{
  mk2(__L('💗 조금 더 다가가 본다'),{c:1});
  mk2(__L('🤝 먼저 친구가 되자'),{h:1});
 }
}

/* === 7년 엔딩 판정 (순수 함수 — 검증 가능) === */
function pickEnding(stats,bonds,gender){
 const order=['s','e','b','c','h','i','f'];
 let top=order[0];for(const k of order)if(stats[k]>stats[top])top=k;
 const JOB={s:[__L('🚀 스타트업 대표'),__L('재력이 이 7년을 굴렸다. 사람들은 내가 벌금 대신 매출을 낸다고 했다.')],
 e:[__L('✨ 패션 모델'),__L('스펙 중 외모로 벌었던 시간들이 다 씨가 되었다. 거울이 아닌 카메라가 나를 알아본다.')],
 b:[__L('🧠 AI 개발자'),__L('두뇌가 길을 열었다. 논리로 세상을 설계하는 사람이 되었다.')],
 c:[__L('🎙️ 방송 아나운서'),__L('화술이 나를 대중 앞에 세웠다. 말 한마디가 시청률이 되는 시절.')],
 h:[__L('📖 베스트셀러 작가'),__L('쌓아둔 교양이 문장이 되었다. 누군가의 책상 위에 내 책이 있다.')],
 i:[__L('💡 트렌드 애널리스트'),__L('직관이 나를 시대의 앞줄에 세웠다. 다들 내 다음 수를 물어본다.')],
 f:[__L('🏆 프로 선수'),__L('체력이 자산이었다. 7년이 지난 지금도 뛰어다니는 몸이 나의 이력서다.')]}[top];
 const degree=stats.h+stats.b>=12?__L('석사'):(stats.h+stats.b>=8?__L('학사'):null);
 const list=CHARS[gender==='M'?'F':'M'].filter(c=>(bonds[c.k]||0)>0).sort((a,b)=>(bonds[b.k]||0)-(bonds[a.k]||0));
 const totalBond=Object.keys(bonds).reduce((s2,k)=>s2+(bonds[k]||0),0);/* v7.1: 총 호감도 */
 const lovers=(totalBond>=50)?list.filter(c=>stats[c.pref[0]]>=c.pref[1]&&(bonds[c.k]||0)>=40&&(G.meets[c.k]||0)>=3).slice(0,2):[];/* QC: 후보는 만남 3회·호감도 40 이상만 */
 return {job:JOB[0],jobDesc:JOB[1],top,degree,lovers};
}

function revealCore(){clearProgress();show('s3');playBGM('reveal');TT.send({event_type:'result',result_key:'reveal'});
 setTimeout(()=>{const r=pickEnding(G.stats,G.bonds,G.g);
  setTimeout(()=>{document.getElementById('s3').classList.add('hidden');
   if(r.lovers.length>=1){G.end=r;renderDuo(r.lovers);show('s4');}
   else{G.end=r;const _anyBond=Object.values(G.bonds||{}).some(v=>v>0);document.getElementById('failTxt').textContent=_anyBond?__L('인연은 만났지만 연인으로 이어지지는 않았다. 그래도 7년은 헛되지 않았다. 20살의 아침은 언제나 다시 온다.'):(G.stats.s<=2?__L('스펙 투자를 소홀히 한 7년이었다. 인연은 스펙의 문턱에서 미끄러졌다.'):__L('아직 운명의 인연을 만나지 못했다. 하지만 20살의 아침은 언제나 다시 온다.'));document.getElementById('failTxt').textContent+=' ('+collectionLine()+')';show('s6');playBGM('morning');}},2600);},2200);}

function renderDuo(duo){const d=document.getElementById('duo');d.innerHTML='';
 duo.forEach(c=>{const el=document.createElement('div');el.className='card';
  el.innerHTML='<div class="art">'+(ILLUST[c.k]?'<img src="'+ILLUST[c.k]+'" alt="'+c.n+'">':c.art)+'</div><div class="body"><h3>'+c.n+'</h3><div class="meta">'+c.r+' · '+c.age+__L('살 · ')+c.job+' · '+c.mbti+__L(' · 궁합지수 ')+compatScore(c)+__L('% · 호감도 ')+(G.bonds[c.k]||0)+__L(' · 만남 ')+(G.meets[c.k]||0)+__L('회')+'</div><div class="quote">"'+c.q+'"</div><button class="pbtn" onclick="event.stopPropagation();showProfile(\''+c.k+__L('\')">📖 프로필 보기</button></div>');
  el.onclick=()=>{TT.send({event_type:'share',result_key:c.k});final(c);};d.appendChild(el);});}

function final(c){if(G.year<7)return;/* v8.3: 엔딩 일러스트는 7년 완주 후에만 해금 — 데이트·만남 중 절대 미해금 */show('s5');const r=G.end;playBGM('ending');
 try{const _o=getOwned();if(!_o.find(x=>x.k===c.k)){_o.push({k:c.k,n:c.n,mbti:c.mbti});window.__poglMem.setItem('it_owned',JSON.stringify(_o));}}catch(e){}/* v7.5: 보유 인연 카드 소장 */
 document.getElementById('fTitle').innerHTML=__L('7년 후, 나는 <span class="pink">')+r.job.replace(/^[^\s]+\s/,'')+__L('</span>')+__josa(r.job,'이가')+__L(' 되었고 <span class="pink">')+c.n+__L('</span>')+__josa(c.n,'과와')+__L(' 이어졌다 <span class="heart">♥</span>');
  const jGrid=document.getElementById('fJobArt').parentElement;setLandBg('fDesc','office');document.getElementById('fDesc').style.backgroundSize='cover';document.getElementById('fDesc').style.backgroundColor='#fff8ecdf';document.getElementById('fDesc').style.backgroundBlendMode='overlay';
  const hasJobImg=false;/* job.png 직업 일러스트 추가 시 true로 전환 */
  if(hasJobImg){jGrid.classList.remove('nojob');
   document.getElementById('fJobArt').innerHTML=(G.items&&(G.items['tux']||G.items['dress']||G.items['suit'])?{tux:'🕴️',dress:'👗',suit:'🤵'}[G.items['tux']?'tux':(G.items['dress']?'dress':'suit')]:r.job.split(' ')[0])+__L('<!-- 일러스트 슬롯: job.png --><span>직업: ')+r.job+'</span>';}
  else{jGrid.classList.add('nojob');
   document.getElementById('fJobArt').innerHTML='<i class="jobico">'+r.job.split(' ')[0]+'</i><span><b>JOB</b>'+r.job.replace(/^[^\s]+\s/,'')+'</span>';}
 document.getElementById('fLoveArt').innerHTML=(ILLUST[c.k]?'<img src="'+ILLUST[c.k]+'" alt="'+c.n+'">':c.art)+__L('<span>연인: ')+c.n+' ('+c.mbti+')</span>';
 let b='<span class="badge">'+r.job+'</span><span class="badge">'+c.r+'</span><span class="badge">'+c.n+' · MBTI '+c.mbti+'</span>';
 b+=__L('<span class="badge">💕 호감도 ')+(G.bonds&&G.bonds[c.k]||0)+'</span>';
 if(r.degree)b+='<span class="badge">🎓 '+r.degree+__L(' 취득</span>');
 const owned=(G.items&&Object.keys(G.items).length)?Object.keys(G.items).map(id=>{const it=ITEMS.find(x=>x.id===id);return it?it.art+' '+it.n:'';}).filter(Boolean).join(' · '):'';
 if(owned)b+=__L('<span class="badge">🛍️ 스타일: ')+owned+'</span>';
 document.getElementById('fBadges').innerHTML=b+'<br><button class="pbtn" onclick="showProfile(\''+c.k+'\')">📖 '+c.n+__L(' 프로필 보기</button>');
 document.getElementById('fQuote').textContent='"'+c.q+'"';
 const kind={soeun:__L('독서모임에서 시작된 인연은 결혼식 청첩장까지 이어졌다. 그 사람이 읽던 책 제목, 이제 우리가 같이 쓴 이야기가 되었다.'),
 chloe:__L('합주실의 드럼 비트가 인생의 비트가 되었다. 7년이 지난 지금도 내 무대 뒤에는 언제나 그 사람의 웃음소리가 있다.'),
 luna:__L('"내 행성에 올래?"에 대답했다가 어느새 7년이 흘렀다. 지구의 스펙표보다 그 사람의 눈빛이 나의 이력서였다.'),
 rachel:__L('"여기, 한 줄이면 된다"는 말로 시작한 인연. 지금 우리는 같은 시스템을 설계한다. 그 한 줄이 내 인생의 핵심 로직이었다.'),
 jiho:__L('새벽 캔커피가 7년의 아침으로 이어졌다. 세심함은 스펙이 되지는 않지만, 인연은 된다.'),
 derek:__L('그 사람의 웃음이 내 무대 긴장을 풀어줬다. 7년이 지난 지금, 무대 위에서 나는 관객석의 그 사람을 본다.'),
 orion:__L('모델 촬영장에서 같이 담긴 한 장의 사진이 7년 뒤 결혼사진의 원형이 되었다.'),
 adam:__L('내 이름이 적힌 계획표의 빈 칸은 지금 우리의 결혼식 날짜가 되었다.'),
 gangsan:__L('"왜 그렇게 생각해?"라는 첫 질문에서 7년이 지났다. 아직도 답을 같이 찾는 중이다.'),
 luca:__L('브런치 한 접시로 시작된 인연. 지금은 그 사람 팝업 카페 간판에 내 이름도 함께 걸려 있다.'),
 teo:__L('7장짜리 코드 리뷰는 지금은 우리 가족 계획서가 되었다. 효율적인 인연은 역시 존재했다.'),
 maru:__L('나란히 쓰던 스쿼트 랙은 지금 우리 집 거실 매트다. 같이 뛰는 사람은 마지막까지 안 지친다.'),
 sion:__L('다음 곡 제목이었던 내 별명은 지금 그 사람의 앨범 타이틀이 되었다. 그 감성은 7년이 지나도 그대로다.'),
 kai:__L('새벽 메일로 시작된 인연은 지금 같은 지점을 가리키는 두 개의 일정표가 되었다. 계획은 곧 다정함이었다.'),
 mia:__L('라떼 아트로 시작된 인연은 지금 매일 아침 두 잔의 커피로 이어진다. 로봇의 심장은 의외로 오래간다.'),
 hayoon:__L('도서관 연대기 노트의 마지막 장에 우리 결혼식 날짜가 적혀 있다. 시간을 견디는 일은 결국 우리가 했다.'),
 sera:__L('세 배속으로 짚어주던 사람이 지금은 인생을 같이 설계하는 사람이 됐다. 함께 크는 건 여전히 맛있다.'),
 nana:__L('"네 쪽이 더 잘 나와"라며 찍어주던 영상이 우리 브이로그의 첫 화가 되었다. 구독자가 두 명이던 채널은 지금도 우리 둘의 일상으로 채워진다.'),
 hadi:__L('부서진 스피커를 고치던 손이 지금은 내 인생을 고쳐주는 중이다. 말보다 손이 빠른 다정함에 감사한다.'),
 jiyu:__L('새벽 편의점에서 우유를 빼줬던 사람이 지금은 내 밤을 다 챙겨주는 사람이다. 7년이 흐른 지금은 말하지 않아도 서로를 안다.')}[c.k];
 document.getElementById('fEpi').innerHTML='<div style="font-weight:800;margin-bottom:4px">📖 '+c.n+__L('의 후일담</div>')+(EPILOGUE[c.k]||__L('그리고 ')+c.n+__josa(c.n,'은는')+__L(' 나와 함께 저마다의 7년을 기억한다.'));/* v8.3: 엔딩 후일담 */
 document.getElementById('fDesc').textContent=(r.jobDesc?__L('【직업 이야기】 ')+r.jobDesc+' ':'')+__L('\n【인연 이야기】 ')+(kind||'');}
function showCollection(){/* v7.4: 이번 판 만난 인연 */show('s2');
 document.getElementById('encBadge').textContent=__L('💕 이번에 만난 인연');
 const pool=CHARS[G.g==='M'?'F':'M'];const met=pool.filter(c=>(G.meets[c.k]||0)>0);
 document.getElementById('encStory').textContent=__L('이번 인생에서 만난 인연들 — 만난 횟수와 호감도입니다. (총 ')+met.length+__L('명)');
 const box=document.getElementById('encChoices');box.innerHTML='';
 met.sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0)).forEach(c=>{
  const b=document.createElement('button');b.className='btn';
  const bd=(G.bonds&&G.bonds[c.k])||0;/* v7.5: 장소·호감도 바 */
  b.style.display='block';b.style.textAlign='left';
  b.innerHTML='<div style="display:flex;align-items:center;gap:8px">'+(ILLUST[c.k]?'<img src="'+ILLUST[c.k]+'" style="width:48px;height:48px;object-fit:cover;object-position:center top;border-radius:50%">':c.art)+'<div style="flex:1;text-align:left"><b>'+c.n+'</b> <small>'+c.mbti+'</small><br><small>📍 '+(PLACEN[c.place]||(__L('장소 ')+(c.place||'?')))+__L(' · 만남 ')+((G.meets&&G.meets[c.k])||0)+__L('회</small><div style="height:8px;background:#EFE6D8;border-radius:99px;margin-top:4px"><i style="display:block;height:8px;width:')+Math.min(100,bd)+__L('%;background:#D4577A;border-radius:99px"></i></div><small style="color:#D4577A;font-weight:800">♥ 호감도 ')+bd+'</small></div></div>';
  b.onclick=()=>showProfile(c.k);box.appendChild(b);});
 const bk=document.createElement('button');bk.className='btn back-btn';bk.textContent=secretTxt('← 내 방으로','← Back to my room','← 部屋に戻る');bk.onclick=()=>yearScreen();box.appendChild(bk);}
function cancelPlan(i){const o=G.plan[i];if(!o)return;G.hp=Math.min(hpMax(),G.hp+5);G.plan.splice(i,1);yearScreen();}/* v7.7: 등록 취소 시 행동력 복구 */
/* v8.2: 리워드 광고 훅 — 실제 수익은 애드센스 H5 게임즈(adBreak type:'reward') 승인·연결 후부터.
 SDK 미연결(로컬/오프라인) 시 목업 광고(카운트다운)가 대신 재생된다. */
function showRewardedAd(onDone){
 try{if(typeof adConfig==='function')adConfig({preloadAdBreaks:'on'});}catch(e){}
 if(typeof adBreak==='function'){try{adBreak({type:'reward',beforeReward:s=>s(1),adViewed:()=>{},adDismissed:()=>{},adBreakDone:()=>onDone()});return;}catch(e){}}
 const bg=document.createElement('div');bg.className='pbg';bg.style.zIndex=9999;
 bg.innerHTML=__L('<div class="pbox" style="width:min(320px,86vw);text-align:center;padding:22px"><div style="font-size:12px;color:#8a6d3b;letter-spacing:2px;margin-bottom:6px">SPONSORED · REWARDED AD</div><div style="height:110px;border-radius:12px;background:#1E2A4A;color:#EED28F;display:flex;align-items:center;justify-content:center;font-size:42px">▶</div><div id="adCnt" style="font-weight:800;margin:10px 0 6px;font-size:18px">3</div><button class="btn main" id="adGo" disabled>✕ 3초 후 건너뛸 수 있어요</button></div>');
 document.body.appendChild(bg);let t=3,done=false;
 const fin=()=>{if(done)return;done=true;try{bg.remove();}catch(e){}onDone();};
 const tick=()=>{const c=bg.querySelector('#adCnt'),g=bg.querySelector('#adGo');if(!c)return;t--;
  if(t<=0){c.textContent='✓';if(g){g.disabled=false;g.textContent=__L('✕ 광고 건너뛰기');g.onclick=fin;}fin();}
  else{c.textContent=t;setTimeout(tick,1000);}};
 setTimeout(tick,800);}
function toPast(){showRewardedAd(_doPastReset);}/* v8.2: 다시 과거로 → 리워드 광고 시청 후 리셋 */
function _doPastReset(){showStamp('rewind',__L('다시 과거로…'));G={g:null,isRetry:true,stats:{s:0,e:0,b:0,c:0,h:0,i:0,f:0},left:INITIAL_STAT_POINTS,gold:20,hp:15,year:0,bonds:{},meets:{},club:null,enc:0,items:Object.assign({},PERSIST.styleItems),plan:[],afterEnc:null,mil:null,milY:0,schedN:{},tenFired:{},month:1,fVacDone:false};
 document.getElementById('s3').classList.add('hidden');bgmEls.forEach(a=>{try{a.pause();}catch(e){}});bgmCurName=null;const v=document.getElementById('openingVideo');try{v.currentTime=0;}catch(e){}clearProgress();show('s0');renderDream();}
async function share(){const r=G.end||pickEnding(G.stats,G.bonds,G.g);const c=r&&r.lovers&&r.lovers[0];
 const url=(location.href||'').split('#')[0];
 const txt=__L('「나의 이상형은?」 7년 후 결과: 나는 ')+(r?r.job:'…')+__josa(r?r.job:'','이가')+__L(' 되었고 ')+(c?c.n+__josa(c.n,'과와')+__L(' 이어졌다'):__L('인연은 다음 생에…'))+__L('! 당신의 7년 후도 확인해 보세요.')+'\n'+url;
 if(navigator.share){try{await navigator.share({text:txt,url});return;}catch(e){if(e&&e.name==='AbortError')return;}}
 try{await navigator.clipboard.writeText(txt);window.__poglAlert(__L('결과가 복사되었습니다!\n')+txt);}
 catch(e){window.__poglAlert(__L('복사에 실패했어요. 아래 내용을 직접 복사해 주세요.\n')+txt);}}

;

/* v6.3 디자인 헬퍼 — 엔딩 일러스트(ILLUST)는 스포일러 방지를 위해 엔딩(s4·s5)에서만 사용.
   '학생 일러스트'가 준비되면 아래 STUDENT에 캐릭터키:이미지URL 만 채우면 만남 화면·인트로에 자동 적용됩니다. */
/* 학생 일러스트: 파일을 assets/student/{키}.jpg 로 넣고 키 이름만 아래 배열에 추가하면 자동 연결 (512x768 JPG 권장, 75~80% 품질) */
const STUDENT_READY=['adam', 'chloe', 'derek', 'gangsan', 'hadi', 'hayoon', 'jiho', 'jiyu', 'kai', 'luca', 'luna', 'maru', 'mia', 'nana', 'orion', 'rachel', 'sera', 'sion', 'soeun', 'teo'];
/* 임시(검수 미승인 패널을 자동 크롭한 것) — 최종 승인본으로 교체하면 이 목록에서 키를 지우세요 */
const STUDENT_TEMP=[];/* v7.0: 20명 전원 승인본 적용 */
const STUDENT_DATA={adam:'assets/student/adam.webp',chloe:'chloe.webp',derek:'assets/student/derek.webp',gangsan:'assets/student/gangsan.webp',hadi:'assets/student/hadi.webp',hayoon:'assets/student/hayoon.webp',jiho:'assets/student/jiho.webp',jiyu:'assets/student/jiyu.webp',kai:'assets/student/kai.webp',luca:'assets/student/luca.webp',luna:'luna.webp',maru:'assets/student/maru.webp',mia:'assets/student/mia.webp',nana:'assets/student/nana.webp',orion:'assets/student/orion.webp',rachel:'assets/student/rachel.webp',sera:'assets/student/sera.webp',sion:'assets/student/sion.webp',soeun:'soeun.webp',teo:'assets/student/teo.webp'};
const STUDENT=Object.fromEntries(STUDENT_READY.map(k=>[k,STUDENT_DATA[k]]));
const PROFILE={adam:'assets/profile/adam.webp',chloe:'assets/profile/chloe.webp',derek:'assets/profile/derek.webp',gangsan:'assets/profile/gangsan.webp',hadi:'assets/profile/hadi.webp',hayoon:'assets/profile/hayoon.webp',jiho:'assets/profile/jiho.webp',jiyu:'assets/profile/jiyu.webp',kai:'assets/profile/kai.webp',luca:'assets/profile/luca.webp',luna:'assets/profile/luna.webp',maru:'assets/profile/maru.webp',mia:'assets/profile/mia.webp',nana:'assets/profile/nana.webp',orion:'assets/profile/orion.webp',rachel:'assets/profile/rachel.webp',sera:'assets/profile/sera.webp',sion:'assets/profile/sion.webp',soeun:'assets/profile/soeun.webp',teo:'assets/profile/teo.webp'};
const HOBBY={soeun:['✍️',__L('글쓰기')],chloe:['🥁',__L('합주·연극')],luna:['🔭',__L('별 관측')],rachel:['💻',__L('코딩')],mia:['☕',__L('라떼아트')],hayoon:['📜',__L('기록·사료 정리')],sera:['📈',__L('마케팅 스터디')],nana:['📸',__L('영상 제작')],hadi:['🔧',__L('정비·수리')],jiyu:['🌙',__L('새벽 상담')],
 jiho:['📒',__L('경영 스터디')],derek:['🎸',__L('밴드')],orion:['🪐',__L('별 수집')],adam:['⚙️',__L('로봇 설계')],gangsan:['🔭',__L('물리 토론')],luca:['🍝',__L('브런치 요리')],teo:['📊',__L('데이터 분석')],maru:['⚽',__L('축구')],sion:['🎤',__L('버스킹')],kai:['✉️',__L('새벽 독서')]};
(function(){const hero=document.getElementById('hero');if(!hero)return;
 ['kai','luna','nana','sion','derek'].forEach(k=>{const d=document.createElement('div');d.className='pc';
  d.innerHTML=STUDENT[k]?'<img src="'+STUDENT[k]+'" alt="">':'<div class="ph"><i>'+HOBBY[k][0]+'</i></div>';hero.appendChild(d);});})();
const SCENES=[['🌸','#3B3A78,#B85C6E'],['🎓','#1E2748,#5E4FA0'],['☀️','#2E3A6B,#C59B67'],['📚','#2D2A55,#8F7EC8'],['🌙','#1E2748,#6B5AA6'],['🍂','#4A2F3E,#C59B67'],['✨','#1E2748,#B85C6E'],['💼','#2E3A6B,#7A5C9E'],['🌠','#14183A,#5E4FA0'],['🎉','#3B3A78,#C9A25E']];
function setScene(y){const sc=document.getElementById('scene'),e=document.getElementById('sceneEmoji');if(!sc||!e)return;const t=SCENES[y%SCENES.length];e.textContent=t[0];sc.style.background='linear-gradient(135deg,'+t[1]+')';}
function showVN(c){const v=document.getElementById('vn');if(!v)return;
 v.style.display='block';const u=STUDENT[c.k];const im=document.getElementById('vnImg');let n=v.querySelector('.noimg');
 v.classList.toggle('ph',!u);document.getElementById('vnTemp').style.display=(u&&STUDENT_TEMP.includes(c.k))?'block':'none';
 im.onerror=()=>{delete STUDENT[c.k];showVN(c);};/* v6.3: 파일 누락 시 취미 카드로 폴백 */
 if(u){im.style.display='block';im.style.opacity='0';
  im.onload=()=>{if(im.getAttribute('src')===u){im.style.opacity='1';__trimCheck(im);}};v.style.setProperty('--stage-img','url('+u+')');
  if(im.getAttribute('src')!==u)im.src=u;
  if(im.complete&&im.naturalWidth)im.style.opacity='1';
  if(n)n.style.display='none';}
 else{im.style.display='none';if(!n){n=document.createElement('div');n.className='noimg';v.insertBefore(n,v.firstChild);}
  const h=HOBBY[c.k]||['💕',''];n.innerHTML='<i>'+h[0]+'</i><span>'+(h[1]?__L('취미 · ')+h[1]:'')+'</span>';n.style.display='flex';}
 const _vn=document.getElementById('vn');if(_vn){const fr=(typeof VN_FRAME!=='undefined'&&VN_FRAME[c.k])||[1.15,50,-19];_vn.style.setProperty('--vn-zoom',fr[0]);_vn.style.setProperty('--vn-x',fr[1]+'%');_vn.style.setProperty('--vn-shift',fr[2]+'%');}
 const _vt=document.getElementById('vnTag');if(_vt)_vt.style.display='inline-block';
 document.getElementById('vnName').textContent=c.n;document.getElementById('vnSub').textContent=c.r+' · '+c.mbti;
 document.getElementById('encStory').classList.add('vnstory');}

;

/* v6.3 스케줄 실행 연출: 장소 배경(SVG) + N일차 진행 + 말풍선. 배경 이미지가 준비되면 SCENEBG에 장소키:URL 만 채우면 교체됩니다. */
const SCENEBG={home:LAND_ART.home,class:LAND_ART.class,book:LAND_ART.book_club,band:LAND_ART.band,gym:LAND_ART.gym,code:LAND_ART.code,cafe:LAND_ART.cafe,store:LAND_ART.store,tut:LAND_ART.tutor,model:LAND_ART.model};
function scheduleBackground(o){const key=schedKey(o);return LAND_ART[({clean:'clean',beauty:'style',finance:'home'})[key]||LOCATION_ART[o.place]]||SCENEBG[XS[key].sc];}
const _r=(x,y,w,h,f,rx)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${rx?` rx="${rx}"`:''}/>`;
const _c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const _l=(x1,y1,x2,y2,c,w)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round"/>`;
const _p=(pts,f)=>`<polygon points="${pts}" fill="${f}"/>`;
const _t=(x,y,t,f,sz)=>`<text x="${x}" y="${y}" fill="${f}" font-size="${sz}" font-family="Gowun Batang,serif" font-weight="700">${t}</text>`;
const _lp=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const BK=['#B85C6E','#5E4FA0','#C9A25E','#2E7D4F','#2E3A6B','#D97B8E'];
const SC={
home:()=>_r(0,0,400,240,'#F3E6D6')+_r(0,178,400,62,'#C8A27A')+_r(0,174,400,6,'#B08A62')+_r(30,28,112,88,'#FFF7E8',6)+_r(37,35,98,74,'#BFE3FF',4)+_c(112,62,14,'#FFE08A')+_l(86,35,86,109,'#FFF7E8',3)+_l(37,72,135,72,'#FFF7E8',3)+_r(190,38,38,52,'#E9C6D2',3)+_r(196,46,26,36,'#B85C6E',2)+_r(236,132,140,10,'#8B6A4A',3)+_r(246,142,8,40,'#8B6A4A')+_r(358,142,8,40,'#8B6A4A')+_r(272,100,56,34,'#2E3A6B',3)+_r(278,106,44,22,'#8F7EC8',2)+_r(264,134,72,5,'#9AA3C7',2)+_c(352,118,32,'rgba(255,217,138,.16)')+_l(352,132,352,98,'#C9A25E',3)+_p('338,98 366,98 358,84 346,84','#FFD98A')+_r(10,150,110,30,'#E8DDF5',6)+_r(10,140,32,22,'#fff',6)+_r(160,150,22,26,'#B85C6E',4)+_c(171,142,14,'#5E9E6E')+_c(162,148,9,'#6FB07F')+_c(180,148,9,'#6FB07F'),
class:()=>_r(0,0,400,240,'#E7EDE0')+_r(0,190,400,50,'#BFA27E')+_r(50,26,300,100,'#2F5D50',4)+_r(46,122,308,8,'#9A7B55',2)+_l(80,52,200,52,'#E8F0E8',3)+_l(80,72,260,72,'#E8F0E8',3)+_l(80,92,170,92,'#E8F0E8',3)+_c(200,13,9,'#fff')+_l(200,13,200,7,'#333',2)+_l(200,13,205,13,'#333',2)+_lp(3,i=>_r(40+i*120,166,92,10,'#9A7B55',3)+_r(48+i*120,176,6,28,'#7A5B3A')+_r(120+i*120,176,6,28,'#7A5B3A')+_r(60+i*120,144,24,20,'#F5F0E6',2)),
book:()=>_r(0,0,400,240,'#5A3F34')+_r(0,196,400,44,'#3E2B24')+_r(0,16,132,182,'#3F2A22')+_r(268,16,132,182,'#3F2A22')+_lp(5,r=>_r(0,50+r*34,132,4,'#6B4A3A')+_r(268,50+r*34,132,4,'#6B4A3A')+_lp(9,k=>_r(6+k*13,24+r*34,10,26,BK[(k+r)%6],1)+_r(274+k*13,24+r*34,10,26,BK[(k*2+r)%6],1)))+_c(200,112,72,'rgba(255,220,150,.2)')+_r(150,152,100,8,'#B88A5A',3)+_r(196,160,8,40,'#8B6A4A')+_l(200,152,200,120,'#C9A25E',3)+_p('186,120 214,120 208,102 192,102','#FFD98A')+_r(176,144,48,8,'#fff',2),
band:()=>_r(0,0,400,240,'#2B2350')+_r(0,185,400,55,'#3B2F63')+_p('70,0 36,185 104,185','rgba(255,230,150,.18)')+_p('330,0 296,185 364,185','rgba(255,150,200,.18)')+_p('200,0 166,185 234,185','rgba(143,126,200,.22)')+_r(24,108,76,80,'#15131F',4)+_c(62,150,22,'#2A2A3A')+_c(62,150,8,'#555')+_c(62,124,4,'#C9A25E')+_c(300,160,30,'#B85C6E')+_c(300,160,22,'#D97B8E')+_c(250,150,18,'#C9A25E')+_c(352,146,16,'#C9A25E')+_l(300,190,290,215,'#777',3)+_l(300,190,312,215,'#777',3)+_c(170,160,18,'#C59B67')+_c(170,142,12,'#C59B67')+_l(170,132,170,84,'#7A5C3A',5)+_r(164,76,12,12,'#7A5C3A',2)+_c(170,160,6,'#3B2F63'),
gym:()=>_r(0,0,400,240,'#EEE6D8')+_r(0,186,400,54,'#C99A5B')+_l(0,186,400,186,'#B58446',3)+_r(40,30,150,112,'#CDE7F5',4)+_l(80,30,60,142,'rgba(255,255,255,.55)',8)+_r(250,20,100,24,'#BFE3FF',3)+_l(230,110,360,110,'#444',6)+_r(226,92,10,36,'#222',2)+_r(354,92,10,36,'#222',2)+_r(214,98,10,24,'#B85C6E',2)+_r(366,98,10,24,'#B85C6E',2)+_r(246,110,6,76,'#666')+_r(338,110,6,76,'#666')+_lp(4,i=>_r(44+i*34,170,26,6,'#444')+_r(42+i*34,164,6,18,'#222',2)+_r(64+i*34,164,6,18,'#222',2)),
code:()=>_r(0,0,400,240,'#16183A')+_lp(14,i=>_c((i*53)%400,(i*29)%40+6,1.3,'#fff'))+_r(0,184,400,56,'#20244F')+_c(100,92,76,'rgba(124,255,178,.08)')+_r(40,52,120,80,'#0E1230',5)+_lp(6,i=>_l(52,66+i*11,82+((i*37)%60),66+i*11,'#7CFFB2',3))+_r(190,60,110,72,'#0E1230',5)+_lp(5,i=>_l(200,74+i*11,220+((i*29)%60),74+i*11,'#8F7EC8',3))+_r(30,150,340,12,'#3B3F6E',3)+_r(40,162,8,30,'#3B3F6E')+_r(352,162,8,30,'#3B3F6E')+_r(110,140,90,8,'#2E3A6B',3)+_r(320,136,16,14,'#C9A25E',3),
cafe:()=>_r(0,0,400,240,'#E9D6BF')+_r(0,150,400,90,'#8A5A3C')+_r(0,144,400,10,'#C99A67',3)+_r(20,20,100,70,'#FFF7E8',5)+_r(26,26,88,58,'#BFE3FF',3)+_r(250,28,116,76,'#2B2B2B',4)+_l(264,50,330,50,'#F3EAD6',3)+_l(264,66,350,66,'#F3EAD6',3)+_l(264,82,310,82,'#F3EAD6',3)+_r(50,98,80,48,'#4A4F5A',5)+_r(58,106,64,10,'#C9A25E',2)+_c(70,130,6,'#222')+_c(110,130,6,'#222')+_l(180,0,180,28,'#333',2)+_c(180,38,12,'#FFD98A')+_c(180,38,34,'rgba(255,217,138,.18)')+_l(222,0,222,22,'#333',2)+_c(222,32,12,'#FFD98A')+_lp(3,i=>_r(160+i*26,124,14,20,'#fff',3))+_r(340,118,20,26,'#B85C6E',4)+_c(350,108,14,'#5E9E6E')+_c(340,114,9,'#6FB07F'),
store:()=>_r(0,0,400,240,'#EAF1F5')+_r(0,188,400,52,'#D8DCE2')+_lp(20,i=>_r(i*20,188,10,52,'#CFD4DB'))+_r(110,10,180,26,'#2E7D4F',5)+_t(168,29,'MART','#fff',17)+_r(24,60,190,116,'#B9C4CF',4)+_lp(3,r=>_r(24,96+r*34,190,4,'#8896A5')+_lp(12,k=>_r(30+k*15,72+r*34,10,22,['#E0646E','#F2C14E','#6BB5E8','#7CC38E'][k%4],2)))+_r(250,48,120,128,'#CFE9F7',6)+_r(256,54,108,116,'#EAF8FF',4)+_c(310,112,72,'rgba(190,230,255,.22)')+_lp(3,r=>_lp(4,k=>_r(262+k*26,66+r*34,16,24,['#E0646E','#6BB5E8','#F2C14E','#7CC38E'][(k+r)%4],3))),
tut:()=>_r(0,0,400,240,'#F1EDE4')+_r(0,190,400,50,'#CDB594')+_r(40,26,210,108,'#fff',4)+_r(36,134,218,6,'#B88A5A',2)+_l(60,50,150,50,'#2E3A6B',3)+_l(60,72,200,72,'#8F7EC8',3)+_l(60,94,130,94,'#B85C6E',3)+_t(150,118,'x²+2x','#2E3A6B',20)+_r(280,26,90,70,'#FFF7E8',5)+_r(286,32,78,58,'#BFE3FF',3)+_r(60,164,300,12,'#B88A5A',3)+_r(72,176,8,32,'#B88A5A')+_r(340,176,8,32,'#B88A5A')+_r(100,146,60,18,'#5E4FA0',2)+_r(106,130,50,16,'#B85C6E',2)+_r(200,152,44,12,'#fff',2)+_c(310,140,42,'rgba(255,217,138,.16)')+_l(310,164,310,120,'#C9A25E',3)+_p('296,120 324,120 318,102 302,102','#FFD98A'),
model:()=>_r(0,0,400,240,'#D9D0E8')+_r(0,190,400,50,'#BBB0CF')+_r(90,0,220,196,'#F6F2FC')+_r(90,186,220,10,'#E8E0F5')+_r(20,50,44,64,'#fff',5)+_l(42,114,42,190,'#777',4)+_p('64,60 150,40 150,150 64,104','rgba(255,255,255,.3)')+_r(336,60,44,64,'#fff',5)+_l(358,124,358,190,'#777',4)+_p('336,70 250,50 250,160 336,114','rgba(255,240,200,.3)')+_l(200,150,170,212,'#555',4)+_l(200,150,230,212,'#555',4)+_l(200,150,200,216,'#555',4)+_r(182,126,36,26,'#222',4)+_c(200,139,8,'#8F7EC8')+_c(200,139,3,'#fff')+_t(116,70,'✦','#C9A25E',18)+_t(268,96,'✦','#C9A25E',14)
};
const XS={
rest:{sc:'home',t:__L('집에서 휴식'),l:[__L('슬슬 몸이 풀린다… 🛌'),__L('오늘은 아무것도 안 해도 되는 날.'),__L('따뜻한 차 한 잔이 좋다. ☕'),__L('컨디션이 돌아오는 게 느껴져!'),__L('이제 다시 달릴 수 있겠다.')]},
class:{sc:'class',t:__L('교육'),l:[__L('집중, 집중… ✏️'),__L('어려운데 재밌다!'),__L('필기가 점점 쌓인다.'),__L('아, 이제 좀 알겠다!'),__L('수료가 눈앞이다.')]},
book:{sc:'book',t:__L('독서·글쓰기'),l:[__L('오늘 읽을 책을 골랐다. 📖'),__L('다들 조용히 대화 중…'),__L('한 문장이 오래 남는다.'),__L('누군가 내 의견에 고개를 끄덕였다.'),__L('좋은 시간이었다.')]},
band:{sc:'band',t:__L('밴드'),l:[__L('합주 시작! 🎸'),__L('박자가 안 맞는데…?'),__L('한 번 더!'),__L('오, 이번엔 맞았다!'),__L('땀범벅이지만 즐겁다.')]},
gym:{sc:'gym',t:__L('체육관'),l:[__L('스트레칭부터. 🏋️'),__L('스쿼트 열 개… 아직 괜찮아.'),__L('숨이 차다, 하나만 더!'),__L('거울 속 내가 달라 보이는 중.'),__L('샤워하고 나가면 상쾌하겠다.')]},
code:{sc:'code',t:__L('코딩스터디'),l:[__L('에러가 났다. 💻'),__L('로그를 읽어본다…'),__L('아, 세미콜론이었네.'),__L('돌아간다! 돌아간다!'),__L('커밋 완료.')]},
cafe:{sc:'cafe',t:__L('카페'),l:[__L('라떼 향이 좋다. ☕'),__L('창밖을 보며 한숨 돌린다.'),__L('옆자리 대화가 들린다.'),__L('오늘의 케이크가 맛있다.'),__L('충전 완료!')]},
store:{sc:'store',t:__L('편의점 알바'),l:[__L('어서 오세요~ 🏪'),__L('새벽 단골손님이 왔다.'),__L('폐기 도시락 정리 중…'),__L('밤공기가 시원하다.'),__L('오늘도 무사히 끝!')]},
tut:{sc:'tut',t:__L('과외 알바'),l:[__L('오늘 진도는 이차방정식. 📖'),__L('학생이 눈을 반짝인다.'),__L('"아하!" 하는 순간!'),__L('칠판이 꽉 찼다.'),__L('수업 끝, 뿌듯하다.')]},
model:{sc:'model',t:__L('모델 알바'),l:[__L('조명이 켜졌다. 📸'),__L('자연스럽게… 자연스럽게…'),__L('턱을 살짝 당겨주세요!'),__L('이 컷 좋다는 말이 들린다.'),__L('촬영 종료, 수고했어요!')]},
clean:{sc:'store',t:__L('단기 알바'),l:[__L('빗자루를 든다. 🧹'),__L('구석구석 먼지 가득…'),__L('체력이 은근히 든다.'),__L('깨끗해졌다!'),__L('소소하지만 일당 받았다.')]},
finance:{sc:'home',t:__L('재테크 공부'),l:[__L('가계부를 펼친다. 📈'),__L('수익률보다 습관이 먼저래.'),__L('통장이 조금 든든해진다.'),__L('적금 만기 계산 중…'),__L('돈 공부, 나쁘지 않다.')]},
beauty:{sc:'home',t:__L('피부·스타일 관리'),l:[__L('스킨케어 루틴 시작. 💄'),__L('거울 앞에서 한참…'),__L('오늘 컨디션 좋은 것 같아!'),__L('머리 스타일도 바꿔볼까?'),__L('자신감이 올랐다!')]}};
function schedKey(o){const lb=o.label||'';
 if(lb.includes(__L('재테크')))return 'finance';if(lb.includes(__L('피부')))return 'beauty';if(lb.includes(__L('단기')))return 'clean';
 if(o.rest)return o.place==='cafe'?'cafe':'rest';
 if(o.place&&XS[o.place])return o.place;
 if(lb.includes(__L('체육관')))return 'gym';
 if(o.cost===30&&lb.includes(' — '))return 'class';
 return 'rest';}
function gainText(o){const a=[];/* 실행 연출 시점엔 아직 미적용이라 현재값→적용 후값으로 표시 */
 if(o.fx)for(const k in o.fx){const v=G.stats[k]||0;a.push(deltaTxt(STATN[k],v,v+o.fx[k]));}
 const dg=(o.earn||0)-(o.cost||0);if(dg)a.push(deltaTxt(__L('잔액'),G.gold,Math.max(0,G.gold+dg))+__L('만원'));
 return a.join(' · ');}

/* v9.17 NPC 피드백: 장소 주인·선배가 스케줄 결과를 평가 (반복 시 대사 단계 변화) */
const NPC_FB={
store:{who:__L('점장님'),lines:[__L('"처음이라 서툴러도 괜찮아. 폐기 체크만 잊지 마."'),__L('"이제 손이 빠르네. 새벽 단골이 너 찾더라."'),__L('"믿고 맡길 수 있겠다. 다음 달 시급 올려줄게."')]},
tut:{who:__L('학부모님'),lines:[__L('"선생님, 애가 수학을 싫어해서요… 잘 부탁해요."'),__L('"요즘 애가 먼저 책상에 앉아요. 감사해요."'),__L('"성적이 올랐어요! 소개해 드릴 집이 있어요."')]},
model:{who:__L('포토그래퍼'),lines:[__L('"긴장 풀어요. 턱 살짝만 당기고."'),__L('"표정이 자연스러워졌네요. 이 컷 좋아요."'),__L('"다음 시즌 룩북, 먼저 연락할게요."')]},
gym:{who:__L('트레이너'),lines:[__L('"자세부터 잡자. 무게는 그다음이야."'),__L('"폼이 안정됐네. 중량 올려도 되겠다."'),__L('"몸이 달라졌어. 대회 나가볼 생각 없어?"')]},
band:{who:__L('동아리 회장'),lines:[__L('"첫 합주니까 박자만 따라와."'),__L('"이제 합이 맞네. 축제 무대 가자."'),__L('"네 파트 없으면 곡이 안 돼."')]},
book:{who:__L('독서모임장'),lines:[__L('"오늘은 듣기만 해도 돼요."'),__L('"그 해석, 좋았어요. 다음 책도 기대할게요."'),__L('"다음 모임 발제, 맡아줄래요?"')]},
code:{who:__L('스터디장'),lines:[__L('"에러 로그부터 같이 보자."'),__L('"리뷰 꼼꼼하네. 믿음직해."'),__L('"해커톤 팀, 같이 나갈래?"')]},
class:{who:__L('교수님'),lines:[__L('"질문 있는 사람? …좋은 시작이에요."'),__L('"과제 수준이 올랐네요."'),__L('"연구실에 자리 하나 비는데, 생각 있어요?"')]},
cafe:{who:__L('카페 사장님'),lines:[__L('"단골손님, 오늘도 라떼죠?"'),__L('"자리 비워뒀어요. 창가로 가세요."'),__L('"신메뉴 시음해줄래요? 의견이 궁금해요."')]},
clean:{who:__L('작업 반장'),lines:[__L('"구석부터 해. 대충 하면 다시 해야 돼."'),__L('"손 빠르네. 다음 현장도 부를게."'),__L('"일당에 보너스 얹었어. 수고했어."')]}};
function npcFeedback(key){
 const fb=NPC_FB[key]; if(!fb) return null;
 G.npcCount=G.npcCount||{}; const n=G.npcCount[key]=(G.npcCount[key]||0)+1;
 return fb.who+': '+fb.lines[Math.min(n-1,fb.lines.length-1)];
}
function playSchedule(o,i,done){
 const key=schedKey(o),cfg=XS[key],N=5;let step=0,dead=false,tm=null;
 show('s8');
 const bg=document.getElementById('xBg');bg.innerHTML=scheduleBackground(o)?'<img src="'+scheduleBackground(o)+'" alt="">':'<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">'+SC[cfg.sc]()+'</svg>';
 document.getElementById('xTitle').textContent=(o.label||cfg.t).split(' — ')[0].replace(/^[^\s]+\s/,'')||cfg.t;
 const bub=document.getElementById('xBub'),bar=document.getElementById('xBar'),info=document.getElementById('xInfo'),day=document.getElementById('xDay');
 bub.innerHTML='';bar.style.width='0';info.innerHTML='&nbsp;';
 const say=(t,cls)=>{const d=document.createElement('div');d.className='bub '+(cls||'');d.textContent=t;bub.appendChild(d);while(bub.children.length>3)bub.removeChild(bub.firstChild);};
 const showResult=()=>{bar.style.width='100%';const fb=npcFeedback(key);if(fb)say(fb,'npc');say('✔ '+gainText(o),'me ok');info.textContent=__L('스케줄 ')+(i+1)+'/'+G.plan.length+__L(' 완료');};
 const finish=()=>{if(dead)return;dead=true;if(tm)clearInterval(tm);done();};
 document.getElementById('xSkip').onclick=()=>{if(dead)return;if(tm)clearInterval(tm);showResult();setTimeout(finish,350);};
 const beat=()=>{step++;day.textContent=(i+1)+__L('번째 스케줄 · ')+step+__L('일차');day.style.animation='none';void day.offsetWidth;day.style.animation='';
  say(cfg.l[step-1],step%2?'':'me');bar.style.width=(step/N*100)+'%';
  if(step>=N){clearInterval(tm);tm=null;setTimeout(()=>{if(dead)return;showResult();setTimeout(finish,1100);},800);}};
 tm=setInterval(beat,850);beat();}
const _origRun=runPlan;
runPlan=function(i){if(!G.plan||i>=G.plan.length)return _origRun(i);
 try{playSchedule(G.plan[i],i,()=>{try{_origRun(i);}catch(e){console.warn('advance fallback',e);}});}
 catch(e){/* v8.0: 연출 실패 시에도 게임 계속 */_origRun(i);}};

/* 버튼 아이콘: 선두 이모지를 아이콘 타일로 교체 (메뉴/선택 버튼 공통) */
const _sv=b=>'<svg viewBox="0 0 32 32">'+b+'</svg>';
const BI={'🎓':_sv('<polygon points="16,6 30,13 16,20 2,13" fill="#EBD49C"/><path d="M8 17v6c0 2 4 4 8 4s8-2 8-4v-6l-8 4z" fill="#C9A25E"/><line x1="29" y1="14" x2="29" y2="23" stroke="#EBD49C" stroke-width="2"/>'),
'🎸':_sv('<circle cx="12" cy="21" r="7" fill="#C9A25E"/><circle cx="12" cy="21" r="2.5" fill="#1E2748"/><circle cx="17" cy="15" r="4.5" fill="#EBD49C"/><line x1="19" y1="13" x2="27" y2="5" stroke="#EBD49C" stroke-width="2.6" stroke-linecap="round"/><rect x="25" y="3" width="5" height="5" rx="1" fill="#EBD49C" transform="rotate(45 27.5 5.5)"/>'),
'💼':_sv('<rect x="4" y="11" width="24" height="16" rx="3" fill="#EBD49C"/><path d="M12 11V8a2 2 0 012-2h4a2 2 0 012 2v3" fill="none" stroke="#C9A25E" stroke-width="2.4"/><rect x="4" y="18" width="24" height="2.4" fill="#C9A25E"/><rect x="14" y="16.5" width="4" height="5" rx="1" fill="#1E2748"/>'),
'🏋️':_sv('<rect x="3" y="12" width="4" height="8" rx="1" fill="#EBD49C"/><rect x="7" y="9" width="4" height="14" rx="1" fill="#C9A25E"/><rect x="11" y="14.5" width="10" height="3" fill="#EBD49C"/><rect x="21" y="9" width="4" height="14" rx="1" fill="#C9A25E"/><rect x="25" y="12" width="4" height="8" rx="1" fill="#EBD49C"/>'),
'🎨':_sv('<path d="M16 4C8.3 4 3 9.4 3 16c0 6.6 5.3 12 11.5 12 2 0 2.8-1.2 2.3-2.6-.6-1.6.3-3 2-3H22c4 0 7-2.6 7-6.6C29 8.8 23.5 4 16 4z" fill="#EBD49C"/><circle cx="10" cy="14" r="2" fill="#B85C6E"/><circle cx="15" cy="9.5" r="2" fill="#5E4FA0"/><circle cx="21.5" cy="11" r="2" fill="#2E7D4F"/><circle cx="9" cy="20" r="2" fill="#C9A25E"/>'),
'🌙':_sv('<path d="M22 5a11 11 0 1 0 5 20A9 9 0 0 1 22 5z" fill="#EBD49C"/><circle cx="25" cy="8" r="1.4" fill="#C9A25E"/><circle cx="28" cy="13" r="1" fill="#C9A25E"/>'),
'🧹':_sv('<line x1="23" y1="4" x2="15" y2="18" stroke="#C9A25E" stroke-width="2.6" stroke-linecap="round"/><path d="M8 18h13l3 10H5z" fill="#EBD49C"/><line x1="10" y1="22" x2="9" y2="27" stroke="#C9A25E" stroke-width="1.6"/><line x1="15" y1="22" x2="15" y2="27" stroke="#C9A25E" stroke-width="1.6"/>'),
'🛍️':_sv('<path d="M6 11h20l-1.5 16a2 2 0 0 1-2 1.8h-13a2 2 0 0 1-2-1.8z" fill="#EBD49C"/><path d="M11 14V9a5 5 0 0 1 10 0v5" fill="none" stroke="#C9A25E" stroke-width="2.4" stroke-linecap="round"/><circle cx="11" cy="14" r="1.4" fill="#1E2748"/><circle cx="21" cy="14" r="1.4" fill="#1E2748"/>'),
'▶':_sv('<polygon points="10,6 27,16 10,26" fill="#EBD49C"/>'),
'☕':_sv('<path d="M5 12h18v8a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" fill="#EBD49C"/><path d="M23 14h2a3.5 3.5 0 0 1 0 7h-2" fill="none" stroke="#EBD49C" stroke-width="2.4"/><path d="M11 4c-1 2 1 3 0 5M16 4c-1 2 1 3 0 5" stroke="#C9A25E" stroke-width="1.8" fill="none" stroke-linecap="round"/>'),
'🏪':_sv('<rect x="5" y="13" width="22" height="14" fill="#EBD49C"/><path d="M3 13l3-8h20l3 8z" fill="#C9A25E"/><rect x="13" y="18" width="6" height="9" fill="#1E2748"/>'),
'📖':_sv('<path d="M16 8C12 5 7 5 4 6v19c3-1 8-1 12 2 4-3 9-3 12-2V6c-3-1-8-1-12 2z" fill="#EBD49C"/><line x1="16" y1="8" x2="16" y2="27" stroke="#C9A25E" stroke-width="2"/>'),
'⭐':_sv('<polygon points="16,3 20,12 29,12.5 22,18.5 24.5,28 16,22.5 7.5,28 10,18.5 3,12.5 12,12" fill="#EBD49C"/>'),
'🏠':_sv('<path d="M3 16L16 5l13 11h-3v11H6V16z" fill="#EBD49C"/><rect x="13" y="19" width="6" height="8" fill="#1E2748"/>'),
'💻':_sv('<rect x="6" y="8" width="20" height="14" rx="2" fill="#EBD49C"/><rect x="3" y="23" width="26" height="3" rx="1.5" fill="#C9A25E"/>'),
'💗':_sv('<path d="M16 27C6 19 4 14 4 10.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 12 2.5C28 14 26 19 16 27z" fill="#F2A0B0"/>'),
'🎁':_sv('<rect x="5" y="13" width="22" height="14" fill="#EBD49C"/><rect x="3" y="9" width="26" height="5" fill="#C9A25E"/><rect x="14" y="9" width="4" height="18" fill="#B85C6E"/>')};
BI['💝']=BI['💗'];BI['💕']=BI['💗'];BI['📚']=BI['📖'];
BI['⏪']=_sv('<path d="M9 5h14M9 27h14M10 5c0 8 12 8 12 16M22 5c0 8-12 8-12 16M10 27c0-4 3-6 6-8 3 2 6 4 6 8" fill="none" stroke="#EBD49C" stroke-width="2.4" stroke-linecap="round"/><path d="M13 25h6c-1-2-2.5-3-3-4-.5 1-2 2-3 4z" fill="#C9A25E"/>');
const EMO=/^((?:\p{Extended_Pictographic}|▶)️?(?:‍\p{Extended_Pictographic}️?)*)\s*/u;
function decorateBtns(box){box.querySelectorAll('.btn').forEach(b=>{if(b.dataset.bi)return;b.dataset.bi='1';
 let h=b.innerHTML;const m=h.match(EMO);if(!m)return;
 const e=m[1],ic=(e==='🧹'&&h.includes(__L('휴식')))?BI['🌙']:(BI[e]||BI[e.replace(/️/g,'')]);
 b.innerHTML='<span class="bi">'+(ic||e)+'</span><span class="bt">'+h.slice(m[0].length)+'</span>';b.classList.add('hasbi');});}
['s0','s5','s6'].forEach(id=>{const e=document.getElementById(id);if(e)decorateBtns(e);});
['choices','encChoices'].forEach(id=>{const box=document.getElementById(id);if(!box)return;
 new MutationObserver(()=>decorateBtns(box)).observe(box,{childList:true});decorateBtns(box);});

;

/* v6.3 반응 스탬프 4종 (인라인 SVG) + bondUp 헬퍼 */
function _scal(cx,cy,r1,r2,n){let p=[];for(let i=0;i<n*2;i++){const a=Math.PI*i/n,r=i%2?r2:r1;p.push((cx+r*Math.sin(a)).toFixed(1)+','+(cy-r*Math.cos(a)).toFixed(1));}return p.join(' ');}
const STAMP={
up:`<svg viewBox="0 0 120 120"><defs><linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#E8B84E"/><stop offset="1" stop-color="#B8832E"/></linearGradient></defs><path d="M60 102C20 72 12 46 12 35A25 25 0 0 1 60 26 25 25 0 0 1 108 35C108 46 100 72 60 102z" fill="url(#sg1)" stroke="#FFF7D6" stroke-width="3"/><path d="M34 40q4-9 14-9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/><polygon points="98,10 101,19 110,22 101,25 98,34 95,25 86,22 95,19" fill="#FFF1B8"/><polygon points="20,12 22,18 28,20 22,22 20,28 18,22 12,20 18,18" fill="#FFE08A"/><polygon points="104,76 106,81 111,83 106,85 104,90 102,85 97,83 102,81" fill="#FFE08A"/><circle cx="26" cy="86" r="3" fill="#FFF1B8"/><circle cx="62" cy="8" r="2.5" fill="#FFE08A"/></svg>`,
reject:`<svg viewBox="0 0 120 120"><defs><linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C93B5"/><stop offset="1" stop-color="#555C80"/></linearGradient></defs><g fill="url(#sg2)"><circle cx="42" cy="48" r="20"/><circle cx="66" cy="38" r="24"/><circle cx="88" cy="52" r="18"/><rect x="26" y="50" width="76" height="22" rx="11"/></g><path d="M44 36q8-8 18-6" fill="none" stroke="#C9CEE6" stroke-width="3" stroke-linecap="round" opacity=".6"/><g stroke="#9FB4E8" stroke-width="3.5" stroke-linecap="round"><line x1="38" y1="82" x2="31" y2="98"/><line x1="54" y1="82" x2="47" y2="100"/><line x1="70" y1="82" x2="63" y2="98"/><line x1="86" y1="82" x2="79" y2="100"/></g><g stroke="#D96B7E" stroke-width="3" stroke-linecap="round" opacity=".85"><line x1="20" y1="108" x2="40" y2="88"/><line x1="34" y1="112" x2="54" y2="92"/></g></svg>`,
seal:`<svg viewBox="0 0 120 120"><defs><radialGradient id="sg3" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".55" stop-color="#E2AE45"/><stop offset="1" stop-color="#A9742A"/></radialGradient></defs><polygon points="${_scal(60,60,56,49,18)}" fill="url(#sg3)" stroke="#FFF7D6" stroke-width="2"/><circle cx="60" cy="60" r="40" fill="none" stroke="#7A4F18" stroke-width="2.5"/><circle cx="60" cy="60" r="35" fill="none" stroke="#FFF1B8" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M60 80C42 66 40 56 40 52A9 9 0 0 1 60 48 9 9 0 0 1 80 52C80 56 78 66 60 80z" fill="#B85C6E" stroke="#7A2F3E" stroke-width="1.5"/><text x="60" y="44" text-anchor="middle" font-family="Gowun Batang,serif" font-weight="700" font-size="17" fill="#5A3A10">${window.__LANG==='ja'?'縁':window.__LANG==='en'?'Fate':'인연'}</text><text x="60" y="98" text-anchor="middle" font-family="Gowun Batang,serif" font-weight="700" font-size="11" fill="#5A3A10">${window.__LANG==='ja'?'成就 ✦ 300':window.__LANG==='en'?'Matched ✦ 300':'성사 ✦ 300'}</text></svg>`,
rewind:`<svg viewBox="0 0 120 120"><defs><linearGradient id="sg4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#C9A25E"/></linearGradient></defs><circle cx="60" cy="60" r="56" fill="#1E2748" stroke="#C9A25E" stroke-width="3"/><g transform="translate(120,0) scale(-1,1)"><path d="M22 60A38 38 0 1 1 34 88" fill="none" stroke="#8F7EC8" stroke-width="5" stroke-linecap="round"/><polygon points="24,86 42,84 36,100" fill="#8F7EC8"/></g><rect x="38" y="26" width="44" height="6" rx="2" fill="url(#sg4)"/><rect x="38" y="88" width="44" height="6" rx="2" fill="url(#sg4)"/><path d="M42 32h36c0 14-10 20-14 28 4 8 14 14 14 28H42c0-14 10-20 14-28-4-8-14-14-14-28z" fill="none" stroke="#EBD49C" stroke-width="3" stroke-linejoin="round"/><path d="M47 34h26c-1 8-7 12-13 18-6-6-12-10-13-18z" fill="#EBD49C" opacity=".35"/><path d="M52 90h16c-2-6-6-8-8-12-2 4-6 6-8 12z" fill="#EBD49C"/><line x1="60" y1="58" x2="60" y2="76" stroke="#EBD49C" stroke-width="1.8"/></svg>`};
function showStamp(kind,text){const old=document.getElementById('stamp');if(old)old.remove();
 const d=document.createElement('div');d.id='stamp';d.className='stamp';d.innerHTML=STAMP[kind]+(text?'<div class="stt">'+text+'</div>':'');
 document.body.appendChild(d);setTimeout(()=>{if(d.parentNode)d.remove();},780);}
function bondUp(c,v){const b0=G.bonds[c.k]||0,b1=b0+v;G.bonds[c.k]=b1;
 if(relationshipMatch(c)&&b0<50&&b1>=50)showStamp('seal',c.n+__L(' 인연 매치 클리어!')+' · '+bondDeltaTxt(c,b0,b1));
 else if(v!==0)showStamp(v>0?'up':'reject',bondDeltaTxt(c,b0,b1));}

;

/* v6.3 로또 당첨 이벤트: 재력 7 미만으로 시작해 7을 처음 달성하면 팝업 + 100골드 (1회) */
const LOTTO_SVG='<svg viewBox="0 0 150 110"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset="1" stop-color="#E2AE45"/></linearGradient></defs><g transform="rotate(-8 75 55)"><rect x="22" y="20" width="106" height="62" rx="8" fill="#FFFDF8" stroke="#C9A25E" stroke-width="3"/><circle cx="22" cy="51" r="7" fill="#FBF4E6" stroke="#C9A25E" stroke-width="3"/><circle cx="128" cy="51" r="7" fill="#FBF4E6" stroke="#C9A25E" stroke-width="3"/><rect x="34" y="28" width="82" height="14" rx="4" fill="#1E2748"/><text x="75" y="39" text-anchor="middle" font-family="Gowun Batang,serif" font-weight="700" font-size="11" fill="#EBD49C">LOTTO</text><g fill="url(#lg1)" stroke="#B8832E" stroke-width="1.5"><circle cx="46" cy="60" r="8"/><circle cx="66" cy="60" r="8"/><circle cx="86" cy="60" r="8"/><circle cx="106" cy="60" r="8"/></g><g font-family="Gowun Batang,serif" font-weight="700" font-size="9" fill="#5A3A10" text-anchor="middle"><text x="46" y="63">7</text><text x="66" y="63">7</text><text x="86" y="63">7</text><text x="106" y="63">7</text></g></g><polygon points="132,10 135,19 144,22 135,25 132,34 129,25 120,22 129,19" fill="#FFE08A"/><polygon points="14,70 16,76 22,78 16,80 14,86 12,80 6,78 12,76" fill="#FFE08A"/><circle cx="128" cy="92" r="9" fill="url(#lg1)" stroke="#B8832E" stroke-width="2"/><text x="128" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#5A3A10">G</text></svg>';
function showLotto(){const bg=document.createElement('div');bg.className='lotto-bg';
 bg.innerHTML='<div class="lotto">'+LOTTO_SVG+__L('<h3>🎰 로또 당첨!</h3><p>재력이 7에 이르자 우연히 산 복권이 덜컥 당첨됐다.<br>운도 실력이라고 했던가?</p><div class="amt">+100만원 지급</div><button class="btn main" id="lottoOk">확인</button></div>');
 document.body.appendChild(bg);bg.querySelector('#lottoOk').onclick=()=>bg.remove();}
function maybeLotto(){if(!G||!G.stats||G.startRich||G.lotto||G.stats.s<7)return;G.lotto=true;G._lottoFrom=G.gold;G.gold+=100;
 try{TT.send('lotto',{gold:G.gold});}catch(e){}
 setTimeout(()=>{showLotto();try{renderRight();}catch(e){}},0);}
['renderGauges','renderRight'].forEach(n=>{const o=window[n];window[n]=function(){const r=o.apply(this,arguments);maybeLotto();return r;};});
function showProfile(k){const u=PROFILE[k];if(!u)return;const o=document.createElement('div');o.className='pbg';
 const lang=window.__LANG||'ko';
 if(lang==='ko'){
  o.innerHTML=__L('<div class="pbox"><button class="pclose" aria-label="닫기">✕</button><img src="')+u+__L('" alt="프로필"></div>');
 }else{
  /* EN/JA: profile card images have baked Korean text, so render a text card
     from already-translated character data instead. KO keeps the image card. */
  const c=[...CHARS.F,...CHARS.M].find(x=>x.k===k);
  if(!c)return;
  const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const age=lang==='ja'?c.age+'歳':c.age+' yrs old';
  const hobby=HOBBY[k]?HOBBY[k][0]+' '+__L('취미')+' · '+esc(HOBBY[k][1]):'';
  const hint=HINTS[k]?esc(HINTS[k].hint):'';
  o.innerHTML='<div class="pbox ptext"><button class="pclose" aria-label="'+esc(__L('닫기'))+'">✕</button>'
   +(STUDENT[k]?'<img class="ptext-art" src="'+STUDENT[k]+'" alt="">':'')
   +'<div class="ptext-body"><h3>'+esc(c.n)+' <span>'+esc(c.mbti)+'</span></h3>'
   +'<div class="ptext-meta">'+esc(c.r)+' · '+age+'<br>'+esc(c.job)+'</div>'
   +'<div class="ptext-quote">“'+esc(c.q)+'”</div>'
   +(hobby?'<div class="ptext-row">'+hobby+'</div>':'')
   +(hint?'<div class="ptext-row">'+hint+'</div>':'')
   +'</div></div>';
 }
 o.onclick=e=>{if(e.target===o||e.target.className==='pclose')o.remove();};document.body.appendChild(o);}

;
renderDream();
;

/* v9.23: story를 내 방 무대 안 말풍선으로 이동 */
(function(){var st=document.getElementById('story'),rh=document.getElementById('roomHome');if(st&&rh)rh.appendChild(st);})();

;

/* v9.24: 화면 전환·선택지 렌더 후 항상 맨 위, 캐릭터 화면에 스탯 표시 */
(function(){
 var rh=document.getElementById('roomHome');
 /* 스탯 오버레이 제거: 허브 아래 스트립만 사용 */
 function paint(){var o=document.getElementById('statOverlay');if(!o||typeof G==='undefined'||!G.stats)return;
  var names={s:__L('재력'),e:__L('외모'),b:__L('두뇌'),c:__L('화술'),h:__L('교양'),i:__L('직관'),f:__L('체력')};
  o.innerHTML=Object.keys(names).map(function(k){return names[k]+' <b>'+(G.stats[k]||0)+'</b>';}).join(' · ');}
 /* v9.31 구버전 스탯 텍스트 제거 */
 var lastScreen=null;
 new MutationObserver(function(){
  var on=document.querySelector('.screen.on');var id=on?on.id:null;
  if(id&&id!==lastScreen){lastScreen=id;requestAnimationFrame(function(){window.scrollTo(0,0);});}
 }).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
})();

;

/* v9.25: 스탯 바 + 탭 설명 */
(function(){
 var rh=document.getElementById('roomHome'); if(!rh)return;
 var tip=document.createElement('div');tip.id='statTip';rh.appendChild(tip);
 var INFO={s:[__L('재력'),'#E87896',__L('돈을 버는 힘. 알바 수입과 엔딩 직업에 영향을 줘요.')],
 e:[__L('외모'),'#F0BE50',__L('첫인상과 만남 성공률. 모델 알바와 스타일 상점으로 올라요.')],
 b:[__L('두뇌'),'#7896E6',__L('공부와 과외의 힘. 교육과 독서로 올라요.')],
 c:[__L('화술'),'#78C8A0',__L('대화를 이끄는 힘. 인연 호감도가 더 잘 올라요.')],
 h:[__L('교양'),'#B48CDC',__L('책과 문화의 깊이. 독서모임에서 올라요.')],
 i:[__L('직관'),'#F0A064',__L('분위기를 읽는 감각. 선택의 성공 확률을 높여요.')],
 f:[__L('체력'),'#6EBEDC',__L('행동력의 바탕. 체육관과 휴식으로 관리해요.')]};
 function paint(){var o=document.getElementById('statOverlay');if(!o||typeof G==='undefined'||!G.stats)return;
  if(o.dataset.v==='925'&&o.dataset.sig===JSON.stringify(G.stats))return;
  o.dataset.v='925';o.dataset.sig=JSON.stringify(G.stats);
  o.innerHTML=Object.keys(INFO).map(function(k){var v=G.stats[k]||0;
   return '<button type="button" class="sb" data-k="'+k+'">'+INFO[k][0]+' '+v+'<span class="bar"><i style="width:'+Math.min(100,v*10)+'%;background:'+INFO[k][1]+'"></i></span></button>';}).join('');
  o.querySelectorAll('.sb').forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var k=b.dataset.k;
   tip.innerHTML='<b>'+INFO[k][0]+' '+(G.stats[k]||0)+'</b><br>'+INFO[k][2];
   tip.style.display=tip.dataset.k===k&&tip.style.display==='block'?'none':'block';tip.dataset.k=k;};});}
 setInterval(paint,700);paint();
 rh.addEventListener('click',function(){tip.style.display='none';});
})();

;

/* v9.26: 쇼핑·옷장 카드 중복 제거 (하단 옷장 탭 유지) */
(function(){function hide(){document.querySelectorAll('#choices .btn').forEach(function(b){
 if(b.textContent.includes(__L('스타일 상점'))||b.textContent.includes(__L('쇼핑')))b.style.display='none';});}
 new MutationObserver(hide).observe(document.getElementById('choices'),{childList:true});hide();})();

;

/* v9.27: MY ROOM 눌러 만난 인연 방문, 호감도별 멘트 */
(function(){
 var tag=document.querySelector('.room-tag'),rh=document.getElementById('roomHome');
 if(!tag||!rh)return;
 tag.textContent=__L('인연 방문 ▾');tag.classList.add('visit-btn');
 var sheet=document.createElement('div');sheet.id='visitSheet';
 var backdrop=document.createElement('div');backdrop.id='visitBackdrop';(document.getElementById('app')||document.body).appendChild(backdrop);
 function closeSheet(){sheet.style.display='none';backdrop.style.display='none';}
 backdrop.onclick=closeSheet;
 var rc=document.querySelector('.room-content'),strip=document.getElementById('statStrip');
 if(rc&&strip){rc.insertBefore(tag,strip);rc.insertBefore(sheet,strip);}else rh.appendChild(sheet);
 var PLACE={store:__L('편의점'),cafe:__L('카페'),gym:__L('체육관'),band:__L('밴드실'),book:__L('독서모임'),code:__L('코딩스터디'),tut:__L('과외'),model:__L('촬영장'),festival:__L('축제'),library:__L('도서관')};
 function line(c){
  var b=(G.bonds&&G.bonds[c.k])||0;
  if(b>=50)return c.n+__L(': "이제 네가 없으면 하루가 허전해. ')+c.q+'"';
  if(b>=25)return c.n+__L(': "또 왔네. 반갑다, 정말로. ')+c.q+'"';
  if(b>=10)return c.n+__L(': "어, 왔어? 요즘 자주 보네."');
  return c.n+__L(': "안녕. 여긴 어떻게 알고 왔어?"');
 }
 tag.onclick=function(ev){ev.stopPropagation();
  var pool=(typeof datePool==='function'?datePool():[]).filter(function(c){return (G.meets&&G.meets[c.k])>0;});
  sheet.innerHTML=__L('<h4>누구를 만나러 갈까?</h4>')+(pool.length?pool.map(function(c){
   return '<button type="button" data-k="'+c.k+'">'+c.n+' <small>'+(PLACE[c.place]||c.place)+' · '+c.mbti+__L(' · 호감도 ')+((G.bonds&&G.bonds[c.k])||0)+'</small></button>';}).join('')
   :__L('<p style="font-size:13px">아직 만난 인연이 없어요. 스케줄을 실행해 보세요.</p>'));
  var opening=sheet.style.display!=='block';
  sheet.style.display=opening?'block':'none';backdrop.style.display=opening?'block':'none';
  if(opening){sheet.scrollTop=0;
   var cb=document.createElement('button');cb.type='button';cb.className='visit-close';
   cb.textContent=secretTxt('← 닫기','← Close','← 閉じる');cb.onclick=closeSheet;sheet.appendChild(cb);}
  sheet.querySelectorAll('button').forEach(function(btn){btn.onclick=function(){
   var c=pool.find(function(x){return x.k===btn.dataset.k;});if(!c)return;
   closeSheet();
   var av=document.getElementById('roomAvatar');
   if(av&&typeof STUDENT!=='undefined'&&STUDENT[c.k]&&typeof swapImg==='function')swapImg(av,STUDENT[c.k]);
   tag.textContent=(PLACE[c.place]||__L('방문'))+' · '+c.n+' ▾';
   var st=document.getElementById('story');if(st)st.textContent=line(c);
  };});
 };
})();

;

/* v9.28 호감도 스탯 게이트: 선호 스탯이 낮으면 호감도가 일정 이상 안 오름 */
(function(){
 var NAMES={s:__L('재력'),e:__L('외모'),b:__L('두뇌'),c:__L('화술'),h:__L('교양'),i:__L('직관'),f:__L('체력')};
 var orig=window.bondUp;
 window.bondUp=function(c,v){
  var pv=(G.stats&&G.stats[c.pref[0]])||0;
  var cap=Math.max(20,pv*8); /* 선호 스탯 3이면 24까지, 7이면 56까지. 하한 20으로 초반 막힘 방지 */
  var b0=G.bonds[c.k]||0;
  if(v>0&&b0+v>cap){
   v=Math.max(0,cap-b0);
   if(v===0){if(typeof showStamp==='function')showStamp('up',NAMES[c.pref[0]]+__josa(NAMES[c.pref[0]],'이가')+__L(' 더 필요해'));G.bonds[c.k]=b0;return;}
  }
  if(typeof orig==='function')orig(c,v);else G.bonds[c.k]=b0+v;
 };
})();

;

/* v9.29 재력 패시브 수입: 재력 5 이상이면 달이 바뀔 때 월세·배당 입금 */
(function(){
 var last=null;
 setInterval(function(){
  if(typeof G==='undefined'||!G.stats||!G.dreamAwake)return;
  var key=G.year+'-'+G.month;
  if(last===null){last=key;return;}
  if(key!==last){last=key;
   var s=G.stats.s||0;
   if(s>=5){var income=Math.min(48,(s-4)*8);/* QC 밸런스: 재력 수입 상한 */var g0=G.gold||0;G.gold=g0+income;
    if(typeof showStamp==='function')showStamp('up',__L('재력 수입 ')+deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));
    if(typeof renderRoom==='function')renderRoom();}
  }
 },1000);
})();

;

/* v9.30 말풍선 클릭 힌트 순환 */
(function(){
 var st=document.getElementById('story');if(!st)return;
 st.style.cursor='pointer';st.title=__L('눌러서 힌트 보기');
 var idx=0;
 var NAMES={s:__L('재력'),e:__L('외모'),b:__L('두뇌'),c:__L('화술'),h:__L('교양'),i:__L('직관'),f:__L('체력')};
 function hints(){
  var list=[];
  var pool=(typeof datePool==='function'?datePool():[]);
  var met=pool.filter(function(c){return (G.meets&&G.meets[c.k])>0;})
    .sort(function(a,b){return ((G.bonds&&G.bonds[b.k])||0)-((G.bonds&&G.bonds[a.k])||0);});
  if(met.length)list.push(__L('지금 호감도가 가장 높은 사람은 ')+met[0].n+' ('+((G.bonds&&G.bonds[met[0].k])||0)+__L(')이야. ')+met[0].n+__josa(met[0].n,'은는')+__L(' ')+NAMES[met[0].pref[0]]+__josa(NAMES[met[0].pref[0]],'을를')+__L(' 중시해.'));
  else list.push(secretTxt('아직 만난 인연이 없어. 이야기를 시작하면 사람을 만나.','No one met yet. Begin the story to meet people.','まだ誰にも会っていない。物語を始めると人に出会える。'));
  if(met.length>1)list.push(__L('두 번째로 가까운 사람은 ')+met[1].n+__L('. 한 사람에게 집중하면 데이트까지 빨라져.'));
  list.push(__L('호감도는 그 사람이 중시하는 스탯이 낮으면 일정 이상 안 올라. 스탯 바를 눌러 확인해봐.'));
  list.push(secretTxt('재력 5부터는 이야기가 넘어갈 때마다 돈이 들어와.','From Wealth 5, money comes in as stories pass.','財力5からは物語が進むたびにお金が入る。'));
  list.push(__L('선물 취향이 맞아야 호감도가 크게 올라. 책·꽃·케이크 중 뭘 좋아할까?'));
  list.push(secretTxt('이야기를 이어가면 같은 사람을 다시 만나. 세 번째 만남부터 데이트 신청이 가능해.','Keep going and you will meet the same people again. Dates unlock at the third meeting.','続けていれば同じ人にまた会える。三回目の出会いからデートできる。'));
  if((G.gold||0)<30)list.push(secretTxt('돈이 부족해. 이야기에서 돈 되는 답을 골라보거나 재력을 키워봐.','Money is tight. Pick paying answers in stories or raise Wealth.','お金が足りない。物語で稼げる答えを選ぶか、財力を上げてみて。'));
  return list;
 }
 st.addEventListener('click',function(){
  var h=hints();st.textContent='💡 '+h[idx%h.length];idx++;
 });
})();

;

/* v9.31 쇼핑 카드 중복 제거 */
(function(){document.querySelectorAll('.room-actions button').forEach(function(b){
 if(b.textContent.includes(__L('쇼핑')))b.style.display='none';});})();

/* === 천사의 선물 (웹사이트판: 무료 지급분만, 구매 없음) === */
const POGL_ITEMS={fate_retry:__L('운명의 재회권'),angel_hint:__L('천사의 힌트'),angel_cheer:__L('천사의 응원')};
const POGL_ITEM_INFO={
 fate_retry:{price:50,desc:__L('데이트 실패 시 한 번 더 도전해요. 성공하면 호감도 +20')},
 angel_hint:{price:30,desc:__L('인연 1명의 중시 스탯과 가장 좋아하는 선물을 알려줘요')},
 angel_cheer:{price:40,desc:secretTxt('올해 이야기가 하나 더 열려요 (한 해에 1번만 사용 가능)','One extra story this year (once per year)','今年の物語が一つ増えます（1年に1回だけ）')}};
let poglInv={};
async function poglRefreshInv(){}
/* 무료 지급분은 localStorage(__poglMem)에 보관 */
let poglFree=PERSIST.freeItems||(PERSIST.freeItems={});
function poglSaveFree(){PERSIST.freeItems=poglFree;savePersist();saveProgress(true);}
function poglTotal(sku){return (poglInv[sku]||0)+(poglFree[sku]||0);}
async function poglConsume(sku){if((poglFree[sku]||0)>0){poglFree[sku]--;poglSaveFree();return true;}return false;}
async function poglGrantFree(skus,line){skus.forEach(s=>poglFree[s]=(poglFree[s]||0)+1);poglSaveFree();
 const list=skus.map(s=>'🎁 <b>'+POGL_ITEMS[s]+'</b> ×1').join('<br>');
 await poglDialog('<img src="assets/opening/dream-angel.jpg" alt="" style="width:100%;max-height:300px;object-fit:cover;object-position:center 20%;border-radius:12px;margin-bottom:10px">'+line+'<br>'+list+__L('<br><small>천사의 선물함에서 사용할 수 있어요.</small>'),[[__L('고마워요'),true]]);}
/* 간간히 무료 체험: 2년차 힌트 1개, 6년차 재회권 1개 (한 플레이에 각 1회) */
window.__poglFreeMilestone=function(){if(typeof G==='undefined'||!G.dreamAwake)return;G.freeGiven=G.freeGiven||{};
 const due=[];
 if(G.year>=1&&!G.freeGiven.hint){G.freeGiven.hint=1;due.push(['angel_hint',__L('👼 2년차도 힘내요. 써보라고 하나 줄게요.')]);}
 if(G.year>=5&&!G.freeGiven.retry){G.freeGiven.retry=1;due.push(['fate_retry',__L('👼 마지막 해가 다가와요. 운명을 한 번 더 붙잡아봐요.')]);}
 if(G.year>=2&&!G.freeGiven.discharge){G.freeGiven.discharge=1;due.push(['__all__',secretTxt('👼 3년차예요. 고생한 당신에게 세 가지 선물을 줄게요.','👼 Year three. Three gifts for your hard work.','👼 3年目だよ。頑張ったあなたに贈り物を三つあげるね。')]);}
 if(due.length)setTimeout(async()=>{for(const [sku,line] of due)await poglGrantFree(sku==='__all__'?['fate_retry','angel_hint','angel_cheer']:[sku],line);},600);};
window.__poglDischargeGift=function(){};/* 군대 제거: 선물은 3년차 시작으로 이동 */
function poglDialog(html,buttons){return new Promise(res=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:rgba(14,20,40,.55);z-index:20000;display:flex;align-items:center;justify-content:center;padding:20px';
 const card=document.createElement('div');card.style.cssText='background:#fff8ec;border-radius:18px;padding:16px 18px;max-width:360px;width:100%;max-height:88vh;overflow:auto;text-align:center;font-size:16px;line-height:1.5;box-sizing:border-box';
 card.innerHTML=html;const row=document.createElement('div');row.style.cssText='display:flex;flex-direction:column;gap:8px;margin-top:16px';
 buttons.forEach(([label,val])=>{const b=document.createElement('button');b.className='btn';b.style.cssText='width:100%;margin:0;padding:11px 16px;text-align:center;word-break:keep-all;box-sizing:border-box';b.textContent=label;b.onclick=()=>{d.remove();res(val);};row.appendChild(b);});
 card.appendChild(row);d.appendChild(card);document.body.appendChild(d);});}
window.__poglAlert=msg=>{poglDialog(String(msg).replace(/\n/g,'<br>'),[[__L('확인'),true]]);};
async function poglDateFailed(c,dp,proceed){
 await poglRefreshInv();
 const owned=poglTotal('fate_retry')>0;
 const choice=await poglDialog(__L('💔 데이트가 어색하게 끝났어요.<br><b>운명의 재회권</b>으로 한 번 더 도전할까요?')+(owned?__L('<br>(보유 ')+poglTotal('fate_retry')+__L('개)'):''),
  [[__L('재회권 사용하기'),'retry'],[__L('그냥 넘어가기'),'skip']]);
 if(choice!=='retry'){proceed();return;}
 if(!(await poglConsume('fate_retry'))){proceed();return;}
 if(Math.random()*100<dp){const b0=G.bonds[c.k]||0;bondUp(c,20);await poglDialog(__L('💗 재회 성공! ')+bondDeltaTxt(c,b0,G.bonds[c.k]||0),[[__L('확인'),true]]);}
 else{showStamp('reject',c.n+__L(': …미안, 아직은 조금 어색해. 다음에 또 봐.'));}
 proceed();}
async function poglItemPanel(){
 await poglRefreshInv();
 const met=Object.keys(G.meets||{});
 const itemRow=(name,price,desc,ownedTxt)=>'<div style="text-align:left;padding:8px 12px;margin-top:6px;background:#fffdf4;border:1.5px solid #E4CF9E;border-radius:12px;line-height:1.4">'
  +'<div style="display:flex;justify-content:space-between;gap:8px;font-size:15px"><b>'+name+'</b><span style="white-space:nowrap;color:#8A6D2F;font-weight:700">'+ownedTxt+'</span></div>'
  +'<div style="font-size:12.5px;color:#6B5B3E">'+desc+'</div></div>';
 const html=__L('<b>천사의 선물함</b>')
  +Object.keys(POGL_ITEMS).map(s=>itemRow(POGL_ITEMS[s],POGL_ITEM_INFO[s].price,POGL_ITEM_INFO[s].desc,__L('보유 ')+poglTotal(s)+__L('개'))).join('');
 const choice=await poglDialog(html,[[__L('천사의 힌트 사용'),'hint'],[__L('천사의 응원 사용'),'cheer'],[__L('← 돌아가기'),'close']]);
 if(choice==='cheer'){
  if(G.cheerYear===G.year){await poglDialog(__L('천사의 응원은 한 해에 1번만 쓸 수 있어요.'),[[__L('확인'),true]]);return;}
  const h0=G.hp;
  if(await poglConsume('angel_cheer')){G.cheerYear=G.year;G.cheerSceneYear=G.year;if(document.getElementById('s1').classList.contains('on'))yearScreen();await poglDialog(secretTxt('✨ 천사의 응원! 올해 이야기가 하나 더 열렸어요.','✨ Angel’s cheer! One extra story opened this year.','✨ 天使の応援！今年の物語が一つ増えたよ。'),[[__L('확인'),true]]);}
  else await poglDialog(__L('아직 받은 선물이 없어요. 진행하다 보면 천사가 가끔 선물을 줘요.'),[[__L('확인'),true]]);
  return;}
 if(choice==='hint'){
  if(!met.length){await poglDialog(__L('아직 만난 인연이 없어요.'),[[__L('확인'),true]]);return;}
  const all=[...(CHARS.F||[]),...(CHARS.M||[])];
  const cands=met.map(k=>all.find(c=>c.k===k)).filter(Boolean);
  const pick=await poglDialog(__L('누구의 힌트를 볼까요?'),cands.slice(0,6).map(c=>[c.n,c.k]).concat([[__L('← 돌아가기'),null]]));
  if(!pick)return;
  if(!(await poglConsume('angel_hint'))){await poglDialog(__L('아직 받은 선물이 없어요. 진행하다 보면 천사가 가끔 선물을 줘요.'),[[__L('확인'),true]]);return;}
  const c=all.find(x=>x.k===pick);const taste=(GIFT_TASTE[c.k]||[])[0];
  const giftName=(GIFTS.find(g=>g[0]===taste)||[])[1]||'';
  await poglDialog('👼 '+c.n+__L('의 힌트<br>중시하는 스탯: <b>')+STATN[c.pref[0]]+' '+c.pref[1]+__L(' 이상</b><br>가장 좋아하는 선물: <b>')+giftName+'</b>',[[__L('확인'),true]]);
 }}
(function(){
 const b=document.createElement('button');b.id='poglShopBtn';b.type='button';b.textContent=__L('👼 선물');b.setAttribute('aria-label',__L('천사의 선물함'));
 b.onclick=poglItemPanel;poglRefreshInv();
 /* 고정 버튼이 선택지를 가리던 문제: 메인 요약줄/만남 배지 옆 흐름 안에 넣고,
    그 외 화면(오프닝·실행·엔딩 등)에서는 숨긴다 */
 const syncShopBtn=()=>{
  const on=id=>{const e=document.getElementById(id);return e&&e.classList.contains('on');};
  if(on('s1')){const host=document.querySelector('#s1 .room-summary');
   if(host&&b.parentElement!==host)host.appendChild(b);b.style.display='';}
  else if(on('s2')){const badge=document.getElementById('encBadge');
   if(badge&&b.parentElement!==badge.parentElement)badge.after(b);b.style.display='';}
  else b.style.display='none';};
 syncShopBtn();setInterval(syncShopBtn,400);})();

/* === 밀도 개선: 사건 카드·만남 대사·군대 사건·마지막 밤 === */
const REUNION={soeun:[__L("또 같은 자리네. 오늘은 내가 먼저 인사할게."),__L("이 책 다 읽으면 너한테 빌려줄게. 약속이야, 잊지 마.")],chloe:[__L("또 왔네! 오늘 합주, 네 자리 비워뒀어."),__L("다음 공연 첫 곡, 네가 골라줘. 그게 내 부적일 것 같아.")],luna:[__L("지구인, 또 만났네. 오늘 밤하늘은 내가 안내할게."),__L("내 행성 지도에 네 이름 적어뒀어. 지울 생각 없어.")],rachel:[__L("재회 확률, 계산보다 높네. 흥미로워."),__L("내 일정표에 네 칸이 생겼어. 논리로는 설명이 안 돼.")],mia:[__L("오늘 라떼 아트, 또 네 얼굴로 갈까?"),__L("손님 명단에서 네 이름만 따로 표시해뒀어요.")],hayoon:[__L("연대기 노트에 네 이름이 또 등장했어요."),__L("기록하지 않아도 기억나는 사람이 생겼어요.")],sera:[__L("또 왔네, 내 과외생. 오늘은 세 배속으로 간다."),__L("같이 크자고 했지? 그 말, 진심으로 한 거야.")],nana:[__L("카메라가 또 너를 찾네. 이건 운명이야."),__L("다음 영상 주인공, 너로 정했어. 거절은 없어.")],hadi:[__L("또 고장 났어? 아, 그냥 온 거야? 반갑네."),__L("내 공구함에 네 전용 렌치 하나 넣어뒀어.")],jiyu:[__L("새벽에 또 보네. 오늘은 우유 내가 살게."),__L("말 안 해도 아는 사이, 우리 그거 된 것 같아.")],jiho:[__L("또 오셨네요. 오늘 캔커피는 제가 살게요."),__L("밥 같이 먹는 날이 제일 기다려져요, 솔직히.")],derek:[__L("또 왔네! 오늘은 내가 제대로 놀아줄게."),__L("내 무대 앞자리, 이제 네 자리로 정했어.")],orion:[__L("지구의 밤, 또 너랑 겹쳤네. 심심하지 않겠어."),__L("내 별자리 지도에 네 이름이 제일 크게 빛나.")],adam:[__L("계획표 빈 칸, 아직 네 이름 그대로야."),__L("목표를 같이한다는 말, 이제 내 계획의 1번이야.")],gangsan:[__L("또 질문하러 왔어? 좋아, 오늘도 같이 찾자."),__L("답보다 같이 찾는 시간이 좋아졌어. 이상하지.")],luca:[__L("또 왔네! 오늘 브런치는 신메뉴로 간다."),__L("내 팝업 카페 간판에 네 이름도 넣을까 해.")],teo:[__L("코드 리뷰 2장째 준비했어. 읽어줄래?"),__L("효율로 설명 안 되는 게 생겼어. 너 때문이야.")],maru:[__L("또 왔네! 오늘은 강도 내가 맞춰줄게."),__L("쉬어가는 것도 재능이라더니, 네 옆이 제일 쉬어져.")],sion:[__L("다음 곡 후렴, 네 별명으로 지었어. 들어볼래?"),__L("내 노래에 네 하루를 얹는 거, 이제 습관이야.")],kai:[__L("새벽 메일, 오늘도 보냈어. 읽었어?"),__L("계획표 두 개가 같은 곳을 가리키기 시작했어.")]};
function reunionLine(c,n){const r=REUNION[c.k];if(!r||n<2)return null;return n>=3?r[1]:r[0];}
const EV_CARDS=[
{id:"mentor",places:null,years:[0, 2],need:null,met:false,title:__L("선배의 족보"),text:__L("학과 선배가 족보 파일을 건넸다. \"이거면 시험은 걱정 없어.\""),choices:[{label:__L("고맙게 받는다"),out:__L("족보 덕에 시험은 수월했다. 선배와도 가까워졌다."),fx:{"trade": ["b", "h"], "flag": "mentor"}},{label:__L("밥을 사며 친해진다"),out:__L("족보보다 사람 공부가 됐다. 선배가 든든한 아군이 됐다."),fx:{"gold": -10, "bond": 3, "flag": "mentor"}},{label:__L("직접 정리해 공유한다"),out:__L("내 정리본이 동기들 사이에 퍼졌다. 이름이 알려졌다."),fx:{"trade": ["c", "b"]}}]},
{id:"mentor2",places:null,years:[3, 6],need:"mentor",met:false,title:__L("선배의 추천"),text:__L("그 선배가 연락했다. \"좋은 자리 났는데, 너 추천할까?\""),choices:[{label:__L("추천을 받는다"),out:__L("선배 덕에 좋은 기회를 잡았다. 인연은 이렇게 돌아온다."),fx:{"gold": 40, "hp": -3}},{label:__L("후배에게 양보한다"),out:__L("후배가 고마워했다. 나도 언젠가 선배가 된다."),fx:{"bondAll": 2}}]},
{id:"wallet",places:null,years:[0, 6],need:null,met:false,title:__L("길에서 주운 지갑"),text:__L("길가에 지갑이 떨어져 있다. 안에 현금이 꽤 들어 있다."),choices:[{label:__L("주인을 찾아준다"),out:__L("주인이 연신 고마워했다. 마음이 가벼워졌다."),fx:{"bondAll": 2, "flag": "kind"}},{label:__L("사례금을 받는다"),out:__L("사례금이 두둑했다. 오늘은 운이 좋다."),fx:{"gold": 20}}]},
{id:"umbrella",places:["cafe", "library", "store", "festival"],years:[0, 6],need:null,met:true,title:__L("비 오는 날의 우산"),text:__L("갑자기 비가 쏟아진다. {name}이(가) 처마 밑에서 난감해하고 있다."),choices:[{label:__L("우산을 씌워준다"),out:__L("어깨는 젖었지만 거리는 가까워졌다."),fx:{"bond": 5, "hp": -2}},{label:__L("편의점 우산을 사준다"),out:__L("{name}이(가) 웃으며 우산을 받았다."),fx:{"gold": -5, "bond": 3}},{label:__L("비 맞고 뛴다"),out:__L("흠뻑 젖었지만 왠지 상쾌했다."),fx:{"trade": ["f", "e"]}}]},
{id:"festival",places:["festival", "band"],years:[0, 6],need:null,met:false,title:__L("축제의 밤"),text:__L("축제 부스가 북적인다. 일손이 모자라 다들 허둥댄다."),choices:[{label:__L("무대에 올라 분위기를 띄운다"),out:__L("환호가 터졌다. 오늘의 주인공은 나였다."),fx:{"bondAll": 3, "hp": -2}},{label:__L("뒷정리를 돕는다"),out:__L("운영진이 수고비를 챙겨줬다. 묵묵함도 재능이다."),fx:{"gold": 20}}]},
{id:"boss",places:["store", "tut", "model"],years:[0, 6],need:null,met:false,title:__L("사장님의 보너스"),text:__L("사장님이 말했다. \"오늘 바쁜데, 더 해줄 수 있어?\""),choices:[{label:__L("열심히 더 한다"),out:__L("보너스가 두둑했다. 몸은 고되지만 통장은 웃는다."),fx:{"gold": 30, "hp": -3}},{label:__L("동료와 나눠 한다"),out:__L("동료와 친해졌다. 일터에도 인연이 있다."),fx:{"gold": 10, "bond": 4}}]},
{id:"dinner",places:["band", "book", "code"],years:[0, 6],need:null,met:false,title:__L("동아리 회식"),text:__L("동아리 회식 자리, 분위기가 무르익었다."),choices:[{label:__L("끝까지 함께한다"),out:__L("웃음이 끊이지 않았다. 이런 밤이 쌓여 인연이 된다."),fx:{"gold": -15, "bondAll": 3}},{label:__L("먼저 귀가해 쉰다"),out:__L("푹 잤다. 내일의 내가 고마워할 것이다."),fx:{"hp": 3}}]},
{id:"allnight",places:["library", "code", "book", "tut"],years:[0, 6],need:null,met:false,title:__L("밤샘의 갈림길"),text:__L("과제 마감이 코앞이다. 밤을 새울까, 잘까."),choices:[{label:__L("밤을 새운다"),out:__L("새벽에 제출 완료. 머리는 맑고 몸은 무겁다."),fx:{"trade": ["b", "f"]}},{label:__L("적당히 하고 잔다"),out:__L("잘 잤더니 오히려 아이디어가 떠올랐다."),fx:{"hp": 3, "gold": -5}}]},
{id:"gym",places:["gym"],years:[0, 6],need:null,met:false,title:__L("체육관의 기록"),text:__L("오늘따라 몸이 가볍다. 기록에 도전해볼까."),choices:[{label:__L("무리해서 기록을 세운다"),out:__L("기록 경신! 거울 속 내가 달라 보인다."),fx:{"trade": ["f", "e"], "hp": -2}},{label:__L("쉬엄쉬엄 회복한다"),out:__L("스트레칭만으로 몸이 풀렸다. 쉬는 것도 훈련이다."),fx:{"hp": 4}}]},
{id:"sns",places:["model", "cafe", "festival"],years:[0, 6],need:null,met:false,title:__L("SNS 화제"),text:__L("우연히 찍힌 사진이 SNS에서 화제가 됐다."),choices:[{label:__L("적극 활용한다"),out:__L("팔로워가 늘고 제안도 들어왔다. 인기는 기회다."),fx:{"trade": ["e", "h"], "gold": 10}},{label:__L("조용히 지낸다"),out:__L("소문은 금방 가라앉았다. 내 페이스가 제일이다."),fx:{"trade": ["i", "c"]}}]},
{id:"parents",places:null,years:[1, 6],need:null,met:false,title:__L("고향에서 온 전화"),text:__L("부모님 전화다. \"밥은 먹고 다니니?\""),choices:[{label:__L("용돈을 받는다"),out:__L("용돈이 입금됐다. 부모님 마음은 늘 크다."),fx:{"gold": 30}},{label:__L("선물을 보내드린다"),out:__L("부모님이 좋아하셨다. 나도 어른이 되어간다."),fx:{"gold": -20, "bondAll": 2}}]},
{id:"contest",places:null,years:[2, 6],need:null,met:false,title:__L("공모전 포스터"),text:__L("상금이 걸린 공모전 포스터가 눈에 들어왔다."),choices:[{label:__L("도전한다"),out:__L("입상했다! 상금과 자신감을 얻었다."),fx:{"gold": 40, "hp": -4}},{label:__L("구경만 한다"),out:__L("남의 작품에서 영감을 얻었다. 다음엔 내 차례다."),fx:{"bond": 3}}]},
{id:"worry",places:null,years:[1, 6],need:null,met:true,title:__L("{name}의 고민"),text:__L("{name}이(가) 조용히 고민을 털어놓았다."),choices:[{label:__L("끝까지 들어준다"),out:__L("{name}의 표정이 풀렸다. 들어주는 것도 힘이다."),fx:{"bond": 6, "hp": -2}},{label:__L("조언을 건넨다"),out:__L("조언이 도움이 됐나 보다. 고맙다는 말이 돌아왔다."),fx:{"bond": 3, "trade": ["c", "i"]}}]},
{id:"move",places:null,years:[3, 6],need:null,met:false,title:__L("이사 갈 방"),text:__L("계약 만료가 다가온다. 방을 옮길 때다."),choices:[{label:__L("좋은 방으로 옮긴다"),out:__L("햇빛 드는 방에서 아침이 달라졌다."),fx:{"gold": -40, "hp": 3}},{label:__L("싼 방으로 버틴다"),out:__L("돈은 아꼈지만 방이 좁다. 그래도 꿈은 넓다."),fx:{"gold": 20, "hp": -2}}]},
{id:"yearend",places:null,years:[0, 6],need:null,met:true,title:__L("연말의 선물"),text:__L("연말이다. {name}에게 뭔가 전하고 싶다."),choices:[{label:__L("선물을 건넨다"),out:__L("{name}이(가) 환하게 웃었다. 한 해가 따뜻해졌다."),fx:{"gold": -20, "bond": 6}},{label:__L("혼자 케이크를 먹는다"),out:__L("달콤한 혼자만의 연말. 이것도 나쁘지 않다."),fx:{"gold": -5, "hp": 3}}]},
{id:"blossom",places:null,years:[1, 6],need:null,met:true,title:__L("벚꽃 아래에서"),text:__L("벚꽃이 만개했다. {name}이(가) 꽃잎을 올려다보고 있다."),choices:[{label:__L("함께 산책한다"),out:__L("꽃잎이 어깨에 앉았다. 봄이 짧아서 더 좋다."),fx:{"bond": 5}},{label:__L("사진을 찍어 올린다"),out:__L("사진이 잘 나왔다. 봄은 기록하는 맛이다."),fx:{"gold": 15, "trade": ["e", "h"]}}]}
];
const MIL_CARDS=[
{id:"mil1a",places:null,years:[1, 1],need:null,met:false,title:__L("훈련소 동기"),text:__L("{mil} 훈련소, 옆자리 동기가 밤마다 울먹인다."),choices:[{label:__L("챙겨준다"),out:__L("동기가 웃었다. 나도 조금 단단해졌다."),fx:{"trade": ["c", "f"]}},{label:__L("내 훈련에 집중한다"),out:__L("몸이 먼저 기억하기 시작했다."),fx:{"trade": ["f", "e"]}}]},
{id:"mil1b",places:null,years:[1, 1],need:null,met:false,title:__L("면회와 편지"),text:__L("휴대폰을 볼 수 있는 짧은 시간. 누구에게 연락할까?"),choices:[{label:__L("마음에 걸리는 사람에게 연락한다"),out:__L("짧은 통화였지만 마음이 닿았다."),fx:{"bond": 5}},{label:__L("가족에게 전화한다"),out:__L("엄마가 용돈을 보냈다. 목소리만으로 힘이 난다."),fx:{"gold": 20}}]},
{id:"mil1c",places:null,years:[1, 1],need:null,met:false,title:__L("PX의 유혹"),text:__L("PX 앞, 냉동식품 냄새가 진동한다."),choices:[{label:__L("실컷 먹는다"),out:__L("행복은 멀리 있지 않았다. PX에 있었다."),fx:{"gold": -10, "hp": 4}},{label:__L("아껴둔다"),out:__L("월급이 쌓인다. 전역 후가 보인다."),fx:{"gold": 15, "hp": -1}}]},
{id:"mil2a",places:null,years:[2, 2],need:null,met:false,title:__L("후임 교육"),text:__L("새로 온 후임이 자꾸 실수한다."),choices:[{label:__L("차근차근 가르친다"),out:__L("후임이 따라오기 시작했다. 가르치는 것도 실력이다."),fx:{"trade": ["c", "b"]}},{label:__L("엄하게 다잡는다"),out:__L("군기가 잡혔다. 나도 선임이 됐다."),fx:{"trade": ["f", "c"]}}]},
{id:"mil2b",places:null,years:[2, 2],need:null,met:false,title:__L("휴가 전야"),text:__L("휴가가 코앞이다. 마음이 벌써 밖에 있다."),choices:[{label:__L("보고 싶은 사람에게 전화한다"),out:__L("\"휴가 때 보자\"는 약속이 생겼다."),fx:{"bond": 5}},{label:__L("복무금을 모은다"),out:__L("통장이 든든해졌다. 전역 후 계획이 선다."),fx:{"gold": 30, "hp": -2}}]},
{id:"mil2c",places:null,years:[2, 2],need:null,met:false,title:__L("전역 앞둔 고민"),text:__L("전역이 가까워진다. 나가면 뭘 할까?"),choices:[{label:__L("계획을 세운다"),out:__L("노트 한 장에 앞으로가 정리됐다."),fx:{"trade": ["b", "i"]}},{label:__L("일단 쉰다"),out:__L("푹 쉬었다. 고민은 전역 후에 해도 늦지 않다."),fx:{"hp": 4}}]}
];
const EV_MISC={continue:__L("계속"),bondAll:__L("모두 호감도 +"),hp:__L("행동력"),bond:__L("호감도"),finalTitle:__L("🌙 마지막 밤"),finalText:__L("7년의 마지막 밤. 내일이면 졸업이다. 책상 위에 편지지 한 장이 놓여 있다."),finalTop:__L("{name}의 얼굴이 자꾸 떠오른다."),collection:__L("수집한 인연 {n}/20"),collectionHint:__L("다른 선택이면 다른 인연이 기다려요."),finalLetter:__L("편지를 쓴다"),finalLetterOut:__L("밤새 쓴 편지를 봉투에 넣었다. 마음은 전해질 것이다."),finalWork:__L("마지막까지 일에 몰두한다"),finalWorkOut:__L("새벽까지 일했다. 통장이 든든해졌다."),finalThanks:__L("모두에게 감사 인사를 보낸다"),finalThanksOut:__L("짧은 인사에 답장이 줄줄이 왔다. 7년이 헛되지 않았다.")};

function evTopChar(){const pool=datePool().filter(c=>(G.meets[c.k]||0)>0);
 if(!pool.length)return null;
 return pool.sort((a,b)=>((G.bonds[b.k]||0)-(G.bonds[a.k]||0)))[0];}
function evFill(s,c){return String(s).replace(/\{name\}이\(가\)/g,c?c.n+__josa(c.n,'이가'):'').replace(/\{name\}은\(는\)/g,c?c.n+__josa(c.n,'은는'):'').replace(/\{name\}을\(를\)/g,c?c.n+__josa(c.n,'을를'):'').replace(/\{name\}과\(와\)/g,c?c.n+__josa(c.n,'과와'):'').replace(/\{name\}/g,c?c.n:'')
 .replace(/\{mil\}/g,(typeof MILS!=='undefined'&&G.mil&&MILS[G.mil])?MILS[G.mil].n:'')
 .replace(/\{n\}/g,collectionCount());}
function collectionCount(){try{return getOwned().length;}catch(e){return 0;}}
function collectionLine(){return evFill(EV_MISC.collection,null)+' · '+EV_MISC.collectionHint;}
function evFxText(fx,c){const p=[];
 if(fx.gold)p.push((fx.gold>0?'+':'')+fx.gold+__L('만원'));
 if(fx.bond)p.push((c?c.n+' ':'')+EV_MISC.bond+' '+(fx.bond>0?'+':'')+fx.bond);
 if(fx.bondAll)p.push(EV_MISC.bondAll+fx.bondAll);
 if(fx.trade)p.push(STATN[fx.trade[0]]+'+1 '+STATN[fx.trade[1]]+'-1');
 return p.join(' · ');}
function evApply(fx,c){
 const parts=[];const bars=[];G._lastBars=bars;
 if(fx.gold){const g0=G.gold||0;G.gold=Math.max(0,g0+fx.gold);parts.push(deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));;}
 if(fx.bond){if(c){const b0=G.bonds[c.k]||0;
   if(fx.bondRaw){G.bonds[c.k]=b0+fx.bond;if(typeof showStamp==='function')showStamp('up',bondDeltaTxt(c,b0,G.bonds[c.k]));}
   else bondUp(c,fx.bond);
   parts.push(bondDeltaTxt(c,b0,G.bonds[c.k]||0));bars.push({label:c.n+' '+EV_MISC.bond,before:b0,after:G.bonds[c.k]||0,max:100,bond:true});}
  else{const g0=G.gold||0;G.gold=g0+10;parts.push(deltaTxt(__L('잔액'),g0,G.gold)+__L('만원'));}}
 if(fx.bondAll){const met=datePool().filter(x=>(G.meets[x.k]||0)>0);
   met.forEach(x=>{G.bonds[x.k]=(G.bonds[x.k]||0)+fx.bondAll;});
   if(met.length)parts.push(EV_MISC.bondAll+fx.bondAll);}
 if(fx.trade){for(const [k,d] of [[fx.trade[0],1],[fx.trade[1],-1]]){const v0=G.stats[k]||0;G.stats[k]=Math.max(0,v0+d);parts.push(deltaTxt(STATN[k],v0,G.stats[k]));bars.push({label:STATN[k],before:v0,after:G.stats[k],max:10});}}
 if(fx.flag){G.flags=G.flags||{};G.flags[fx.flag]=true;}
 renderGauges();renderRight();return parts.filter(Boolean).join(' · ');}
function showEventCard(ev,backdropKey,done){
 const c=evTopChar();show('s2');eventBackdrop(backdropKey||'campus');
 document.getElementById('encBadge').textContent='🎴 '+evFill(ev.title,c);
 const story=document.getElementById('encStory');
 story.textContent=evFill(ev.text,c);
 const box=document.getElementById('encChoices');box.innerHTML='';
 ev.choices.slice(0,2).forEach(ch=>{
  const b=document.createElement('button');b.className='btn';
  b.textContent=evFill(ch.label,c);
  b.onclick=()=>{if(b.disabled)return;
   box.querySelectorAll('button').forEach(x=>x.disabled=true);
   evApply(ch.fx,c);
   storyWithBars([evFill(ch.out,c)],G._lastBars);
   box.innerHTML='';
   const go=document.createElement('button');go.className='btn main';
   go.textContent=EV_MISC.continue;
   go.onclick=()=>{if(go.disabled)return;go.disabled=true;done();};
   box.appendChild(go);};
  box.appendChild(b);});}
function maybeScheduleEvent(i,o,done){
 if(G.evY!==G.year){G.evY=G.year;G.evN=0;}
 G.evSeen=G.evSeen||{};
 const slotsLeft=G.plan.length-i;
 const fire=G.evN<2&&((slotsLeft===1&&G.evN===0)||Math.random()<0.4);
 if(!fire){done();return;}
 const top=evTopChar();
 const pool=EV_CARDS.filter(ev=>!G.evSeen[ev.id]
   &&G.year>=ev.years[0]&&G.year<=ev.years[1]
   &&(!ev.need||(G.flags&&G.flags[ev.need]))
   &&(!ev.met||top)
   &&(!ev.places||(o.place&&ev.places.includes(o.place))));
 if(!pool.length){done();return;}
 const placePool=pool.filter(ev=>ev.places);
 const src=(placePool.length&&Math.random()<0.75)?placePool:pool;
 const ev=src[Math.floor(Math.random()*src.length)];
 G.evSeen[ev.id]=true;G.evN++;
 showEventCard(ev,o.place?LOCATION_ART[o.place]:'campus',done);}
function milEvent(done){
 G.evSeen=G.evSeen||{};
 const pool=MIL_CARDS.filter(ev=>ev.years[0]===G.milY&&!G.evSeen[ev.id]);
 if(!pool.length){done();return;}
 const ev=pool[Math.floor(Math.random()*pool.length)];
 G.evSeen[ev.id]=true;
 showEventCard(ev,G.mil,done);}
function finalScene(done){
 const c=evTopChar();show('s2');eventBackdrop('ending');
 document.getElementById('encBadge').textContent=EV_MISC.finalTitle;
 const story=document.getElementById('encStory');
 story.textContent=EV_MISC.finalText+' '+FORESHADOW[6]+(c?' '+evFill(EV_MISC.finalTop,c):'')
   +' ('+evFill(EV_MISC.collection,c)+')';
 const box=document.getElementById('encChoices');box.innerHTML='';
 const opts=[
  {label:EV_MISC.finalLetter,out:EV_MISC.finalLetterOut,fx:c?{bond:6,bondRaw:true}:{hp:5}},
  {label:EV_MISC.finalThanks,out:EV_MISC.finalThanksOut,fx:{bondAll:3}}];
 opts.forEach(ch=>{
  const b=document.createElement('button');b.className='btn';
  b.textContent=ch.label;
  b.onclick=()=>{if(b.disabled)return;
   box.querySelectorAll('button').forEach(x=>x.disabled=true);
   evApply(ch.fx,c);
   storyWithBars([ch.out],G._lastBars);
   box.innerHTML='';
   const go=document.createElement('button');go.className='btn main';
   go.textContent=EV_MISC.continue;
   go.onclick=()=>{if(go.disabled)return;go.disabled=true;done();};
   box.appendChild(go);};
  box.appendChild(b);});}
function reveal(){if(G.finalSceneDone){revealCore();return;}
 G.finalSceneDone=true;finalScene(()=>revealCore());}


/* === 이어하기: 저장된 진행이 있으면 오프닝에 버튼 표시 (아이템은 어느 쪽을 골라도 유지) === */
(function(){const s=loadProgress();if(!s)return;
 const host=document.querySelector('.opening-actions');if(!host||document.getElementById('continueBtn'))return;
 const b=document.createElement('button');b.type='button';b.className='btn main';b.id='continueBtn';
 const yr=s.G.dreamAwake?((s.G.year||0)+1):0;
 b.textContent=__L('▶ 이어하기')+(yr?' ('+yr+__L('년차')+')':'');
 b.onclick=()=>{b.disabled=true;restoreProgress();};
 host.insertBefore(b,host.firstChild);
 const startBtn=document.getElementById('openingStart');
 if(startBtn)startBtn.textContent=__L('처음부터 시작');
})();

/* === 탈선 랜덤 이벤트: 은밀한 취미 서비스컷 보관함 (영구) === */
PERSIST.secretCuts=PERSIST.secretCuts||{};
const SECRET_TITLES={
soeun:[['자정의 시 낭독','비 오는 밤의 원고'],['Midnight Poetry','Rainy-Night Manuscript'],['真夜中の詩の朗読','雨の夜の原稿']],
chloe:[['무대 뒤 재즈 댄스','연습실의 스트레칭'],['Backstage Jazz Dance','Rehearsal Stretch'],['舞台裏のジャズダンス','練習室のストレッチ']],
luna:[['옥상 천체망원경','플라네타륨의 담요'],['Rooftop Telescope','Planetarium Blanket'],['屋上の天体望遠鏡','プラネタリウムの毛布']],
rachel:[['새벽 코딩','레트로 아케이드'],['Dawn Coding','Retro Arcade'],['明け方のコーディング','レトロアーケード']],
mia:[['마감 후 카페','하트 라테 피크닉'],['After-Hours Café','Heart Latte Picnic'],['閉店後のカフェ','ハートラテのピクニック']],
hayoon:[['자정의 기록 보관소','닫힌 박물관'],['Midnight Archive','Closed Museum'],['真夜中の資料室','閉館後の博物館']],
sera:[['옥상의 밤','비밀 노래방'],['Rooftop Night','Secret Karaoke'],['屋上の夜','秘密のカラオケ']],
nana:[['비공개 촬영','네온 거리 촬영'],['Private Photoshoot','Neon Street Shoot'],['非公開撮影','ネオン街の撮影']],
hadi:[['차고의 오토바이','축제 무대 뒤'],['Garage Motorcycle','Festival Backstage'],['ガレージのバイク','祭りの舞台裏']],
jiyu:[['자정 발코니 상담','비 오는 편의점'],['Midnight Balcony','Rainy Convenience Store'],['真夜中のバルコニー','雨のコンビニ']],
jiho:[['새벽 편의점 커피','앞치마의 집밥'],['Dawn Coffee','Apron Home Cooking'],['明け方のコーヒー','エプロンの手料理']],
derek:[['밤의 체육관','노을 비치발리볼'],['Night Gym','Sunset Beach Volleyball'],['夜のジム','夕日のビーチバレー']],
orion:[['비공개 스튜디오','옥상의 별'],['Private Studio','Rooftop Stars'],['非公開スタジオ','屋上の星']],
adam:[['새벽 연구실','피아노 라운지'],['Dawn Lab','Piano Lounge'],['明け方の研究室','ピアノラウンジ']],
gangsan:[['천문대의 밤','자정 도서관'],['Observatory Night','Midnight Library'],['天文台の夜','真夜中の図書館']],
luca:[['마감 후 주방','루프탑 브런치'],['After-Hours Kitchen','Rooftop Brunch'],['閉店後の厨房','屋上のブランチ']],
teo:[['자정 코딩','레트로 게임'],['Midnight Coding','Retro Games'],['真夜中のコーディング','レトロゲーム']],
maru:[['새벽 트랙','수영장 데크'],['Dawn Track','Pool Deck'],['明け方のトラック','プールデッキ']],
sion:[['자정 버스킹','작은 라이브 바'],['Midnight Busking','Small Live Bar'],['真夜中の路上ライブ','小さなライブバー']],
kai:[['새벽 사무실 커피','밤 드라이브'],['Dawn Office Coffee','Night Drive'],['明け方のオフィスコーヒー','夜のドライブ']]};
function secretLang(){return window.__LANG==='en'?1:window.__LANG==='ja'?2:0;}
function secretTxt(ko,en,ja){return [ko,en,ja][secretLang()];}
function secretOwnedCount(){return Object.keys(PERSIST.secretCuts).filter(k=>PERSIST.secretCuts[k]).length;}
function secretImg(id,style){const d=document.createElement('div');d.style.cssText=style||'width:min(320px,86vw);aspect-ratio:320/625;max-height:62svh;margin:10px auto;border-radius:18px;background-size:cover;background-position:center top;box-shadow:0 12px 32px rgba(60,30,50,.35)';d.style.backgroundImage='url('+(window.__SECRET_CUTS||{})[id]+')';return d;}
function maybeSecretEvent(done){
 if(G.year<1||G.secretY===G.year||Math.random()>=0.35){done();return;}
 const pool=datePool().filter(c=>(G.meets[c.k]||0)>=1&&(G.bonds[c.k]||0)>=8&&[1,2].some(n=>!PERSIST.secretCuts[c.k+'_'+n]));
 if(!pool.length){done();return;}
 pool.sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0));
 const c=pool[Math.floor(Math.random()*Math.min(3,pool.length))];
 const opts=[1,2].filter(n=>!PERSIST.secretCuts[c.k+'_'+n]);
 const n=opts[Math.floor(Math.random()*opts.length)],id=c.k+'_'+n;
 const title=SECRET_TITLES[c.k][secretLang()][n-1];
 G.secretY=G.year;show('s2');
 document.getElementById('encBadge').textContent=secretTxt('🌙 은밀한 초대','🌙 A Secret Invitation','🌙 秘密の招待');
 const story=document.getElementById('encStory');
 story.textContent=secretTxt('늦은 밤, '+c.n+'에게서 짧은 메시지가 왔다. “오늘만 보여줄게. 아무한테도 말하지 마.” — '+title,
  'Late at night, a short message from '+c.n+': “Just for tonight. Don’t tell anyone.” — '+title,
  '深夜、'+c.n+'から短いメッセージ。「今夜だけ見せる。誰にも言わないで」— '+title);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const join=document.createElement('button');join.className='btn main';
 join.textContent=secretTxt('몰래 따라간다','Slip away together','こっそりついていく');
 join.onclick=()=>{if(join.disabled)return;join.disabled=true;
  const g0=G.gold||0,b0=G.bonds[c.k]||0;G.gold=Math.max(0,g0-20);G.hp=Math.max(0,(G.hp||0)-3);
  PERSIST.secretCuts[id]=true;savePersist();bondUp(c,25);
  story.textContent=secretTxt('둘만 아는 밤이었다. '+c.n+'의 은밀한 취미를 함께한 순간이 보관함에 남았다.','A night only you two know. The moment is kept in your vault.','二人だけが知る夜。その瞬間が保管庫に残った。')+' ('+bondDeltaTxt(c,b0,G.bonds[c.k]||0)+')';
  box.innerHTML='';box.appendChild(secretImg(id));
  const go=document.createElement('button');go.className='btn main';go.textContent=secretTxt('보관함에 넣고 돌아간다','Keep it and head back','保管して戻る');
  go.onclick=()=>{go.disabled=true;done();};box.appendChild(go);};
 const skip=document.createElement('button');skip.className='btn';
 skip.textContent=secretTxt('오늘은 참는다','Hold back tonight','今夜は我慢する');
 skip.onclick=()=>{skip.disabled=true;done();};
 box.appendChild(join);box.appendChild(skip);}
const _origMaybeScheduleEvent=maybeScheduleEvent;
maybeScheduleEvent=function(i,o,done){maybeSecretEvent(()=>_origMaybeScheduleEvent(i,o,done));};
function showSecretVault(){
 show('s2');document.getElementById('encBadge').textContent=secretTxt('🔐 은밀한 보관함','🔐 Secret Vault','🔐 秘密の保管庫')+' '+secretOwnedCount()+'/40';
 document.getElementById('encStory').textContent=secretTxt('랜덤한 밤에만 열리는 비밀. 모은 서비스컷은 새 플레이에서도 사라지지 않아요.','Secrets that open only on random nights. Collected cuts stay forever, even in a new playthrough.','ランダムな夜だけ開く秘密。集めたカットは新しいプレイでも消えません。');
 const box=document.getElementById('encChoices');box.innerHTML='';
 const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0';
 const all=[...CHARS.F,...CHARS.M];
 all.forEach(c=>{[1,2].forEach(n=>{const id=c.k+'_'+n,owned=!!PERSIST.secretCuts[id];
  const b=document.createElement('button');b.style.cssText='border:0;padding:0;border-radius:12px;overflow:hidden;background:#2b2135;color:#fff;cursor:pointer';
  if(owned){const im=secretImg(id,'width:100%;aspect-ratio:320/625;background-size:cover;background-position:center top');b.appendChild(im);}
  else b.innerHTML='<div style="aspect-ratio:320/625;display:flex;align-items:center;justify-content:center;font-size:22px">🔒</div>';
  const cap=document.createElement('div');cap.style.cssText='font-size:11px;padding:4px 2px';cap.textContent=owned?c.n+' · '+SECRET_TITLES[c.k][secretLang()][n-1]:'???';b.appendChild(cap);
  b.onclick=()=>{if(!owned)return;box.innerHTML='';box.appendChild(secretImg(id));
   const t=document.createElement('p');t.textContent=c.n+' · '+SECRET_TITLES[c.k][secretLang()][n-1];box.appendChild(t);
   const bk=document.createElement('button');bk.className='btn back-btn';bk.textContent=secretTxt('← 보관함으로','← Back to vault','← 保管庫へ');bk.onclick=showSecretVault;box.appendChild(bk);};
  grid.appendChild(b);});});
 box.appendChild(grid);
 const bk=document.createElement('button');bk.className='btn back-btn';bk.textContent=secretTxt('← 내 방으로','← Back to my room','← 部屋に戻る');bk.onclick=()=>yearScreen();box.appendChild(bk);}
const _origShowCollection=showCollection;
showCollection=function(){_origShowCollection();const box=document.getElementById('encChoices');
 const b=document.createElement('button');b.className='btn main';
 b.innerHTML=secretTxt('🔐 은밀한 보관함','🔐 Secret Vault','🔐 秘密の保管庫')+' '+secretOwnedCount()+'/40<small>'+secretTxt('랜덤한 밤의 서비스컷 · 영구 보관','Random-night service cuts · kept forever','ランダムな夜のカット · 永久保管')+'</small>';
 b.onclick=showSecretVault;box.insertBefore(b,box.lastElementChild);};

/* === 대화-사건 구조 1단계 (2026-12-22) ===
   한 해 = 대화 장면 3번 + 연말 장면. 스케줄 등록·실행과 메뉴 격자 제거.
   상황 틀 12종을 캐릭터 이름만 바꿔 돌린다(말투 차이는 2단계).
   새 문구는 secretTxt(KO,EN,JA) 삼중 표기로 번역 누락을 막는다. */
const T=secretTxt;

/* === 선택 반응 대사 + 바 차오르기 (2026-12-23) === */

/* 캐릭터별 장면 프레임 (2026-12-23): 원본 Freshman 명찰 제거 + 얼굴 크게.
   [확대, 중심X, 위로밀기] — 명찰 있는 학생 이미지는 -19%로 명찰을 프레임 밖으로,
   명찰 없는 정사각 이미지(클로이·루나·소은)는 0%. */
const VN_FRAME={
 adam:[1.15,50,-19],chloe:[1,50,0],derek:[1.15,50,0],gangsan:[1.15,50,-19],
 hadi:[1.15,50,0],hayoon:[1.15,50,0],jiho:[1.15,50,0],jiyu:[1.15,50,-19],
 kai:[1.15,50,-19],luca:[1.15,50,-19],luna:[1,50,0],maru:[1.15,50,-19],
 mia:[1.15,50,0],nana:[1.15,50,-19],orion:[1.15,50,0],rachel:[1.15,50,-19],
 sera:[1.15,50,0],sion:[1.15,50,0],soeun:[1,50,0],teo:[1.15,50,-19]};
const VN_POS={hayoon:'0%',mia:'0%',orion:'0%',sera:'0%',sion:'0%',jiho:'6%',derek:'8%',chloe:'10%',luna:'10%',soeun:'10%'};
function deltaBarsHTML(bars){
 if(!bars||!bars.length)return '';
 const rows=bars.filter(b=>b.after!==b.before).map(b=>{
  const max=b.max||10,p0=Math.max(0,Math.min(100,b.before/max*100)),p1=Math.max(0,Math.min(100,b.after/max*100));
  const d=b.after-b.before;
  return '<div class="delta-bar'+(b.bond?' bond':'')+(d<0?' down':'')+'"><span>'+b.label+'</span>'
   +'<span class="db-track"><i class="db-fill" data-from="'+p0+'" data-to="'+p1+'"></i></span>'
   +'<span class="db-val">'+b.before+' → '+b.after+' ('+(d>0?'+':'')+d+')</span></div>';}).join('');
 return rows?'<div class="delta-bars">'+rows+'</div>':'';}
function animateBars(root){
 if(!root)return;
 const fills=root.querySelectorAll('.db-fill');
 const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 fills.forEach(f=>{f.style.width=f.dataset.from+'%';
  if(reduced){f.style.width=f.dataset.to+'%';return;}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.width=f.dataset.to+'%';}));});}
function storyWithBars(lines,bars){
 const story=document.getElementById('encStory');story.textContent='';
 (lines||[]).forEach(l=>{const p=document.createElement('p');p.textContent=l;story.appendChild(p);});
 const html=deltaBarsHTML(bars);
 if(html){const d=document.createElement('div');d.innerHTML=html;story.appendChild(d.firstChild);animateBars(story);}}
function reactStep(c,line,next){
 /* 선택 직후: 캐릭터 반응 대사를 대화창에 먼저, 탭(다음)으로 넘김 */
 sceneSay(c,[c.n+': '+line]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',next,{main:true});}

const SCENE_REACT={
favor:{ans:[T('“역시 너밖에 없어. 고마워!”','“I knew I could count on you. Thanks!”','「やっぱり君しかいない。ありがとう！」'),T('“진짜? 그럼 같이 가자!”','“Really? Then let’s go together!”','「本当？じゃあ一緒に行こう！」'),T('“오, 든든한데? 조건까지 챙기다니.”','“Oh, reliable. Even checking the terms.”','「お、頼もしい。条件まで確認するなんて。」')],resp:[T('“괜찮아, 네 덕에 살았어.”','“I’m fine, you saved me.”','「大丈夫、君のおかげで助かった。」'),T('“끝까지 있어줘서 고마워.”','“Thanks for staying till the end.”','「最後までいてくれてありがとう。」')]},
worry:{ans:[T('“…응, 천천히 말할게. 들어줘.”','“…Okay, I’ll go slow. Listen.”','「…うん、ゆっくり話す。聞いて。」'),T('“같이 있어주면 좀 나아질 것 같아.”','“Having you here might help.”','「一緒にいてくれたら少し楽かも。」'),T('“그 말, 위로가 되네.”','“That actually comforts me.”','「その言葉、慰めになるね。」')],resp:[T('“고마워. 마음이 좀 가벼워졌어.”','“Thanks. I feel lighter.”','「ありがとう。少し軽くなった。」'),T('“네 얘기도 들려줘서 고마워.”','“Thanks for sharing yours too.”','「君の話も聞かせてくれてありがとう。」')]},
rival:{ans:[T('“좋아, 제대로 붙어보자!”','“Alright, let’s really compete!”','「よし、本気で勝負しよう！」'),T('“그 여유, 부럽네.”','“I envy that composure.”','「その余裕、うらやましい。」'),T('“오, 분석까지? 무섭네.”','“Oh, even analyzing? Scary.”','「お、分析まで？怖いね。」')],resp:[T('“졌지만 재밌었어. 다음엔 이길게.”','“I lost but it was fun. Next time I win.”','「負けたけど楽しかった。次は勝つ。」'),T('“같이 하니까 더 뜨겁네.”','“It’s hotter together.”','「一緒だと熱くなるね。」')]},
chance:{ans:[T('“어, 진짜 우연이네? 반갑다!”','“Oh, what a coincidence? Good to see you!”','「え、本当に偶然？嬉しい！」'),T('“시간 돼? 잠깐 같이 걷자.”','“Got time? Walk with me a bit.”','「時間ある？少し一緒に歩こう。」'),T('“그렇게 말해주니 기분 좋다.”','“Hearing that makes me happy.”','「そう言われると嬉しい。」')],resp:[T('“오늘 우연, 나쁘지 않았어.”','“Today’s coincidence wasn’t bad.”','「今日の偶然、悪くなかった。」'),T('“다음엔 우연 말고 약속으로 보자.”','“Next time, not coincidence — a plan.”','「次は偶然じゃなく約束で会おう。」')]},
money:{ans:[T('“그렇게까지? 고마워, 진짜.”','“You’d do that? Really, thanks.”','「そこまで？本当にありがとう。」'),T('“같이 계산하면 부담이 덜하네.”','“Splitting makes it lighter.”','「割り勘だと負担が軽いね。」'),T('“오, 돈 관리 잘하네?”','“Oh, good with money?”','「お、お金の管理うまいね？」')],resp:[T('“덕분에 한숨 돌렸어.”','“Thanks to you, I can breathe.”','「おかげで一息つけた。」'),T('“다음엔 내가 살게. 약속.”','“Next time I’ll pay. Promise.”','「次は私がおごる。約束。」')]},
study:{ans:[T('“좋아, 핵심만 파자!”','“Okay, just the core!”','「よし、核心だけやろう！」'),T('“카페에서 하면 집중될 것 같아.”','“A café might help me focus.”','「カフェなら集中できそう。」'),T('“출제 패턴? 그거 믿어도 돼?”','“Exam patterns? Can I trust that?”','「出題パターン？信じていいの？」')],resp:[T('“이제 좀 감이 잡혀. 고마워.”','“Now I get it. Thanks.”','「やっと掴めてきた。ありがとう。」'),T('“같이 공부하니 덜 지루하네.”','“Studying together is less boring.”','「一緒に勉強すると退屈じゃないね。」')]},
sport:{ans:[T('“좋아, 오늘 제대로 움직이자!”','“Alright, let’s really move today!”','「よし、今日はしっかり動こう！」'),T('“무리 안 하게 페이스 맞춰줘.”','“Keep my pace, don’t overdo it.”','「無理しないペースで合わせて。」'),T('“자세까지 봐주다니, 프로네.”','“Checking my form too? Pro.”','「フォームまで見てくれるなんてプロだね。」')],resp:[T('“몸이 개운해. 또 하자.”','“I feel refreshed. Let’s do it again.”','「体がすっきり。またやろう。」'),T('“옆에서 응원해주니 힘이 나.”','“Your cheering gives me strength.”','「応援してくれると力が出る。」')]},
festival:{ans:[T('“힘쓰는 건 맡길게. 든든하다!”','“Heavy lifting is yours. Reliable!”','「力仕事は任せる。頼もしい！」'),T('“홍보 문구 기대할게!”','“Looking forward to the promo copy!”','「宣伝文句楽しみにしてる！」'),T('“동선까지 짜주면 완벽하지.”','“Planning the flow would be perfect.”','「動線まで組んでくれたら完璧。」')],resp:[T('“괜찮아? 손 다친 데는 없어?”','“Are you okay? No hurt hands?”','「大丈夫？手は怪我してない？」'),T('“마무리까지 같이해줘서 고마워.”','“Thanks for staying to the end.”','「最後まで一緒にやってくれてありがとう。」')]},
hobby:{ans:[T('“좋아, 처음부터 알려줄게!”','“Okay, I’ll teach you from scratch!”','「よし、最初から教えるね！」'),T('“재료비까지? 그럼 더 열심히 가르칠게.”','“Materials too? Then I’ll teach harder.”','「材料費まで？じゃあもっと熱心に教える。」'),T('“취향이 맞다니, 신기하네.”','“Same taste? Amazing.”','「趣味が合うなんて不思議。」')],resp:[T('“이거, 네가 만든 거 맞아? 잘했어.”','“You made this? Well done.”','「これ君が作ったの？上手だね。」'),T('“다음 모임, 꼭 와야 해.”','“Next session, you must come.”','「次の集まり、絶対来てね。」')]},
gift:{ans:[T('“그 친구 취향부터… 역시 너답다.”','“Start with their taste… so you.”','「その友達の好みから…君らしい。」'),T('“보태준다니, 마음이 크네.”','“Chipping in? Big heart.”','「足してくれるなんて、心が広いね。」'),T('“포장까지? 섬세하네.”','“Even wrapping? Delicate.”','「包装まで？繊細だね。」')],resp:[T('“카드 문구, 같이 쓰니까 더 좋네.”','“Writing the card together is nicer.”','「カードの文句、一緒に書くともっと良いね。」'),T('“네 취향, 기억해둘게.”','“I’ll remember your taste.”','「君の好み、覚えておくね。」')]},
misunderstand:{ans:[T('“…알겠어. 말해줘서 고마워.”','“…Okay. Thanks for telling me.”','「…わかった。話してくれてありがとう。」'),T('“커피로 풀리는 건 아니지만… 고마워.”','“Coffee won’t fix it, but… thanks.”','「コーヒーで解決じゃないけど…ありがとう。」'),T('“그, 그런 식으로 말하면 부끄럽잖아.”','“S-saying it like that is embarrassing.”','「そ、そんな言い方恥ずかしいじゃん。」')],resp:[T('“약속, 꼭 지켜줘.”','“Promise, keep it.”','「約束、絶対守ってね。」'),T('“오늘 같이 있어줘서 고마워.”','“Thanks for staying today.”','「今日一緒にいてくれてありがとう。」')]},
cheer:{ans:[T('“네 말 들으니 용기가 나.”','“Your words give me courage.”','「君の言葉で勇気が出る。」'),T('“산책 가자. 긴장이 풀릴 것 같아.”','“Let’s walk. It might ease the nerves.”','「散歩しよう。緊張がほぐれそう。」'),T('“약속할게. 제일 먼저 전화할게.”','“I promise. I’ll call you first.”','「約束する。一番に電話するね。」')],resp:[T('“파이팅! 나도 외칠게.”','“Fighting! I’ll shout too.”','「ファイティン！私も叫ぶね。」'),T('“부적까지… 소중히 간직할게.”','“A charm too… I’ll treasure it.”','「お守りまで…大事にするね。」')]},
};
const SCENE_FRAMES=[
{id:'favor',place:'cafe',
 intro:[T('야, 오늘 카페 대타 펑크 났대. 사장님이 너 오면 시급 두 배 준다는데… 같이 갈래?','Hey, the café shift fell through today. The owner said double pay if you come… want to go together?','ねえ、今日カフェの代打が飛んだって。店長が君が来たら時給2倍だって…一緒に行く？'),
        T('끝나고 내가 밥 살게. 진짜로.','I’ll buy dinner after. For real.','終わったらご飯おごる。本当に。')],
 ans:[{t:T('“가자. 대신 밥은 비싼 걸로.”','“Let’s go. But dinner’s on the fancy side.”','「行こう。代わりにご飯は高いやつで。」'),fx:{c:2},bond:3},
      {t:T('“시급 두 배면 가야지.”','“Double pay? Obviously yes.”','「時給2倍なら行くしかない。」'),fx:{s:1},gold:50,bond:1},
      {t:T('“사장님한테 내가 전화해볼게. 조건부터 정하자.”','“Let me call the owner. Terms first.”','「店長に電話してみる。条件から決めよう。」'),cond:['c',5],fx:{c:2},bond:6}],
 ev:[T('주문 실수한 손님이 화를 낸다. 옆에서 {name}이(가) 당황한 얼굴로 나를 본다.','A customer is furious about a wrong order. {name} looks at me, panicking.','注文ミスでお客さんが怒っている。横で{name}が困った顔でこっちを見る。'),
     T('그때 주문이 틀렸다며 다른 손님까지 목소리를 높인다. 옆에서 {name}이(가) 어쩔 줄 몰라 한다.','Then another customer raises their voice about a wrong order. {name} doesn’t know what to do.','その時、注文が違うと別のお客さんまで声を上げる。横で{name}が困っている。'),
     T('손님이 주문이 틀렸다며 화를 낸다. 사장님도 당황해 나를 본다.','A customer is furious about a wrong order. Even the owner looks at me, flustered.','お客さんが注文ミスで怒っている。店長も困ってこっちを見る。')],
 resp:[{t:T('사과하고 서비스 음료를 건넨다','Apologize and offer a free drink','謝ってサービスドリンクを渡す'),fx:{i:1},bond:4},
       {t:T('농담으로 분위기를 푼다','Defuse it with a joke','冗談で場を和ませる'),fx:{c:1},bond:3}],
 res:[T('{name}: “너 은근히 이런 거 잘한다?”','{name}: “You’re surprisingly good at this.”','{name}「こういうの、意外と上手いね？」'),
      T('{name}: “오늘 너 없었으면 큰일 날 뻔했어.”','{name}: “Today would’ve been a disaster without you.”','{name}「今日、君がいなかったら大変だった。」')]},
{id:'worry',place:'store',
 intro:[T('…나 요즘 좀 이상해. 다들 앞서가는 것 같은데 나만 멈춘 기분이야.','…I feel off lately. Everyone’s moving ahead and I’m standing still.','…最近ちょっと変なんだ。みんな前に進んでるのに私だけ止まってる気がして。'),
        T('이런 얘기, 너한테만 하는 거야.','I only tell you stuff like this.','こういう話、君にだけするんだ。')],
 ans:[{t:T('“천천히 말해봐. 다 들을게.”','“Take your time. I’ll listen.”','「ゆっくり話して。全部聞くよ。」'),fx:{i:2},bond:4},
      {t:T('“맛있는 거 먹으러 가자. 그다음에 얘기해.”','“Let’s eat something good first. Then talk.”','「美味しいもの食べに行こう。そのあと話して。」'),fx:{h:1},gold:-15,bond:3},
      {t:T('“멈춘 게 아니라 방향을 고르는 중이야.”','“You’re not stuck. You’re choosing a direction.”','「止まってるんじゃない。方向を選んでる途中だよ。」'),cond:['i',5],fx:{i:2},bond:6}],
 ev:[T('{name}의 눈가가 붉어진다. 편의점 앞 벤치에 나란히 앉았다.','{name}’s eyes redden. We sit side by side on the bench outside the store.','{name}の目が赤くなる。コンビニ前のベンチに並んで座った。'),
     T('갑자기 {name}의 눈물이 뚝 떨어진다. 무슨 말을 해야 할지 모르겠다.','Suddenly {name}’s tears fall. I don’t know what to say.','突然{name}の涙が落ちる。何と言えばいいかわからない。'),
     T('{name}이(가) 울먹이며 말한다. “나만 뒤처지는 것 같아.”','{name} says, holding back tears. “I feel like I’m the only one falling behind.”','{name}が泣きそうに言う。「私だけ遅れてる気がする。」')],
 resp:[{t:T('끝까지 듣고 고개만 끄덕인다','Just listen and nod','最後まで聞いて頷く'),fx:{h:1},bond:4},
       {t:T('내 얘기도 솔직히 꺼낸다','Share my own story honestly','自分の話も正直に出す'),fx:{c:1},bond:3}],
 res:[T('{name}: “말하고 나니까 좀 가벼워졌어. 고마워.”','{name}: “Talking helped. Thanks.”','{name}「話したら少し軽くなった。ありがとう。」'),
      T('{name}: “다음에 또 이런 밤이 오면, 너한테 전화할게.”','{name}: “Next night like this, I’m calling you.”','{name}「またこんな夜が来たら、君に電話する。」')]},
{id:'rival',place:'band',
 intro:[T('들었어? 옆 팀이 우리보다 먼저 무대에 선대. 솔직히 좀 분해.','Heard? The other team performs before us. Honestly, it stings.','聞いた？隣のチームが先に舞台に立つって。正直ちょっと悔しい。'),
        T('우리, 이대로 괜찮을까?','Are we really okay like this?','私たち、このままで大丈夫かな？')],
 ans:[{t:T('“분한 만큼 연습하자. 오늘부터.”','“Let’s turn that into practice. Starting today.”','「悔しい分だけ練習しよう。今日から。」'),fx:{f:2},bond:3},
      {t:T('“순서보다 무대가 중요해. 우리 색으로 가자.”','“The stage matters more than order. Let’s do our color.”','「順番より舞台が大事。私たちの色で行こう。」'),fx:{h:2},bond:2},
      {t:T('“옆 팀 약점, 내가 다 파악했어.”','“I’ve already mapped their weak spots.”','「隣のチームの弱点、全部把握した。」'),cond:['b',5],fx:{b:2},bond:6}],
 ev:[T('연습실 문이 열리고 옆 팀이 들어온다. 어색한 침묵이 흐른다.','The practice room door opens and the rival team walks in. Awkward silence.','練習室のドアが開いて、隣のチームが入ってくる。気まずい沈黙。'),
     T('옆 팀이 연습실에 들어왔다. {name}이(가) 긴장해 내 소매를 잡는다.','The rival team walks into the practice room. {name} grabs my sleeve, tense.','隣のチームが練習室に入ってきた。{name}が緊張して袖を掴む。'),
     T('옆 팀 리더가 말을 건다. {name}의 어깨가 굳어 있다.','The rival leader speaks to us. {name}’s shoulders stiffen.','隣のチームのリーダーが声をかける。{name}の肩が固まっている。')],
 resp:[{t:T('먼저 웃으며 인사한다','Smile and greet them first','先に笑って挨拶する'),fx:{c:1},bond:3},
       {t:T('{name} 옆에 서서 어깨를 펴준다','Stand by {name} and straighten their shoulders','{name}の横に立って肩を正してあげる'),fx:{f:1},bond:4}],
 res:[T('{name}: “이상하게 마음이 놓인다. 우리 해보자.”','{name}: “Strangely, I feel calm now. Let’s do this.”','{name}「不思議と落ち着いた。やってみよう。」'),
      T('{name}: “져도 후회는 없겠다. 너랑 준비했으니까.”','{name}: “Even if we lose, no regrets. I prepared with you.”','{name}「負けても後悔はない。君と準備したから。」')]},
{id:'chance',place:'library',
 intro:[T('어? 너도 여기 있었어? 우연이네. 나 이 책 찾고 있었거든.','Oh? You’re here too? What a coincidence. I was looking for this book.','あれ？君もここにいたの？偶然だね。この本探してたんだ。'),
        T('마침 잘됐다. 잠깐 시간 있어?','Perfect timing. Got a minute?','ちょうどよかった。少し時間ある？')],
 ans:[{t:T('“있지. 커피 한 잔 할래?”','“Sure. Coffee?”','「あるよ。コーヒーでもどう？」'),fx:{c:2},bond:3,gold:-10},
      {t:T('“그 책, 나도 읽었어. 결말이 반전이야.”','“I read that too. The ending twists.”','「その本、私も読んだ。結末が反転だよ。」'),fx:{h:2},bond:3},
      {t:T('“우연치고는 너무 딱 맞는데? 운명인가.”','“Too perfect for chance. Fate?”','「偶然にしては合いすぎ。運命かな。」'),cond:['e',5],fx:{e:2},bond:6}],
 ev:[T('갑자기 비가 쏟아진다. 처마 밑에 둘이 나란히 섰다.','Rain pours down suddenly. We stand together under the eaves.','急に雨が降り出す。軒下に二人並んで立った。'),
     T('갑자기 비가 쏟아진다. {name}이(가) 책을 품에 안고 처마 밑으로 뛴다.','Rain suddenly pours. {name} hugs the book and runs under the eaves.','突然雨が降り出した。{name}が本を抱えて軒下に走る。'),
     T('비가 쏟아진다. 우산은 하나뿐인데 {name}이(가) 난감해한다.','Rain pours down. There’s only one umbrella, and {name} looks stranded.','雨が降り出した。傘は一つだけなのに{name}が困っている。')],
 resp:[{t:T('우산을 씌워준다','Share my umbrella','傘を差してあげる'),fx:{f:1},bond:4},
       {t:T('처마 밑에서 같이 비를 피한다','Wait out the rain together under the eaves','軒下で一緒に雨宿りする'),fx:{h:1},bond:3}],
 res:[T('{name}: “오늘 우연, 나쁘지 않았어.”','{name}: “Today’s coincidence wasn’t bad.”','{name}「今日の偶然、悪くなかった。」'),
      T('{name}: “다음엔 우연 말고 약속으로 보자.”','{name}: “Next time, let’s meet by plan, not chance.”','{name}「次は偶然じゃなく約束で会おう。」')]},
{id:'money',place:'cafe',
 intro:[T('나 이번 달 카드값 보고 기절할 뻔했어. 돈 관리, 어떻게 해?','My card bill nearly killed me this month. How do you manage money?','今月のカード請求見て倒れそうだった。お金の管理、どうしてる？'),
        T('너는 왠지 야무지게 모을 것 같아서.','You seem like the saving type.','君はしっかり貯めそうだから。')],
 ans:[{t:T('“가계부부터 쓰자. 내가 양식 줄게.”','“Start a budget. I’ll give you my template.”','「家計簿から始めよう。様式あげる。」'),fx:{s:2},bond:3},
      {t:T('“오늘은 내가 살게. 대신 다음 달엔 네가.”','“I’ll pay today. Next month, you.”','「今日は私が払う。来月は君ね。」'),fx:{c:1},gold:-20,bond:4},
      {t:T('“작은 투자부터 시작해봐. 복리가 무서워.”','“Start small investing. Compound interest is scary-good.”','「小さな投資から始めてみて。複利はすごいよ。」'),cond:['s',5],fx:{s:2},bond:6,gold:20}],
 ev:[T('{name}이(가) 지갑을 열어 보이며 한숨 쉰다. 영수증이 가득하다.','{name} opens a wallet full of receipts and sighs.','{name}がレシートだらけの財布を開けてため息をつく。'),
     T('{name}이(가) 카드 명세서를 보여준다. 영수증이 지갑에서 쏟아진다.','{name} shows me the card bill. Receipts spill from the wallet.','{name}がカード明細を見せる。レシートが財布からあふれる。'),
     T('{name}이(가) 한숨 쉰다. “이번 달도 마이너스야.”','{name} sighs. “In the red again this month.”','{name}がため息をつく。「今月もマイナスだよ。」')],
 resp:[{t:T('영수증을 같이 정리해준다','Sort the receipts together','レシートを一緒に整理する'),fx:{b:1},bond:3},
       {t:T('짠테크 꿀팁을 전수한다','Share frugal-life tips','節約のコツを伝授する'),fx:{s:1},bond:3}],
 res:[T('{name}: “너랑 얘기하면 돈이 덜 무서워져.”','{name}: “Talking with you makes money less scary.”','{name}「君と話すとお金が怖くなくなる。」'),
      T('{name}: “다음 달엔 내가 밥 살게. 약속.”','{name}: “Next month I’m buying. Promise.”','{name}「来月は私がご飯おごる。約束。」')]},
{id:'study',place:'code',
 intro:[T('시험이 코앞인데 머리에 하나도 안 들어와. 나 어떡해?','The exam is right there and nothing sticks. What do I do?','試験が目の前なのに頭に入らない。どうしよう？'),
        T('같이 공부해줄 수 있어? 혼자 하면 자꾸 딴짓해.','Can we study together? Alone I keep drifting.','一緒に勉強してくれる？一人だとすぐサボっちゃう。')],
 ans:[{t:T('“좋아. 오늘은 핵심만 파자.”','“Okay. Core topics only today.”','「いいよ。今日は核心だけやろう。」'),fx:{b:2},bond:3},
      {t:T('“카페 가서 하자. 내가 음료 살게.”','“Café study. Drinks on me.”','「カフェでやろう。飲み物は私が。」'),fx:{h:1},gold:-10,bond:4},
      {t:T('“출제 패턴부터 분석하자. 그게 지름길이야.”','“Analyze the question patterns first. That’s the shortcut.”','「出題パターンから分析しよう。それが近道。」'),cond:['b',5],fx:{b:2},bond:6}],
 ev:[T('어려운 문제 앞에서 {name}이(가) 펜을 멈춘다.','{name}’s pen stops at a hard problem.','難しい問題の前で{name}のペンが止まる。'),
     T('어려운 문제에서 또 막혔다. {name}이(가) 펜을 놓고 머리를 감싼다.','Stuck on a hard problem again. {name} puts the pen down and holds their head.','難しい問題でまた止まった。{name}がペンを置いて頭を抱える。'),
     T('{name}이(가) 같은 문제만 10분째 붙잡고 있다. 짜증이 얼굴에 보인다.','{name} has been stuck on the same problem for ten minutes. Frustration shows.','{name}が同じ問題を10分も抱えている。苛立ちが顔に出ている。')],
 resp:[{t:T('힌트만 살짝 준다','Give just a small hint','ヒントだけ少し出す'),fx:{i:1},bond:4},
       {t:T('풀어주면서 설명한다','Solve it while explaining','解きながら説明する'),fx:{b:1},bond:3}],
 res:[T('{name}: “아, 이제 알겠다! 너 선생님 해도 되겠다.”','{name}: “Oh, I get it now! You could teach.”','{name}「あ、わかった！先生できそう。」'),
      T('{name}: “시험 끝나면 내가 밥 살게. 꼭.”','{name}: “After the exam, dinner’s on me. Really.”','{name}「試験終わったらご飯おごる。必ず。」')]},
{id:'sport',place:'gym',
 intro:[T('요즘 몸이 무거워. 같이 운동 시작할래? 혼자는 작심삼일이라.','I feel sluggish lately. Want to start working out together? Alone I quit in three days.','最近体が重い。一緒に運動始めない？一人だと三日坊主で。'),
        T('가볍게 러닝부터 어때?','How about an easy run first?','軽くランニングからどう？')],
 ans:[{t:T('“좋아. 오늘 저녁부터 뛰자.”','“Deal. Tonight we run.”','「いいよ。今夜から走ろう。」'),fx:{f:2},bond:3},
      {t:T('“운동복부터 사러 가자. 장비가 반이야.”','“Gear first. Equipment is half the battle.”','「運動着から買いに行こう。装備が半分。」'),fx:{e:2},gold:-20,bond:3},
      {t:T('“페이스 맞춰줄게. 무리하지 않는 선에서.”','“I’ll match your pace. No overdoing it.”','「ペース合わせるよ。無理しない範囲で。」'),cond:['f',5],fx:{f:2},bond:6}],
 ev:[T('한 바퀴 돌자 {name}의 숨이 차오른다.','One lap in, {name} is breathless.','一周すると{name}の息が上がる。'),
     T('한 바퀴를 채 못 돌고 {name}이(가) 헐떡이며 멈춘다.','Not even one lap done, {name} stops, gasping.','一周も終わらないうちに{name}が息を切らして止まる。'),
     T('{name}이(가) 옆구리를 잡고 주저앉는다. “잠깐만…”','{name} sinks down holding their side. “Wait a sec…”','{name}が脇腹を押さえて座り込む。「ちょっと待って…」')],
 resp:[{t:T('속도를 줄이고 같이 걷는다','Slow down and walk together','速度を落として一緒に歩く'),fx:{i:1},bond:4},
       {t:T('옆에서 응원하며 속도를 맞춘다','Cheer beside them and match their pace','横で応援しながらペースを合わせる'),fx:{e:1},bond:4}],
 res:[T('{name}: “땀 흘리고 나니까 기분 좋다. 다음 주도?”','{name}: “Sweating feels great. Next week too?”','{name}「汗かいたら気持ちいい。来週も？」'),
      T('{name}: “너랑 하면 운동이 약속이 돼서 좋아.”','{name}: “With you, exercise becomes a promise. I like that.”','{name}「君とだと運動が約束になって良い。」')]},
{id:'festival',place:'festival',
 intro:[T('축제 부스 준비, 일손이 모자라. 도와줄 수 있어?','Festival booth prep is short-handed. Can you help?','祭りのブース準備、人手が足りない。手伝える？'),
        T('대신 축제 날엔 내가 제대로 놀아줄게.','In return, festival day I’ll show you a great time.','代わりに祭りの日はちゃんと遊んであげる。')],
 ans:[{t:T('“맡겨줘. 힘쓰는 건 자신 있어.”','“Leave it to me. Heavy lifting is my thing.”','「任せて。力仕事は自信ある。」'),fx:{f:2},bond:3},
      {t:T('“홍보 문구는 내가 쓸게. 눈에 띄게.”','“I’ll write the promo copy. Eye-catching.”','「宣伝文句は私が書く。目立つように。」'),fx:{c:2},bond:3},
      {t:T('“동선부터 짜자. 줄이 안 꼬이게.”','“Plan the flow first so lines don’t tangle.”','「動線から組もう。列が絡まないように。」'),cond:['i',5],fx:{i:2},bond:6}],
 ev:[T('무거운 상자를 옮기다 {name}과(와) 손이 스친다.','Moving a heavy box, our hands brush.','重い箱を運んでいて{name}と手が触れる。'),
     T('무거운 상자가 기울어진다. {name}과(와) 손이 스치며 같이 붙잡았다.','A heavy box tilts. Our hands brush as we grab it together with {name}.','重い箱が傾く。{name}と手が触れて一緒に支えた。'),
     T('상자를 옮기다 {name}이(가) 휘청인다. 상자가 떨어질 뻔했다.','Moving a box, {name} staggers. It nearly falls.','箱を運んでいて{name}がよろける。箱が落ちかけた。')],
 resp:[{t:T('괜찮은지 먼저 묻는다','Ask if they’re okay first','大丈夫か先に聞く'),fx:{i:1},bond:4},
       {t:T('마무리까지 같이한다','Stay until the very end','最後まで一緒にやる'),fx:{f:1},bond:3}],
 res:[T('{name}: “축제 날, 내 옆자리 비워둘게.”','{name}: “Festival day, the seat next to me is yours.”','{name}「祭りの日、私の隣空けとくね。」'),
      T('{name}: “오늘 고생했어. 진짜 고마워.”','{name}: “You worked hard today. Really, thanks.”','{name}「今日お疲れ様。本当にありがとう。」')]},
{id:'hobby',place:'book',
 intro:[T('나 요즘 취미 하나 시작했어. 같이 해볼래? 혼자보다 재밌을 것 같아.','I started a new hobby. Want to try it with me? More fun together.','最近趣味を始めたんだ。一緒にやってみない？一人のより楽しいと思う。'),
        T('처음엔 다 서툴러. 그게 매력이야.','Everyone’s clumsy at first. That’s the charm.','最初はみんな下手。それが魅力。')],
 ans:[{t:T('“좋아. 뭐부터 하면 돼?”','“Sure. Where do we start?”','「いいよ。何からすればいい？」'),fx:{h:2},bond:3},
      {t:T('“재료비는 내가 낼게. 대신 가르쳐줘.”','“I’ll cover materials. You teach me.”','「材料費は私が出す。代わりに教えて。」'),fx:{c:1},gold:-15,bond:4},
      {t:T('“네 취향, 의외로 나랑 잘 맞네.”','“Your taste matches mine surprisingly well.”','「君の趣味、意外と私と合うね。」'),cond:['h',5],fx:{h:2},bond:6}],
 ev:[T('서툰 내 손을 {name}이(가) 웃으며 바로잡아준다.','{name} laughingly fixes my clumsy hands.','下手な私の手を{name}が笑って直してくれる。'),
     T('내 작품이 완성 직전에 망가질 뻔했다. {name}이(가) 급히 손을 뻗는다.','My piece nearly breaks right before finishing. {name} reaches out quickly.','私の作品が完成直前に壊れかけた。{name}が急いで手を伸ばす。'),
     T('서툰 내 손 때문에 재료가 쏟아졌다. {name}이(가) 웃으며 같이 줍는다.','My clumsy hands spill the materials. {name} laughs and helps pick them up.','下手な私の手で材料がこぼれた。{name}が笑って一緒に拾う。')],
 resp:[{t:T('망가진 부분을 같이 고친다','Fix the broken part together','壊れた部分を一緒に直す'),fx:{e:1},bond:4},
       {t:T('처음부터 다시 만든다','Start over from scratch','最初から作り直す'),fx:{c:1},bond:3}],
 res:[T('{name}: “이거, 우리만의 취미로 하자.”','{name}: “Let’s make this our thing.”','{name}「これ、私たちだけの趣味にしよう。」'),
      T('{name}: “다음엔 더 어려운 거 도전하자.”','{name}: “Next time, something harder.”','{name}「次はもっと難しいのに挑戦しよう。」')]},
{id:'gift',place:'model',
 intro:[T('친구 생일 선물 골라야 하는데, 뭐가 좋을까? 네 안목 믿어볼게.','I need a birthday gift for a friend. I trust your taste.','友達の誕生日プレゼント選ばなきゃ。君のセンス信じてみる。'),
        T('예산은 넉넉지 않아. 마음이 중요하잖아.','Budget’s tight. It’s the thought that counts.','予算は多くない。気持ちが大事だよね。')],
 ans:[{t:T('“그 친구 취향부터 떠올려보자.”','“Start with your friend’s taste.”','「その友達の好みから思い出そう。」'),fx:{i:2},bond:3},
      {t:T('“내가 조금 보탤게. 좋은 걸로 사자.”','“I’ll chip in. Let’s get something good.”','「少し足すよ。良いもの買おう。」'),fx:{e:1},gold:-20,bond:4},
      {t:T('“포장까지 신경 쓰면 두 배로 기뻐해.”','“Thoughtful wrapping doubles the joy.”','「包装まで気を使うと二倍喜ぶよ。」'),cond:['e',5],fx:{e:2},bond:6}],
 ev:[T('선물 가게 진열대 앞에서 {name}이(가) 한참 고민한다.','{name} agonizes before the gift shelf.','ギフト店の棚の前で{name}が長く悩む。'),
     T('선물 가격이 예산을 훌쩍 넘는다. {name}이(가) 진열대 앞에서 굳었다.','The gift price is way over budget. {name} freezes before the shelf.','プレゼントの値段が予算を大きく超える。{name}が棚の前で固まった。'),
     T('마음에 든 선물은 마지막 하나인데, 다른 손님도 집으려 한다.','The gift we like is the last one, and another customer reaches for it.','気に入ったプレゼントは最後の一つで、別のお客さんも手を伸ばしている。')],
 resp:[{t:T('예산 안에서 제일 좋은 걸 골라준다','Pick the best one within budget','予算内で一番良いものを選んであげる'),fx:{h:1},bond:4},
       {t:T('카드 문구를 같이 쓴다','Write the card message together','カードの文句を一緒に書く'),fx:{c:1},bond:3}],
 res:[T('{name}: “네 덕에 좋은 선물 샀어. 고마워.”','{name}: “Thanks to you, great gift. Thank you.”','{name}「君のおかげで良いプレゼント買えた。ありがとう。」'),
      T('{name}: “내 생일엔 네가 골라줘. 기대할게.”','{name}: “For my birthday, you pick. I’ll look forward to it.”','{name}「私の誕生日は君が選んで。楽しみにしてる。」')]},
{id:'misunderstand',place:'band',
 intro:[T('…어제 왜 답장이 없었어? 나 좀 서운했어.','…Why no reply yesterday? I was a bit hurt.','…昨日なんで返信なかったの？少し寂しかった。'),
        T('별거 아니면 다행인데, 자꾸 신경 쓰여서.','If it’s nothing, fine, but it keeps bugging me.','大したことなければいいけど、ずっと気になって。')],
 ans:[{t:T('“미안해. 정신이 없었어. 지금 다 말해줄게.”','“Sorry. I was swamped. Let me explain now.”','「ごめん。忙しかった。今全部話すね。」'),fx:{c:2},bond:4},
      {t:T('“서운하게 해서 미안. 커피 살게, 풀어줘.”','“Sorry I hurt you. Coffee on me, forgive me?”','「寂しくさせてごめん。コーヒーおごるから許して。」'),fx:{e:1},gold:-10,bond:3},
      {t:T('“네가 서운했다는 거, 그만큼 나를 생각한다는 거지?”','“You being hurt means you think of me that much, right?”','「寂しかったって、それだけ私を思ってくれてるってこと？」'),cond:['c',6],fx:{c:2},bond:6}],
 ev:[T('{name}이(가) 아직 서운한지 말이 없다. 어색한 침묵이 흐른다.','{name} is still hurt and silent. An awkward silence hangs.','{name}はまだ寂しいのか何も言わない。気まずい沈黙が流れる。'),
     T('커피를 받아 든 {name}이(가) 작게 한숨 쉰다. “알겠어.”','Holding the coffee, {name} sighs. “Okay.”','コーヒーを受け取った{name}が小さくため息。「わかった。」'),
     T('{name}의 눈가가 붉어진다. 서운함이 아직 남아 있다.','{name}’s eyes redden. The hurt is still there.','{name}の目が赤くなる。寂しさがまだ残っている。')],
 resp:[{t:T('앞으로는 먼저 연락하겠다고 약속한다','Promise to text first from now on','これからは先に連絡すると約束する'),fx:{i:1},bond:4},
       {t:T('오늘은 끝까지 같이 있어준다','Stay together until the end today','今日は最後まで一緒にいる'),fx:{f:1},bond:3}],
 res:[T('{name}: “오해 풀리니까 좋다. 우리 이러지 말자.”','{name}: “Glad we cleared that up. Let’s not do this again.”','{name}「誤解が解けてよかった。もうこういうのやめよう。」'),
      T('{name}: “서운했던 만큼, 지금은 더 가까워진 기분이야.”','{name}: “As hurt as I was, now I feel closer.”','{name}「寂しかった分、今はもっと近くなった気がする。」')]},
{id:'cheer',place:'gym',
 intro:[T('나 내일 중요한 날이야. 긴장돼서 잠이 안 올 것 같아.','Tomorrow’s a big day for me. I’m so nervous I won’t sleep.','明日大事な日なんだ。緊張して眠れなさそう。'),
        T('응원 한마디 해줄 수 있어?','Can you cheer me on?','応援の一言くれる？')],
 ans:[{t:T('“넌 해낼 거야. 내가 봐왔잖아.”','“You’ll nail it. I’ve seen you.”','「君ならできる。見てきたから。」'),fx:{c:2},bond:4},
      {t:T('“긴장 풀리게 산책 가자. 내가 살게.”','“Walk to unwind. My treat.”','「緊張ほぐしに散歩しよう。おごるよ。」'),fx:{f:2},gold:-10,bond:3},
      {t:T('“내일 끝나고 제일 먼저 나한테 전화해.”','“Tomorrow, call me first when it’s done.”','「明日終わったら一番に私に電話して。」'),cond:['i',5],fx:{i:2},bond:6}],
 ev:[T('{name}의 손이 긴장으로 떨린다. 내일이 코앞이다.','{name}’s hands tremble with nerves. Tomorrow is right here.','{name}の手が緊張で震える。明日が目の前だ。'),
     T('{name}이(가) 잠이 안 온다며 한숨 쉰다. 어깨가 굳어 있다.','{name} sighs that sleep won’t come. Shoulders stiff.','{name}が眠れないとため息をつく。肩が固まっている。'),
     T('{name}이(가) 불안한 얼굴로 묻는다. “나, 잘할 수 있을까?”','{name} asks anxiously. “Can I really do this?”','{name}が不安な顔で聞く。「私、できるかな？」')],
 resp:[{t:T('주먹을 맞대며 파이팅을 외친다','Fist-bump and shout fighting','拳を合わせてファイティンと叫ぶ'),fx:{f:1},bond:3},
       {t:T('작은 부적을 건넨다','Hand over a small charm','小さなお守りを渡す'),fx:{h:1},bond:4,gold:-5}],
 res:[T('{name}: “네 응원 덕에 용기가 나. 고마워.”','{name}: “Your cheer gives me courage. Thanks.”','{name}「君の応援で勇気が出る。ありがとう。」'),
      T('{name}: “내일 좋은 소식으로 전화할게.”','{name}: “I’ll call tomorrow with good news.”','{name}「明日良い知らせで電話するね。」')]}
];
const FORESHADOW=[
 T('학교 이름이 기억과 조금 다르다. 낯선 번호로 문자가 왔다. “잘 도착했어?”','The school name is slightly different from memory. A text from an unknown number: “Did you arrive well?”','学校の名前が記憶と少し違う。知らない番号からメッセージ。「無事に着いた？」'),
 T('미아가 이유 없이 눈물을 흘렸다. 익숙한 멜로디가 어디선가 들린다.','Mia teared up for no reason. A familiar melody drifts from somewhere.','ミアが理由もなく涙を流した。懐かしいメロディがどこかから聞こえる。'),
 T('루나가 물었다. “지구인은 왜 서로를 돕지?” 대답이 바로 나오지 않았다.','Luna asked, “Why do Earthlings help each other?” No answer came right away.','ルナが聞いた。「地球人はなぜ助け合うの？」答えがすぐ出なかった。'),
 T('폐쇄된 연구실 앞을 지나갔다. 레이첼이 그 문을 오래 바라봤다.','I passed a sealed lab. Rachel stared at that door for a long time.','閉鎖された研究室の前を通った。レイチェルがそのドアを長く見つめた。'),
 T('오리온이 냉소적으로 웃었다. 그날 밤, 천사의 목소리가 한 번 들렸다.','Orion smiled cynically. That night, the angel’s voice came once.','オリオンが冷笑した。その夜、天使の声が一度聞こえた。'),
 T('가족 종교 이야기가 짧게 오갔다. 사진 가장자리에 낯선 손이 찍혀 있었다.','A brief talk about family faith. An unfamiliar hand at the photo’s edge.','家族の宗教の話が短く交わされた。写真の端に知らない手が写っていた。'),
 T('마지막 밤이 다가온다. 천사가 말했다. “이번에는…”','The final night approaches. The angel said, “This time…”','最後の夜が近づく。天使が言った。「今度は…」')];

function sceneMax(){return 3+(G.cheerSceneYear===G.year?1:0);}
function sceneDots(){const max=sceneMax(),done=Math.min(G.sceneN||0,max);let s='';for(let i=0;i<max;i++)s+=i<done?'○':'●';return s;}
function migrateSave(){/* 군대·스케줄 시절 저장 정리: 연차·스탯·호감도·아이템은 유지 */
 if(G.mil||G.milY||G.discharged){delete G.mil;delete G.milY;delete G.discharged;}
 G.plan=[];
 if(G.sceneN==null)G.sceneN=G.month?Math.min(2,Math.floor(((G.month||1)-1)/4)):0;
 G.frameSeen=G.frameSeen||{};G.foreshadowDone=G.foreshadowDone||{};}
function pickSceneChar(){
 const pool=datePool().filter(availableContact);if(!pool.length)return null;
 const wear=String(G.roomWear||'').match(/costume_(?:basic|premium|santa)_(\w+)$/);
 if(wear){const owner=pool.find(c=>c.k===wear[1]);if(owner&&Math.random()<0.6)return owner;}
 const starter=pool.find(c=>OT_KEYS.includes(c.k));
 if(G.year===0&&(G.sceneN||0)===0&&starter)return starter;
 const scored=pool.map(c=>{let w=1;
  const meets=G.meets[c.k]||0,bond=G.bonds[c.k]||0;
  if(!meets&&c.cond(G.stats))w+=(G.year<4?4:1.5); /* 새 인연 등장, 후반엔 집중 */
  if(!meets&&!c.cond(G.stats))w+=0.3;          /* 조건 미달은 드물게 */
  if(meets&&meets<3)w+=2;                      /* 데이트까지 이어가기 */
  if(bond>=15)w+=4;if(meets>=3)w+=3;           /* 집중 중인 인연 */
  if(c.k===G.lastChar)w*=0.25;                 /* 연속 등장 쿨다운 */
  return {c,w};});
 let tot=scored.reduce((a,x)=>a+x.w,0),r=Math.random()*tot;
 for(const x of scored){r-=x.w;if(r<=0)return x.c;}
 return scored[scored.length-1].c;}
function pickFrame(c){
 G.frameSeen=G.frameSeen||{};
 const fresh=SCENE_FRAMES.filter(f=>G.frameSeen[f.id]!==G.year);
 const src=fresh.length?fresh:SCENE_FRAMES;
 const place=src.filter(f=>f.place===c.place);
 const list=(place.length&&Math.random()<0.5)?place:src;
 return list[Math.floor(Math.random()*list.length)];}
function fxHint(o,c){const p=[];
 if(o.fx)for(const k in o.fx)if(o.fx[k])p.push(STATN[k]+' '+(o.fx[k]>0?'↑':'↓'));
 if(o.gold)p.push((o.gold>0?'+':'')+o.gold+T('만원','k won','万ウォン'));
 if(o.bond)p.push(c.n+' '+T('호감도','affection','好感度')+' ↑');
 return p.join(' · ');}
function applySceneFx(o,c){const bars=[];
 if(o.fx)for(const k in o.fx){const v0=G.stats[k]||0;G.stats[k]=Math.max(0,v0+o.fx[k]);bars.push({label:STATN[k],before:v0,after:G.stats[k],max:10});}
 if(o.gold){const g0=G.gold||0;G.gold=Math.max(0,g0+o.gold);}
 if(o.bond){const b0=G.bonds[c.k]||0;bondUp(c,o.bond);bars.push({label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true});}
 renderGauges();renderRight();return bars;}
function sceneSay(c,lines){const story=document.getElementById('encStory');story.textContent='';
 lines.forEach(l=>{const p=document.createElement('p');p.textContent=evFill(l,c);story.appendChild(p);});}
function sceneBtn(box,label,hint,fn,opts){const b=document.createElement('button');b.className='btn'+((opts&&opts.main)?' main':'');
 b.innerHTML='';const s=document.createElement('span');s.textContent=label;b.appendChild(s);
 if(hint){const sm=document.createElement('small');sm.textContent=hint;b.appendChild(sm);}
 if(opts&&opts.disabled)b.disabled=true;
 b.onclick=()=>{if(b.disabled)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);fn();};
 box.appendChild(b);return b;}
function startScene(){
 migrateSave();
 if((G.sceneN||0)>=sceneMax()){yearEndScene();return;}
 G.month=(G.sceneN||0)*4+1;updMonth();
 const c=pickSceneChar();if(!c){yearEndScene();return;}
 const frame=pickFrame(c);
 G.frameSeen[frame.id]=G.year;G.lastChar=c.k;
 saveProgress(true);
 const begin=()=>renderScene(c,frame);
 if(!G.foreshadowDone[G.year]){G.foreshadowDone[G.year]=1;showForeshadow(begin);}
 else begin();}
function showForeshadow(done){
 show('s2');eventBackdrop('dream');
 document.getElementById('encBadge').textContent=T('🌙 이상한 기시감','🌙 A Strange Déjà Vu','🌙 変な既視感');
 const story=document.getElementById('encStory');story.textContent='';
 const p=document.createElement('p');p.style.cssText='font-style:italic;color:#5A4A7A';
 p.textContent=FORESHADOW[Math.min(G.year,6)];story.appendChild(p);
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('…계속','…Continue','…続ける'),'',done,{main:true});}
function renderScene(c,frame){
 show('s2');showVN(c);eventBackdrop(LOCATION_ART[frame.place]||'campus',true);
 const n=(G.meets[c.k]||0)+1;
 document.getElementById('encBadge').textContent=(G.year+1)+T('년차 · 이야기 ',' · Story ','年目 · 物語 ')+((G.sceneN||0)+1)+'/'+sceneMax()+' · '+c.n+(n===1?T(' 첫 만남',' first meeting',' 初対面'):T(' 재회 ',' reunion ',' 再会 ')+n+T('번째','','回目'));
 const box=document.getElementById('encChoices');box.innerHTML='';
 const costumeLine=(()=>{const m=String(G.roomWear||'').match(/costume_(?:basic|premium|santa)_(\w+)$/);
  return (m&&m[1]===c.k)?c.n+': '+T('“그 옷… 나랑 어울리려고 입은 거야?”','“That outfit… did you wear it for me?”','「その服…私に合わせて着たの？」'):null;})();
 sceneSay(c,[c.n+': '+frame.intro[0],frame.intro[1]].concat(costumeLine?[costumeLine]:[]));
 const head=document.createElement('p');head.className='scene-q';
 head.textContent=T('어떻게 답할까?','How do you reply?','どう答える？');box.appendChild(head);
 /* 선택지는 두 개만: 스탯 조건 답은 조건을 채웠을 때 한 자리로 교체 */
 const condIdx=frame.ans.findIndex(a=>a.cond);
 const condOk=condIdx>=0&&(G.stats[frame.ans[condIdx].cond[0]]||0)>=frame.ans[condIdx].cond[1];
 const normalIdx=[0,1].filter(x=>x!==condIdx);
 const pickIdx=condOk?[normalIdx[(G.year+(G.sceneN||0))%normalIdx.length],condIdx]:normalIdx;
 const react=(SCENE_REACT[frame.id]||{ans:[],resp:[]});
 pickIdx.forEach(ai=>{
  const a=frame.ans[ai];
  sceneBtn(box,evFill(a.t,c),'',()=>{
   const bars1=applySceneFx(a,c);
   reactStep(c,react.ans[ai]||T('“고마워.”','“Thanks.”','「ありがとう。」'),()=>{
    storyWithBars([evFill(frame.ev[ai],c)],bars1);
    box.innerHTML='';
    const head2=document.createElement('p');head2.className='scene-q';
    head2.textContent=T('어떻게 할까?','What will you do?','どうする？');box.appendChild(head2);
    frame.resp.slice(0,2).forEach((r,ri)=>{
     sceneBtn(box,evFill(r.t,c),'',()=>{
      const bars2=applySceneFx(r,c);
      recordMeet(c);
      reactStep(c,react.resp[ri]||T('“오늘 고마웠어.”','“Thanks for today.”','「今日ありがとう。」'),()=>{
       storyWithBars([evFill(frame.res[ri],c)],bars2);
       box.innerHTML='';
       G.sceneN=(G.sceneN||0)+1;G.lastChoice=frame.id;saveProgress(true);
       const last=G.sceneN>=sceneMax();
       const nextBtn=()=>sceneBtn(box,last?T('연말로 →','To year-end →','年末へ →'):T('다음 이야기 →','Next story →','次の物語へ →'),'',()=>afterScene(),{main:true});
       if((G.meets[c.k]||0)>=3){
        sceneBtn(box,T('💝 데이트 신청해보기','💝 Ask for a date','💝 デートに誘う'),'',()=>{
         G.afterEnc=()=>afterScene();encounter(c,T('이야기가 끝나고도 발걸음이 떨어지지 않는다.','Even after the story ends, your feet won’t move.','話が終わっても足が離れない。'),LOCATION_ART[frame.place]||'campus');});
        nextBtn();
       }else if((G.bonds[c.k]||0)>=5){
        addGiftOptions(c,box);
        nextBtn();
       }else nextBtn();
      });
     });});
   });
  });});}
function afterScene(){
 maybeSecretEvent(()=>maybeSceneEvent(()=>{
  if((G.sceneN||0)>=sceneMax())yearEndScene();else yearScreen();}));}
function maybeSceneEvent(done){
 if(G.evY!==G.year){G.evY=G.year;G.evN=0;}
 G.evSeen=G.evSeen||{};
 if(G.evN>=1||Math.random()>=0.4){done();return;}
 const top=evTopChar();
 const pool=EV_CARDS.filter(ev=>!G.evSeen[ev.id]
  &&G.year>=ev.years[0]&&G.year<=ev.years[1]
  &&(!ev.need||(G.flags&&G.flags[ev.need]))
  &&(!ev.met||top));
 if(!pool.length){done();return;}
 const ev=pool[Math.floor(Math.random()*pool.length)];
 G.evSeen[ev.id]=true;G.evN++;
 showEventCard(ev,'campus',done);}
function yearEndScene(){ /* 연말 장면: 쉴 곳 두 곳 중 하나를 고르면 한 해가 닫힌다 */
 if(G.restPending)return;G.restPending=true;
 show('s2');eventBackdrop('home');
 document.getElementById('encBadge').textContent=T('🌙 연말 · 한 해의 끝','🌙 Year-End','🌙 年末・一年の終わり');
 const story=document.getElementById('encStory');story.textContent='';
 const p=document.createElement('p');
 p.textContent=T('한 해가 저문다. 마지막 밤, 어디에서 쉴까?','The year draws to a close. Where will you rest on its last night?','一年が暮れる。最後の夜、どこで休む？');
 story.appendChild(p);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const opts=[
  ['home',T('🏠 집에서 쉬기','🏠 Rest at home','🏠 家で休む'),0,{f:1}],
  ['hotel',T('🏨 호텔에서 쉬기','🏨 Rest at a hotel','🏨 ホテルで休む'),30,{e:1,f:1}]];
 opts.forEach(([key,name,cost,fx])=>{
  sceneBtn(box,name,'',()=>{
   G.restPending=false;G.restCompletedYear=G.year;
   const bars=[];const g0=G.gold;G.gold=Math.max(0,g0-cost);
   for(const k in fx){const v0=G.stats[k]||0;G.stats[k]=v0+fx[k];bars.push({label:STATN[k],before:v0,after:G.stats[k],max:10});}
   renderGauges();renderRight();
   const proceed=()=>{
    if(key==='hotel'&&(G.stats.e||0)>=7&&Math.random()<0.5){
     const c=datePool().find(x=>x.place==='cafe'&&availableContact(x)&&x.cond(G.stats));
     if(c){G.afterEnc=()=>endYearCheck(false);encounter(c,__L('커피를 마시며 쉬는데, 옆자리에서 반가운 목소리가 들렸다.'));return;}}
    endYearCheck(false);};
   storyWithBars([key==='home'
    ?T('집에서 푹 쉬었다. 한 해의 피로가 풀린다.','Rested well at home. The year’s fatigue melts away.','家でゆっくり休んだ。一年の疲れが解ける。')
    :T('호텔에서 푹 쉬었다. 내일의 내가 달라 보인다.','Rested well at the hotel. Tomorrow’s me looks different.','ホテルでゆっくり休んだ。明日の自分が違って見える。')],bars);
   box.innerHTML='';
   sceneBtn(box,T('다음 해로 →','To next year →','来年へ →'),'',proceed,{main:true});
  },{disabled:G.gold<cost});});}
