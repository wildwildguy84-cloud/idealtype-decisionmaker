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
 const P={'이가':['이','가'],'은는':['은','는'],'을를':['을','를'],'과와':['과','와'],'으로':[batchim===8?'로':'으로','로'],'아야':['아','야'],'이었다':['이었다','였다'],'이랑':['이랑','랑']};
 const t=P[pair];return t?(batchim?t[0]:t[1]):'';}
/* 이름 색 구분: 대사 속 캐릭터 이름만 .nm으로 감싸 조사와 시각적으로 분리 */
function nameHtml(txt){let out=String(txt==null?'':txt).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 try{const names=[...new Set([...(CHARS.F||[]),...(CHARS.M||[])].map(c=>c.n).filter(Boolean))].sort((a,b)=>b.length-a.length);
  for(const n of names){const esc=n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
   const re=/^[A-Za-z]+$/.test(n)?new RegExp('\\b'+esc+'\\b','g'):new RegExp(esc,'g');
   out=out.replace(re,'<span class="nm">'+n+'</span>');}}catch(e){}
 return out;}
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
let _restoreWaiting=false;
function restoreProgress(){const s=loadProgress();if(!s)return false;if(s.G&&s.G.g&&window.__stageLoad&&window.__stageReady&&!window.__stageReady(s.G.g)){if(_restoreWaiting)return false;_restoreWaiting=true;const _cb=document.getElementById('continueBtn');if(_cb){_cb.disabled=true;const _t=_cb.querySelector('.continue-txt');if(_t)_t.firstChild.textContent=secretTxt('불러오는 중…','Loading…','読み込み中…');}window.__stageLoad(s.G.g).then(function(){_restoreWaiting=false;restoreProgress();});return false;}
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
function beginDream914(){if(G.dreamStarted)return;const v=document.getElementById('openingVideo');if(v&&v.pause)v.pause();clearProgress();_progressCleared=false;G.g=null;G.dreamStarted=true;G.dreamStep=0;saveProgress(true);playBGM('morning');renderDream();}
/* 성별 선택은 오프닝이 아니라 천사의 첫 질문(1/4), 대사 없이 이미지 카드로 (2026-12-24) */
function chooseGender914(g){if(!G.dreamStarted||G.g||(g!=='M'&&g!=='F'))return;setGender(g);if(window.__stageLoad)window.__stageLoad(g);renderDream();}
function dreamProgressSet(n){const el=document.getElementById('dreamProgress');if(!el)return;[...el.children].forEach((d,i)=>d.classList.toggle('on',i<n));}
function renderDream(){const story=document.getElementById('dreamStory'),box=document.getElementById('dreamChoices');box.innerHTML='';
 const state=G, opening=document.getElementById('opening914'),scene=document.getElementById('dreamQuestionScene');setLandBg('opening914','dream');
 opening.hidden=!!state.dreamStarted;scene.hidden=!state.dreamStarted;
 const guide=document.querySelector('#s0 .guide');if(guide)guide.hidden=!!state.dreamStarted;
 if(!state.dreamStarted){const video=document.getElementById('openingVideo');if(video){video.muted=true;if(video.play){const playback=video.play();if(playback?.catch)playback.catch(()=>{});}}return;}
 const i=state.dreamStep;
 const gw=document.getElementById('genderWrap'),dd=document.getElementById('dreamDialog');
 if(!state.g){scene.classList.add('gender-mode');if(gw)gw.hidden=false;if(dd)dd.hidden=true;dreamProgressSet(1);return;}
 scene.classList.remove('gender-mode');if(gw)gw.hidden=true;if(dd)dd.hidden=false;
 if(!state.firstSceneDone&&i===0){renderFirstScene();return;}
 if(i<DREAM_QUESTIONS.length){dreamProgressSet(i+2);const [q,opts]=DREAM_QUESTIONS[i];story.innerHTML=nameHtml((state.firstSceneDone&&i===0?secretTxt('머릿속에서 천사 목소리가 들린다. “자, 이제 네가 어떤 사람인지 알려줘.” ','An angel’s voice rings in your head. “Now, tell me who you are.” ','頭の中で天使の声がする。「さあ、君がどんな人か教えて。」'):'')+secretTxt('천사의 질문 ','Angel’s Question ','天使の質問 ')+(i+2)+'/4 · “'+q+'”');for(const [k,label,pts] of opts)dreamButton(label,()=>{if(G!==state||state.dreamStep!==i)return;const v0=state.stats[k]||0;state.stats[k]=v0+pts;state._lastGain=deltaTxt(STATN[k],v0,state.stats[k]);state.left-=pts;state.dreamStep++;saveProgress(true);renderDream();});return;}
 /* 질문 끝: 눈뜨기 버튼 없이 바로 학교에서 깨어난다 (옛 5문항 저장도 여기서 합류) */
 state.left=0;start();
 function dreamButton(label,fn){const b=document.createElement('button');b.type='button';b.className='btn main';b.textContent=label;b.onclick=()=>{if(b.disabled||G!==state)return;b.disabled=true;fn();};box.appendChild(b);}}
let _stageWaiting=false;
function start(){if(!G.g||G.dreamStep!==DREAM_QUESTIONS.length||G.left!==0||G.dreamAwake)return;if(window.__stageLoad&&window.__stageReady&&!window.__stageReady(G.g)){if(_stageWaiting)return;_stageWaiting=true;const _st=document.getElementById('dreamStory'),_bx=document.getElementById('dreamChoices');if(_st)_st.textContent=secretTxt('천사가 인연들의 모습을 불러오는 중…','The angel is calling your fated ones…','天使が縁の姿を呼び出しています…');if(_bx)_bx.innerHTML='';window.__stageLoad(G.g).then(function(){_stageWaiting=false;start();});return;}G.dreamAwake=true;applyPersistToG();applyPersistFx();saveProgress(true);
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
function show(id){if(id==='s2'){eventBackdrop(null);document.querySelectorAll('#s2 .lf-media-art').forEach(e=>e.remove());}const b={s3:'graduation',s4:'ending',s5:'ending',s6:'ending',s7:'shop'}[id];if(b)setLandBg(id,b);document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));const el=document.getElementById(id);if(el){el.classList.remove('hidden');el.classList.add('on');}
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
function styleKey(id){return (G.g==='M'?'hero_style_':'heroine_style_')+id;}
function styleArt(id){const cuts=window.__STYLE_CUTS||{};return cuts[(G.g==='M'?'hero_':'heroine_')+id]||null;}
function roomOutfits(){const prefix=G.g==='M'?'hero_':'heroine_';const base=Object.keys(ROOM_ART).filter(key=>key.startsWith(prefix));const owned=ITEMS.filter(it=>G.items&&G.items[it.id]&&styleArt(it.id)).map(it=>styleKey(it.id));return base.concat(owned);}
function roomArtOf(key){const m=key.match(/^(heroine|hero)_style_(.+)$/);if(m){const cuts=window.__STYLE_CUTS||{};return cuts[m[1]+'_'+m[2]]||ROOM_ART[(G.g==='M'?'hero_default':'heroine_default')];}return ROOM_ART[key]||ROOM_ART[(G.g==='M'?'hero_default':'heroine_default')];}
function roomLabelOf(key){if(ROOM_LABEL[key])return ROOM_LABEL[key];const id=key.replace(/^(heroine|hero)_style_/, '');const it=ITEMS.find(x=>x.id===id);return it?it.n:key;}
function swapImg(img,url){if(!img||!url)return;if(img.getAttribute('src')===url){img.style.opacity='1';return;}
 img.style.opacity='0';img.onload=()=>{if(img.getAttribute('src')===url)img.style.opacity='1';};
 img.onerror=()=>{img.style.opacity='1';};img.src=url;
 if(img.complete&&img.naturalWidth)img.style.opacity='1';}
function __trimCheck(img){if(!img)return;const m=(img.getAttribute('src')||'').match(/(hero_suit|heroine_dress|chloe|soeun|luna)\.webp/);img.className=img.className.replace(/\btrim-\w+/g,'').trim();if(m&&img.naturalWidth===512&&img.naturalHeight===512)img.classList.add('trim-'+({hero_suit:'suit',heroine_dress:'dress'}[m[1]]||m[1]));}
function renderRoomAvatar(){const keys=roomOutfits(),key=keys.includes(G.roomWear)?G.roomWear:keys.find(k=>k.endsWith('_default'));G.roomWear=key;const avatar=document.getElementById('roomAvatar');const stage=document.getElementById('roomHome');const art=roomArtOf(key);if(stage){stage.style.backgroundImage='none';stage.style.setProperty('--stage-img','url('+art+')');}avatar.addEventListener('load',()=>__trimCheck(avatar));swapImg(avatar,art);__trimCheck(avatar);document.getElementById('roomLook').textContent=roomLabelOf(key);if(window.__clearVisit)window.__clearVisit();}
function focusSchedule(){const panel=document.getElementById('schedulePanel');if(panel?.scrollIntoView)panel.scrollIntoView({block:'start',behavior:'smooth'});}
function openWardrobe(){if(document.getElementById('wardrobeSheet'))return;
 const d=document.createElement('dialog');d.id='wardrobeSheet';d.setAttribute('aria-label',__L('나의 옷장'));const app=document.getElementById('app');let fallback=false,prior;
 const close=()=>{if(fallback)app.inert=prior;if(d.close&&d.open)d.close();d.remove();};
 const head=document.createElement('h2');head.textContent=__L('나의 옷장');d.appendChild(head);
 const info=document.createElement('p');info.textContent=__L('기본 의상은 무료예요. 마음에 드는 옷을 골라 입어보세요.');d.appendChild(info);
 const grid=document.createElement('div');grid.className='wardrobe-grid';d.appendChild(grid);
 for(const key of roomOutfits()){const b=document.createElement('button');b.type='button';const img=document.createElement('img');img.addEventListener('load',()=>__trimCheck(img));img.src=roomArtOf(key);img.alt='';b.appendChild(img);const name=document.createElement('span');name.textContent=roomLabelOf(key)+(G.roomWear===key?__L(' · 착용 중'):'');b.appendChild(name);b.onclick=()=>{G.roomWear=key;syncPersistFromG();saveProgress(true);renderRoomAvatar();close();};grid.appendChild(b);}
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
 const _tc=(typeof targetChar==='function')?targetChar():null;
 story.innerHTML=nameHtml(matched.length
  ? '✔ '+T('인연 매치 클리어 · ','Match cleared · ','縁マッチ達成 · ')+matched.map(c=>c.n).join(', ')+' · '+T('이야기는 계속됩니다','the story goes on','物語は続く')
  : _tc?('🎯 '+_tc.n+T(' 공략 중 · 만남 ',' target · meetings ',' 攻略中 · 出会い ')+(G.meets[_tc.k]||0)+'/3 · '+T('호감도 ','affection ','好感度 ')+(G.bonds[_tc.k]||0)+'/55 · '+STATN[_tc.pref[0]]+' '+(G.stats[_tc.pref[0]]||0)+'/'+_tc.pref[1]+((typeof rumorLine==='function'&&rumorLine())?'\n'+rumorLine():''))
  : ((typeof rumorLine==='function'&&rumorLine())||YEARSTORY[y]||''))+(dramaState().rumor>0?'\n'+T('🗣️ 소문 게이지 ','🗣️ Rumor gauge ','🗣️ 噂ゲージ ')+dramaState().rumor+'/3':'');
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
 if(typeof mysteryState==='function'){const _m=mysteryState();
  document.getElementById('s1').classList.toggle('mystery-pending',!!(_m.pending&&!_m.solved));
  if(_m.pending&&!_m.solved){const mb=document.createElement('button');mb.className='btn main';mb.id='mysteryGuessBtn';
   mb.innerHTML=T('🕵️ 미스테리 연인 맞히기','🕵️ Guess the Mystery Lover','🕵️ ミステリー恋人を当てる')
    +'<small>'+T('모인 힌트 ','Clues ','手がかり ') +_m.hintN+'/3'+'</small>';
   mb.onclick=()=>{if(mb.disabled)return;mb.disabled=true;mysteryGuess();};
   box.appendChild(mb);}}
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
 document.getElementById('encBadge').innerHTML=nameHtml(__L('🪖 입영 통지서'));
 document.getElementById('encStory').innerHTML=nameHtml(__L('22살, 입영 통지서가 도착했다. 남자는 간다 — 어디로 갈까? (복무기간은 실제 기준)'));
 const box=document.getElementById('encChoices');box.innerHTML='';
 [['army',__L('🪖 육군 · 18개월')],['marine',__L('⚓ 해병대 · 18개월')],['navy',__L('🚢 해군 · 20개월')],['air',__L('✈️ 공군 · 21개월')]].forEach(([k,t])=>{
  const b=document.createElement('button');b.className='btn';b.textContent=t;
  b.onclick=()=>{G.mil=k;G.milY=0;TT.send({event_type:'answer',question_id:'mil',question_text:'enlist',choice_text:k});yearScreen();};
  box.appendChild(b);});}

function milYear(){G.milY++;milEvent(()=>milYearChoices());}
function milYearChoices(){
 const mil=MILS[G.mil];show('s2');eventBackdrop(G.mil);
 document.getElementById('encBadge').innerHTML=nameHtml('🪖 '+mil.n+__L(' 복무 ')+(G.milY===1?__L('1년차'):__L('2년차')));
 document.getElementById('encStory').innerHTML=nameHtml(G.milY===1?mil.y1:mil.y2);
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
 document.getElementById('encBadge').innerHTML=nameHtml('🏖️ '+mil.n+__L(' 휴가 ')+days+__L('일'));
 document.getElementById('encStory').innerHTML=nameHtml(G.milY===1?__L('일병 계급장을 달고 나온 휴가다. 세상이 반갑다. 어디로 갈까?'):__L('상병이 되어 나온 휴가다. 만기를 앞두고 오는 마지막 긴 휴가일 수도 있다. 어디로 갈까?'));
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
 document.getElementById('encBadge').innerHTML=nameHtml(__L('🌙 스케줄 완료 · 휴식 선택'));
 const story=document.getElementById('encStory');story.innerHTML=nameHtml(__L('쉴 곳을 하나 고르면 즉시 회복하고 다음으로 넘어가요. 휴식은 스케줄 칸을 쓰지 않아요.'));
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
function endYearCheck(recover=true){if(G.year===5&&G.restCompletedYear!==G.year){yearEndScene();return;}dramaYearEndMark();if(recover)G.hp=Math.min(hpMax(),G.hp+10+((G.stats.f||0)>0?G.stats.f+1:0));G.month=1;G.sceneN=0;updMonth();G.year++;if(G.year>=7)reveal();else yearEnd();/* v8.3: 7년 단축 */}/* v8.0: 연말 회복(+10+체력(>0)이면 체력+1 추가) + 연도 진행·인연 조우 복원 */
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
function writeHints(c){const story=document.getElementById('encStory');const hint=document.createElement('small');hint.style.display='block';hint.style.marginTop='4px';hint.textContent=__L('💡 장소 힌트: ')+(BASIC_OT[c.k]?secretTxt('이야기를 이어가다 보면 다시 만날 수 있어.','Keep the story going and you will meet again.','物語を続けていればまた会える。'):HINTS[c.k]?.hint||PLACEN[c.place]||secretTxt('다음 이야기에서 만날 수도 있어.','You may meet in the next story.','次の物語で会えるかもしれない。'));story.appendChild(hint);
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
 setTimeout(()=>{if(done)return;revealOnce();o.classList.add('open');},700);
 setTimeout(()=>{if(!done){done=true;o.remove();}},1700);
}
function orientation(step=0){
 if(step===0&&!G.wakeShown&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
  G.wakeShown=true;wakeBlackout(()=>orientationScene(step));return;}
 orientationScene(step);}

/* === 첫 장면 공들이기 (2026-12-23) ===
   눈떠보니 스무 살 존잘남/존예녀 + 지유/지호 반응 + 모르는 번호 문자(음모·복선).
   시작 탭 → 선택 탭 2번 안에 반응 대사+하트+바 보상에 닿고, 천사 질문 3개는 그 뒤로 미뤘다.
   옛 저장(질문 진행 중·이어하기)은 첫 장면을 건너뛰고 기존 흐름으로 합류한다. */
function firstSceneChar(){const key=G.g==='M'?'jiyu':'jiho';return [...CHARS.F,...CHARS.M].find(x=>x.k===key);}
function renderFirstScene(){
 const c=firstSceneChar();if(!c){G.firstSceneDone=true;renderDream();return;}
 const male=G.g==='M';
 const reveal=()=>{
  show('s2');document.getElementById('s2').classList.add('first-scene');showVN(c);eventBackdrop('campus',true);
  document.getElementById('encBadge').innerHTML=nameHtml(secretTxt('☀️ 눈떠보니 스무 살 · 첫날','☀️ Woke Up Twenty · Day One','☀️ 目覚めたら二十歳・初日'));
  const story=document.getElementById('encStory');story.textContent='';
  const lines=[
   male?secretTxt('…어? 거울 속 얼굴이 스무 살이다. 그것도 존잘남이잖아?','…Huh? Where am I? The mirror shows a twenty-year-old. And… a total heartthrob?','…え？ここはどこ。鏡の中は二十歳の顔。それも…超イケメンじゃん？')
       :secretTxt('…어? 거울 속 얼굴이 스무 살이다. 그것도 존예녀잖아?','…Huh? Where am I? The mirror shows a twenty-year-old. And… a stunning beauty?','…え？ここはどこ。鏡の中は二十歳の顔。それも…超美人じゃん？'),
   secretTxt('지나가는 사람들이 힐끔거린다. 그때, 누군가 다가온다.','People keep glancing over. Then someone walks up.','通りすがりの人たちがちらちら見ている。その時、誰かが近づいてくる。'),
   c.n+': '+(male?secretTxt('“저기… 너 오늘 왜 이렇게 잘생겼어? 나 지유야, 같은 신입생.”','“Hey… why are you so handsome today? I’m Jiyu, same freshman class.”','「あの…今日なんでそんなにイケメンなの？私はジユ、同じ新入生。」')
                 :secretTxt('“저기요… 오늘 왜 이렇게 예쁘세요? 나 지호예요, 같은 신입생.”','“Um… why are you so pretty today? I’m Jiho, same freshman class.”','「あの…今日なんでそんなに綺麗なんですか？僕はジホ、同じ新入生です。」')),
   secretTxt('📱 모르는 번호: “오늘 걔 만나지 마. 네 선택이 7년 뒤를 바꿔.”','📱 Unknown number: “Don’t meet them today. Your choice changes seven years from now.”','📱 知らない番号：「今日あの人に会うな。君の選択が7年後を変える。」')];
  lines.forEach(l=>{const p=document.createElement('p');p.innerHTML=nameHtml(l);story.appendChild(p);});
  const box=document.getElementById('encChoices');box.innerHTML='';
  const head=document.createElement('p');head.className='scene-q';
  head.textContent=secretTxt('어떻게 할까?','What will you do?','どうする？');box.appendChild(head);
  const pick=(choice)=>{
   G.firstSceneDone=true;G.firstChoice=choice;recordMeet(c);
   const bars=applySceneFx(choice==='delete'?{fx:{e:1},bond:5}:{fx:{i:1},bond:3},c);
   saveProgress(true);
   const react=choice==='delete'
    ?(male?secretTxt('“어, 방금 그 문자 뭐야? …아니, 신경 쓰지 마. 강의실은 저쪽이야, 같이 가자.”','“Huh, what was that text? …Never mind. The lecture hall is that way, let’s go.”','「え、今のメッセージ何？…ううん、気にしないで。講義室はあっち、一緒に行こう。」')
          :secretTxt('“어, 방금 그 문자 뭐예요? …아니에요, 신경 쓰지 마세요. 강의실은 저쪽이에요, 같이 가요.”','“Huh, what was that text? …Never mind. The lecture hall is that way, let’s go.”','「え、今のメッセージ何ですか？…いえ、気にしないでください。講義室はあっち、一緒に行きましょう。」'))
    :(male?secretTxt('📱 “잘 골랐어. 지켜볼게.” — 지유: “누구랑 문자해? 표정이 심각하네… 일단 같이 가자.”','📱 “Good choice. I’ll be watching.” — Jiyu: “Who are you texting? You look serious… let’s just go.”','📱「いい選択だ。見守るよ。」— ジユ「誰とメッセージしてるの？真剣な顔…とりあえず一緒に行こう。」')
          :secretTxt('📱 “잘 골랐어. 지켜볼게.” — 지호: “누구랑 문자하세요? 표정이 심각하시네요… 일단 같이 가요.”','📱 “Good choice. I’ll be watching.” — Jiho: “Who are you texting? You look serious… let’s just go.”','📱「いい選択だ。見守るよ。」— ジホ「誰とメッセージしてるんですか？真剣な顔ですね…とりあえず一緒に行きましょう。」'));
   reactStep(c,react,()=>{
    storyWithBars([male?secretTxt('심장이 쿵쾅거린다. 스무 살, 존잘남, 그리고 수상한 문자. 7년이 시작됐다.','Your heart pounds. Twenty, a heartthrob, and a suspicious text. The seven years have begun.','心臓がドキドキする。二十歳、イケメン、そして怪しいメッセージ。7年が始まった。'):secretTxt('심장이 쿵쾅거린다. 스무 살, 존예녀, 그리고 수상한 문자. 7년이 시작됐다.','Your heart pounds. Twenty, a stunning beauty, and a suspicious text. The seven years have begun.','心臓がドキドキする。二十歳、美人、そして怪しいメッセージ。7年が始まった。')],bars);
    box.innerHTML='';
    sceneBtn(box,secretTxt('다음 ▶','Next ▶','次へ ▶'),'',()=>{document.getElementById('s2').classList.remove('first-scene');show('s0');renderDream();},{main:true});
   });
  };
  sceneBtn(box,secretTxt('문자를 지운다','Delete the text','メッセージを消す'),'',()=>pick('delete'));
  sceneBtn(box,secretTxt('답장한다 — “누구세요?”','Reply — “Who is this?”','返信する —「誰ですか？」'),'',()=>pick('reply'));
 };
 if(!G.wakeShown&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
  G.wakeShown=true;wakeBlackout(reveal);}
 else reveal();
}
function orientationScene(step=0){const key=step===0?(G.g==='M'?'jiyu':'jiho'):null;if(!key){G.otDone=true;yearScreen();return;}const c=[...CHARS.F,...CHARS.M].find(x=>x.k===key);
 const romance=datePool().includes(c);show('s2');showVN(c);eventBackdrop('campus',true);
 /* 눈떠보니 학교: 천사 질문 직후 갑자기 스무 살 학교에 떨어진 장면.
    천사의 마지막 말(마지막 밤 복선)이 멀어지며 지유/지호가 말을 건다. */
 document.getElementById('encBadge').innerHTML=nameHtml(__L('☀️ 눈떠보니 학교 · 스무 살 첫날'));
 const story=document.getElementById('encStory');story.textContent='';
 const wake=document.createElement('p');wake.innerHTML=nameHtml(G.firstSceneDone?secretTxt('천사 목소리가 멀어진다. 정신을 차리니, 아까 그 학교 앞이다.','The angel’s voice fades. You come to — back in front of that school.','天使の声が遠ざかる。気づくと、さっきの学校の前だ。'):__L('…어? 여긴 어디지. 분명 어제까지는… 거울 속 얼굴이 스무 살이다. 학교? 진짜로 돌아온 거야?'));story.appendChild(wake);
 /* 복선 목소리는 암전 연출에서 이미 보여줬다 */
 const line=document.createElement('p');line.textContent=G.firstSceneDone?(G.g==='M'?secretTxt('지유: “아까 그 문자, 아직 신경 쓰여? 일단 OT 강의실부터 가자.”','Jiyu: “Still thinking about that text? Let’s head to the OT hall first.”','ジユ：「さっきのメッセージ、まだ気になる？まずOT講義室に行こう。」'):secretTxt('지호: “아까 그 문자, 아직 신경 쓰이세요? 일단 OT 강의실부터 가요.”','Jiho: “Still thinking about that text? Let’s head to the OT hall first.”','ジホ：「さっきのメッセージ、まだ気になりますか？まずOT講義室に行きましょう。」')):(romance?BASIC_OT[key]:(__L('안녕, 나는 ')+c.n+__L('야. 같은 과 동기네! 수업 시간에 또 보자.')));story.appendChild(line);
 const box=document.getElementById('encChoices');box.innerHTML='';const b=document.createElement('button');b.className='btn main';b.textContent=__L('따라가기 · 첫날 시작');
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;if(romance&&!G.firstSceneDone)recordMeet(c);orientation(step+1);};box.appendChild(b);}
function pickHintChar(){const pool=datePool().filter(availableContact);const starter=pool.find(c=>OT_KEYS.includes(c.k));if(starter&&!isUnlocked('edu'))return starter;const fresh=pool.filter(c=>!(G.meets[c.k]||0));const list=fresh.length?fresh:pool;return list[Math.floor(Math.random()*list.length)];}
function showYearFiveBriefing(){
 const run=G;if(run.briefingOpen)return;run.briefingOpen=true;show('s2');
 document.getElementById('encBadge').innerHTML=nameHtml(__L('📖 5년차 마무리 · 앞으로 2년'));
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
 document.getElementById('encBadge').innerHTML=nameHtml(__L('🌟 인연 조우'));
 const hv=HINTS[c.k]||{line:__L('"우리 또 마주치게 될까?"'),hint:secretTxt('다음 이야기에서 만날 수도 있어.','You may meet in the next story.','次の物語で会えるかもしれない。')};
 document.getElementById('encStory').innerHTML=nameHtml(reunionLine(c,G.meets[c.k]||1)||hv.line);writeHints(c);/* v7.7: 학생 사진 아래 대사+힌트 */
 const box=document.getElementById('encChoices');box.innerHTML='';
 const b=document.createElement('button');b.className='btn main';b.textContent=__L('…다음에 또 보자');
 b.onclick=()=>{if(b.disabled)return;b.disabled=true;if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};box.appendChild(b);}
function yearEnd(){
 if(G.g==='F'&&!G.fVacDone&&G.year>=3){G.fVacDone=true;const pool=datePool().filter(availableContact);const c=pool[Math.floor(Math.random()*pool.length)];/* v8.3: 여캐 풀 랜덤 — 남캐 키 오타 수정 */
  if(c){G.afterEnc=()=>yearEnd();encounter(c,__L('🎖️ 휴가 — 휴가지에서 우연히 마주쳤다. 여행의 설렘이 대화를 부드럽게 만든다.'));return;}}/* v7.6: 여캐도 3년차 연말에 휴가 이벤트 1회 */
 G.afterEnc=()=>yearScreen();hintEvent();}

function discharge(){if(G.discharged){yearScreen();return;}show('s2');eventBackdrop(G.mil||'enlist');if(window.__poglDischargeGift)__poglDischargeGift();
 document.getElementById('encBadge').innerHTML=nameHtml(__L('🎖️ 전역'));
 document.getElementById('encStory').innerHTML=nameHtml(__L('고생했다. 제대했다 — 다시 일상이 시작된다. 군대에서 쌓은 체력과 고집이 어디든 통할 거야. 어떻게 시작할까?'));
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
  const wearing=owned&&G.roomWear===styleKey(it.id);
  b.innerHTML='<span class="ico">'+it.art+'</span><b>'+it.n+'</b><em>'+it.cat+'</em><span class="price">'+(owned?__L('✅ 보유'):it.cost+__L('만원'))+'</span><small>'+(owned?(wearing?__L('착용 중'):secretTxt('눌러서 착용','Tap to wear','タップして着用')):fxTxt+__L(' 상승'))+'</small>';
  if(owned)b.onclick=()=>{G.roomWear=styleKey(it.id);syncPersistFromG();saveProgress(true);renderRoomAvatar();shop();};
  if(!owned)b.onclick=()=>{if(G.gold<it.cost){window.__poglAlert(__L('잔액이 부족합니다 (')+it.cost+__L('만원 필요).'));return;}
   const g0=G.gold;G.gold-=it.cost;G.items[it.id]=true;PERSIST.styleItems[it.id]=true;G.roomWear=styleKey(it.id);syncPersistFromG();savePersist();renderRoomAvatar();const fxTxt=[];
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


const GIFTS=[
 ['coffee',['☕ 원두커피','☕ Coffee Beans','☕ コーヒー豆'],15],
 ['book',['📚 책','📚 Book','📚 本'],20],
 ['plush',['🧸 인형','🧸 Plush Toy','🧸 ぬいぐるみ'],20],
 ['flowers',['💐 꽃다발','💐 Bouquet','💐 花束'],25],
 ['cake',['🍰 케이크','🍰 Cake','🍰 ケーキ'],30],
 ['candle',['🕯️ 향초','🕯️ Scented Candle','🕯️ アロマキャンドル'],35],
 ['tea',['🍵 티 세트','🍵 Tea Set','🍵 ティーセット'],40],
 ['perfume',['🌸 향수','🌸 Perfume','🌸 香水'],60],
 ['ticket',['🎟️ 공연 티켓','🎟️ Concert Ticket','🎟️ 公演チケット'],80]];
const GIFT_COST=30;
function giftName(key){const it=GIFTS.find(x=>x[0]===key);return it?secretTxt(it[1][0],it[1][1],it[1][2]):key;}
function giftCost(key){const it=GIFTS.find(x=>x[0]===key);return it?it[2]:GIFT_COST;}
// Order per character: favorite, liked, disliked (refused). Others are neutral.
const GIFT_TASTE={soeun:['book','candle','cake'],chloe:['ticket','flowers','book'],luna:['candle','flowers','cake'],rachel:['book','coffee','flowers'],mia:['coffee','cake','book'],hayoon:['tea','book','cake'],sera:['book','perfume','cake'],nana:['plush','flowers','book'],hadi:['ticket','cake','flowers'],jiyu:['coffee','book','flowers'],jiho:['coffee','cake','flowers'],derek:['ticket','cake','book'],orion:['perfume','flowers','cake'],adam:['book','candle','flowers'],gangsan:['book','tea','cake'],luca:['cake','coffee','book'],teo:['coffee','book','flowers'],maru:['cake','plush','book'],sion:['ticket','flowers','book'],kai:['book','candle','flowers']};
function giftValue(c,key){const i=(GIFT_TASTE[c.k]||[]).indexOf(key);return i===0?10:i===1?6:i===2?0:3;}
function addGiftOptions(c,box){
 const launch=document.createElement('button');launch.className='btn';box.appendChild(launch);
 const options=document.createElement('div');options.hidden=true;box.appendChild(options);
 const result=document.createElement('div');result.setAttribute('aria-live','polite');box.appendChild(result);
 let attempted=false;const run=G,enc=G.enc;
 const ready=()=>!attempted&&(G.bonds[c.k]||0)>=5;
 const update=()=>{launch.disabled=!ready();launch.textContent=attempted?secretTxt('이번 만남의 선물은 끝났어요','Gift done for this meeting','今回のプレゼントは終了'):ready()?secretTxt('🎁 선물 고르기','🎁 Choose a gift','🎁 プレゼントを選ぶ'):secretTxt('🔒 선물하기','🔒 Give a gift','🔒 プレゼントする');};
 const choices=[];
 options.style.cssText='max-height:46svh;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-right:2px';
 for(const [key] of GIFTS){const b=document.createElement('button');b.className='btn';b.textContent=giftName(key)+' · '+giftCost(key)+__L('만원');choices.push(b);options.appendChild(b);
  b.onclick=()=>{if(G!==run||G.enc!==enc||!ready()||options.hidden)return;if(G.gold<giftCost(key)){result.textContent=__L('잔액이 부족해요. (')+giftCost(key)+__L('만원 필요)');return;}
   attempted=true;const value=giftValue(c,key);
   if(value){const g0=G.gold,b0=G.bonds[c.k]||0;G.gold-=giftCost(key);bondUp(c,value);result.innerHTML='';const _p=document.createElement('p');_p.innerHTML=nameHtml(c.n+__josa(c.n,'이가')+__L(' ')+(value>=10?__L('정말 좋아해요!'):__L('기뻐하며 받았어요.')));result.appendChild(_p);showDeltaOverlay([{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true}]);}
   else result.textContent=c.n+__josa(c.n,'이가')+__L(' 정중히 거절했어요. · 호감도 변화 없음 · 금액 차감 없음');
   options.hidden=true;for(const opt of choices)opt.disabled=true;update();
   TT.send({event_type:'answer',question_id:'gift'+G.enc,question_text:'gift:'+c.k,choice_text:key+':'+value});};}
 launch.onclick=()=>{if(ready())options.hidden=!options.hidden;};update();
}
function encounter(c,flavor,sceneKey){show('s2');eventBackdrop(sceneKey||LOCATION_ART[c.place]||'campus');
 /* v8.2: 특급인연(외계인)은 게임 기능이 전부 열린 뒤 + 기본 스탯 5 이상 3개 필요 — 그 전엔 존재 자체가 힌트만 */
 if(!availableContact(c)){document.getElementById('encBadge').innerHTML=nameHtml(__L('🌠 스쳐 간 인연'));const _b=document.getElementById('encChoices');_b.innerHTML='';
  document.getElementById('encStory').innerHTML=__L('낯선 실루엣이 멀리 사라졌다. <small>특급 인연: 메뉴를 모두 열고 기본 스탯 3개를 각각 5 이상 키우면 만날 수 있어.</small>');
  const _bb=document.createElement('button');_bb.className='btn';_bb.textContent=__L('…눈이 마주치지 않았다');
  _bb.onclick=()=>{if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};_b.appendChild(_bb);return;}
 showVN(c);eventBackdrop(sceneKey||LOCATION_ART[c.place]||'campus',true);G.enc++;G.meets[c.k]=(G.meets[c.k]||0)+1;const n=G.meets[c.k];if(window.__costumeBonus)window.__costumeBonus(c);
 document.getElementById('encBadge').innerHTML=nameHtml('💕 '+(20+G.year)+__L('살, ')+c.n+__josa(c.n,'과와')+__L(' ')+(n===1?__L('첫 만남'):__L('재회 ')+n+__L('번째'))+' · '+n+'/3');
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
 document.getElementById('encStory').innerHTML=nameHtml((flavor||reunionLine(c,n)||met)+(n>=3?' — 「'+c.n+__josa(c.n,'과와')+__L('의 인연, 운명이 가까워졌다」'):__L(' (세 번째 만남부터 데이트 신청 · 현재 ')+n+__L('번째)')));writeHints(c);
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
  document.getElementById('encStory').innerHTML=nameHtml(c.n+': '+line);
  const box2=document.getElementById('encChoices');box2.innerHTML='';
  showDeltaOverlay(bars);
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
  if(dramaState().dateRejectY[c.k]===G.year){b3.disabled=true;b3.textContent=secretTxt('💝 올해는 데이트 신청을 거절당했다','💝 Date refused this year','💝 今年はデートを断られた');}
  b3.onclick=()=>{if(b3.disabled)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);G.hp=Math.max(0,G.hp-5);
   if((G.gold||0)<DATE_COST){/* 돈이 없어서 저렴한 데이트로 갈리는 장면: 벌칙이 아니라 이야기로 */
    const type=CHEAP_DATE_TYPE[c.k]||'cool';
    const gain=type==='understand'?12:type==='cool'?8:-3;
    const b0=G.bonds[c.k]||0;G.bonds[c.k]=Math.max(0,b0+gain);if(typeof showStamp==='function')showStamp(gain>=0?'up':'reject',bondDeltaTxt(c,b0,G.bonds[c.k]));
    TT.send({event_type:'answer',question_id:'date'+G.enc,question_text:'date:'+c.k,choice_text:'cheap-'+type});
    const mo=moneyOf(c);
    const _dj1=(typeof dateJealousy==='function')?dateJealousy(c):{bars:[],line:''};
    encReact((mo?mo.cheap:secretTxt('“산책도 좋아. 같이 걷자.”','“A walk is fine. Let’s go.”','「散歩もいいよ。一緒に歩こう。」'))+_dj1.line,
     [{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},
      {label:secretTxt('잔액(만원)','Balance (10k won)','残高(万ウォン)'),before:G.gold||0,after:G.gold||0,max:Math.max(100,G.gold||0)}].concat(_dj1.bars));
    return;}
   const g0=G.gold;G.gold=g0-DATE_COST;renderRight();
   if(Math.random()*100<dp){const b0=G.bonds[c.k]||0;bondUp(c,15);
    TT.send({event_type:'answer',question_id:'date'+G.enc,question_text:'date:'+c.k,choice_text:'success@'+dp+'%'});
    const _dj2=(typeof dateJealousy==='function')?dateJealousy(c):{bars:[],line:''};
    encReact(secretTxt('“좋아. 그럼 우리, 데이트하는 거다?”','“Okay. So we’re dating now?”','「いいよ。じゃあ私たち、デートだね？」')+_dj2.line,[{label:c.n+' '+__L('호감도'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},{label:secretTxt('잔액(만원)','Balance (10k won)','残高(万ウォン)'),before:g0,after:G.gold,max:Math.max(100,g0)}].concat(_dj2.bars));return;}
   TT.send({event_type:'answer',question_id:'date'+G.enc,question_text:'date:'+c.k,choice_text:'fail@'+dp+'%'});
   const proceed=()=>{if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};
   if(window.pogl&&pogl.inShell&&typeof poglDateFailed==='function'){poglDateFailed(c,dp,proceed);return;}
   dramaState().dateRejectY[c.k]=G.year;
   const fb0=G.bonds[c.k]||0;G.bonds[c.k]=Math.max(0,fb0-3);
   encReact(secretTxt('“…미안, 아직은 조금 어색해. 올해는 이 얘기, 여기까지 하자.”','“…Sorry, it still feels awkward. Let’s leave it here this year.”','「…ごめん、まだぎこちない。今年はこの話、ここまでにしよう。」'),
    [{label:c.n+' '+__L('호감도'),before:fb0,after:G.bonds[c.k]||0,max:100,bond:true},
     {label:secretTxt('잔액(만원)','Balance (10k won)','残高(万ウォン)'),before:g0,after:G.gold,max:Math.max(100,g0)}]);};
  box.appendChild(b3);
  mk2(__L('💗 조금 더 다가가 본다'),{c:1});
 }else{
  mk2(__L('💗 조금 더 다가가 본다'),{c:1});
  dramaAbstainBtn(box,c,()=>{
   const go=document.createElement('button');go.className='btn main';go.textContent=secretTxt('다음 ▶','Next ▶','次へ ▶');
   go.onclick=()=>{if(go.disabled)return;go.disabled=true;if(G.afterEnc){const f=G.afterEnc;G.afterEnc=null;f();}else endYearCheck();};
   box.innerHTML='';box.appendChild(go);});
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
 const lovers=(totalBond>=50)?list.filter(c=>stats[c.pref[0]]>=c.pref[1]&&(bonds[c.k]||0)>=55&&(G.meets[c.k]||0)>=3).slice(0,2):[];/* QC: 후보는 만남 3회·호감도 40 이상만 */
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

function final(c){if(G.year<7)return;
 if(typeof rivalAhead==='function'&&rivalAhead(c)){ /* 라이벌보다 호감을 못 쌓으면 최종 선택 불가 */
  const rv=rivalOf(c);show('s2');showVN(c);
  document.getElementById('encBadge').innerHTML=nameHtml(T('💔 최종 선택','💔 The Final Choice','💔 最後の選択'));
  const story=document.getElementById('encStory');
  story.innerHTML=nameHtml(c.n+': '+T('“미안해. …'+rv.n+__josa(rv.n,'이가')+' 먼저 내 마음에 닿았어.”\n'+rivalStatusTxt(c),
   '“I’m sorry. …'+rv.n+' reached my heart first.”\n'+rivalStatusTxt(c),
   '「ごめんね。…'+rv.n+'が先に私の心に届いたの。」\n'+rivalStatusTxt(c)));
  const box=document.getElementById('encChoices');box.innerHTML='';
  const others=(G.end&&G.end.lovers||[]).filter(x=>x.k!==c.k&&!rivalAhead(x));
  if(others.length)sceneBtn(box,T('다른 인연을 다시 본다','Look at the other bond','他の縁を見直す'),'',()=>{show('s4');},{main:true});
  sceneBtn(box,T('혼자서 7년을 마친다','Finish the 7 years alone','一人で7年を終える'),'',()=>{
   document.getElementById('failTxt').textContent=T('라이벌에게 마음을 빼앗긴 채 7년이 끝났다. 다음 생에는 더 먼저, 더 진심으로 다가가자.','The 7 years ended with a rival winning that heart. Next life, move sooner and mean it more.','ライバルに心を奪われたまま7年が終わった。次の人生ではもっと早く、本気で近づこう。');
   show('s6');playBGM('morning');});
  return;}/* v8.3: 엔딩 일러스트는 7년 완주 후에만 해금 — 데이트·만남 중 절대 미해금 */show('s5');const r=G.end;playBGM('ending');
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
 document.getElementById('fDesc').textContent=(r.jobDesc?__L('【직업 이야기】 ')+r.jobDesc+' ':'')+__L('\n【인연 이야기】 ')+(kind||'')+dramaEpilogueLine(c);}
/* === 목표 인연 공략 (2026-12-23) ===
   만난 인연에서 관심 인연을 지정하면 이야기·이벤트가 그 사람 중심으로 이어지고,
   선호 스탯·선물·엔딩 조건 진행도를 보여준다. 지정 변경·해제 가능. */
function targetChar(){if(!G.target)return null;return datePool().find(c=>c.k===G.target)||null;}
function setTarget(k){G.target=(G.target===k)?null:k;saveProgress(true);showCollection();}
function targetProgressHtml(c){
 const meets=G.meets[c.k]||0,bond=G.bonds[c.k]||0,pv=G.stats[c.pref[0]]||0;
 const total=Object.keys(G.bonds||{}).reduce((a,k)=>a+(G.bonds[k]||0),0);
 const taste=(GIFT_TASTE[c.k]||[])[0];
 const bar=(v,m,col)=>'<span style="display:inline-block;vertical-align:middle;width:90px;height:8px;background:#EFE6D8;border-radius:99px;margin:0 6px"><i style="display:block;height:8px;width:'+Math.min(100,Math.round(v/m*100))+'%;background:'+col+';border-radius:99px"></i></span>';
 const chk=ok=>ok?'✅':'⬜';
 return '<div style="text-align:left;font-size:13.5px;line-height:1.9">'
  +'<b>🎯 '+c.n+T(' 공략 중',' — your target',' 攻略中')+'</b><br>'
  +chk(meets>=3)+' '+T('만남','Meetings','出会い')+' '+meets+'/3'+bar(meets,3,'#C9A25E')+'<br>'
  +chk(bond>=55)+' '+T('호감도','Affection','好感度')+' '+bond+'/55'+bar(bond,55,'#D4577A')+'<br>'
  +chk(pv>=c.pref[1])+' '+T('선호 스탯','Preferred stat','好みのステータス')+' '+STATN[c.pref[0]]+' '+pv+'/'+c.pref[1]+bar(pv,c.pref[1],'#7896E6')+'<br>'
  +chk(total>=50)+' '+T('전체 호감도 합','Total affection','好感度合計')+' '+total+'/50'+bar(total,50,'#78C8A0')+'<br>'
  +(typeof rivalStatusTxt==='function'?chk(!rivalAhead(c))+' '+nameHtml(rivalStatusTxt(c))+'<br>':'')
  +'🎁 '+T('좋아하는 선물: ','Favorite gift: ','好きなプレゼント：')+'<b>'+(taste?giftName(taste):'-')+'</b>'
  +'<br><small>'+T('이야기를 시작하면 이 사람이 자주 등장해요. 라이벌·병문안도 이 사람 중심으로 이어져요.','Stories will feature this person often. Rival and sick-visit events revolve around them too.','物語を始めるとこの人がよく登場します。ライバル・お見舞いもこの人中心です。')+'</small></div>';}
function showCollection(){/* v7.4: 이번 판 만난 인연 + 목표 인연 지정 */show('s2');
 document.getElementById('encBadge').innerHTML=nameHtml(__L('💕 이번에 만난 인연'));
 const pool=CHARS[G.g==='M'?'F':'M'];const met=pool.filter(c=>(G.meets[c.k]||0)>0);
 if(G.target&&!met.find(c=>c.k===G.target))G.target=null;
 document.getElementById('encStory').innerHTML=nameHtml(secretTxt('마음에 드는 사람에게 🎯를 눌러 목표 인연으로 지정하세요. 이야기와 이벤트가 그 사람 중심으로 이어져요. (총 '+met.length+'명)',
  'Tap 🎯 on someone you like to make them your target. Stories and events will revolve around them. ('+met.length+' met)',
  '気になる人に🎯を押して目標の縁に指定しましょう。物語とイベントがその人中心になります。（全'+met.length+'人）'));
 const box=document.getElementById('encChoices');box.innerHTML='';
 const tc=targetChar();
 if(tc){const panel=document.createElement('div');panel.className='btn';panel.style.cssText='display:block;cursor:default;border:2px solid #D4577A;background:#FFF3F7';
  panel.innerHTML=targetProgressHtml(tc);box.appendChild(panel);}
 met.sort((a,b)=>(b.k===G.target)-(a.k===G.target)||(G.bonds[b.k]||0)-(G.bonds[a.k]||0)).forEach(c=>{
  const wrap=document.createElement('div');wrap.style.cssText='display:flex;gap:8px;align-items:stretch;margin:7px 0';
  const b=document.createElement('button');b.className='btn';b.style.cssText='flex:1;display:block;text-align:left;margin:0';
  const bd=(G.bonds&&G.bonds[c.k])||0;
  const _rv=(typeof rivalryState==='function'&&rivalryState().of[c.k])?'<br><small style="color:'+(rivalAhead(c)?'#C0392B':'#7A6A9A')+';font-weight:700">'+nameHtml(rivalStatusTxt(c))+'</small>':'';
  b.innerHTML='<div style="display:flex;align-items:center;gap:8px">'+(ILLUST[c.k]?'<img src="'+ILLUST[c.k]+'" style="width:48px;height:48px;object-fit:cover;object-position:center top;border-radius:50%">':c.art)+'<div style="flex:1;text-align:left"><b>'+nameHtml(c.n)+(c.k===G.target?' 🎯':'')+'</b> <small>'+c.mbti+'</small><br><small>📍 '+(PLACEN[c.place]||(__L('장소 ')+(c.place||'?')))+__L(' · 만남 ')+((G.meets&&G.meets[c.k])||0)+__L('회</small><div style="height:8px;background:#EFE6D8;border-radius:99px;margin-top:4px"><i style="display:block;height:8px;width:')+Math.min(100,bd)+__L('%;background:#D4577A;border-radius:99px"></i></div><small style="color:#D4577A;font-weight:800">♥ 호감도 ')+bd+'</small>'+_rv+'</div></div>';
  b.onclick=()=>showProfile(c.k);wrap.appendChild(b);
  const tb=document.createElement('button');tb.className='btn'+(c.k===G.target?' main':'');
  tb.style.cssText='flex:0 0 86px;margin:0;padding:8px 2px;font-size:12.5px!important;line-height:1.35;box-sizing:border-box;overflow:hidden;word-break:keep-all';
  tb.innerHTML='<span style="display:block;font-size:22px;line-height:1.2">🎯</span><span style="display:block;font-size:12px;line-height:1.35">'+(c.k===G.target?secretTxt('공략 중<br>(해제)','Target<br>(clear)','攻略中<br>(解除)'):secretTxt('이 사람과<br>이어지고 싶다','I want<br>this person','この人と<br>結ばれたい'))+'</span>';
  tb.onclick=()=>setTarget(c.k);wrap.appendChild(tb);
  box.appendChild(wrap);});
 if(!met.length){const p=document.createElement('p');p.innerHTML=nameHtml(secretTxt('아직 만난 인연이 없어요. 이야기를 시작해 먼저 사람을 만나세요.','No one met yet. Begin the story to meet people first.','まだ誰にも会っていません。物語を始めてまず人に出会いましょう。'));box.appendChild(p);}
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
/* 하디 여자 버전 + 루나·소은·클로이 고해상도 학생 일러스트 교체 (2026-12-23) */
(function(){const o=window.__CHAR_OVERRIDES||{};if(o.hadi_student)STUDENT.hadi=o.hadi_student;if(o.hadi_illust)ILLUST.hadi=o.hadi_illust;Object.keys(STUDENT).forEach(k=>{if(o[k+'_student'])STUDENT[k]=o[k+'_student'];});})();
const PROFILE={adam:'assets/profile/adam.webp',chloe:'assets/profile/chloe.webp',derek:'assets/profile/derek.webp',gangsan:'assets/profile/gangsan.webp',hadi:'assets/profile/hadi.webp',hayoon:'assets/profile/hayoon.webp',jiho:'assets/profile/jiho.webp',jiyu:'assets/profile/jiyu.webp',kai:'assets/profile/kai.webp',luca:'assets/profile/luca.webp',luna:'assets/profile/luna.webp',maru:'assets/profile/maru.webp',mia:'assets/profile/mia.webp',nana:'assets/profile/nana.webp',orion:'assets/profile/orion.webp',rachel:'assets/profile/rachel.webp',sera:'assets/profile/sera.webp',sion:'assets/profile/sion.webp',soeun:'assets/profile/soeun.webp',teo:'assets/profile/teo.webp'};
const HOBBY={soeun:['✍️',__L('글쓰기')],chloe:['🥁',__L('합주·연극')],luna:['🔭',__L('별 관측')],rachel:['💻',__L('코딩')],mia:['☕',__L('라떼아트')],hayoon:['📜',__L('기록·사료 정리')],sera:['📈',__L('마케팅 스터디')],nana:['📸',__L('영상 제작')],hadi:['🔧',__L('정비·수리')],jiyu:['🌙',__L('새벽 상담')],
 jiho:['📒',__L('경영 스터디')],derek:['🎸',__L('밴드')],orion:['🪐',__L('별 수집')],adam:['⚙️',__L('로봇 설계')],gangsan:['🔭',__L('물리 토론')],luca:['🍝',__L('브런치 요리')],teo:['📊',__L('데이터 분석')],maru:['⚽',__L('축구')],sion:['🎤',__L('버스킹')],kai:['✉️',__L('새벽 독서')]};
(function(){const hero=document.getElementById('hero');if(!hero)return;
 ['kai','luna','nana','sion','derek'].forEach(k=>{const d=document.createElement('div');d.className='pc';
  d.innerHTML=STUDENT[k]?'<img src="'+STUDENT[k]+'" alt="">':'<div class="ph"><i>'+HOBBY[k][0]+'</i></div>';hero.appendChild(d);});})();
const SCENES=[['🌸','#3B3A78,#B85C6E'],['🎓','#1E2748,#5E4FA0'],['☀️','#2E3A6B,#C59B67'],['📚','#2D2A55,#8F7EC8'],['🌙','#1E2748,#6B5AA6'],['🍂','#4A2F3E,#C59B67'],['✨','#1E2748,#B85C6E'],['💼','#2E3A6B,#7A5C9E'],['🌠','#14183A,#5E4FA0'],['🎉','#3B3A78,#C9A25E']];
function setScene(y){const sc=document.getElementById('scene'),e=document.getElementById('sceneEmoji');if(!sc||!e)return;const t=SCENES[y%SCENES.length];e.textContent=t[0];sc.style.background='linear-gradient(135deg,'+t[1]+')';}
/* 이벤트 컷 얼굴 위치 (2026-12-23): 컷마다 얼굴 중심 높이가 달라
   object-position을 컷별로 잡는다. 얼굴이 대화창에 가리지 않는 것이 최우선. */
const EVENT_POS={adam_1:18,adam_2:14,chloe_1:13,chloe_2:2,derek_1:13,derek_2:13,
 gangsan_1:34,gangsan_2:34,hadi_1:18,hadi_2:16,hayoon_1:23,hayoon_2:11,
 jiho_1:13,jiho_2:13,jiyu_1:23,jiyu_2:18,kai_1:18,kai_2:21,luca_1:21,luca_2:19,
 luna_1:23,luna_2:40,maru_1:13,maru_2:13,mia_1:4,mia_2:11,nana_1:18,nana_2:16,
 orion_1:16,orion_2:21,rachel_1:30,rachel_2:23,sera_1:16,sera_2:18,
 sion_1:18,sion_2:16,soeun_1:29,soeun_2:29,teo_1:21,teo_2:19};
/* cover 크롭 얼굴 기준 object-position Y% (2026-12-23 밤).
   잘리면 다리 쪽만 잘리고 머리·얼굴은 프레임 안에 다 들어오게 한다.
   학생 일러스트: 명찰이 있는 컷은 명찰 아래 얼굴이 시작되므로 조금 내리고,
   정사각 컷(클로이·루나·소은)은 상단 그대로. 값은 폰 비율 캡처로 검수해 조정. */
const VN_FACE_POS={adam:0,chloe:0,derek:0,gangsan:0,hadi:0,hayoon:0,jiho:0,jiyu:0,
 kai:0,luca:0,luna:0,maru:0,mia:0,nana:0,orion:0,rachel:0,sera:0,sion:0,soeun:0,teo:0};
function showVN(c,useEvent){const v=document.getElementById('vn');if(!v)return;
 v.style.display='block';const evCut=useEvent&&(window.__EVENT_CUTS||{})[c.k+'_'+(((G.year||0)+(G.sceneN||0))%2+1)];const u=evCut||STUDENT[c.k];v.classList.toggle('vn-event',!!evCut);
 if(evCut){const fp=EVENT_POS[c.k+'_'+(((G.year||0)+(G.sceneN||0))%2+1)]??15;
  v.style.setProperty('--vn-event-pos',fp+'%');
  /* 얼굴 중심(fp%)이 프레임 위쪽 1/3에 오게 object-position으로 환산.
     세로 컷을 가로에 가까운 프레임에 cover하면 보이는 구간이 약 47%라
     시작점 = fp-15, object-position = 시작점/(100-47)*100. */
  v.style.setProperty('--vn-face-pos',Math.max(0,Math.min(65,Math.round((fp-20)/53*100)))+'%');}
 else v.style.setProperty('--vn-face-pos',(VN_FACE_POS[c.k]??8)+'%');
 const im=document.getElementById('vnImg');let n=v.querySelector('.noimg');
 v.classList.toggle('ph',!u);document.getElementById('vnTemp').style.display=(u&&STUDENT_TEMP.includes(c.k))?'block':'none';
 im.onerror=()=>{if(!evCut)delete STUDENT[c.k];showVN(c,false);};/* v6.3: 파일 누락 시 취미 카드로 폴백 */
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
/* 프로필 카드 앞/뒤 (2026-12-24): 이미지 카드 대신 게임 UI로 렌더.
   앞면 인물+명찰+한줄 대사, 뒷면 소개 풍부하게. KO/EN/JA 공통. */
const PROFILE_EXTRA={"soeun":[["따뜻함·섬세함·책벌레·다정함·차분함","Warm·Gentle·Bookish·Kind·Calm","温かい・繊細・本好き・優しい・穏やか"],["#책 #글쓰기 #독서모임 #편안함","#books #writing #bookclub #comfort","#本 #執筆 #読書会 #安らぎ"],["책 선물, 조용한 대화","Book gifts, quiet talks","本の贈り物、静かな会話"],["시끄러운 자리, 무례한 말","Noisy places, rude words","騒がしい場所、無礼な言葉"],["옆에 있으면 마음이 편안해지는 사람이 좋아요.","I like someone who makes my heart feel at ease.","そばにいると心が安らぐ人が好きです。"]],"chloe":[["밝음·솔직함·무대체질·웃음·에너지","Bright·Honest·Stage-born·Laughter·Energy","明るい・正直・舞台向き・笑顔・元気"],["#연극 #합주 #무대 #웃음","#theater #band #stage #laughter","#演劇 #合奏 #舞台 #笑顔"],["공연 티켓, 같이 웃기","Concert tickets, laughing together","公演チケット、一緒に笑うこと"],["지루한 침묵, 재미없는 사람","Boring silence, dull people","退屈な沈黙、つまらない人"],["함께 있으면 하루가 짧아지는 사람이 좋아!","I like someone who makes the day feel short!","一緒にいると一日が短く感じる人が好き！"]],"luna":[["몽환적·조용함·별사랑·순수함·눈빛","Dreamy·Quiet·Star-lover·Pure·Gaze","夢幻的・静か・星好き・純粋・まなざし"],["#별 #밤하늘 #우주 #유학","#stars #nightsky #space #exchange","#星 #夜空 #宇宙 #留学"],["밤 산책, 별 이야기","Night walks, star stories","夜の散歩、星の話"],["밝은 조명, 재촉하는 사람","Bright lights, people who rush me","明るい照明、急かす人"],["스펙보다 눈빛이 좋은 사람이 좋아요.","A kind gaze matters more than specs.","スペックよりまなざしの良い人が好きです。"]],"rachel":[["논리적·차분함·건조함·정확함·솔직함","Logical·Calm·Dry·Precise·Honest","論理的・穏やか・淡々・正確・正直"],["#코딩 #시스템 #확률 #안드로이드","#coding #systems #probability #android","#コーディング #システム #確率 #アンドロイド"],["책, 논리적인 대화","Books, logical conversation","本、論理的な会話"],["논리 없는 대화, 꽃다발","Illogical talk, bouquets","論理のない会話、花束"],["지적이고 차분한 사람이 내 이상형이야.","An intellectual, calm person is my type.","知的で穏やかな人が私の理想です。"]],"mia":[["차분함·섬세함·친절함·꼼꼼함·꾸준함","Calm·Delicate·Kind·Thorough·Steady","穏やか・繊細・親切・几帳面・着実"],["#커피 #로봇 #카페 #정교함 #라떼아트","#coffee #robot #cafe #precision #latteart","#コーヒー #ロボット #カフェ #精巧 #ラテアート"],["원두커피, 여유 있는 데이트","Coffee beans, unhurried dates","コーヒー豆、ゆったりしたデート"],["돈 없는 데이트, 급한 사람","Broke dates, hasty people","お金のないデート、せっかちな人"],["한 잔의 커피에 따뜻한 마음을 담는 바리스타 로봇!","A barista robot pouring warmth into every cup!","一杯のコーヒーに温かい心を込めるバリスタロボット！"]],"hayoon":[["단정함·기록광·차분함·성실함·존댓말","Neat·Archivist·Calm·Diligent·Polite","端正・記録好き・穏やか・誠実・敬語"],["#역사 #기록 #박물관 #연대기","#history #records #museum #chronicle","#歴史 #記録 #博物館 #年代記"],["티 세트, 오래된 이야기","Tea sets, old stories","ティーセット、古い話"],["기록을 지우는 일, 가벼운 약속","Erasing records, careless promises","記録を消すこと、軽い約束"],["시간을 견디는 것만큼 멋진 일은 없죠.","Nothing is finer than enduring through time.","時間を耐えることほど素敵なことはありません。"]],"sera":[["야심·경쟁심·성장·빠름·자신감","Ambitious·Competitive·Growth·Fast·Confident","野心・競争心・成長・速い・自信"],["#마케팅 #성장 #투자 #경영","#marketing #growth #investing #business","#マーケティング #成長 #投資 #経営"],["책, 같이 성장하기","Books, growing together","本、一緒に成長すること"],["제자리걸음, 돈 없는 데이트","Standing still, broke dates","足踏み、お金のないデート"],["같이 커서 성장할 사람이 좋아.","I like someone who will grow with me.","一緒に大きくなって成長する人が好き。"]],"nana":[["밝음·빛남·외로움·트렌디·애교","Bright·Shining·Lonely·Trendy·Sweet","明るい・輝く・寂しがり・トレンディ・甘え上手"],["#영상 #카메라 #콘텐츠 #트렌드","#video #camera #content #trend","#動画 #カメラ #コンテンツ #トレンド"],["인형, 빛나는 데이트","Plush toys, shining dates","ぬいぐるみ、輝くデート"],["무관심, 책 선물","Being ignored, book gifts","無関心、本の贈り物"],["일상의 재미를 콘텐츠로 만드는 트렌드 메이커!","A trend maker who turns daily fun into content!","日常の楽しさをコンテンツにするトレンドメーカー！"]],"hadi":[["솔직함·손재주·무뚝뚝함·든든함·짧은말","Honest·Handy·Blunt·Reliable·Few words","正直・器用・ぶっきらぼう・頼もしい・寡黙"],["#정비 #수리 #우주선 #페스티벌","#repair #fixing #spaceship #festival","#整備 #修理 #宇宙船 #フェスティバル"],["공연 티켓, 고장 난 물건","Concert tickets, broken things","公演チケット、壊れた物"],["꽃다발, 말만 많은 사람","Bouquets, all-talk people","花束、口だけの人"],["말보다 손이 먼저 가는 사람이 좋아. 부러지면 고쳐줄게.","I like people whose hands move before words. Break it and I'll fix it.","言葉より手が先に出る人が好き。壊れたら直してあげる。"]],"jiyu":[["다정함·밤샘·공감·조용함·상담러","Kind·Night-owl·Empathetic·Quiet·Listener","優しい・夜更かし・共感・静か・相談役"],["#심리 #새벽 #편의점 #상담","#psychology #dawn #store #counseling","#心理 #夜明け #コンビニ #相談"],["원두커피, 새벽 대화","Coffee beans, dawn talks","コーヒー豆、夜明けの会話"],["혼자 두는 것, 꽃다발","Being left alone, bouquets","一人にされること、花束"],["말 안 해도 알아채는 사람이 좋아.","I like someone who notices without words.","言わなくても気づく人が好き。"]],"jiho":[["세심함·성실함·챙김·차분함·존댓말","Attentive·Diligent·Caring·Calm·Polite","細やか・誠実・世話好き・穏やか・敬語"],["#경영 #캔커피 #편의점 #세심함","#business #cannedcoffee #store #care","#経営 #缶コーヒー #コンビニ #細やか"],["원두커피, 밥 같이 먹기","Coffee beans, sharing a meal","コーヒー豆、一緒にご飯"],["돈 없는 데이트, 꽃다발","Broke dates, bouquets","お金のないデート、花束"],["밥 같이 먹어주는 것만으로 큰 행운이야.","Just sharing a meal is great luck.","一緒にご飯を食べてくれるだけで大きな幸運です。"]],"derek":[["시원함·테토·웃음·밴드·활발함","Refreshing·Bold·Laughter·Band·Lively","爽やか・大胆・笑顔・バンド・活発"],["#체육 #밴드 #드럼 #땀","#sports #band #drums #sweat","#体育 #バンド #ドラム #汗"],["공연 티켓, 같이 놀기","Concert tickets, hanging out","公演チケット、一緒に遊ぶこと"],["책 선물, 답답한 자리","Book gifts, stuffy places","本の贈り物、息苦しい場所"],["나가주는 테토남! 같이 놀 사람 찾았어.","A bold guy who steps up! Looking for someone to hang with.","前に出る大胆な男！一緒に遊ぶ人を探してた。"]],"orion":[["냉소·소유욕·별사랑·자유·건조함","Cynical·Possessive·Star-lover·Free·Dry","冷笑・独占欲・星好き・自由・淡々"],["#별자리 #행성 #교환학생 #밤하늘","#constellations #planets #exchange #nightsky","#星座 #惑星 #交換留学 #夜空"],["향수, 별 수집","Perfume, collecting stars","香水、星集め"],["정해진 틀, 케이크","Fixed frames, cake","決まった枠、ケーキ"],["함께 있으면 시간이 멈추는 사람이 좋아.","I like someone who makes time stop.","一緒にいると時間が止まる人が好き。"]],"adam":[["완벽함·목표·계획·논리·성장","Perfect·Goal-driven·Planned·Logical·Growth","完璧・目標・計画・論理・成長"],["#로봇설계 #목표 #계획표 #AI","#robotdesign #goals #planner #AI","#ロボット設計 #目標 #計画表 #AI"],["책, 목표 세우기","Books, setting goals","本、目標を立てること"],["방향 없는 노력, 꽃다발","Directionless effort, bouquets","方向のない努力、花束"],["재능은 노력보다 방향이야.","Talent is about direction, not effort.","才能は努力より方向です。"]],"gangsan":[["질문광·호기심·우주·차분함·탐구","Questioner·Curious·Space·Calm·Explorer","質問好き・好奇心・宇宙・穏やか・探究"],["#물리 #우주 #질문 #토론","#physics #space #questions #debate","#物理 #宇宙 #質問 #討論"],["책, 우주 이야기","Books, space stories","本、宇宙の話"],["답을 강요하는 사람, 케이크","People forcing answers, cake","答えを強要する人、ケーキ"],["질문 많은 사람이 좋아. 답은 같이 찾으면 되니까.","I like curious people. We can find answers together.","質問の多い人が好き。答えは一緒に探せばいいから。"]],"luca":[["먹보·집착·브런치·밝음·요리","Foodie·Devoted·Brunch·Bright·Cooking","食いしん坊・一途・ブランチ・明るい・料理"],["#브런치 #요리 #카페 #먹방","#brunch #cooking #cafe #food","#ブランチ #料理 #カフェ #グルメ"],["케이크, 같이 먹기","Cake, eating together","ケーキ、一緒に食べること"],["돈 없는 데이트, 책 선물","Broke dates, book gifts","お金のないデート、本の贈り物"],["같이 먹으면 세상 다 먹는 거야!","Eating together means eating the whole world!","一緒に食べれば世界全部を食べるのと同じ！"]],"teo":[["효율·로직·건조함·정확함·설계","Efficient·Logic·Dry·Precise·Design","効率・ロジック・淡々・正確・設計"],["#데이터 #시스템 #로직 #효율","#data #systems #logic #efficiency","#データ #システム #ロジック #効率"],["원두커피, 효율적인 대화","Coffee beans, efficient talk","コーヒー豆、効率的な会話"],["비효율, 꽃다발","Inefficiency, bouquets","非効率、花束"],["효율적인 인연을 찾고 있어. 네 로직이 궁금하다.","I'm looking for an efficient bond. Your logic intrigues me.","効率的な縁を探している。君のロジックが気になる。"]],"maru":[["활발함·운동·강도·웃음·휴식","Lively·Athletic·Intensity·Laughter·Rest","活発・運動・強度・笑顔・休息"],["#축구 #체육 #동아리 #운동","#soccer #sports #club #workout","#サッカー #体育 #サークル #運動"],["케이크, 같이 뛰기","Cake, running together","ケーキ、一緒に走ること"],["책 선물, 가만히 있기","Book gifts, sitting still","本の贈り物、じっとしていること"],["몸 움직이는 사람이 좋아!","I like people who move their bodies!","体を動かす人が好き！"]],"sion":[["감성·예민함·노래·후렴·밤","Sensitive·Delicate·Songs·Chorus·Night","感性・繊細・歌・サビ・夜"],["#버스킹 #노래 #축제 #멜로디","#busking #songs #festival #melody","#バスキング #歌 #フェスティバル #メロディ"],["공연 티켓, 내 노래 듣기","Concert tickets, hearing my songs","公演チケット、私の歌を聴くこと"],["무관심, 책 선물","Indifference, book gifts","無関心、本の贈り物"],["내 노래에 네 하루를 얹어줄래?","Will you lay your day over my song?","私の歌に君の一日を重ねてくれる？"]],"kai":[["계획적·다정함·새벽메일·목표·성실함","Planned·Kind·Dawn-mail·Goals·Diligent","計画的・優しい・夜明けメール・目標・誠実"],["#스타트업 #새벽메일 #계획 #독서","#startup #dawnmail #plans #reading","#スタートアップ #夜明けメール #計画 #読書"],["책, 계획 세우기","Books, making plans","本、計画を立てること"],["돈 없는 데이트, 꽃다발","Broke dates, bouquets","お金のないデート、花束"],["계획은 곧 다정함이야.","A plan is kindness itself.","計画はそのまま優しさです。"]]};
const PROFILE_PLACE={book:['독서모임','Book Club','読書会'],band:['밴드동아리','Band Club','バンドサークル'],gym:['체육관','Gym','体育館'],code:['코딩스터디','Coding Study','コーディング勉強会'],cafe:['캠퍼스 카페','Campus Cafe','キャンパスカフェ'],library:['도서관','Library','図書館'],tut:['과외 자리','Tutoring','家庭教師'],model:['촬영장','Photo Studio','撮影現場'],festival:['축제','Festival','フェスティバル'],store:['새벽 편의점','Dawn Store','夜明けのコンビニ']};
function showProfile(k){
 const c=[...CHARS.F,...CHARS.M].find(x=>x.k===k);if(!c)return;
 const ex=PROFILE_EXTRA[k];if(!ex)return;
 const T=(a)=>secretTxt(a[0],a[1],a[2]);
 const esc=t=>String(t).replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const condM=String(c.cond).match(/s\.([a-z])>=(\d+)/);
 const condTxt=condM?STATN[condM[1]]+' '+condM[2]+secretTxt(' 이상',' or higher',' 以上'):'';
 const prefTxt=STATN[c.pref[0]]+' '+c.pref[1]+secretTxt(' 이상이면 호감 상한 상승','+ raises the affection cap',' 以上で好感度上限アップ');
 const ageTxt=c.age+secretTxt('세',' yrs old','歳');
 const hobby=HOBBY[k]?esc(HOBBY[k][1]):'';
 const place=PROFILE_PLACE[c.place]?T(PROFILE_PLACE[c.place]):'';
 const taste=GIFT_TASTE[k]||[];
 const favGift=taste[0]?giftName(taste[0]):'';
 const badGift=taste[2]?giftName(taste[2]):'';
 const tags=T(ex[0]).split('·').map(t=>'<span class="pf-tag">'+esc(t)+'</span>').join('');
 const row=(label,val)=>'<div class="pf-row"><span class="pf-k">'+esc(label)+'</span><span class="pf-v">'+esc(val)+'</span></div>';
 const sec=(title)=>'<div class="pf-sec">'+esc(title)+'</div>';
 const o=document.createElement('div');o.className='pbg';
 o.innerHTML='<div class="pbox pf-box"><button class="pclose pf-close" aria-label="'+esc(secretTxt('닫기','Close','閉じる'))+'">✕</button>'
  +'<div class="pf-flip" id="pfFlip"><div class="pf-inner">'
  +'<div class="pf-face pf-front">'
  +(STUDENT[k]?'<img class="pf-art" src="'+STUDENT[k]+'" alt="">':'')
  +'<div class="pf-plate">'+esc(c.n)+'&nbsp;&nbsp;<small>'+esc(c.r)+' · '+esc(c.mbti)+'</small></div>'
  +'<div class="pf-quote">“'+esc(c.q)+'”</div>'
  +'<div class="pf-hint">'+esc(secretTxt('카드를 눌러 뒷면 보기','Tap the card to see the back','カードを押して裏面を見る'))+'</div>'
  +'</div>'
  +'<div class="pf-face pf-back"><div class="pf-back-scroll">'
  +'<div class="pf-head"><b>'+esc(c.n)+'</b><small>'+esc(c.r)+' · '+esc(c.mbti)+'</small></div>'
  +sec(secretTxt('기본 정보','Basics','基本情報'))
  +row(secretTxt('나이','Age','年齢'),ageTxt)
  +row(secretTxt('하는 일','What they do','していること'),c.job)
  +(hobby?row(secretTxt('취미','Hobby','趣味'),hobby):'')
  +(place?row(secretTxt('주로 있는 곳','Usually at','主にいる場所'),place):'')
  +sec(secretTxt('한줄 소개','In one line','一言紹介'))
  +'<div class="pf-intro">“'+esc(T(ex[4]))+'”</div>'
  +'<div class="pf-intro2">“'+esc(c.q)+'”</div>'
  +sec(secretTxt('성격','Personality','性格'))
  +'<div class="pf-tags">'+tags+'</div>'
  +sec(secretTxt('좋아하는 것 / 싫어하는 것','Likes / Dislikes','好きなもの / 嫌いなもの'))
  +row(secretTxt('좋아함','Likes','好き'),T(ex[2]))
  +row(secretTxt('싫어함','Dislikes','嫌い'),T(ex[3]))
  +row(secretTxt('중시 스탯','Key stat','重視ステータス'),STATN[c.pref[0]])
  +sec(secretTxt('핵심 키워드','Keywords','キーワード'))
  +'<div class="pf-kw">'+esc(T(ex[1]))+'</div>'
  +sec(secretTxt('공략 힌트','How to approach','攻略ヒント'))
  +(condTxt?row(secretTxt('만남 조건','Meeting condition','出会い条件'),condTxt):'')
  +row(secretTxt('선호 스탯','Preferred stat','好みステータス'),prefTxt)
  +(favGift?row(secretTxt('가장 좋아하는 선물','Favorite gift','一番好きなプレゼント'),favGift):'')
  +(badGift?row(secretTxt('피할 선물','Avoid this gift','避けたいプレゼント'),badGift):'')
  +'</div></div>'
  +'</div></div>'
  +'<button class="pf-backbtn" id="pfBackBtn">'+esc(secretTxt('← 돌아가기','← Back','← 戻る'))+'</button>'
  +'</div>';
 document.body.appendChild(o);
 const flip=o.querySelector('#pfFlip');
 flip.onclick=()=>flip.classList.toggle('flipped');
 o.querySelector('#pfBackBtn').onclick=e=>{e.stopPropagation();o.remove();};
 o.onclick=e=>{if(e.target===o||e.target.classList.contains('pf-close'))o.remove();};
}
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
 window.__clearVisit=function(){tag.textContent=__L('인연 방문 ▾');};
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
  sheet.innerHTML=__L('<h4>누구를 만나러 갈까?</h4><p style="font-size:12.5px;margin:0 0 8px;opacity:.85">방문하면 호감도 +3(연 1회) · 선물 취향 공개 · 이야기 시작을 누르면 그 사람과 이야기가 이어져요.</p>')+(pool.length?pool.map(function(c){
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
   if(av&&typeof STUDENT!=='undefined'&&STUDENT[c.k]&&typeof swapImg==='function'){swapImg(av,STUDENT[c.k]);rh.style.setProperty('--stage-img','url('+STUDENT[c.k]+')');}
   tag.textContent=(PLACE[c.place]||__L('방문'))+' · '+c.n+' ▾';
   var st=document.getElementById('story');
   G.visitY=G.visitY||{};var first=G.visitY[c.k]!==G.year;G.visitY[c.k]=G.year;G.visitBoost=c.k;
   var b0=(G.bonds&&G.bonds[c.k])||0;if(first&&typeof bondUp==='function')bondUp(c,3);
   var taste=(typeof GIFT_TASTE!=='undefined'&&GIFT_TASTE[c.k])?GIFT_TASTE[c.k][0]:null;
   var giftTxt=taste&&typeof giftName==='function'?giftName(taste):'';
   if(st)st.textContent=line(c)+' '+secretTxt(
     (first?'방문 보상: 호감도 '+b0+' → '+((G.bonds&&G.bonds[c.k])||0)+' · ':'오늘은 이미 방문했어요. ')
     +(giftTxt?'좋아하는 선물은 '+giftTxt+' · ':'')+'이야기 시작을 누르면 '+c.n+__josa(c.n,'과와')+' 이야기가 이어져요.',
     (first?'Visit reward: affection '+b0+' → '+((G.bonds&&G.bonds[c.k])||0)+' · ':'Already visited today. ')
     +(giftTxt?'Favorite gift: '+giftTxt+' · ':'')+'Press Begin the story and it continues with '+c.n+'.',
     (first?'訪問報酬：好感度 '+b0+' → '+((G.bonds&&G.bonds[c.k])||0)+' · ':'今日はもう訪問済み。')
     +(giftTxt?'好きなプレゼントは'+giftTxt+' · ':'')+'物語を始めると'+c.n+'と話が続きます。');
   if(typeof saveProgress==='function')saveProgress(true);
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
  var cap=Math.max(20,pv*7-(dramaState().dark[c.k]?15:0)); /* 선호 스탯 3이면 24까지, 7이면 56까지. 하한 20으로 초반 막힘 방지 */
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
  if(met.length>=2&&!G.target)list.push(secretTxt('인연 화면에서 🎯로 한 사람을 고정하면 그 사람 이야기가 자주 나와.','Pin one person with 🎯 on the people screen and their story will come up often.','縁画面で🎯で一人を固定すると、その人の物語がよく出てくるよ。'));
  list.push(__L('호감도는 그 사람이 중시하는 스탯이 낮으면 일정 이상 안 올라. 스탯 바를 눌러 확인해봐.'));
  list.push(secretTxt('재력 5부터는 이야기가 넘어갈 때마다 돈이 들어와.','From Wealth 5, money comes in as stories pass.','財力5からは物語が進むたびにお金が入る。'));
  list.push(__L('선물 취향이 맞아야 호감도가 크게 올라. 그 사람 취향에 맞는 선물을 골라봐.'));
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
/* 무료 지급분은 localStorage(__poglMem)에 보관.
   희소성: 무료 보유 상한을 둬 재플레이마다 쌓이지 않게 한다 (유료 보유분 poglInv는 건드리지 않음) */
const POGL_FREE_CAP={fate_retry:1,angel_hint:2,angel_cheer:1};
let poglFree=PERSIST.freeItems||(PERSIST.freeItems={});
/* 기존에 과다 누적된 무료분은 상한까지 정리 */
(function(){let ch=false;for(const s in POGL_FREE_CAP){const v=poglFree[s]||0;if(v>POGL_FREE_CAP[s]){poglFree[s]=POGL_FREE_CAP[s];ch=true;}}if(ch){PERSIST.freeItems=poglFree;savePersist();}})();
function poglSaveFree(){PERSIST.freeItems=poglFree;savePersist();saveProgress(true);}
function poglTotal(sku){return (poglInv[sku]||0)+(poglFree[sku]||0);}
function poglFreeRoom(sku){return poglTotal(sku)<(POGL_FREE_CAP[sku]||0);}
async function poglConsume(sku){if((poglFree[sku]||0)>0){poglFree[sku]--;poglSaveFree();return true;}return false;}
async function poglGrantFree(skus,line){skus=skus.filter(poglFreeRoom);if(!skus.length)return;
 skus.forEach(s=>poglFree[s]=(poglFree[s]||0)+1);poglSaveFree();
 const list=skus.map(s=>'🎁 <b>'+POGL_ITEMS[s]+'</b> ×1').join('<br>');
 await poglDialog('<img src="assets/opening/dream-angel.jpg" alt="" style="width:100%;max-height:300px;object-fit:cover;object-position:center 20%;border-radius:12px;margin-bottom:10px">'+line+'<br>'+list+__L('<br><small>천사의 선물함에서 사용할 수 있어요.</small>'),[[__L('고마워요'),true]]);}
/* 무료 체험은 한 플레이에 종류별 1개씩만: 2년차 힌트, 4년차 응원, 6년차 재회권.
   이미 상한만큼 갖고 있으면 그 해 지급은 건너뛴다 (쌓아두기 방지) */
window.__poglFreeMilestone=function(){if(typeof G==='undefined'||!G.dreamAwake)return;G.freeGiven=G.freeGiven||{};
 const due=[];
 if(G.year>=1&&!G.freeGiven.hint){G.freeGiven.hint=1;if(poglFreeRoom('angel_hint'))due.push(['angel_hint',__L('👼 2년차도 힘내요. 써보라고 하나 줄게요.')]);}
 if(G.year>=3&&!G.freeGiven.cheer){G.freeGiven.cheer=1;if(poglFreeRoom('angel_cheer'))due.push(['angel_cheer',secretTxt('👼 4년차예요. 지칠 때 쓰라고 응원 하나 줄게요.','👼 Year four. One cheer for when you need it.','👼 4年目だよ。疲れたときに使える応援を一つあげるね。')]);}
 if(G.year>=5&&!G.freeGiven.retry){G.freeGiven.retry=1;if(poglFreeRoom('fate_retry'))due.push(['fate_retry',__L('👼 마지막 해가 다가와요. 운명을 한 번 더 붙잡아봐요.')]);}
 if(due.length)setTimeout(async()=>{for(const [sku,line] of due)await poglGrantFree([sku],line);},600);};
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
 if(Math.random()*100<dp){const b0=G.bonds[c.k]||0;bondUp(c,15);await poglDialog(__L('💗 재회 성공! ')+bondDeltaTxt(c,b0,G.bonds[c.k]||0),[[__L('확인'),true]]);}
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
  const giftNameTxt=taste?giftName(taste):'';
  await poglDialog('👼 '+c.n+__L('의 힌트<br>중시하는 스탯: <b>')+STATN[c.pref[0]]+' '+c.pref[1]+__L(' 이상</b><br>가장 좋아하는 선물: <b>')+giftNameTxt+'</b>',[[__L('확인'),true]]);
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
 const tc=G.target&&pool.find(c=>c.k===G.target);if(tc)return tc;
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
 document.getElementById('encBadge').innerHTML=nameHtml('🎴 '+evFill(ev.title,c));
 const story=document.getElementById('encStory');
 story.innerHTML=nameHtml(evFill(ev.text,c));
 const box=document.getElementById('encChoices');box.innerHTML='';
 ev.choices.slice(0,1).forEach(ch=>{
  const b=document.createElement('button');b.className='btn';
  b.innerHTML=nameHtml(evFill(ch.label,c));
  b.onclick=()=>{if(b.disabled)return;
   box.querySelectorAll('button').forEach(x=>x.disabled=true);
   evApply(ch.fx,c);
   storyWithBars([evFill(ch.out,c)],G._lastBars);
   box.innerHTML='';
   const go=document.createElement('button');go.className='btn main';
   go.textContent=EV_MISC.continue;
   go.onclick=()=>{if(go.disabled)return;go.disabled=true;done();};
   box.appendChild(go);};
  box.appendChild(b);});
 dramaAbstainBtn(box,c,()=>{
  box.innerHTML='';
  const go=document.createElement('button');go.className='btn main';go.textContent=EV_MISC.continue;
  go.onclick=()=>{if(go.disabled)return;go.disabled=true;done();};
  box.appendChild(go);});}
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
 document.getElementById('encBadge').innerHTML=nameHtml(EV_MISC.finalTitle);
 const story=document.getElementById('encStory');
 story.innerHTML=nameHtml(EV_MISC.finalText+' '+FORESHADOW[6]+dramaFinalLine()+(c?' '+evFill(EV_MISC.finalTop,c):'')
   +' ('+evFill(EV_MISC.collection,c)+')');
 const box=document.getElementById('encChoices');box.innerHTML='';
 const opts=[
  {label:EV_MISC.finalLetter,out:EV_MISC.finalLetterOut,fx:c?{bond:6,bondRaw:true}:{hp:5}},
  {label:EV_MISC.finalThanks,out:EV_MISC.finalThanksOut,fx:{bondAll:3}}];
 opts.forEach(ch=>{
  const b=document.createElement('button');b.className='btn';
  b.innerHTML=nameHtml(ch.label);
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
 const sg=s.G,yr=sg.dreamAwake?((sg.year||0)+1):0;
 const pool=(sg.g==='M'?CHARS.F:sg.g==='F'?CHARS.M:[])||[];
 const tc=pool.find(c=>c.k===sg.target)||pool.slice().sort((a,b)=>((sg.bonds||{})[b.k]||0)-((sg.bonds||{})[a.k]||0))[0];
 const hasBond=tc&&(((sg.bonds||{})[tc.k]||0)>0||sg.target);
 const rival=tc&&sg.rivalry&&sg.rivalry.bond?(sg.rivalry.bond[tc.k]||0):0;
 const parts=[yr?secretTxt(yr+'년차','Year '+yr,yr+'年目'):secretTxt('천사의 질문 진행 중','Angel’s questions in progress','天使の質問の途中')];
 if(hasBond)parts.push((sg.target?secretTxt('목표 ','Target ','目標 '):'')+tc.n+' '+secretTxt('호감도 ','affection ','好感度 ')+((sg.bonds||{})[tc.k]||0));
 if(rival>0)parts.push(secretTxt('라이벌 ','Rival ','ライバル ')+rival);
 const b=document.createElement('button');b.type='button';b.className='continue-btn';b.id='continueBtn';
 b.innerHTML='<span class="play" aria-hidden="true">▶</span><span class="continue-txt">'+secretTxt('이어하기','Continue','つづきから')+'<small></small></span><span class="chev" aria-hidden="true">›</span>';
 b.querySelector('small').textContent=parts.join(' · ');
 b.onclick=()=>{b.disabled=true;restoreProgress();};
 host.insertBefore(b,host.firstChild);host.classList.add('has-continue');
 const startBtn=document.getElementById('openingStart');
 if(startBtn)startBtn.textContent=secretTxt('새로 시작하기','Start over','最初から始める');
})();
/* 오프닝 v2 문구 (KO/EN/JA) + 게임 소개 작은 링크 */
(function(){const set=(id,ko,en,ja)=>{const el=document.getElementById(id);if(el)el.innerHTML=secretTxt(ko,en,ja);};
 set('openingTitle','20살로 돌아가면,<br>누구와 이어질까?','If you went back to 20,<br>who would you end up with?','20歳に戻れたら、<br>誰と結ばれる？');
 set('openingSub','7년의 선택이 마지막 밤의 인연을 바꿉니다.','Seven years of choices change who waits on the last night.','7年の選択が最後の夜の縁を変えます。');
 set('openingSpeaker','천사','Angel','天使');
 set('openingLine','“마지막 밤에 다시 만나자.<br>네 선택, 지켜볼게.<br>스무 살 첫날로 보내줄게.”','“Let’s meet again on the last night.<br>I’ll be watching your choices.<br>Off to your first day at twenty.”','「最後の夜にまた会おう。<br>あなたの選択、見守ってるね。<br>二十歳の初日へ送るよ。」');
 set('openingGuideBtn','게임 소개','About the game','ゲーム紹介');
 set('guideSummary','게임 소개','About the game','ゲーム紹介');
 set('genderTitle','어떤 모습으로 눈을 뜰래?','What will you look like when you wake?','どんな姿で目覚める？');
 set('genderMale','남자','Male','男性');set('genderFemale','여자','Female','女性');
 const gb=document.getElementById('openingGuideBtn'),guide=document.querySelector('#s0 .guide');
 if(gb&&guide)gb.onclick=()=>{guide.open=true;guide.scrollTop=0;};
 const startBtn=document.getElementById('openingStart');
 if(startBtn&&!document.getElementById('continueBtn'))startBtn.textContent=secretTxt('20살로 돌아가기','Back to twenty','20歳に戻る');
})();

/* === 사진 보관함 (2026-12-24: 애드센스 심사 기간 임시 조치) ===
   강한 컷 40종과 랜덤 초대 이벤트를 웹에서 임시 제거했다.
   컷 데이터 파일은 로드하지 않고 빈 데이터로 교체했으며, 보관함은 빈 상태로 연다.
   복원: 백업 원본 3개 파일으로 되돌리고 캐시 bump 후 재배포. */
PERSIST.secretCuts=PERSIST.secretCuts||{};
function secretLang(){return window.__LANG==='en'?1:window.__LANG==='ja'?2:0;}
function secretTxt(ko,en,ja){return [ko,en,ja][secretLang()];}
function secretOwnedCount(){return 0;}
/* 긴 대사: 이미지 영역을 줄이는 대신 대사창 안에서 스크롤하고,
   더 있다는 표시로 아래쪽을 옅게 페이드한다. */
(function(){const st=document.getElementById('encStory');if(!st||!window.MutationObserver)return;
 const upd=()=>{st.scrollTop=0;st.classList.toggle('story-scroll',st.scrollHeight>st.clientHeight+2);};
 new MutationObserver(()=>requestAnimationFrame(upd)).observe(st,{childList:true,characterData:true,subtree:true});
 window.addEventListener('resize',upd);})();
function maybeSecretEvent(done){done();}
const _origMaybeScheduleEvent=maybeScheduleEvent;
maybeScheduleEvent=function(i,o,done){maybeSecretEvent(()=>_origMaybeScheduleEvent(i,o,done));};
function showSecretVault(){
 show('s2');document.getElementById('encBadge').innerHTML=nameHtml(secretTxt('📷 사진 보관함','📷 Photo Vault','📷 写真保管庫'));
 document.getElementById('encStory').innerHTML=nameHtml(secretTxt('아직 모은 사진이 없어요. 이야기를 이어가면 추억이 하나씩 쌓여요.','No photos collected yet. Keep the story going and memories will pile up.','まだ集めた写真がありません。物語を続けると思い出が積み重なります。'));
 const box=document.getElementById('encChoices');box.innerHTML='';
 const bk=document.createElement('button');bk.className='btn back-btn';bk.textContent=secretTxt('← 내 방으로','← Back to my room','← 部屋に戻る');bk.onclick=()=>yearScreen();box.appendChild(bk);}
const _origShowCollection=showCollection;
showCollection=function(){_origShowCollection();const box=document.getElementById('encChoices');
 const b=document.createElement('button');b.className='btn main';
 b.innerHTML=secretTxt('📷 사진 보관함','📷 Photo Vault','📷 写真保管庫')+'<small>'+secretTxt('이야기 속 추억 사진','Memory photos from your story','物語の思い出写真')+'</small>';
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
  return '<div class="delta-bar'+(b.bond?' bond':'')+(d<0?' down':'')+'"><span>'+nameHtml(b.label)+'</span>'
   +'<span class="db-track"><i class="db-fill" data-from="'+p0+'" data-to="'+p1+'"></i></span>'
   +'<span class="db-val">'+b.before+' → '+b.after+' ('+(d>0?'+':'')+d+')</span></div>';}).join('');
 return rows?'<div class="delta-bars">'+rows+'</div>':'';}
/* 상태 변화: 레이아웃을 밀지 않게 이미지 하단(대사창 바로 위) 오버레이로
   잠깐 떴다 사라진다. 얼굴은 이미지 상단이라 가리지 않는다. */
function showDeltaOverlay(bars){
 const html=deltaBarsHTML(bars);if(!html)return;
 document.querySelectorAll('.delta-overlay').forEach(e=>e.remove());
 const d=document.createElement('div');d.innerHTML=html;
 const ov=d.firstChild;ov.classList.add('delta-overlay');
 const vn=document.getElementById('vn');
 const art=document.querySelector('#s2 .lf-media-art');
 const host=(vn&&vn.style.display!=='none'&&vn.offsetParent)?vn:(art||document.getElementById('s2'));
 host.appendChild(ov);animateBars(ov);
 setTimeout(()=>{ov.classList.add('delta-out');setTimeout(()=>ov.remove(),450);},1900);}
function animateBars(root){
 if(!root)return;
 const fills=root.querySelectorAll('.db-fill');
 const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 fills.forEach(f=>{f.style.width=f.dataset.from+'%';
  if(reduced){f.style.width=f.dataset.to+'%';return;}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.width=f.dataset.to+'%';}));});}
function storyWithBars(lines,bars){
 const story=document.getElementById('encStory');story.textContent='';story.scrollTop=0;
 (lines||[]).forEach(l=>{const p=document.createElement('p');p.innerHTML=nameHtml(l);story.appendChild(p);});
 showDeltaOverlay(bars);}
function reactStep(c,line,next){
 /* 선택 직후: 캐릭터 반응 대사를 대화창에 먼저, 탭(다음)으로 넘김 */
 sceneSay(c,[c.n+': '+line]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',next,{main:true});}

/* === 캐릭터 말투 차이 (2026-12-23) ===
   상황 틀 12종 구조는 유지하고, 도입 대사·선택 반응·사건 대응 반응·마무리·코스튬 반응을
   캐릭터 20명 각자의 말투(기존 프로필·노션 성격 설정 기준)로 갈랐다. KO/EN/JA 삼중 표기. */
const CHAR_VOICE={
soeun:{open:{
 favor:[T("카페 대타를 부탁받았는데, 혼자 가기엔 마음이 자꾸 걸려.","I got asked to cover a cafe shift, but going alone keeps weighing on me.","カフェの代打を頼まれたけど、一人で行くのは心が引っかかって。"),T("같이 가줄래? 끝나고 밥은 내가 살게, 오늘의 후기처럼.","Will you come with me? Dinner's on me after, like an epilogue to today.","一緒に来てくれる？終わったらご飯おごるよ、今日のあとがきみたいに。")],
 worry:[T("요즘 다들 다음 장으로 넘어가는데, 나만 같은 문장에 머무는 것 같아.","Everyone else turns the page, while I linger on the same sentence.","みんな次の章へ進むのに、私だけ同じ文に留まってる気がして。"),T("이 얘기, 너한테만 하는 거야. 다른 사람에겐 아직 못 적겠어.","I'm only telling you this. I can't write it down for anyone else yet.","この話、君にだけするの。他の人にはまだ書けなくて。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 분한데, 자꾸 그 장면만 떠올라.","The other team takes the stage first. It stings, and that scene keeps replaying.","隣のチームが先に舞台に立つって。悔しくて、その場面ばかり浮かぶ。"),T("우리, 괜찮을까? 결말을 알 수 없어서 더 떨려.","Will we be okay? Not knowing the ending makes me tremble more.","私たち、大丈夫かな？結末が分からないから余計に震える。")],
 chance:[T("어, 너도 여기 있었네. 우연치고는 문장이 너무 예쁘게 겹쳤어.","Oh, you're here too. For a coincidence, our sentences overlap too beautifully.","あ、君もここにいたんだね。偶然にしては文がきれいに重なった。"),T("책 찾는 중인데, 잠깐 시간 있어? 네 눈으로 같이 골라줘.","I'm looking for a book. Do you have a moment? Help me choose with your eyes.","本を探してるんだけど、少し時間ある？君の目で一緒に選んで。")],
 money:[T("카드값 보고 깜짝 놀랐어. 숫자들이 갑자기 소설처럼 불어나 있더라.","My card bill startled me. The numbers had swollen like a plot twist.","カードの請求を見て驚いた。数字が急に小説みたいに膨らんでて。"),T("돈 관리 어떻게 해? 너는 야무지게 모을 것 같은데, 비결 좀 적어줘.","How do you manage money? You seem so careful with it. Write me your secret.","お金の管理、どうしてる？君はきちんと貯めそう。秘訣を教えて。")],
 study:[T("시험이 코앞인데 머리에 하나도 안 들어와. 활자가 자꾸 미끄러져.","The exam is right here, but nothing stays. The words keep slipping away.","試験が目の前なのに頭に入らない。文字がずっと滑っていく。"),T("같이 공부해줄래? 옆에 네가 있으면 문장들이 제자리를 찾을 것 같아.","Will you study with me? With you beside me, the sentences might settle.","一緒に勉強してくれる？君が隣にいれば文が落ち着きそう。")],
 sport:[T("몸이 무거워서 책상 앞에 앉아도 마음까지 처지는 것 같아.","My body feels heavy, and even at my desk my heart sinks with it.","体が重くて、机の前でも心まで沈む気がする。"),T("같이 운동 시작하자. 러닝부터, 우리 이야기에 새 장면을 넣어보자.","Let's start exercising together. Running first, a new scene in our story.","一緒に運動始めよう。ランニングから、物語に新しい場面を。")],
 festival:[T("축제 부스에 일손이 부족하대. 이 장면을 너랑 같이 넘기고 싶어.","The festival booth is short-handed. I want to get through this scene with you.","祭りのブース、人手が足りないって。この場面、君と越えたい。"),T("도와줄래? 축제 날엔 내가 제대로 놀아줄게, 약속할게.","Will you help? On festival day, I'll make sure you have a wonderful time.","手伝ってくれる？祭りの日はちゃんと楽しませるよ、約束。")],
 hobby:[T("새 취미를 시작했어. 아직 첫 문장이라 손이 자꾸 떨려.","I started a new hobby. It's only the first sentence, so my hands tremble.","新しい趣味を始めたの。まだ最初の一文で、手が震える。"),T("같이 해보자. 처음엔 다 서툴잖아, 그 서툼까지 기록해두자.","Let's try it together. Everyone is clumsy at first. Let's keep even that.","一緒にやってみよう。最初はみんな下手だよ、その下手さも残そう。")],
 gift:[T("친구 생일 선물을 고르는데, 마음에 맞는 문장을 못 찾겠어.","I'm choosing a birthday gift, but I can't find the sentence that fits her heart.","友達の誕生日プレゼント、心に合う一文が見つからなくて。"),T("네 안목을 믿어. 예산은 적지만, 마음은 길게 남았으면 해.","I trust your eye. The budget is small, but I want the feeling to linger.","君のセンスを信じてる。予算は少ないけど、気持ちは長く残したい。")],
 misunderstand:[T("어제 답장이 없어서 조금 서운했어. 빈칸이 자꾸 눈에 밟혀서.","No reply yesterday left me a little hurt. That blank space kept catching my eye.","昨日返事がなくて少し寂しかった。空白がずっと気になって。"),T("자꾸 신경 쓰이는 걸 보니, 내 마음에 네 이름이 밑줄 쳐졌나 봐.","I keep thinking about it. Your name must be underlined in my heart.","ずっと気になるのは、心に君の名前が線を引かれたからかも。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 마음이 자꾸 뒤척여.","Tomorrow matters so much I can't sleep. My heart keeps turning over.","明日大事な日で、緊張して眠れない。心がずっと寝返りを打つ。"),T("응원해줄래? 네 한마디면 내일의 첫 문장이 덜 무서울 것 같아.","Will you cheer for me? One word from you would make tomorrow less frightening.","応援してくれる？君の一言で明日の最初の一文が怖くなくなる。")],
},
 ans:[T("“정말? 그럼 이 장면, 혼자 넘기지 않아도 되겠다.”","“Really? Then I don't have to get through this scene alone.”","「本当に？じゃあこの場面、一人で越えなくて済むね。」"),T("“그렇게까지 해준다고? 네 마음이 문장보다 먼저 닿았어.”","“You'd go that far? Your kindness reached me before any words could.”","「そこまでしてくれるの？君の気持ちが言葉より先に届いた。」"),T("“역시 너야. 재치 있는 답은 오래 기억에 남는 법이거든.”","“That's so you. A clever answer is the kind that stays in memory.”","「さすが君だね。気の利いた答えは長く記憶に残るもの。」")],
 resp:[T("“고마워. 네가 곁을 지켜준 덕분에 마음이 가라앉았어.”","“Thank you. Having you by my side settled my heart.”","「ありがとう。君がそばにいてくれて心が落ち着いた。」"),T("“같이 해줘서 고마워. 오늘 장면은 오래 밑줄 쳐둘게.”","“Thank you for doing this with me. I'll underline today's scene for a long time.”","「一緒にやってくれてありがとう。今日の場面、長く線を引いておく。」")],
 res:[T("“오늘 네가 건넨 마음, 잊지 않고 적어둘게.”","“I'll write down the kindness you gave me today so I don't forget.”","「今日君がくれた気持ち、忘れないように書いておくね。」"),T("“이 이야기의 다음 장도, 너랑 같이 읽고 싶어.”","“I want to read the next chapter of this story with you, too.”","「この物語の次の章も、君と一緒に読みたい。」")],
 costume:T("“그 옷, 너한테 참 잘 어울려. 오늘 문장이 더 선명해졌어.”","“That outfit suits you so well. Today's sentence just became clearer.”","「その服、君にとても似合う。今日の一文が鮮やかになった。」")},
chloe:{open:{
 favor:[T("야, 카페 대타 부탁받았어! 혼자 가면 텐션 떨어질 것 같아!","Hey, I got asked to cover a cafe shift! Going solo would kill my energy!","ねえ、カフェの代打頼まれた！一人だとテンション下がりそう！"),T("같이 가줘, 응? 끝나고 밥은 내가 쏠게, 제대로!","Come with me, okay? Dinner's on me after, big time!","一緒に来て、お願い！終わったらご飯おごるから、しっかり！")],
 worry:[T("요즘 다들 앞으로 쭉쭉 가는데 나만 제자리인 기분이야.","Everyone's racing ahead lately, and I feel stuck in place.","最近みんな前に進んでるのに、私だけその場にいる気分。"),T("이건 너한테만 하는 얘기야. 무대 뒤에선 나도 좀 흔들려.","This is only for you. Backstage, even I wobble a little.","これは君にだけ話すの。舞台裏では私も少し揺れるんだ。")],
 rival:[T("옆 팀이 먼저 무대에 선대! 아, 분해! 진짜 분해!","The other team goes on stage first! Ugh, that burns! It really burns!","隣のチームが先に舞台だって！ああ、悔しい！本当に悔しい！"),T("우리 괜찮을까? 합주가 어긋나면 안 되는데, 심장이 쿵쿵해!","Will we be okay? Our ensemble can't fall apart. My heart is pounding!","私たち大丈夫かな？合奏が崩れたらダメなのに、心臓ドキドキ！")],
 chance:[T("어머, 너잖아! 우연히 마주치다니 오늘 운세 대박인가 봐!","Oh wow, it's you! Running into you like this, today must be lucky!","あら、君じゃん！偶然会うなんて、今日の運勢最高かも！"),T("책 찾는 중인데 잠깐 시간 있어? 네 감각 좀 빌려줘!","I'm hunting for a book. Got a minute? Lend me your taste!","本を探してるんだけど少し時間ある？君のセンス貸して！")],
 money:[T("카드값 보고 소리 질렀어! 와, 이게 다 내 거라고?","I screamed at my card bill! Whoa, all of that is mine?","カードの請求見て叫んだ！わあ、これ全部私の？"),T("돈 관리 어떻게 해? 너는 야무지게 모을 것 같아, 비결 알려줘!","How do you manage money? You seem so good at saving. Tell me your trick!","お金の管理どうしてる？君はきちんと貯めそう、秘訣教えて！")],
 study:[T("시험 코앞인데 머리에 안 들어와! 대본 외우는 것보다 어려워!","The exam is right here and nothing sticks! Harder than memorizing lines!","試験が目の前なのに頭に入らない！台詞覚えるより難しい！"),T("같이 공부해줘! 옆에서 박자 맞춰주면 나도 리듬 탈 것 같아!","Study with me! Keep the beat beside me and I'll find my rhythm!","一緒に勉強して！隣で拍子を取ってくれたらリズムに乗れそう！")],
 sport:[T("몸이 무거워서 무대 위에서도 둔해질 것 같아, 큰일이야!","My body feels heavy. I'll be sluggish even on stage, this is bad!","体が重くて舞台でも鈍くなりそう、大変！"),T("같이 운동 시작하자! 러닝부터 가볍게, 우리 템포로 가자!","Let's start exercising together! Easy running first, at our tempo!","一緒に運動始めよう！ランニングから軽く、私たちのテンポで！")],
 festival:[T("축제 부스 일손 부족하대! 이럴 때 우리가 나서야지!","The festival booth is short-handed! This is our moment to step in!","祭りのブース人手不足だって！こういう時こそ私たちの出番！"),T("도와줘! 축제 날엔 내가 제대로 놀아줄게, 기대해!","Help me out! On festival day, I'll show you a great time, just wait!","手伝って！祭りの日は私がしっかり楽しませるから、期待して！")],
 hobby:[T("새 취미 시작했어! 아직 박자 못 맞추지만 너무 재밌어!","I started a new hobby! I can't keep the beat yet, but it's so fun!","新しい趣味始めた！まだ拍子合わないけどすごく楽しい！"),T("같이 해보자! 처음엔 다 서툴러, 웃으면서 하면 돼!","Let's try it together! Everyone's clumsy at first. We just laugh through it!","一緒にやってみよう！最初はみんな下手、笑いながらでいいよ！")],
 gift:[T("친구 생일 선물 고민 중이야! 뭐가 딱 맞을지 모르겠어!","I'm stuck on a friend's birthday gift! I don't know what fits!","友達の誕生日プレゼント悩んでる！何がぴったりか分からない！"),T("네 안목 믿어! 예산은 적지만 반응은 크게 터졌으면 좋겠어!","I trust your eye! Budget's small, but I want a big reaction!","君のセンス信じてる！予算は少ないけど反応は大きく弾けたい！")],
 misunderstand:[T("어제 답장 없어서 서운했어! 나 혼자 무대에 선 기분이었어!","No reply yesterday hurt! I felt alone on stage!","昨日返事がなくて寂しかった！一人で舞台に立った気分だった！"),T("자꾸 신경 쓰여서 말하는 거야. 우리 합주, 어긋나기 싫어!","I keep thinking about it, so I'm saying it. I don't want us out of sync!","ずっと気になるから言うの。私たちの合奏、ずれたくない！")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와! 심장이 북소리 같아!","Tomorrow's big and I'm too nervous to sleep! My heart sounds like a drum!","明日大事な日で緊張して眠れない！心臓が太鼓みたい！"),T("응원해줘! 네 목소리 들으면 무대 조명처럼 확 켜질 것 같아!","Cheer for me! Your voice would switch me on like stage lights!","応援して！君の声を聞けば舞台の照明みたいにパッとつきそう！")],
},
 ans:[T("“진짜? 역시 너야! 우리 합주, 이제 시작이야!”","“Really? That's my partner! Our ensemble starts now!”","「本当？さすが君！私たちの合奏、ここからだよ！」"),T("“와, 그렇게까지? 너 오늘 주인공 포스 제대로야!”","“Whoa, you'd do that? You're giving full leading-role energy today!”","「わあ、そこまで？君、今日主役オーラすごい！」"),T("“푸하하, 그 답 뭐야! 재치까지 챙기다니 반칙이야!”","“Pfft, what was that answer? Witty too? That's cheating!”","「ぷはは、その答え何！機転まで持ってるなんて反則！」")],
 resp:[T("“고마워! 네가 챙겨줘서 텐션 다시 확 올랐어!”","“Thanks! You looking out for me shot my energy right back up!”","「ありがとう！君が気遣ってくれてテンション復活！」"),T("“같이 해줘서 최고야! 우리 호흡, 진짜 잘 맞는다!”","“Doing this together was the best! Our timing really clicks!”","「一緒にやってくれて最高！私たちの呼吸、本当に合う！」")],
 res:[T("“오늘 고마웠어! 다음 무대도 너랑 서고 싶어!”","“Thanks for today! I want you beside me on the next stage too!”","「今日ありがとう！次の舞台も君と立ちたい！」"),T("“좋아, 이 기세로 가자! 우리 아직 앙코르 남았어!”","“Yes, let's ride this energy! We still have an encore left!”","「よし、この勢いで行こう！私たちまだアンコール残ってる！」")],
 costume:T("“와, 그 옷 뭐야! 오늘 무대 주인공은 너로 확정!”","“Whoa, that outfit! You're officially today's star!”","「わあ、その服何！今日の舞台の主役は君で決定！」")},
luna:{open:{
 favor:[T("지구인, 카페 대타를 부탁받았어. 혼자 가면 별빛이 멀어질 것 같아.","Earthling, I was asked to cover a cafe shift. Alone, the starlight feels far.","地球人、カフェの代打を頼まれた。一人だと星明かりが遠く感じる。"),T("같이 가줄래? 끝나고 밥은 내가 살게, 달빛 아래서 천천히.","Will you come with me? Dinner is on me after, slowly under the moonlight.","一緒に来てくれる？終わったらご飯おごるよ、月明かりの下でゆっくり。")],
 worry:[T("요즘 다들 앞서가는데 나만 멈춘 것 같아, 궤도를 잃은 별처럼.","Everyone moves ahead while I stay still, like a star that lost its orbit.","みんな進んでるのに私だけ止まってる、軌道を失った星みたい。"),T("너한테만 하는 얘기야, 지구인. 다른 귀에는 아직 닿지 않았으면 해.","I'm only telling you, Earthling. I hope it reaches no other ears yet.","君にだけ話すよ、地球人。他の耳にはまだ届かないでほしい。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 분해서 밤하늘이 조금 흐려졌어.","The other team takes the stage first. It stings, and my night sky clouded a little.","隣のチームが先に舞台だって。悔しくて夜空が少し曇った。"),T("우리 괜찮을까? 별들도 가끔은 길을 잃는데, 그래도 빛나잖아.","Will we be okay? Stars lose their way sometimes, yet they still shine.","私たち大丈夫かな？星も時々迷うけど、それでも光るよね。")],
 chance:[T("어, 지구인. 우연히 마주치다니, 별자리가 겹친 것 같아.","Oh, Earthling. Meeting by chance feels like our constellations overlapped.","あ、地球人。偶然会うなんて、星座が重なったみたい。"),T("책 찾는 중인데 잠깐 시간 있어? 네 눈빛으로 같이 찾아줘.","I'm looking for a book. Do you have a moment? Search with your eyes beside mine.","本を探してるんだけど少し時間ある？君の眼差しで一緒に探して。")],
 money:[T("카드값 보고 놀랐어. 지구의 숫자는 별보다 빨리 늘어나는구나.","My card bill surprised me. Earth numbers grow faster than stars.","カードの請求に驚いた。地球の数字は星より早く増えるんだね。"),T("돈 관리 어떻게 해? 너는 야무지게 모을 것 같아, 지구인.","How do you manage money? You seem careful with it, Earthling.","お金の管理どうしてる？君はきちんと貯めそうだね、地球人。")],
 study:[T("시험이 코앞인데 머리에 안 들어와. 별 이름도 이렇게 어렵진 않았어.","The exam is near, but nothing stays. Even star names were easier than this.","試験が目の前なのに頭に入らない。星の名前もこんなに難しくなかった。"),T("같이 공부해줄래? 네 곁이면 밤하늘처럼 차분해질 것 같아.","Will you study with me? Beside you, I might calm like the night sky.","一緒に勉強してくれる？君のそばなら夜空みたいに落ち着きそう。")],
 sport:[T("몸이 무거워. 중력이 오늘따라 나를 더 붙잡는 것 같아.","My body feels heavy. Gravity seems to hold me tighter today.","体が重い。重力が今日は私を強く掴んでるみたい。"),T("같이 운동 시작하자. 러닝부터, 별빛 아래를 천천히 달려보자.","Let's start exercising together. Running first, slowly beneath the starlight.","一緒に運動始めよう。ランニングから、星明かりの下をゆっくり。")],
 festival:[T("축제 부스에 일손이 부족하대. 지구의 축제는 손이 많이 필요하구나.","The festival booth is short-handed. Earth festivals need so many hands.","祭りのブース、人手が足りないって。地球の祭りは手がたくさん要るね。"),T("도와줄래? 축제 날엔 내가 별처럼 반짝이게 놀아줄게.","Will you help? On festival day, I'll make it sparkle like stars for you.","手伝ってくれる？祭りの日は星みたいにきらめかせてあげる。")],
 hobby:[T("새 취미를 시작했어. 아직 서툴러서 작은 별처럼 깜빡여.","I started a new hobby. I'm still clumsy, flickering like a small star.","新しい趣味を始めた。まだ下手で、小さな星みたいに瞬いてる。"),T("같이 해보자, 지구인. 처음엔 다 서툰 법이니까 천천히.","Let's try together, Earthling. Everyone is clumsy at first, so slowly.","一緒にやってみよう、地球人。最初はみんな下手だからゆっくり。")],
 gift:[T("친구 생일 선물 고민 중이야. 어떤 빛을 건네야 할지 모르겠어.","I'm choosing a friend's birthday gift. I don't know what light to give her.","友達の誕生日プレゼント悩んでる。どんな光を渡せばいいか分からない。"),T("네 안목을 믿어, 지구인. 예산은 적지만 마음은 오래 빛났으면 해.","I trust your eye, Earthling. The budget is small, but I want it to shine long.","君のセンスを信じてる、地球人。予算は少ないけど長く光ってほしい。")],
 misunderstand:[T("어제 답장이 없어서 서운했어. 신호가 닿지 않은 밤 같았어.","No reply yesterday hurt. It felt like a night when my signal never arrived.","昨日返事がなくて寂しかった。信号が届かない夜みたいだった。"),T("자꾸 신경 쓰여, 지구인. 네 궤도가 내 마음에 남아 있어.","I keep thinking about it, Earthling. Your orbit lingers in my heart.","ずっと気になるよ、地球人。君の軌道が心に残ってる。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 별만 세고 있어.","Tomorrow is important and I can't sleep. I just keep counting stars.","明日大事な日で緊張して眠れない。星ばかり数えてる。"),T("응원해줄래, 지구인? 네 목소리면 밤이 조금 포근해질 것 같아.","Will you cheer for me, Earthling? Your voice would make the night warmer.","応援してくれる、地球人？君の声なら夜が少し温かくなりそう。")],
},
 ans:[T("“정말, 지구인? 그럼 내 궤도가 조금 안정될 것 같아.”","“Really, Earthling? Then my orbit might settle a little.”","「本当、地球人？じゃあ私の軌道、少し安定しそう。」"),T("“그렇게까지 해준다고? 지구인의 온기는 별빛보다 따뜻하구나.”","“You'd do that much? Earthling warmth is gentler than starlight.”","「そこまでしてくれるの？地球人の温もりは星明かりより温かいね。」"),T("“후후, 재치 있는 지구인. 그 답, 밤하늘에 수집해둘게.”","“Hehe, clever Earthling. I'll collect that answer in my night sky.”","「ふふ、機転の利く地球人。その答え、夜空に集めておくね。」")],
 resp:[T("“고마워, 지구인. 네 배려가 포근한 달빛 같았어.”","“Thank you, Earthling. Your care felt like soft moonlight.”","「ありがとう、地球人。君の気遣い、柔らかい月明かりみたいだった。」"),T("“같이 해줘서 고마워. 오늘 별자리에 네 이름 새겨둘게.”","“Thank you for joining me. I'll carve your name into today's constellation.”","「一緒にやってくれてありがとう。今日の星座に君の名前刻んでおく。」")],
 res:[T("“오늘의 밤하늘은 너 덕분에 더 반짝였어, 지구인.”","“Tonight's sky sparkled more because of you, Earthling.”","「今日の夜空は君のおかげでもっと輝いたよ、地球人。」"),T("“다음 밤에도 같은 별 아래서 만나자, 천천히.”","“Let's meet under the same stars next night, slowly.”","「次の夜も同じ星の下で会おう、ゆっくりね。」")],
 costume:T("“지구인, 그 옷 입으니 새 별이 뜬 것 같아. 예뻐.”","“Earthling, in that outfit you look like a new star has risen. Lovely.”","「地球人、その服を着ると新しい星が昇ったみたい。きれい。」")},
rachel:{open:{
 favor:[T("카페 대타를 부탁받았다. 혼자 처리하면 오류 확률이 올라가.","I was asked to cover a cafe shift. Handling it alone raises the error rate.","カフェの代打を頼まれた。一人だとエラー率が上がる。"),T("같이 가줄래? 끝나고 밥은 내가 살게. 비용은 계산해뒀어.","Will you come? Dinner is on me after. I have already calculated the cost.","一緒に来てくれる？終わったらご飯おごる。費用は計算済み。")],
 worry:[T("다들 앞서가는데 나만 멈춘 기분이야. 진행률이 정체됐어.","Everyone advances while I stall. My progress rate has flatlined.","みんな進むのに私だけ止まってる。進捗率が停滞してる。"),T("너한테만 하는 얘기야. 이 로그는 다른 곳에 남기지 마.","This is only for you. Do not leave this log anywhere else.","君にだけ話す。このログ、他に残さないで。")],
 rival:[T("옆 팀이 먼저 무대에 선다. 분해. 변수 하나가 어긋났어.","The other team goes first. Irritating. One variable is out of place.","隣のチームが先に舞台に立つ。悔しい。変数が一つずれた。"),T("우리 괜찮을까? 승률 계산이 자꾸 흔들려서 묻는 거야.","Will we be okay? My win-rate calculation keeps fluctuating, so I ask.","私たち大丈夫かな？勝率の計算が揺れるから聞いてる。")],
 chance:[T("우연히 마주쳤네. 확률로 보면 낮은데, 나쁘지 않아.","We met by chance. Statistically unlikely, but not unpleasant.","偶然会ったね。確率的には低いけど、悪くない。"),T("책 찾는 중이야. 잠깐 시간 있어? 검색 속도가 빨라질 거야.","I am looking for a book. Do you have a moment? Search speed will improve.","本を探してる。少し時間ある？検索速度が上がるはず。")],
 money:[T("카드값을 보고 놀랐다. 지출 곡선이 예상 범위를 벗어났어.","My card bill surprised me. Spending exceeded the predicted range.","カードの請求に驚いた。支出が予測範囲を超えてた。"),T("돈 관리 어떻게 해? 너는 야무지게 모을 것 같아. 방식 알려줘.","How do you manage money? You seem disciplined at saving. Share your method.","お金の管理どうしてる？君はきちんと貯めそう。方法を教えて。")],
 study:[T("시험이 코앞인데 입력이 안 돼. 저장 공간 문제는 아닌데.","The exam is near, but input fails. It is not a storage problem.","試験が目の前なのに入力できない。容量の問題じゃないのに。"),T("같이 공부해줄래? 네가 있으면 집중 효율이 오를 것 같아.","Will you study with me? Your presence should raise my focus efficiency.","一緒に勉強してくれる？君がいれば集中効率が上がりそう。")],
 sport:[T("몸이 무겁다. 시스템 속도가 평소보다 떨어졌어.","My body feels heavy. System speed is below baseline.","体が重い。システム速度が普段より落ちてる。"),T("같이 운동 시작하자. 러닝부터, 단계별로 올려가면 돼.","Let us start exercising together. Running first, increasing in stages.","一緒に運動始めよう。ランニングから、段階的に上げればいい。")],
 festival:[T("축제 부스에 일손이 부족해. 인원 배치가 비효율적이야.","The festival booth is short-handed. Staff allocation is inefficient.","祭りのブース、人手が足りない。人員配置が非効率。"),T("도와줄래? 축제 날 놀아주는 건 보상으로 계산해둘게.","Will you help? I will log festival-day fun as your compensation.","手伝ってくれる？祭りの日に楽しませるのは報酬として計算する。")],
 hobby:[T("새 취미를 시작했어. 숙련도는 낮지만 데이터는 쌓이고 있어.","I started a new hobby. Proficiency is low, but data is accumulating.","新しい趣味を始めた。熟練度は低いけどデータは溜まってる。"),T("같이 해보자. 처음엔 다 서툴러. 오류도 기록하면 자산이야.","Let us try together. Everyone starts clumsy. Logged errors become assets.","一緒にやってみよう。最初はみんな下手。エラーも記録すれば資産。")],
 gift:[T("친구 생일 선물을 고민 중이야. 취향 데이터가 부족해.","I am choosing a friend's birthday gift. Preference data is insufficient.","友達の誕生日プレゼントを悩んでる。好みのデータが不足してる。"),T("네 안목을 믿어. 예산은 적어. 최적해를 같이 찾아줘.","I trust your judgment. Budget is small. Help me find the optimal solution.","君のセンスを信じてる。予算は少ない。最適解を一緒に探して。")],
 misunderstand:[T("어제 답장이 없어서 서운했어. 응답 지연으로 처리하기엔 길었어.","No reply yesterday hurt. It was too long to classify as mere delay.","昨日返事がなくて寂しかった。応答遅延とするには長すぎた。"),T("자꾸 신경 쓰여. 이 변수는 왜 삭제가 안 되는지 모르겠어.","It keeps bothering me. I do not know why this variable will not delete.","ずっと気になる。この変数、なぜ削除できないのか分からない。")],
 cheer:[T("내일 중요한 날인데 잠이 안 와. 긴장 수치가 기준을 넘었어.","Tomorrow is important and I cannot sleep. Tension exceeds baseline.","明日大事な日なのに眠れない。緊張値が基準を超えてる。"),T("응원해줄래? 네 한마디면 오류 확률이 낮아질 것 같아.","Will you cheer for me? One word from you may lower my error rate.","応援してくれる？君の一言でエラー率が下がりそう。")],
},
 ans:[T("“확인했어. 같이 하면 성공 확률이 유의미하게 올라가.”","“Confirmed. Together, the success probability rises significantly.”","「確認した。一緒なら成功確率が有意に上がる。」"),T("“그 비용까지 감수한다고? …고마워. 계산에 없던 변수야.”","“You would absorb that cost? …Thank you. An uncalculated variable.”","「その費用まで引き受けるの？…ありがとう。計算外の変数だ。」"),T("“재치 있네. 그 답, 최적해에 가까워서 마음에 들어.”","“Clever. That answer is near-optimal. I like it.”","「機転が利くね。その答え、最適解に近くて気に入った。」")],
 resp:[T("“배려 고마워. 덕분에 시스템이 안정됐어. …진심이야.”","“Thank you for your care. My system stabilized. …I mean that.”","「気遣いありがとう。おかげでシステムが安定した。…本気だよ。」"),T("“같이 해줘서 효율이 좋았어. 아니, 그냥 좋았어.”","“Working together was efficient. No, it was simply good.”","「一緒にやって効率が良かった。いや、ただ良かった。」")],
 res:[T("“오늘 데이터는 저장했어. 삭제할 생각은 없어.”","“I saved today's data. I have no intention of deleting it.”","「今日のデータは保存した。削除するつもりはない。」"),T("“다음에도 같이 하자. 확률이 아니라, 내가 원하는 거야.”","“Let us do this again. Not probability. It is what I want.”","「次も一緒にしよう。確率じゃなく、私が望んでる。」")],
 costume:T("“그 옷, 적합도가 높아. …시선이 자꾸 가는 건 오류겠지.”","“That outfit has high compatibility. …My gaze drifting must be an error.”","「その服、適合度が高い。…視線が向くのはエラーだろうね。」")},
mia:{open:{
 favor:[T("카페 대타를 부탁받았어요. 혼자 가면 손이 떨릴 것 같아요.","I was asked to cover a cafe shift. Going alone, my hands might shake.","カフェの代打を頼まれました。一人だと手が震えそうです。"),T("같이 가주실래요? 끝나고 밥은 제가 살게요, 따뜻하게요.","Would you come with me? Dinner is on me after, something warm.","一緒に来ていただけますか？終わったらご飯おごります、温かいのを。")],
 worry:[T("요즘 다들 앞서가는데 저만 멈춘 기분이에요, 식은 커피처럼요.","Everyone moves ahead while I feel stalled, like coffee gone cold.","みんな進んでるのに私だけ止まってる気分です、冷めたコーヒーみたいに。"),T("너한테만 하는 얘기예요. 다른 손님에겐 아직 못 꺼내겠어요.","I'm only telling you. I can't bring this up to other customers yet.","君にだけ話します。他のお客さんにはまだ言えなくて。")],
 rival:[T("옆 팀이 먼저 무대에 선대요. 분해서 우유가 자꾸 넘쳐요.","The other team goes on stage first. It stings so much the milk keeps spilling.","隣のチームが先に舞台だそうです。悔しくてミルクがこぼれます。"),T("우리 괜찮을까요? 거품이 꺼지기 전에 마음 다잡고 싶어요.","Will we be okay? I want to steady myself before the foam settles.","私たち大丈夫でしょうか？泡が消える前に心を整えたいです。")],
 chance:[T("어, 너네요. 우연히 마주치니 오늘 커피 향이 더 좋아요.","Oh, it's you. Meeting by chance makes today's coffee smell sweeter.","あ、君ですね。偶然会うと今日のコーヒーの香りが良く感じます。"),T("책 찾는 중인데 잠깐 시간 있어요? 네 취향으로 같이 골라줘요.","I'm looking for a book. Do you have a moment? Choose with your taste, please.","本を探してるんですが少し時間ありますか？君の好みで一緒に選んでください。")],
 money:[T("카드값 보고 놀랐어요. 원두값처럼 숫자가 확 뛰었어요.","My card bill surprised me. The numbers jumped like bean prices.","カードの請求に驚きました。豆の値段みたいに数字が跳ねました。"),T("돈 관리 어떻게 해요? 너는 야무지게 모을 것 같아요.","How do you manage money? You seem so careful at saving.","お金の管理、どうしてますか？君はきちんと貯めそうです。")],
 study:[T("시험이 코앞인데 머리에 안 들어와요. 추출이 자꾸 어긋나요.","The exam is near, but nothing stays. My extraction keeps going off.","試験が目の前なのに頭に入りません。抽出がずっとずれて。"),T("같이 공부해줄래요? 네 옆이면 집중이 따뜻하게 우러날 것 같아요.","Would you study with me? Beside you, focus might steep warmly.","一緒に勉強してくれますか？君のそばなら集中が温かく抽出されそうです。")],
 sport:[T("몸이 무거워요. 오래 서 있었더니 다리가 커피 찌꺼기 같아요.","My body feels heavy. Standing so long, my legs feel like coffee grounds.","体が重いです。長く立ってたら脚がコーヒーかすみたいです。"),T("같이 운동 시작해요. 러닝부터 천천히, 향이 퍼지듯이요.","Let's start exercising together. Running first, slowly, like aroma spreading.","一緒に運動始めましょう。ランニングからゆっくり、香りが広がるように。")],
 festival:[T("축제 부스에 일손이 부족하대요. 주문이 밀리면 큰일이에요.","The festival booth is short-handed. If orders pile up, it'll be trouble.","祭りのブース、人手が足りないそうです。注文が溜まると大変です。"),T("도와줄래요? 축제 날엔 제가 제대로 놀아드릴게요.","Would you help? On festival day, I'll make sure you enjoy yourself.","手伝ってくれますか？祭りの日は私がしっかり楽しませますね。")],
 hobby:[T("새 취미를 시작했어요. 라떼아트 처음 배울 때처럼 서툴러요.","I started a new hobby. I'm clumsy, like when I first learned latte art.","新しい趣味を始めました。ラテアートを習い始めた頃みたいに下手です。"),T("같이 해보자요. 처음엔 다 서툴러요, 거품처럼 천천히 익혀요.","Let's try together. Everyone is clumsy at first; we'll learn slowly like foam.","一緒にやってみましょう。最初はみんな下手です、泡みたいにゆっくり。")],
 gift:[T("친구 생일 선물 고민이에요. 어떤 향이 그 애한테 맞을까요?","I'm choosing a friend's birthday gift. What scent would suit her?","友達の誕生日プレゼント悩んでます。どんな香りが合うでしょうか？"),T("네 안목을 믿어요. 예산은 적지만 마음은 진하게 담고 싶어요.","I trust your eye. The budget is small, but I want the feeling rich.","君のセンスを信じてます。予算は少ないけど気持ちは濃く込めたいです。")],
 misunderstand:[T("어제 답장이 없어서 서운했어요. 식어가는 커피를 보는 기분이었어요.","No reply yesterday hurt. It felt like watching coffee go cold.","昨日返事がなくて寂しかったです。冷めていくコーヒーを見る気分でした。"),T("자꾸 신경 쓰여요. 손님 명단에서 네 이름만 따로 표시해뒀어요.","I keep thinking about you. On the customer list, I marked only your name.","ずっと気になります。お客さん名簿で君の名前だけ別に印をつけてます。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와요. 카페인을 마신 것 같아요.","Tomorrow is important and I can't sleep. It feels like I drank caffeine.","明日大事な日で緊張して眠れません。カフェインを飲んだみたいです。"),T("응원해줄래요? 네 한마디면 마음이 따뜻하게 데워질 것 같아요.","Would you cheer for me? One word from you would warm my heart.","応援してくれますか？君の一言で心が温かく温まりそうです。")],
},
 ans:[T("“정말요? 그럼 오늘 커피는 제가 특별히 내려드릴게요.”","“Really? Then today's coffee will be a special brew from me.”","「本当ですか？じゃあ今日のコーヒーは特別に淹れますね。」"),T("“그렇게까지 해주신다고요? 마음이 라떼처럼 포근해져요.”","“You'd do that much for me? My heart feels warm like a latte.”","「そこまでしてくれるんですか？心がラテみたいに温かくなります。」"),T("“후후, 재치 있으시네요. 그 답에 하트 하나 그려드릴게요.”","“Hehe, you're clever. I'll draw a heart for that answer.”","「ふふ、機転が利きますね。その答えにハートを描きますね。」")],
 resp:[T("“챙겨주셔서 고마워요. 덕분에 마음이 따뜻하게 데워졌어요.”","“Thank you for looking after me. My heart feels nicely warmed.”","「気遣ってくれてありがとうございます。心が温かくなりました。」"),T("“같이 해주셔서 고마워요. 오늘 향은 오래 남을 것 같아요.”","“Thank you for doing this with me. Today's aroma will linger long.”","「一緒にやってくれてありがとうございます。今日の香り、長く残りそうです。」")],
 res:[T("“오늘 와주셔서 고마워요. 다음 잔도 네 자리로 준비할게요.”","“Thank you for today. I'll prepare your next cup at your seat.”","「今日来てくれてありがとうございます。次の杯も君の席に用意しますね。」"),T("“다음에도 같이해요. 네 이름은 따로 표시해둘게요.”","“Let's do this again. I'll keep your name marked separately.”","「次も一緒にしましょう。君の名前は別に印をつけておきますね。」")],
 costume:T("“그 옷, 너무 잘 어울려요. 오늘 라떼아트에 하트 그릴래요.”","“That outfit suits you so well. I'll draw a heart in today's latte art.”","「その服、とても似合います。今日のラテアートにハート描きますね。」")},
hayoon:{open:{
 favor:[T("오늘 카페 대타를 부탁드려도 될까요? 끝나면 밥은 제가 살게요.","May I ask you to cover a cafe shift with me today? Dinner is on me afterward.","今日、カフェの代わりをお願いしてもいいですか？終わったらご飯は私がごちそうします。"),T("연대기에도 없는 급한 일정이 생겼어요. 함께 가주시겠어요?","An urgent plan appeared, one no chronicle predicted. Would you come with me?","年代記にもない急な予定が入りました。一緒に来ていただけますか？")],
 worry:[T("다들 앞서가는 것 같은데 저만 멈춘 기분이네요. 당신께만 말씀드려요.","Everyone seems to be moving ahead while I stand still. I am telling only you.","みんな進んでいるのに、私だけ止まっている気がします。あなたにだけ話しますね。"),T("요즘 기록이 제자리예요. 이 얘기는 당신께만 하고 싶어요.","My records have not moved lately. This is something I wanted to tell only you.","最近、記録が同じ場所で止まっています。この話はあなたにだけしたいんです。")],
 rival:[T("옆 팀이 먼저 무대에 선대요. 분하지만, 우리는 괜찮을까요?","The other team takes the stage first. It stings, but will we be all right?","隣のチームが先に舞台に立つそうです。悔しいですが、私たちは大丈夫でしょうか？"),T("순서가 밀렸다고 기록이 끝나는 건 아니죠. 그래도 분해요.","A later place in the order does not end the record. Still, it frustrates me.","順番が遅れたからといって記録が終わるわけではありません。でも悔しいです。")],
 chance:[T("우연히 마주쳤네요. 책을 찾는 중인데, 잠깐 시간 있으세요?","What a coincidence. I am looking for a book; do you have a moment?","偶然会いましたね。本を探しているのですが、少し時間はありますか？"),T("이 시간에 여기서 뵙다니, 연대기에 적어둘 만해요.","Meeting you here at this hour is worth writing into a chronicle.","この時間にここで会えるなんて、年代記に書いておく価値があります。")],
 money:[T("카드값을 보고 잠깐 멈췄어요. 돈 관리는 어떻게 하세요?","I paused when I saw my card bill. How do you manage your money?","カードの請求を見て少し止まってしまいました。お金の管理はどうしていますか？"),T("당신은 야무지게 모으실 것 같아요. 비결을 기록해둘게요.","You seem like someone who saves carefully. I shall record your secret.","あなたはしっかり貯められそうですね。その秘訣を記録しておきます。")],
 study:[T("시험이 코앞인데 머리에 들어오질 않아요. 같이 공부해주실래요?","The exam is near, yet nothing stays in my head. Would you study with me?","試験が近いのになかなか頭に入りません。一緒に勉強していただけますか？"),T("연대기는 외워도 제 시험 범위는 안 외워지네요. 도와주세요.","I can memorize chronicles, but not my exam material. Please help me.","年代記は覚えられても試験範囲は覚えられません。助けてください。")],
 sport:[T("몸이 무거워서 기록도 느려졌어요. 같이 운동 시작할까요?","My body feels heavy, and even my pace has slowed. Shall we start exercising?","体が重くて記録も遅くなりました。一緒に運動を始めませんか？"),T("러닝부터 천천히요. 시간은 쌓이면 힘이 되니까요.","Let us begin slowly with running. Time, once gathered, becomes strength.","まずはゆっくりランニングから。時間は積み重なれば力になりますから。")],
 festival:[T("축제 부스에 일손이 부족해요. 도와주시면 축제 날 제가 안내할게요.","Our festival booth is short-handed. Help me, and I will guide you on the day.","祭りのブースは人手不足です。手伝ってくれたら当日案内しますね。"),T("부스 기록을 맡아주실래요? 끝나면 같이 둘러봐요.","Would you keep the booth records? Afterward, we can look around together.","ブースの記録をお願いできますか？終わったら一緒に回りましょう。")],
 hobby:[T("새 취미를 시작했어요. 처음엔 다 서툴잖아요, 같이 해보실래요?","I have started a new hobby. Everyone is clumsy at first; shall we try together?","新しい趣味を始めました。最初はみんな不慣れですよね、一緒にやりませんか？"),T("새로운 페이지를 여는 기분이에요. 함께 시작해요.","It feels like opening a new page. Let us begin together.","新しいページを開く気分です。一緒に始めましょう。")],
 gift:[T("친구 생일 선물을 고민 중이에요. 당신 안목을 믿어요, 예산은 적지만요.","I am choosing a birthday gift for a friend. I trust your taste, though my budget is small.","友達の誕生日プレゼントで悩んでいます。予算は少ないですが、あなたのセンスを信じています。"),T("오래 남을 선물을 고르고 싶어요. 같이 봐주실래요?","I want a gift that will last in memory. Would you look with me?","長く残るプレゼントを選びたいです。一緒に見ていただけますか？")],
 misunderstand:[T("어제 답장이 없어서 조금 서운했어요. 자꾸 신경이 쓰이네요.","No reply yesterday left me a little hurt. It keeps lingering in my mind.","昨日返事がなくて少し寂しかったです。ずっと気になってしまいます。"),T("기록이 비어 있는 하루 같았어요. 무슨 일 있으셨어요?","It felt like a day with a blank page in the record. Was something wrong?","記録が空白の一日のようでした。何かありましたか？")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와요. 응원해주세요.","Tomorrow matters, and nerves are keeping me awake. Please cheer me on.","明日は大事な日で、緊張して眠れません。応援してください。"),T("연대기의 한 페이지 같은 날이에요. 잘할 수 있다고 해주세요.","Tomorrow feels like a page in a chronicle. Tell me I can do it.","年代記の一ページのような日です。大丈夫だと言ってください。")],
},
 ans:[T("“함께해 주신다니, 오늘 날짜에 별표를 쳐둘게요.”","“You will join me? Then I shall mark today with a star.”","“一緒に来てくれるんですね。今日の日付に星印をつけておきます。”"),T("“돈으로 해결하신다고요? 기록해둘 만큼 대담하시네요.”","“You would solve it with money? Bold enough to record.”","“お金で解決するんですか？記録しておくほど大胆ですね。”"),T("“그렇게 말씀하시니, 연대기에도 남을 재치예요.”","“What wit. That line belongs in a chronicle.”","“そんな言い方、年代記に残る機転ですね。”")],
 resp:[T("“배려해 주셔서 고마워요. 마음이 단정해졌어요.”","“Thank you for your care. My heart feels properly settled.”","“気遣ってくれてありがとうございます。心が整いました。”"),T("“같이 해주시니 시간이 훨씬 가볍게 흘러요.”","“With you helping, time flows so much more lightly.”","“一緒にやってくれると、時間がずっと軽く流れます。”")],
 res:[T("“오늘 일은 오래 기억할게요. 고마워요.”","“I will remember today for a long time. Thank you.”","“今日のことは長く覚えています。ありがとうございます。”"),T("“다음 페이지도 함께 넘겨주세요.”","“Please turn the next page with me, too.”","“次のページも一緒にめくってください。”")],
 costume:T("“그 옷, 오늘 기록에 꼭 남겨야겠어요.”","“That outfit must be preserved in today's record.”","“その服、今日の記録に必ず残さなければ。”")},
sera:{open:{
 favor:[T("카페 대타, 같이 가자. 끝나면 밥은 내가 쏜다, 투자라고 생각해.","Cover the cafe shift with me. Dinner's on me after—call it an investment.","カフェの代わり、一緒に行こう。終わったらご飯は奢る、投資だと思って。"),T("급한 일정 떴어. 내 과외생, 오늘도 세 배속으로 가자.","Urgent plan just dropped. My student, we move at triple speed today.","急な予定が入った。私の教え子、今日も三倍速でいくよ。")],
 worry:[T("다들 앞서가는데 나만 멈춘 기분이야. 이건 너한테만 하는 얘기야.","Everyone's racing ahead and I feel stuck. This stays between us.","みんな進んでるのに私だけ止まってる気がする。これは君にだけ話すこと。"),T("성장 그래프가 꺾였어. 솔직히, 너한테만 말하는 거야.","My growth chart just dipped. Honestly, you're the only one I'm telling.","成長グラフが折れた。正直、君にだけ言ってる。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 분해 죽겠어, 우리 괜찮을까?","The other team hits the stage first. I'm furious—are we gonna be okay?","隣のチームが先に舞台に立つって。悔しくてたまらない、私たち大丈夫かな？"),T("선점당했어. 그래도 역전은 우리 특기잖아, 안 그래?","They beat us to it. But comebacks are our specialty, right?","先を越された。でも逆転は私たちの得意技でしょ？")],
 chance:[T("우연히 마주쳤네? 책 찾는 중인데, 잠깐 시간 있어?","Fancy running into you. I'm hunting a book—got a minute?","偶然会ったね？本を探してるんだけど、少し時間ある？"),T("타이밍 봐. 이건 시장이 우리를 붙여준 거야.","Look at this timing. The market clearly paired us up.","このタイミング見て。市場が私たちを引き合わせたんだよ。")],
 money:[T("카드값 보고 놀랐어. 너 돈 관리 어떻게 해?","My card bill just shocked me. How do you manage money?","カード請求見て驚いた。君はお金の管理どうしてる？"),T("넌 야무지게 모을 것 같아. 포트폴리오 좀 공개해봐.","You look like a sharp saver. Reveal your portfolio.","君はしっかり貯めそう。ポートフォリオ公開してよ。")],
 study:[T("시험 코앞인데 머리에 안 들어와. 같이 공부하자, 효율로 밀어.","Exam's right here and nothing's sticking. Study with me—efficiency mode.","試験が近いのに入ってこない。一緒に勉強しよう、効率で押すよ。"),T("암기는 시간 투자야. 오늘 세 배속으로 끝내자.","Memorizing is time investment. Triple speed, done today.","暗記は時間への投資。今日三倍速で終わらせよう。")],
 sport:[T("몸이 무거워. 같이 운동 시작하자, 러닝부터 간다.","My body's sluggish. Let's start working out—running first.","体が重い。一緒に運動始めよう、まずはランニング。"),T("체력도 자산이야. 오늘부터 같이 불려보자.","Stamina's an asset too. Let's grow it together starting today.","体力も資産だよ。今日から一緒に増やそう。")],
 festival:[T("축제 부스 일손 부족해. 도와줘, 축제 날 제대로 놀아줄게.","Festival booth's short-handed. Help me and I'll make the day worth it.","祭りのブース、人手不足。手伝って、当日はちゃんと遊ばせるから。"),T("부스 매출 올릴 기회야. 너랑 하면 두 배로 뛸 것 같아.","Chance to boost booth sales. With you, they'll double.","ブースの売上を上げるチャンス。君となら二倍になりそう。")],
 hobby:[T("새 취미 시작했어. 같이 크자, 처음엔 다 서툴러.","I started a new hobby. Let's grow together, everyone starts clumsy.","新しい趣味始めた。一緒に成長しよう、最初はみんな下手。"),T("새 시장 개척하는 기분이야. 같이 크자, 어때?","Feels like opening a new market. Let's grow together, yeah?","新しい市場を開拓する気分。一緒に成長しよう、どう？")],
 gift:[T("친구 생일 선물 고민이야. 네 안목 믿어, 예산은 적지만.","Stuck on a friend's birthday gift. I trust your taste, budget's tiny though.","友達の誕生日プレゼントで悩んでる。予算は少ないけど君のセンスを信じてる。"),T("적은 예산으로 최대 효과. 네 감각이면 가능하지?","Maximum impact, minimum budget. Your taste can pull it off, right?","少ない予算で最大効果。君の感覚ならできるでしょ？")],
 misunderstand:[T("어제 답장 없어서 서운했어. 자꾸 신경 쓰이잖아.","No reply yesterday hurt, you know. It keeps bugging me.","昨日返事なくて寂しかった。ずっと気になるじゃん。"),T("읽씹은 손해야. 왜 자꾸 네 답장만 기다리게 돼?","Being left on read is a loss. Why do I keep waiting for your reply?","既読スルーは損失だよ。なんで君の返事ばっかり待っちゃうの？")],
 cheer:[T("내일 큰 피칭인데 긴장돼서 잠이 안 와. 응원해줘, 세 배속으로.","Big pitch tomorrow, too nervous to sleep. Cheer me, triple speed.","明日大きなピッチで緊張して眠れない。応援して、三倍速で。"),T("큰 피칭 전날이야. 네 응원이면 수익률 오를 것 같아.","Night before a big pitch. Your cheering might raise my returns.","大きなプレゼンの前夜。君の応援で収益率上がりそう。")],
},
 ans:[T("“좋아, 같이 가자. 역시 내 과외생은 배신 안 해.”","“Good, let's go. My student never lets me down.”","“いいね、一緒に行こう。やっぱり私の教え子は裏切らない。”"),T("“돈으로 밀어붙인다고? 과감하네, 마음에 들어.”","“Throwing money at it? Bold. I like it.”","“お金で押し切るの？大胆だね、気に入った。”"),T("“재치 보소. 너, 생각보다 성장주였네?”","“Look at that wit. You're more of a growth stock than I thought.”","“その機転見てよ。君、思ったより成長株だったね？”")],
 resp:[T("“배려까지 해? 이러면 내가 더 크게 갚아야겠네.”","“You're being considerate too? Now I owe you a bigger return.”","“気遣いまで？これじゃもっと大きく返さなきゃ。”"),T("“같이 뛰니까 속도가 붙네. 역시 같이 커야 해.”","“Running together picks up speed. Growing together really is the way.”","“一緒に走ると速度が上がる。やっぱり一緒に成長すべきだね。”")],
 res:[T("“오늘 투자, 확실한 수익으로 돌아올 거야.”","“Today's investment will come back as solid profit.”","“今日の投資、確かな利益になって返ってくるよ。”"),T("“다음 판도 같이 가자. 세 배속으로.”","“Next round, together again. Triple speed.”","“次も一緒に行こう。三倍速で。”")],
 costume:T("“오, 그 옷 입고 왔네? 오늘 주가 좀 오르겠어.”","“Oh, you wore that? My stock's rising today.”","“お、その服着てきたね？今日株価上がりそう。”")},
nana:{open:{
 favor:[T("카페 대타 같이 가줄래? 끝나고 밥 살게, 브이로그 각이야.","Come cover the cafe shift with me? Dinner after—total vlog material.","カフェの代わり一緒に来てくれる？終わったらご飯奢る、Vlog向きだよ。"),T("급하게 촬영이 잡혔어. 너랑 가면 그림이 살아.","A shoot got booked last minute. With you, the frame comes alive.","急に撮影が入った。君と行くと画が生きるんだよね。")],
 worry:[T("조회수는 오르는데 나만 제자리인 것 같아. 이건 오프더레코드야.","Views go up but I feel stuck. This is off the record.","再生数は伸びるのに私だけ止まってる気がする。これはオフレコね。"),T("조회수는 오르는데 마음은 제자리야. 이건 비밀 촬영이야.","Views go up, but my heart stays put. This is off-camera talk.","再生数は上がるのに心はそのまま。これは秘密の撮影だよ。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 주인공 자리, 뺏긴 기분이야.","The other team performs first. Feels like my spotlight got stolen.","隣のチームが先に舞台に立つって。主役の座を取られた気分。"),T("먼저 올라간다고 주인공은 아니야. 그래도 분하긴 해.","Going first doesn't make them the star. Still, it stings.","先に上がったからって主役じゃない。でも悔しい。")],
 chance:[T("우연히 마주쳤네? 책 찾는 중인데 잠깐 시간 있어?","Oh, fancy meeting you! I'm looking for a book—got a sec?","偶然会ったね？本を探してるんだけど、少し時間ある？"),T("카메라가 또 너를 찾네. 이건 운명이야, 진짜.","The camera found you again. This is fate, seriously.","カメラがまた君を見つけた。これは運命だよ、本当に。")],
 money:[T("카드값 보고 촬영 중단할 뻔했어. 돈 관리, 어떻게 해?","My card bill nearly stopped the shoot. How do you manage money?","カード請求見て撮影止めそうだった。お金の管理、どうしてる？"),T("넌 야무지게 모을 것 같아. 꿀팁 하나만 풀어줘.","You seem great at saving. Drop me one good tip.","君はしっかり貯めそう。コツを一つ教えて。")],
 study:[T("시험 코앞인데 대본이 안 외워져. 같이 공부해줄래?","The exam is near and nothing sticks. Study with me?","試験が近いのに台本が覚えられない。一緒に勉強してくれる？"),T("공부 브이로그 찍는 셈 치자. 옆에 있어줘.","Pretend it's a study vlog. Just stay beside me.","勉強Vlogを撮るつもりで。そばにいて。")],
 sport:[T("몸이 무거워. 같이 운동 시작하자, 러닝부터!","I feel so heavy. Let's start exercising—running first!","体が重い。一緒に運動始めよう、まずはランニング！"),T("운동 챌린지 시작하자. 첫 영상 주인공은 너야.","Let's start a workout challenge. You're the star of video one.","運動チャレンジ始めよう。最初の動画の主役は君。")],
 festival:[T("축제 부스 일손 부족해. 도와주면 축제 날 주인공으로 찍어줄게.","Festival booth is short-handed. Help me and I'll film you as the star.","祭りのブース、人手不足。手伝ってくれたら主役で撮ってあげる。"),T("부스 촬영까지 하면 대박 각이야. 같이 해줘.","Film the booth too and it'll blow up. Do it with me.","ブース撮影までしたらバズりそう。一緒にやって。")],
 hobby:[T("새 취미 시작했어. 첫 영상부터 같이 찍자, 서툴러도 돼.","I started a new hobby. Let's film the first video together, clumsy is fine.","新しい趣味始めた。最初の動画から一緒に撮ろう、下手でもいいよ。"),T("새 콘텐츠 각이야. 서툰 모습도 귀엽게 찍힐 거야.","New content angle! Even clumsy moments will look cute on camera.","新しいコンテンツ向き。不慣れな姿も可愛く撮れるよ。")],
 gift:[T("친구 생일 선물 고민이야. 반응이 터질 걸로 골라줘, 예산은 적어.","I need a birthday gift. Pick one with a great reaction, budget's tight.","友達の誕生日プレゼント悩んでる。反応が良いやつ選んで、予算は少ないけど。"),T("선물 언박싱 반응까지 생각해야 해. 골라줘.","We need that unboxing reaction too. Pick one for me.","プレゼント開封の反応まで考えなきゃ。選んで。")],
 misunderstand:[T("어제 답장 없어서 서운했어. 댓글보다 네 답장이 먼저란 말이야.","No reply yesterday hurt. Your reply matters more than comments.","昨日返信なくて寂しかった。コメントより君の返信が先なんだから。"),T("댓글은 달면서 내 답장은 왜 없어? 서운해.","You comment everywhere, so why no reply to me? That hurts.","コメントはするのに私への返事はないの？寂しい。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 응원 영상 찍어줘.","Tomorrow's big and I can't sleep. Record me a cheer video.","明日大事な日で緊張して眠れない。応援動画撮って。"),T("내일 라이브 같은 날이야. 네 응원이 필요해.","Tomorrow feels like going live. I need your support.","明日はライブみたいな日。君の応援が必要。")],
},
 ans:[T("“역시 너야. 카메라가 괜히 널 찾는 게 아니야.”","“That's so you. No wonder the camera keeps finding you.”","“やっぱり君だね。カメラが君を探すのも当然。”"),T("“돈으로 해결한다고? 그 장면, 썸네일 각인데?”","“Solve it with money? That scene is thumbnail material.”","“お金で解決？その場面、サムネ向きだよ？”"),T("“뭐야, 그 재치. 댓글창 터지겠어.”","“What was that wit? The comments would explode.”","“なにその機転。コメント欄が爆発しそう。”")],
 resp:[T("“배려해줘서 고마워. 이런 컷은 오래 남더라.”","“Thanks for being so sweet. Shots like this stay with you.”","“気遣ってくれてありがとう。こういうカットは長く残るんだよね。”"),T("“같이 하니까 그림이 훨씬 살아나.”","“Doing it together makes the whole frame pop.”","“一緒にやると画がずっと生きる。”")],
 res:[T("“오늘 장면은 저장해둘게. 고마워.”","“I'm saving today's scene. Thank you.”","“今日の場面は保存しておくね。ありがとう。”"),T("“다음 촬영도 주인공은 너로 정했어.”","“Next shoot, you're already cast as the star.”","“次の撮影も主役は君に決めた。”")],
 costume:T("“그 옷 입고 왔네? 오늘 썸네일은 확정이다.”","“You wore that outfit? Today's thumbnail is locked in.”","“その服着てきたね？今日のサムネは確定。”")},
hadi:{open:{
 favor:[T("카페 대타, 같이 가줘. 끝나면 밥 살게.","Cafe shift. Come with me. I'll buy dinner after.","カフェの代わり、一緒に来て。終わったらご飯奢る。"),T("일손이 모자라. 손 좀 빌려줘.","Short on hands. Lend me yours.","人手が足りない。手を貸して。")],
 worry:[T("다들 앞서가. 나만 멈춘 것 같아. 너한테만 말해.","Everyone moves ahead. I feel stalled. Only telling you.","みんな進んでる。私だけ止まってるみたい。君にだけ言う。"),T("요즘 삐걱거려. 고장 난 건지 모르겠어.","Been creaking lately. Don't know if something's broken.","最近ぎしぎしする。故障なのか分からない。")],
 rival:[T("옆 팀이 먼저 선대. 분해. 우리 괜찮을까?","Other team goes first. Annoying. Will we be okay?","隣のチームが先に立つって。悔しい。私たち大丈夫かな？"),T("먼저 나간다고 이긴 건 아니야. 그래도 분해.","Going first isn't winning. Still annoys me.","先に出たからって勝ちじゃない。でも悔しい。")],
 chance:[T("우연히 만났네. 책 찾는 중이야. 시간 있어?","Ran into you. Looking for a book. Got time?","偶然会ったね。本を探してる。時間ある？"),T("또 마주쳤네. 반갑네, 진심으로.","Met again. Glad. Really.","また会ったね。嬉しい、本当に。")],
 money:[T("카드값 봤어. 놀랐어. 돈 관리, 어떻게 해?","Saw my card bill. Shocked. How do you manage money?","カード請求見た。驚いた。お金の管理、どうしてる？"),T("넌 야무지게 모을 것 같아. 방법 알려줘.","You seem good at saving. Tell me how.","君はしっかり貯めそう。やり方教えて。")],
 study:[T("시험 코앞이야. 머리에 안 들어와. 같이 공부해줘.","Exam's close. Nothing sticks. Study with me.","試験が近い。頭に入らない。一緒に勉強して。"),T("혼자선 안 돌아가. 옆에서 봐줘.","Won't run on my own. Stay and watch over it.","一人じゃ回らない。そばで見てて。")],
 sport:[T("몸이 무거워. 같이 운동하자. 러닝부터.","Body feels heavy. Exercise with me. Running first.","体が重い。一緒に運動しよう。まずはランニング。"),T("몸도 정비해야 해. 같이 뛰자.","Body needs maintenance too. Run with me.","体も整備が必要。一緒に走ろう。")],
 festival:[T("축제 부스, 일손 부족해. 도와줘. 축제 날 놀아줄게.","Festival booth, short-handed. Help me. I'll make the day fun.","祭りのブース、人手不足。手伝って。当日は遊ばせる。"),T("부스 고장 날 것 같아. 손 좀 보태줘.","Booth might break down. Lend a hand.","ブース壊れそう。手を貸して。")],
 hobby:[T("새 취미 시작했어. 같이 해보자. 처음엔 다 서툴러.","Started a new hobby. Try it with me. Everyone's clumsy first.","新しい趣味始めた。一緒にやろう。最初はみんな不慣れ。"),T("처음 조립하는 것 같아. 같이 만져보자.","Feels like first assembly. Let's tinker together.","初めて組み立てるみたい。一緒に触ってみよう。")],
 gift:[T("친구 생일 선물, 고민이야. 네 안목 믿어. 예산은 적어.","Friend's birthday gift. Stuck. Trust your taste. Budget's small.","友達の誕生日プレゼント、悩んでる。君のセンス信じてる。予算は少ない。"),T("뭐가 좋을지 모르겠어. 골라줘, 부탁해.","Don't know what's good. Pick one. Please.","何がいいか分からない。選んで、お願い。")],
 misunderstand:[T("어제 답장 없었어. 서운했어. 자꾸 신경 쓰여.","No reply yesterday. Hurt. Keeps bothering me.","昨日返事なかった。寂しかった。ずっと気になる。"),T("연락이 끊긴 줄 알았어. 걱정했어.","Thought contact cut out. I worried.","連絡が切れたかと思った。心配した。")],
 cheer:[T("내일 중요한 날이야. 긴장돼서 잠이 안 와. 응원해줘.","Big day tomorrow. Too tense to sleep. Cheer me on.","明日大事な日。緊張して眠れない。応援して。"),T("내일, 제대로 돌아가야 해. 한마디 해줘.","Tomorrow has to run right. Say something.","明日、ちゃんと回らなきゃ。一言ちょうだい。")],
},
 ans:[T("“같이 해준다고? 고마워. 든든하네.”","“You'll join me? Thanks. Solid.”","“一緒にやってくれる？ありがとう。頼もしい。”"),T("“돈으로 고친다고? 뭐, 방법이지.”","“Fix it with money? Well. A method.”","“お金で直す？まあ、一つの方法。”"),T("“재치 있네. 공구보다 쓸모 있어.”","“Sharp. More useful than a tool.”","“機転あるね。工具より役立つ。”")],
 resp:[T("“배려해줬네. 고마워, 정말.”","“You were considerate. Thanks. Really.”","“気遣ってくれたね。ありがとう、本当に。”"),T("“같이 하니까 금방 끝나네.”","“Together, it ends fast.”","“一緒にやるとすぐ終わるね。”")],
 res:[T("“오늘은 기억할게. 고마워.”","“I'll remember today. Thanks.”","“今日は覚えておく。ありがとう。”"),T("“다음에도 손 빌려줘. 나도 빌려줄게.”","“Lend a hand again. I'll return it.”","“次も手を貸して。私も貸すから。”")],
 costume:T("“그 옷 입었네. 내 거랑 똑같아. 잘 어울려.”","“You wore that. Same as mine. Suits you.”","“その服着たね。私のと同じ。似合ってる。”")},
jiyu:{open:{
 favor:[T("카페 대타 같이 가줄래? 끝나고 밥은 내가 살게.","Would you cover the cafe shift with me? I'll buy dinner after.","カフェの代わり一緒に来てくれる？終わったらご飯奢るね。"),T("급한 일이 생겼어. 네가 옆에 있으면 덜 떨릴 것 같아.","Something urgent came up. I'd feel less shaky with you beside me.","急なことが起きた。君がそばにいると震えが少し収まりそう。")],
 worry:[T("다들 앞서가는데 나만 새벽에 멈춘 것 같아. 너한테만 하는 얘기야.","Everyone moves ahead, I'm stuck at dawn. I only tell you this.","みんな前に進むのに私だけ明け方に止まってる。君にだけ話すね。"),T("새벽에 혼자 생각하다가, 네가 떠올랐어.","Thinking alone at dawn, you came to mind.","夜明けに一人で考えてたら、君が浮かんだ。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 마음이 자꾸 뒤처지는 기분이야.","The other team performs first. My heart keeps feeling behind.","隣のチームが先に舞台に立つって。心が置いていかれる気分。"),T("먼저 선다고 마음까지 앞서는 건 아니겠지. 그래도 분해.","Standing first doesn't mean their hearts are ahead. Still, it hurts.","先に立つからって心まで先じゃないよね。でも悔しい。")],
 chance:[T("우연히 마주쳤네. 책 찾는 중인데, 잠깐 시간 있어?","We ran into each other. I'm looking for a book—do you have a moment?","偶然会ったね。本を探してるんだけど、少し時間ある？"),T("이 시간에 너를 보니까 마음이 조금 놓여.","Seeing you at this hour settles my heart a little.","この時間に君を見ると、心が少し落ち着く。")],
 money:[T("카드값 보고 한숨 쉬었어. 돈 관리, 어떻게 하면 좋을까?","I sighed at my card bill. How should I manage money?","カード請求見てため息ついた。お金の管理、どうすればいいかな？"),T("넌 야무지게 모을 것 같아. 편의점 우유값부터 아껴야겠지.","You seem careful with saving. I should start with convenience-store milk money.","君はしっかり貯めそう。コンビニの牛乳代から節約しなきゃ。")],
 study:[T("시험 코앞인데 밤새워도 머리에 안 들어와. 같이 공부해줄래?","Exam's near, all-nighters don't help. Study with me?","試験が近いのに徹夜しても頭に入らない。一緒に勉強してくれる？"),T("혼자 밤새우면 생각이 엉켜. 옆에 있어줘.","Staying up alone tangles my thoughts. Stay beside me.","一人で夜更かしすると考えが絡まる。そばにいて。")],
 sport:[T("몸이 무거워. 같이 운동 시작하자, 러닝부터.","My body feels heavy. Let's start exercising, running first.","体が重い。一緒に運動始めよう、まずはランニング。"),T("밤에만 깨어 있으니까 몸이 무거워. 같이 뛰자.","Being awake only at night makes me sluggish. Run with me.","夜だけ起きてるから体が重い。一緒に走ろう。")],
 festival:[T("축제 부스 일손 부족해. 사람 많은 건 떨리지만 같이 가줄래?","Festival booth is short-handed. Crowds scare me, but come with me?","祭りのブース、人手不足。人混みは怖いけど一緒に来てくれる？"),T("사람 많은 곳은 떨리는데, 너랑이면 괜찮을 것 같아.","Crowds make me nervous, but with you I think I'll be okay.","人が多い場所は震えるけど、君となら大丈夫そう。")],
 hobby:[T("새 취미 시작했어. 조용히 같이 해볼래? 서툴러도 괜찮아.","I started a new hobby. Try it quietly with me? Clumsy is okay.","新しい趣味始めた。静かに一緒にやってみない？下手でも大丈夫。"),T("서툰 채로 시작해도 괜찮아. 같이 해보자.","It's okay to start clumsy. Let's try together.","不慣れなまま始めても大丈夫。一緒にやろう。")],
 gift:[T("친구 생일 선물 고민이야. 마음이 전해질 걸로 같이 골라줘.","I need a birthday gift. Help me pick one that carries my heart.","友達の誕生日プレゼント悩んでる。気持ちが伝わるやつ一緒に選んで。"),T("마음이 전해지는 선물이면 좋겠어. 같이 골라줘.","I hope it's a gift that carries my heart. Choose with me.","気持ちが伝わるプレゼントがいいな。一緒に選んで。")],
 misunderstand:[T("어제 답장 없어서 새벽까지 기다렸어. 무슨 일 있었어?","No reply yesterday, I waited till dawn. Did something happen?","昨日返信なくて明け方まで待った。何かあったの？"),T("새벽까지 기다렸어. 무슨 일 있었어?","I waited until dawn. Was something wrong?","夜明けまで待ってた。何かあった？")],
 cheer:[T("내일 중요한 날인데 잠이 안 와. 네 목소리로 응원해줄래?","Tomorrow's big and I can't sleep. Cheer me with your voice?","明日大事な日で眠れない。君の声で応援してくれる？"),T("잠이 안 오는 밤이야. 네 목소리면 조금 나을 것 같아.","It's a sleepless night. Your voice might make it a little better.","眠れない夜。君の声なら少し良くなりそう。")],
},
 ans:[T("“같이 해준다고 하니까, 마음이 먼저 놓여.”","“Hearing you'll join me settles my heart first.”","“一緒にやってくれるって聞いて、心がまず落ち着く。”"),T("“돈으로 해결해준다고? 그 마음만으로도 고마워.”","“You'd solve it with money? The thought alone means a lot.”","“お金で解決してくれるの？その気持ちだけでもありがとう。”"),T("“그런 말은 어떻게 생각해? 조금 웃었어.”","“How did you think of that? It made me smile a little.”","“そんな言葉どう思いつくの？少し笑った。”")],
 resp:[T("“배려해줘서 고마워. 오늘 밤은 덜 외롭겠어.”","“Thank you for caring. Tonight will feel less lonely.”","“気遣ってくれてありがとう。今夜は少し寂しくなさそう。”"),T("“같이 있어주니까 시간이 따뜻하게 가.”","“With you here, time passes warmly.”","“一緒にいてくれると、時間が温かく過ぎる。”")],
 res:[T("“오늘은 우유 내가 살게. 고마워서 그래.”","“Milk is on me today. Because I'm grateful.”","“今日は牛乳奢るね。ありがたくて。”"),T("“다음 새벽에도, 또 보자.”","“Next dawn, let's meet again.”","“次の夜明けにも、また会おう。”")],
 costume:T("“그 옷 입고 왔네. 오늘은 내가 먼저 알아봤어.”","“You wore that outfit. Today, I noticed you first.”","“その服着てきたね。今日は私が先に気づいた。”")},
jiho:{open:{
 favor:[T("저, 카페 대타 부탁받았는데 같이 가주실래요?","Um, I got asked to cover a cafe shift. Would you come with me?","あの、カフェの代わりを頼まれて。一緒に行ってもらえますか？"),T("끝나면 따뜻한 밥은 제가 꼭 살게요.","When it's over, dinner's on me, I promise.","終わったら温かいご飯は必ず奢りますね。")],
 worry:[T("요즘 다들 앞서가는데 저만 멈춘 기분이에요.","Everyone's moving ahead lately, and I feel stuck.","最近みんな進んでるのに、私だけ止まってる気がして。"),T("이 얘기는… 다른 사람한텐 못 하겠더라고요.","This is something I couldn't tell anyone else.","この話は…他の人にはできなくて。")],
 rival:[T("옆 팀이 먼저 무대에 선대요. 좀 분하네요.","The other team performs first. It's a little frustrating.","隣のチームが先に舞台に立つそうです。少し悔しいですね。"),T("저희, 그래도 괜찮을까요? 솔직히 걱정돼요.","Do you think we'll be okay? Honestly, I'm worried.","私たち、大丈夫でしょうか。正直心配です。")],
 chance:[T("어, 우연히 마주쳤네요. 책 찾고 있었어요.","Oh, fancy meeting you. I was looking for a book.","あ、偶然ですね。本を探していたんです。"),T("잠깐 시간 있으세요? 캔커피라도 사 드릴게요.","Do you have a moment? Let me buy you a canned coffee.","少し時間ありますか？缶コーヒーでも奢ります。")],
 money:[T("카드값 보고 깜짝 놀랐어요. 이게 맞나요?","I saw my card bill and froze. Can this be right?","カードの請求を見て驚きました。これ、本当ですか？"),T("돈 관리는 어떻게 하세요? 야무지실 것 같아요.","How do you manage money? You seem so careful with it.","お金の管理、どうしてますか？しっかりしてそうです。")],
 study:[T("시험이 코앞인데 머리에 하나도 안 들어와요.","The exam is right here and nothing sticks in my head.","試験が近いのに、全然頭に入らなくて。"),T("괜찮으시면 같이 공부해 주실 수 있을까요?","If it's okay, could we study together?","よければ、一緒に勉強してもらえますか？")],
 sport:[T("몸이 무거워서요. 같이 운동 시작해 볼래요?","My body feels heavy. Shall we start exercising together?","体が重くて。一緒に運動を始めませんか？"),T("가볍게 러닝부터요. 끝나면 편의점 들러요.","Just a light run first. We can stop by the store after.","軽くランニングから。終わったらコンビニに寄りましょう。")],
 festival:[T("축제 부스에 일손이 부족하대요. 도와주실래요?","The festival booth is short-handed. Could you help?","祭りの屋台が人手不足だそうです。手伝ってもらえますか？"),T("축제 날엔 제가 제대로 놀아 드릴게요.","On festival day, I'll make sure you have a great time.","祭りの日は、私がしっかり楽しませますね。")],
 hobby:[T("새 취미를 시작했어요. 같이 해 보실래요?","I started a new hobby. Would you try it with me?","新しい趣味を始めました。一緒にやってみませんか？"),T("처음엔 다 서툰 거잖아요. 천천히 해요, 우리.","Everyone's clumsy at first. Let's take it slowly.","最初はみんな不器用ですよね。ゆっくりやりましょう。")],
 gift:[T("친구 생일 선물이 고민이에요. 안목을 믿어요.","I'm stuck on a friend's birthday gift. I trust your taste.","友達の誕生日プレゼントで悩んでて。センスを信じてます。"),T("예산은 적지만, 마음은 제대로 전하고 싶어요.","My budget is small, but I want the feeling to land.","予算は少ないけど、気持ちはちゃんと伝えたくて。")],
 misunderstand:[T("어제 답장이 없어서 조금 서운했어요.","No reply yesterday... I felt a little hurt, honestly.","昨日返事がなくて、少し寂しかったです。"),T("자꾸 신경 쓰여서요. 제가 뭔가 잘못했나요?","It kept bothering me. Did I do something wrong?","ずっと気になって。私、何か間違えましたか？")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와요.","Tomorrow's a big day and I'm too nervous to sleep.","明日大事な日で、緊張して眠れません。"),T("한마디만 응원해 주시면 힘이 날 것 같아요.","Just one word of encouragement would give me strength.","一言応援してもらえたら、力が出そうです。")],
},
 ans:[T("“정말요? 고마워요. 끝나면 밥 꼭 살게요.”","“Really? Thank you. Dinner's on me after, promise.”","「本当ですか？ありがとう。終わったらご飯奢りますね。」"),T("“돈까지 쓰게 해서 미안해요. 제가 갚을게요.”","“Sorry to make you spend money. I'll pay you back.”","「お金まで使わせてごめんなさい。必ず返します。」"),T("“역시 든든하네요. 캔커피는 제가 준비할게요.”","“You're so reliable. I'll have the canned coffee ready.”","「やっぱり頼りになります。缶コーヒーは用意しますね。」")],
 resp:[T("“그렇게 챙겨 주시니 마음이 놓여요.”","“You looking out for me like this puts me at ease.”","「そうやって気遣ってくれると、安心します。」"),T("“같이 해 주셔서 고마워요. 혼자보단 낫네요.”","“Thank you for doing this with me. Better than alone.”","「一緒にやってくれてありがとう。一人よりずっといいです。」")],
 res:[T("“오늘 덕분에 마음이 따뜻해졌어요.”","“Thanks to you, my heart feels warm today.”","「今日はおかげで心が温かくなりました。」"),T("“다음엔 제가 먼저 챙길게요. 약속이에요.”","“Next time I'll look after you first. That's a promise.”","「次は私が先に気遣いますね。約束です。」")],
 costume:T("“어, 그 옷… 저 좋아하는 스타일인 거 아셨어요?”","“Oh, that outfit... did you know it's just my style?”","「あ、その服…私の好みだって知ってましたか？」")},
derek:{open:{
 favor:[T("야, 카페 대타 뛰어야 해! 같이 가줄래?","Hey, I gotta cover a cafe shift! Come with me?","おい、カフェの代わりに入るんだ！一緒に来てくれる？"),T("끝나면 고기 든든하게 쏜다, 약속!","Afterward, meat's on me, big time. Promise!","終わったら肉をがっつり奢る、約束だ！")],
 worry:[T("다들 앞서가는데 나만 멈춘 기분이야. 땀 흘리면 좀 나을까?","Everyone's ahead, I feel stuck. Would sweating it out help?","みんな前に進むのに私だけ止まってる。汗かけば少しマシかな？"),T("이 얘기, 너한테만 하는 거다. 알지?","This stays between us, yeah? Only telling you.","この話、お前にだけだぞ。わかってるよな？")],
 rival:[T("옆 팀이 먼저 무대에 선대. 아, 분하다!","The other team hits the stage first. Ugh, so frustrating!","隣のチームが先に舞台だって。あー、悔しい！"),T("그래도 우리 괜찮겠지? 드럼처럼 밀어붙이자!","But we'll be fine, right? Let's pound through like drums!","でも俺たちは大丈夫だよな？ドラムみたいに押し切ろう！")],
 chance:[T("오, 마주쳤네! 책 찾다 땀날 뻔했어.","Oh, ran into you! Hunting this book nearly made me sweat.","お、会ったな！本探しで汗かくところだった。"),T("잠깐 시간 있어? 시원하게 한 바퀴 돌자!","Got a minute? Let's take a quick spin around!","少し時間ある？さっぱり一回りしようぜ！")],
 money:[T("카드값 보고 눈 튀어나올 뻔했어!","Saw my card bill and my eyes nearly popped out!","カードの請求見て目が飛び出るかと思った！"),T("돈 관리 어떻게 해? 너 야무지게 모을 것 같아.","How do you manage money? Bet you save like a pro.","金の管理どうしてる？お前、しっかり貯めそうだ。")],
 study:[T("시험 코앞인데 머리에 하나도 안 들어와!","Exam's right here and nothing's going in my head!","試験が近いのに頭に何も入らない！"),T("같이 공부하자! 땀 흘리듯 외워버리자고.","Study with me! Let's sweat it into memory.","一緒に勉強しよう！汗かくみたいに覚えちまおう。")],
 sport:[T("몸이 무겁다, 무거워! 같이 운동 시작하자.","My body's heavy, heavy! Let's start training together.","体が重い、重い！一緒に運動を始めよう。"),T("러닝부터 시원하게! 땀 빼면 기분 최고야.","Start with a run, full blast! Sweating feels amazing.","ランニングから思い切り！汗かけば最高だ。")],
 festival:[T("축제 부스 일손 부족하대! 도와줄 수 있어?","Festival booth's short-handed! Can you help out?","祭りの屋台、人手不足だって！手伝えるか？"),T("축제 날엔 내가 무대처럼 신나게 놀아줄게!","On festival day, I'll make it feel like a stage!","祭りの日は舞台みたいに盛り上げてやる！")],
 hobby:[T("새 취미 시작했어! 같이 해보자, 어때?","Started a new hobby! Try it with me, how about it?","新しい趣味始めた！一緒にやろう、どうだ？"),T("처음엔 다 서툴러. 부딪히면서 느는 거야!","Everyone's clumsy at first. You learn by crashing in!","最初はみんな不器用だ。ぶつかりながら上達するんだ！")],
 gift:[T("친구 생일 선물 고민이야. 네 안목 믿는다!","Stuck on a friend's birthday gift. I trust your taste!","友達の誕生日プレゼントで悩んでる。お前のセンス信じてる！"),T("예산은 적어. 그래도 빵 터지게 하고 싶어!","Budget's small, but I want it to land big!","予算は少ない。でもドカンと喜ばせたい！")],
 misunderstand:[T("어제 답장 없어서 서운했다, 솔직히!","No reply yesterday hurt, honestly!","昨日返事なくて寂しかった、正直！"),T("자꾸 신경 쓰이잖아. 내가 뭐 잘못했어?","It keeps bugging me. Did I mess something up?","ずっと気になるだろ。俺、何かやらかしたか？")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와!","Tomorrow's huge and I'm too wired to sleep!","明日大事な日で、緊張して眠れない！"),T("응원 한 방만 해줘! 그럼 무대처럼 뛸게.","Give me one big cheer! Then I'll fly like it's a stage.","応援を一発くれ！そしたら舞台みたいに跳ぶから。")],
},
 ans:[T("“좋아, 가자! 같이 뛰면 뭐든 재밌어.”","“Yes, let's go! Anything's fun with you beside me.”","「よし、行こう！一緒なら何でも楽しい。」"),T("“돈 쓰는 답이네? 시원하다, 내가 갚을게!”","“Spending money, huh? Bold! I'll pay you back!”","「金を使う答えか？豪快だな、俺が返す！」"),T("“오, 재치 있는데? 역시 넌 내 페이스야.”","“Oh, sharp one! You're right on my tempo.”","「お、気が利いてるな？やっぱり俺のペースだ。」")],
 resp:[T("“챙겨줘서 고맙다. 마음까지 땀 나네.”","“Thanks for looking out. Even my heart's sweating.”","「気遣ってくれてありがとう。心まで汗かくぜ。」"),T("“같이 해주니 리듬이 산다! 최고야.”","“With you in, the rhythm comes alive! The best.”","「一緒にやってくれるとリズムが生きる！最高だ。」")],
 res:[T("“오늘 진짜 시원했다. 또 같이 뛰자!”","“Today felt amazing. Let's run it again!”","「今日は本当に爽快だった。また一緒に走ろう！」"),T("“졌어도 즐거웠어. 다음 무대에서 보자!”","“Even losing was fun. See you at the next stage!”","「負けても楽しかった。次の舞台で会おう！」")],
 costume:T("“오, 그 옷! 내 취향 저격인 거 알았어?”","“Whoa, that outfit! Knew it was exactly my type?”","「お、その服！俺の好みど真ん中だって知ってた？」")},
orion:{open:{
 favor:[T("카페 대타라니, 지구의 부탁은 참 소박해.","A cafe shift cover. Earth's favors are so quaint.","カフェの代わりとは、地球の頼みは慎ましいね。"),T("같이 가줄래? 끝나면 밥은 내가 살게.","Come with me? Dinner's on me when it's done.","一緒に来てくれる？終わったらご飯は奢るよ。")],
 worry:[T("다들 앞서가는데 나만 멈춘 기분이야. 지구인은 원래 이런가?","Everyone moves ahead, I feel stuck. Are Earthlings always like this?","みんな前に進むのに私だけ止まってる。地球人はいつもこうなのか？"),T("너한테만 하는 얘기야. 별에도 비밀이 있지.","Only telling you. Even stars keep secrets.","君にだけの話だ。星にも秘密はある。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 분하지 않아?","The other team takes the stage first. Annoying, isn't it?","隣のチームが先に舞台だって。悔しくない？"),T("우리 괜찮을까? 궤도가 어긋난 기분이야.","Will we be fine? Feels like our orbit slipped.","私たちは大丈夫かな？軌道がずれた気分だ。")],
 chance:[T("궤도가 겹쳤네. 책 찾는 중이었어.","Our orbits overlapped. I was hunting a book.","軌道が重なったね。本を探していたんだ。"),T("잠깐 시간 있어? 지구의 우연, 나쁘지 않네.","Got a moment? Earth's coincidences aren't bad.","少し時間ある？地球の偶然も悪くないね。")],
 money:[T("카드값 보고 놀랐어. 지구의 숫자는 잔인해.","My card bill startled me. Earth's numbers are cruel.","カードの請求に驚いた。地球の数字は残酷だね。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem the saving type.","お金の管理はどうしてる？君はしっかり貯めそうだ。")],
 study:[T("시험이 코앞인데 머리에 안 들어와.","The exam looms and nothing enters my head.","試験が近いのに頭に入ってこない。"),T("같이 공부해줄래? 정해진 틀은 싫지만.","Study with me? I hate fixed frames, but still.","一緒に勉強してくれる？決まった枠は嫌いだけど。")],
 sport:[T("몸이 무거워. 중력이 오늘따라 성가셔.","My body feels heavy. Gravity's extra annoying today.","体が重い。今日は重力がやけに煩わしい。"),T("같이 운동 시작하자. 러닝부터, 가볍게.","Let's start exercising. A light run first.","一緒に運動を始めよう。軽くランニングから。")],
 festival:[T("축제 부스 일손이 부족하대. 지구의 축제, 구경 삼아 도와줄래?","Festival booth is short-handed. Help out, Earth festival sightseeing included.","祭りのブース、人手不足だって。地球の祭り見物がてら手伝う？"),T("축제 날엔 내가 놀아줄게. 별빛 보증으로.","On festival day, I'll entertain you. Starlight guaranteed.","祭りの日は私が楽しませる。星明かり保証で。")],
 hobby:[T("새 취미를 시작했어. 같이 해볼래?","I started a new hobby. Care to join me?","新しい趣味を始めた。一緒にやってみる？"),T("처음엔 다 서툴러. 별도 처음엔 먼지였지.","Everyone's clumsy at first. Stars began as dust.","最初はみんな不器用だ。星も最初は塵だった。")],
 gift:[T("친구 생일 선물 고민이야. 네 안목 믿어.","A friend's birthday gift puzzles me. I trust your taste.","友達の誕生日プレゼントで悩んでる。君のセンスを信じる。"),T("예산은 적어. 지구의 지갑은 얇거든.","Budget's small. Earthly wallets run thin.","予算は少ない。地球の財布は薄いからね。")],
 misunderstand:[T("어제 답장 없어서 서운했어, 의외로.","No reply yesterday stung, surprisingly.","昨日返事がなくて、意外と寂しかった。"),T("자꾸 신경 쓰여. 궤도에 네가 걸렸나 봐.","It keeps nagging me. You must be caught in my orbit.","ずっと気になる。君が私の軌道に引っかかったらしい。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 별이라도 세어볼까?","Tomorrow's big, too nervous to sleep. Shall I count stars?","明日大事な日で緊張して眠れない。星でも数えようか？"),T("응원해줄래? 별자리보다 네 말이 듣고 싶어.","Cheer for me? I'd rather hear you than the constellations.","応援してくれる？星座より君の言葉が聞きたい。")],
},
 ans:[T("“같이 하겠다고? 지구인치고 용감하네.”","“You'll join me? Brave, for an Earthling.”","「一緒にやるって？地球人にしては勇敢だね。」"),T("“돈으로 해결? 실용적이야, 마음에 들어.”","“Solving it with money? Practical. I like it.”","「金で解決？実用的だね、気に入った。」"),T("“재치 있네. 별자리도 방금 흔들렸어.”","“Clever. Even the constellations just trembled.”","「気が利いてるね。星座も今揺れたよ。」")],
 resp:[T("“배려라니, 지구의 온도는 따뜻하네.”","“Such care. Earth's temperature runs warm.”","「気遣いとは、地球の温度は温かいね。」"),T("“함께하니 궤도가 안정되는 기분이야.”","“With you here, my orbit feels stable.”","「一緒だと軌道が安定する気分だ。」")],
 res:[T("“오늘의 별, 너랑 겹쳐서 나쁘지 않았어.”","“Tonight's stars overlapped with you. Not bad.”","「今日の星、君と重なって悪くなかった。」"),T("“다음 밤에도 심심하진 않겠어. 기대해.”","“Next night won't bore me either. Look forward to it.”","「次の夜も退屈しなさそうだ。楽しみにしてて。」")],
 costume:T("“그 옷, 내 취향을 수집한 거야? 영리하네.”","“That outfit—did you collect my taste? Clever.”","「その服、私の好みを収集したの？賢いね。」")},
adam:{open:{
 favor:[T("카페 대타 요청이 들어왔다. 같이 가줄래?","A cafe cover request came in. Will you come with me?","カフェの代わりの依頼が来た。一緒に行ってくれる？"),T("종료 후 식사는 내가 책임진다. 계획대로.","Afterward, dinner is on me. As planned.","終了後の食事は私が責任を持つ。計画通りだ。")],
 worry:[T("다들 앞서가는데 나만 멈춘 기분이다.","Everyone advances; I feel like the only one stopped.","みんな進むのに、私だけ止まっている気分だ。"),T("너에게만 말한다. 방향을 다시 잡고 싶다.","I'm telling only you. I want to reset my direction.","君にだけ言う。方向を立て直したい。")],
 rival:[T("옆 팀이 먼저 무대에 선다. 분하다.","The other team takes the stage first. It stings.","隣のチームが先に舞台に立つ。悔しい。"),T("우리 괜찮을까? 변수부터 점검하자.","Will we be fine? Let's check the variables first.","私たちは大丈夫か？まず変数を点検しよう。")],
 chance:[T("동선이 겹쳤군. 책을 찾는 중이었다.","Our routes crossed. I was looking for a book.","動線が重なったな。本を探していたところだ。"),T("잠깐 시간 있나? 일정에 여유가 있다.","Do you have a moment? My schedule has room.","少し時間はあるか？予定に余裕がある。")],
 money:[T("카드값을 보고 놀랐다. 계획 밖의 수치다.","The card bill surprised me. An off-plan figure.","カードの請求に驚いた。計画外の数値だ。"),T("돈 관리는 어떻게 하나? 넌 야무질 것 같다.","How do you manage money? You seem meticulous.","お金の管理はどうしてる？君はしっかりしてそうだ。")],
 study:[T("시험이 코앞인데 머리에 들어오지 않는다.","The exam is near, yet nothing is settling in.","試験が近いのに、頭に入ってこない。"),T("같이 공부해줄래? 계획표를 새로 짜자.","Study with me? Let's redraw the plan together.","一緒に勉強してくれる？計画表を組み直そう。")],
 sport:[T("몸이 무겁다. 운동 계획을 시작하자.","My body feels heavy. Let's start a training plan.","体が重い。運動計画を始めよう。"),T("러닝부터다. 목표는 작게, 방향은 정확히.","Running first. Small goals, precise direction.","ランニングからだ。目標は小さく、方向は正確に。")],
 festival:[T("축제 부스에 일손이 부족하다. 도와줄래?","The festival booth lacks hands. Will you help?","祭りの屋台が人手不足だ。手伝ってくれる？"),T("축제 날은 내가 책임지고 놀아주겠다.","On festival day, I'll see that you enjoy it.","祭りの日は私が責任を持って楽しませる。")],
 hobby:[T("새 취미를 시작했다. 같이 해보겠나?","I've started a new hobby. Will you try it with me?","新しい趣味を始めた。一緒にやってみるか？"),T("처음엔 다 서툴다. 단계별로 가면 된다.","Everyone starts clumsy. Step by step is enough.","最初はみんな不器用だ。段階を踏めばいい。")],
 gift:[T("친구 생일 선물이 고민이다. 네 안목을 믿는다.","A friend's birthday gift concerns me. I trust your taste.","友達の誕生日プレゼントで悩んでいる。君のセンスを信じる。"),T("예산은 적다. 범위 안에서 최적을 찾자.","The budget is small. Let's find the optimum within it.","予算は少ない。範囲内で最適を探そう。")],
 misunderstand:[T("어제 답장이 없어서 서운했다. 솔직히 말하지.","No reply yesterday left me hurt. I'll be honest.","昨日返事がなくて寂しかった。正直に言おう。"),T("자꾸 신경 쓰인다. 원인을 확인하고 싶다.","It keeps occupying my mind. I want to confirm why.","ずっと気になる。原因を確認したい。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 온다.","Tomorrow is important, and tension keeps me awake.","明日大事な日で、緊張して眠れない。"),T("응원해줄래? 네 한마디면 방향이 잡힌다.","Will you cheer for me? One word sets my direction.","応援してくれる？君の一言で方向が定まる。")],
},
 ans:[T("“같이 하겠다니, 계획이 완성됐다.”","“You'll join me. Then the plan is complete.”","「一緒にやるとは、計画が完成した。」"),T("“비용을 쓰겠다는 판단, 합리적이다.”","“Choosing to spend— a rational decision.”","「費用を使う判断、合理的だ。」"),T("“재치 있는 답이다. 목표에 정확히 닿았다.”","“A sharp answer. It hit the target precisely.”","「気が利いた答えだ。目標に正確に届いた。」")],
 resp:[T("“배려 고맙다. 일정이 안정됐다.”","“Thank you for the care. My schedule feels stable.”","「気遣いありがとう。予定が安定した。」"),T("“함께하니 목표까지의 거리가 줄었다.”","“With you, the distance to the goal shrank.”","「一緒だと目標までの距離が縮んだ。」")],
 res:[T("“오늘의 방향은 옳았다. 너 덕분이다.”","“Today's direction was right. Thanks to you.”","「今日の方向は正しかった。君のおかげだ。」"),T("“계획표 다음 칸에도 네 이름을 두겠다.”","“I'll keep your name in the next slot of my plan.”","「計画表の次の欄にも君の名前を置こう。」")],
 costume:T("“그 옷, 내 취향을 정확히 겨냥했군.”","“That outfit aimed precisely at my taste.”","「その服、私の好みを正確に狙ったな。」")},
gangsan:{open:{
 favor:[T("왜 카페 대타는 늘 갑자기 올까? 같이 가줄래?","Why do cafe cover requests always come suddenly? Come with me?","なぜカフェの代わりはいつも突然来るんだろう？一緒に来てくれる？"),T("끝나고 밥 살게. 그건 확실한 법칙이야.","Dinner's on me after. That's a fixed law.","終わったらご飯奢る。それは確かな法則だ。")],
 worry:[T("왜 다들 앞서가는데 나만 멈춘 기분일까?","Why does everyone move ahead while I feel stopped?","なぜみんな進むのに私だけ止まった気分なんだろう？"),T("너한테만 하는 얘기야. 같이 생각해줄래?","Only telling you. Will you think it through with me?","君にだけの話だ。一緒に考えてくれる？")],
 rival:[T("왜 옆 팀이 먼저 무대에 설까? 분해.","Why does the other team take the stage first? It stings.","なぜ隣のチームが先に舞台なんだろう？悔しい。"),T("우리 괜찮을까? 확률로 따지면 어때?","Will we be okay? What do the odds say?","私たちは大丈夫かな？確率で言うとどう？")],
 chance:[T("왜 하필 여기서 마주칠까? 책 찾는 중이었어.","Why meet right here of all places? I was book-hunting.","なぜよりによってここで会うんだろう？本を探していたんだ。"),T("잠깐 시간 있어? 우연도 계산될까 궁금해.","Got a moment? I wonder if chance can be calculated.","少し時間ある？偶然も計算できるか気になる。")],
 money:[T("카드값 보고 놀랐어. 왜 숫자는 늘 클까?","My card bill shocked me. Why are numbers always big?","カードの請求に驚いた。なぜ数字はいつも大きいんだろう？"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a careful saver.","お金の管理はどうしてる？君はしっかり貯めそうだ。")],
 study:[T("시험 코앞인데 왜 머리에 안 들어올까?","The exam is near—why won't anything stick?","試験が近いのに、なぜ頭に入らないんだろう？"),T("같이 공부해줄래? 답은 같이 찾자.","Study with me? Let's find the answers together.","一緒に勉強してくれる？答えは一緒に探そう。")],
 sport:[T("몸이 왜 이렇게 무거울까? 같이 운동하자.","Why does my body feel so heavy? Let's exercise together.","体がなぜこんなに重いんだろう？一緒に運動しよう。"),T("러닝부터 시작할까? 중력과 협상해 보자.","Start with running? Let's negotiate with gravity.","ランニングから始める？重力と交渉してみよう。")],
 festival:[T("축제 부스 일손이 부족하대. 왜 하필 우리한테 왔을까?","Festival booth is short-handed. Why did it land on us, I wonder?","祭りのブース、人手不足だって。なぜ私たちのところに来たんだろう？"),T("축제 날엔 내가 놀아줄게. 궤도를 벗어나 보자.","On festival day, I'll entertain you. Let's leave our orbit.","祭りの日は私が楽しませる。軌道を外れてみよう。")],
 hobby:[T("새 취미 시작했어. 같이 해볼래?","I started a new hobby. Want to try it together?","新しい趣味を始めた。一緒にやってみる？"),T("처음엔 다 서툴지 않아? 우주도 그랬을 거야.","Isn't everyone clumsy at first? The universe was too.","最初はみんな不器用じゃない？宇宙もそうだったはず。")],
 gift:[T("친구 생일 선물, 뭐가 좋을까? 네 안목 믿어.","What gift suits my friend? I trust your taste.","友達の誕生日プレゼント、何がいいかな？君のセンスを信じる。"),T("예산은 적어. 작은 질량으로 큰 감동 가능할까?","Budget's small. Can small mass move a heart greatly?","予算は少ない。小さな質量で大きく感動させられるかな？")],
 misunderstand:[T("어제 답장 없어서 서운했어. 왜 그랬을까?","No reply yesterday hurt. Why was that?","昨日返事がなくて寂しかった。なぜだろう？"),T("자꾸 신경 쓰여. 이 감정, 뭐라고 불러야 할까?","It keeps nagging me. What should I call this feeling?","ずっと気になる。この気持ち、何と呼べばいいかな？")],
 cheer:[T("내일 중요한 날인데 왜 잠이 안 올까?","Tomorrow matters—why can't I sleep?","明日大事な日なのに、なぜ眠れないんだろう？"),T("응원해줄래? 네 말이면 궤도가 잡힐 것 같아.","Cheer for me? Your words might steady my orbit.","応援してくれる？君の言葉なら軌道が定まりそうだ。")],
},
 ans:[T("“같이 하겠다고? 왜 그렇게 생각했어?”","“You'll join me? Why did you decide that?”","「一緒にやるって？なぜそう思ったの？」"),T("“돈을 쓰겠다는 거야? 그 해법, 흥미롭네.”","“Spending money? That solution is interesting.”","「お金を使うってこと？その解法、面白いね。」"),T("“재치 있네. 그 답, 어떤 원리에서 나왔어?”","“Clever. What principle did that answer come from?”","「気が利いてるね。その答え、どんな原理から出たの？」")],
 resp:[T("“배려해줘서 고마워. 마음의 엔트로피가 줄었어.”","“Thanks for the care. My mind's entropy decreased.”","「気遣ってくれてありがとう。心のエントロピーが減った。」"),T("“함께하니 답이 가까워지는 느낌이야.”","“With you, the answer feels closer.”","「一緒だと答えが近づく感じがする。」")],
 res:[T("“오늘 질문 하나는 풀린 것 같아. 고마워.”","“One question feels solved today. Thank you.”","「今日は質問が一つ解けた気がする。ありがとう。」"),T("“다음 질문도 같이 찾을래? 우주만큼 남았어.”","“Find the next question with me? A universe remains.”","「次の質問も一緒に探す？宇宙ほど残ってる。」")],
 costume:T("“그 옷, 왜 내 취향인 줄 알았어? 궁금해.”","“That outfit—how did you know it's my taste? Curious.”","「その服、なぜ私の好みだとわかったの？気になる。」")},
luca:{open:{
 favor:[T("카페 대타 부탁받았는데, 혼자선 주문에 파묻힐 것 같아.","I got asked to cover a café shift, and orders will bury me alone.","カフェの代打頼まれて、一人じゃ注文に埋もれそう。"),T("같이 가줄래? 끝나면 브런치 한 접시 제대로 쏠게.","Come with me? Afterward, I'll plate you a proper brunch.","一緒に来て？終わったらブランチ一皿ごちそうする。")],
 worry:[T("요즘 다들 앞서가는데 나만 식은 팬 위에 있는 기분이야.","Everyone's moving ahead, and I feel stuck on a cold pan.","みんな進んでるのに、僕だけ冷めたフライパンの上みたい。"),T("이 얘기 너한테만 하는 거야. 소스처럼 새면 안 돼.","I'm only telling you this. Don't let it leak like sauce.","君にだけ話すんだ。ソースみたいに漏らさないで。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 김이 확 오르네, 분해서.","The other team performs first. I'm steaming, honestly.","隣のチームが先に立つって。悔しくて湯気が立つよ。"),T("우리 차례, 맛있게 해낼 수 있을까? 솔직히 말해줘.","Can we serve our turn up right? Tell me honestly.","僕たちの番、美味しく決められるかな？正直に言って。")],
 chance:[T("어, 여기서 마주치네? 책 찾는 중인데 메뉴판보다 어렵다.","Oh, fancy meeting you here. Finding this book is harder than a menu.","あ、ここで会うなんて。本探し、メニューより難しい。"),T("잠깐 시간 있어? 찾으면 커피 한 잔은 내가 살게.","Got a minute? If we find it, coffee's on me.","少し時間ある？見つけたらコーヒーおごるよ。")],
 money:[T("카드값 보고 깜짝 놀랐어. 재료비보다 더 나왔더라.","My card bill shocked me. Worse than ingredient costs.","カード代見て驚いた。材料費より高かった。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a tidy saver.","お金の管理どうしてる？君はきっちり貯めそう。")],
 study:[T("시험 코앞인데 머리에 안 들어와. 반죽이 안 부푸는 느낌이야.","The exam's close and nothing sticks, like dough that won't rise.","試験が近いのに頭に入らない。膨らまない生地みたい。"),T("같이 공부해줄래? 끝나면 야식으로 파스타 해줄게.","Study with me? I'll make pasta for a late-night snack after.","一緒に勉強して？終わったら夜食にパスタ作るよ。")],
 sport:[T("몸이 무거워. 어제 브런치를 너무 맛있게 먹었나 봐.","My body feels heavy. Yesterday's brunch was too good, maybe.","体が重い。昨日のブランチが美味しすぎたかな。"),T("같이 운동 시작하자. 러닝부터 가볍게, 어때?","Let's start exercising together. A light run first, okay?","一緒に運動始めよう。まずは軽くランニング、どう？")],
 festival:[T("축제 부스 일손이 부족해. 주문 줄이 벌써 보이는 것 같아.","Our festival booth is short-handed. I can already see the line.","祭りの屋台、人手が足りない。行列が見える気がする。"),T("도와줄래? 축제 날엔 내가 제대로 놀아줄게.","Help me out? On festival day, I'll make it fun for you.","手伝って？祭りの日はちゃんと楽しませるよ。")],
 hobby:[T("새 취미 시작했어. 아직 간이 안 맞아서 서툴러.","I started a new hobby. Still under-seasoned and clumsy.","新しい趣味始めた。まだ味付けが合わなくて下手。"),T("같이 해보자. 처음엔 다 서툰 거, 요리도 그렇잖아.","Try it with me. Everyone's clumsy at first, like cooking.","一緒にやろう。最初はみんな下手、料理もそうだよ。")],
 gift:[T("친구 생일 선물 고민 중이야. 메뉴 고르는 것보다 어렵네.","I'm stuck on a friend's birthday gift. Harder than picking a menu.","友達の誕生日プレゼント悩んでる。メニュー選びより難しい。"),T("네 안목 믿어. 예산은 적지만 맛있어 보이는 걸로.","I trust your taste. Budget's small, but make it look delicious.","君の目利きを信じる。予算は少ないけど美味しそうなのを。")],
 misunderstand:[T("어제 답장 없어서 서운했어. 식은 음식처럼 마음이 가라앉더라.","No reply yesterday hurt. My mood sank like cold food.","昨日返事がなくて寂しかった。冷めた料理みたいに沈んだ。"),T("자꾸 신경 쓰여. 내가 뭐 잘못 간을 했나 싶어서.","It keeps bothering me. Did I season something wrong?","ずっと気になる。何か味付け間違えたかなって。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 야식이라도 같이 먹을래?","Tomorrow's big, too nervous to sleep. Midnight snack together?","明日大事な日で緊張して眠れない。夜食でも一緒にどう？"),T("응원해줄래? 네 한마디면 속이 좀 풀릴 것 같아.","Cheer me on? One word from you might settle my stomach.","応援して？君の一言で少し落ち着きそう。")],
},
 ans:[T("“좋아, 그럼 같이 먹으면서 얘기하자. 배부르면 답이 나와.”","“Okay, let's eat while we talk. Answers come when you're full.”","“いいよ、食べながら話そう。お腹いっぱいだと答えが出る。”"),T("“돈 쓰는 쪽으로 가자. 가끔은 재료에 투자해야 맛이 나.”","“Let's spend a little. Sometimes good ingredients make the dish.”","“お金使う方でいこう。たまには材料への投資が味になる。”"),T("“역시 넌 달라. 그 재치, 신메뉴 이름으로 써도 되겠다.”","“You really are different. That wit could name a new menu item.”","“やっぱり君は違う。その機転、新メニューの名前に使える。”")],
 resp:[T("“배려해줘서 고마워. 따뜻한 수프 한 그릇 같은 마음이야.”","“Thanks for being considerate. It feels like a warm bowl of soup.”","“気遣ってくれてありがとう。温かいスープみたいな気持ち。”"),T("“같이 해주니까 든든해. 역시 밥은 같이 먹어야 맛있어.”","“Doing this together feels solid. Food really is better shared.”","“一緒にやってくれると心強い。ご飯は一緒が美味しい。”")],
 res:[T("“오늘은 이걸로 충분해. 다음엔 내가 한 접시 대접할게.”","“That's enough for today. Next time, I'll serve you a plate.”","“今日はこれで十分。次は僕が一皿ごちそうする。”"),T("“좋았어, 우리 호흡 최고야. 끝나고 같이 먹자.”","“Great, our timing's perfect. Let's eat together after.”","“よし、息ぴったり。終わったら一緒に食べよう。”")],
 costume:T("“어, 그 옷 입고 왔네! 오늘 메뉴랑 찰떡이라 눈이 가.”","“Oh, you wore that! It pairs with today's menu, I can't look away.”","“あ、その服で来たね！今日のメニューとぴったりで目が行く。”")},
teo:{open:{
 favor:[T("카페 대타 요청이 들어왔어. 혼자 처리하면 병목이 생겨.","A café cover request came in. Solo, I'll hit a bottleneck.","カフェの代打依頼が来た。一人だとボトルネックになる。"),T("같이 가줄래? 끝나고 밥은 내가 계산할게. 효율적인 교환이야.","Come with me? I'll pay for food after. An efficient exchange.","一緒に来て？終わったら食事は僕が出す。効率的な交換だ。")],
 worry:[T("요즘 다들 앞서가는데 나만 멈춘 것 같아. 데이터가 그렇게 말해.","Everyone's advancing; I'm stalled. The data says so.","みんな進んでるのに僕だけ止まってる。データがそう言う。"),T("너한테만 하는 얘기야. 로그에 남기지 마.","I'm only telling you. Don't leave it in the logs.","君にだけ話す。ログに残さないで。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 순서가 불리해. 분하네.","The other team goes first. The order disadvantages us. Annoying.","隣のチームが先に立つ。順番が不利だ。悔しい。"),T("우리 괜찮을까? 확률 말고, 네 판단을 듣고 싶어.","Will we be okay? Not odds— I want your judgment.","僕たちは大丈夫かな？確率じゃなく君の判断が聞きたい。")],
 chance:[T("우연히 마주쳤네. 책 찾는 중인데 검색이 안 먹혀.","A chance encounter. I'm looking for a book; search isn't working.","偶然会ったね。本を探してるけど検索が効かない。"),T("잠깐 시간 있어? 네가 찾으면 오류율이 낮아질 것 같아.","Got a minute? With you, the error rate should drop.","少し時間ある？君がいればエラー率が下がりそう。")],
 money:[T("카드값 보고 놀랐어. 예상 범위 밖의 지출이야.","My card bill surprised me. Spending outside the expected range.","カード代に驚いた。想定範囲外の支出だ。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a disciplined saver.","お金の管理どうしてる？君はきっちり貯めそうだ。")],
 study:[T("시험이 코앞인데 입력이 안 돼. 머리가 캐시를 거부해.","The exam's near and input fails. My head rejects the cache.","試験が近いのにインプットできない。頭がキャッシュを拒む。"),T("같이 공부해줄래? 네 설명은 압축률이 좋아.","Study with me? Your explanations compress well.","一緒に勉強して？君の説明は圧縮率がいい。")],
 sport:[T("몸이 무거워. 시스템 부하가 평소보다 높아.","My body feels heavy. System load is above normal.","体が重い。システム負荷が普段より高い。"),T("같이 운동 시작하자. 러닝부터, 무리 없는 페이스로.","Let's start exercising together. Running first, at a safe pace.","一緒に運動始めよう。ランニングから、無理のないペースで。")],
 festival:[T("축제 부스 인력이 부족해. 처리 속도가 안 나와.","The festival booth is understaffed. Throughput won't hold.","祭りの屋台、人手不足だ。処理速度が出ない。"),T("도와줄래? 축제 날엔 내가 동선을 짜서 놀아줄게.","Help me? On festival day, I'll plan a route and show you around.","手伝って？祭りの日は動線を組んで案内する。")],
 hobby:[T("새 취미를 시작했어. 아직 숙련도가 낮아 비효율적이야.","I started a new hobby. Low proficiency, so it's inefficient.","新しい趣味を始めた。まだ習熟度が低く非効率だ。"),T("같이 해보자. 처음엔 다 서툴러. 그게 정상 범위야.","Try it with me. Everyone's clumsy at first. That's normal range.","一緒にやろう。最初はみんな下手。それが正常範囲だ。")],
 gift:[T("친구 생일 선물을 고르는 중이야. 변수가 너무 많아.","I'm choosing a friend's birthday gift. Too many variables.","友達の誕生日プレゼントを選んでる。変数が多すぎる。"),T("네 안목을 믿어. 예산은 적어. 최적해를 찾아줘.","I trust your taste. Budget's small. Find the optimal solution.","君の目利きを信じる。予算は少ない。最適解を探して。")],
 misunderstand:[T("어제 답장이 없었어. 서운하다는 감정이 기록됐어.","No reply yesterday. A feeling of hurt got logged.","昨日返事がなかった。寂しいという感情が記録された。"),T("자꾸 신경 쓰여. 논리로는 설명이 안 돼.","It keeps bothering me. Logic doesn't explain it.","ずっと気になる。論理では説明できない。")],
 cheer:[T("내일 중요한 일정이 있어. 긴장으로 수면 모드가 안 돼.","Tomorrow matters. Tension is blocking sleep mode.","明日大事な予定がある。緊張でスリープモードに入れない。"),T("응원해줄래? 네 말은 이상하게 안정화 효과가 있어.","Cheer me on? Your words oddly stabilize me.","応援して？君の言葉は不思議と安定化効果がある。")],
},
 ans:[T("“승인. 같이 처리하면 실패 확률이 유의미하게 낮아져.”","“Approved. Doing it together lowers failure probability significantly.”","“承認。一緒に処理すれば失敗確率が有意に下がる。”"),T("“비용을 쓰는 안도 타당해. 시간 절약분을 계산하면 이득이야.”","“Spending is valid too. Factor in time saved, and it's a gain.”","“費用を使う案も妥当だ。時間の節約を計算すれば得だ。”"),T("“그 답, 코드 리뷰에서도 통과할 수준이야. 재치가 정확해.”","“That answer would pass code review. Precise wit.”","“その答え、コードレビューでも通る。機転が正確だ。”")],
 resp:[T("“배려 고마워. 내 처리 순서가 안정됐어.”","“Thanks for the consideration. My processing order stabilized.”","“気遣いありがとう。処理順序が安定した。”"),T("“함께해줘서 고마워. 병렬 처리가 이렇게 든든할 줄은 몰랐어.”","“Thanks for joining. I didn't know parallel processing felt this reassuring.”","“一緒にいてくれてありがとう。並列処理がこんなに心強いとは。”")],
 res:[T("“종료 조건 충족. 오늘은 여기까지로 하자.”","“Termination condition met. Let's stop here for today.”","“終了条件を満たした。今日はここまでにしよう。”"),T("“결과 양호. 다음 실행도 너와 함께면 좋겠어.”","“Result: good. Next run, I'd like you with me again.”","“結果良好。次の実行も君と一緒がいい。”")],
 costume:T("“그 옷, 인식했어. 평소와 다른데 시선이 고정돼. 오류인가.”","“I registered that outfit. It's different, and my gaze locks. A bug?”","“その服、認識した。いつもと違って視線が固定される。バグか。”")},
maru:{open:{
 favor:[T("카페 대타 부탁받았어! 혼자선 팔이 두 개로도 모자라.","I got asked to cover a café shift! Two arms won't cut it alone.","カフェの代打頼まれた！一人じゃ腕二本でも足りない。"),T("같이 가줄래? 끝나고 밥은 내가 든든하게 살게.","Come with me? After, I'll buy you a filling meal.","一緒に来て？終わったらがっつりご飯おごる。")],
 worry:[T("요즘 다들 앞서가는데 나만 제자리 뛰기 하는 기분이야.","Everyone's ahead; I feel like I'm running in place.","みんな進んでるのに、僕だけその場で走ってる気分。"),T("너한테만 하는 얘기야. 지구에선 이런 말, 원래 숨기는 거지?","Only telling you. On Earth, people hide this stuff, right?","君にだけ話す。地球ではこういう話、隠すものだよね？")],
 rival:[T("옆 팀이 먼저 무대에 선대. 몸이 근질거려, 분해서.","The other team performs first. I'm itching with frustration.","隣のチームが先に立つって。悔しくて体がうずく。"),T("우리 괜찮을까? 호흡만 맞추면 될 것 같은데.","Will we be okay? If we match breathing, we should be fine.","僕たち大丈夫かな？呼吸さえ合えばいけそう。")],
 chance:[T("오, 여기서 마주치네! 책 찾는 중인데 서가가 운동장 같아.","Oh, meeting you here! Book hunting, and these shelves are a stadium.","お、ここで会うなんて！本探し中だけど棚が競技場みたい。"),T("잠깐 시간 있어? 같이 찾으면 금방 끝날 거야.","Got a minute? Together, we'll find it in no time.","少し時間ある？一緒に探せばすぐ終わる。")],
 money:[T("카드값 보고 놀랐어. 지구 돈은 체력보다 빨리 닳네.","My card bill shocked me. Earth money drains faster than stamina.","カード代に驚いた。地球のお金は体力より早く減る。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a steady saver.","お金の管理どうしてる？君はしっかり貯めそう。")],
 study:[T("시험 코앞인데 머리에 안 들어와. 몸은 준비됐는데 머리가 쉬는 중.","Exam's close, nothing sticks. Body's ready, brain's resting.","試験が近いのに頭に入らない。体は準備OK、頭が休憩中。"),T("같이 공부해줄래? 중간중간 스트레칭은 내가 맡을게.","Study with me? I'll handle the stretch breaks.","一緒に勉強して？合間のストレッチは僕が担当する。")],
 sport:[T("몸이 무거워. 오늘은 강도 낮춰서 풀어야 할 것 같아.","My body feels heavy. Today calls for low intensity.","体が重い。今日は強度を下げてほぐすべきだ。"),T("같이 운동 시작하자. 러닝부터, 네 페이스에 맞출게.","Let's start exercising together. Running first, at your pace.","一緒に運動始めよう。ランニングから、君のペースに合わせる。")],
 festival:[T("축제 부스 일손이 부족해. 이건 체력전이야.","Our festival booth is short-handed. This is an endurance match.","祭りの屋台、人手不足だ。これは体力勝負だ。"),T("도와줄래? 축제 날엔 내가 신나게 놀아줄게.","Help me out? On festival day, I'll make it a blast.","手伝って？祭りの日は思いきり楽しませる。")],
 hobby:[T("새 취미 시작했어. 몸 쓰는 거랑 달라서 자꾸 서툴러.","I started a new hobby. Unlike physical stuff, I'm clumsy at it.","新しい趣味始めた。体を使うのと違って下手なんだ。"),T("같이 해보자. 처음엔 다 서툴러, 근육도 그렇게 크잖아.","Try it with me. Everyone starts clumsy; muscles grow that way too.","一緒にやろう。最初はみんな下手、筋肉もそう育つ。")],
 gift:[T("친구 생일 선물 고민 중이야. 지구 선물 문화, 어렵네.","Stuck on a friend's birthday gift. Earth gift culture is hard.","友達の誕生日プレゼント悩んでる。地球の贈り物文化、難しい。"),T("네 안목 믿어. 예산은 적지만 마음은 무겁게.","I trust your taste. Small budget, but make the heart heavy.","君の目利きを信じる。予算は少ないけど気持ちは重く。")],
 misunderstand:[T("어제 답장 없어서 서운했어. 준비운동 없이 뛰는 기분이었어.","No reply yesterday hurt. Like running without warming up.","昨日返事がなくて寂しかった。準備運動なしで走る気分。"),T("자꾸 신경 쓰여. 심박수가 평소랑 달라.","It keeps bothering me. My heart rate's off from usual.","ずっと気になる。心拍数がいつもと違う。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 몸이 먼저 알아.","Tomorrow's big, and nerves keep me up. My body knows first.","明日大事な日で緊張して眠れない。体が先に気づく。"),T("응원해줄래? 네 목소리면 호흡이 가라앉을 것 같아.","Cheer me on? Your voice should steady my breathing.","応援して？君の声なら呼吸が落ち着きそう。")],
},
 ans:[T("“좋아, 같이 가자! 몸 풀면서 하면 뭐든 가벼워져.”","“Yes, let's go together! Warm up, and everything feels lighter.”","“いいね、一緒に行こう！体をほぐせば何でも軽くなる。”"),T("“돈 쓰는 것도 전략이지. 체력 아끼는 데 쓰면 남는 장사야.”","“Spending is strategy too. Saving stamina is a winning trade.”","“お金を使うのも戦略だ。体力を温存すれば得だよ。”"),T("“오, 그 재치 순발력 만점이야. 반사신경이 좋네.”","“Oh, that wit has perfect reflexes. Quick on your feet.”","“お、その機転、反射神経満点だね。”")],
 resp:[T("“배려해줘서 고마워. 쉬어가는 것도 재능이라더니, 네가 그걸 아네.”","“Thanks for easing up. Resting is a talent too, and you get that.”","“気遣ってくれてありがとう。休むのも才能、君は分かってる。”"),T("“같이 해주니까 힘이 나. 역시 운동도, 일도 같이 해야지.”","“With you here, I get energy. Exercise and work are better together.”","“一緒にいてくれると力が出る。運動も仕事も一緒がいい。”")],
 res:[T("“오늘은 여기까지. 잘 쉬는 것도 훈련이야.”","“That's it for today. Resting well is training too.”","“今日はここまで。よく休むのもトレーニングだ。”"),T("“좋았어! 이 호흡이면 다음도 문제없어.”","“Great! With this rhythm, next time's no problem.”","“よし！この呼吸なら次も問題ない。”")],
 costume:T("“오, 그 옷 입고 왔네! 움직임이 달라 보여서 자꾸 눈이 가.”","“Oh, you wore that! You move differently in it; my eyes keep going there.”","“お、その服で来たね！動きが違って見えて目が行く。”")},
sion:{open:{
 favor:[T("카페 대타 부탁받았어. 혼자선 소리가 자꾸 엇박으로 나가.","I was asked to cover a café shift. Alone, everything goes offbeat.","カフェの代打頼まれた。一人だと音がずれてしまう。"),T("같이 가줄래? 끝나고 밥 살게. 조용한 데로 가자.","Come with me? I'll buy dinner after. Somewhere quiet.","一緒に来て？終わったらご飯おごる。静かなところへ。")],
 worry:[T("요즘 다들 앞서가는데 나만 멈춘 것 같아. 후렴이 안 와.","Everyone moves ahead; I'm stalled. The chorus won't come.","みんな進んでるのに僕だけ止まってる。サビが来ない。"),T("너한테만 하는 얘기야. 아직 노래로도 못 만든 말이라.","Only telling you. I haven't even made it into a song yet.","君にだけ話す。まだ歌にもできてない言葉だから。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 마음이 조금 흔들려.","The other team performs first. My heart wavers a little.","隣のチームが先に立つって。心が少し揺れる。"),T("우리 괜찮을까? 네가 괜찮다고 하면 믿을 것 같아.","Will we be okay? If you say so, I think I'll believe it.","僕たち大丈夫かな？君が大丈夫と言えば信じそう。")],
 chance:[T("여기서 마주치네. 책 찾는 중인데 제목이 자꾸 흐려져.","Meeting you here. I'm hunting a book, but the title keeps blurring.","ここで会うなんて。本を探してるけど題名がぼやける。"),T("잠깐 시간 있어? 같이 찾으면 금방 찾을 것 같아.","Got a minute? With you, I feel we'll find it soon.","少し時間ある？一緒ならすぐ見つかりそう。")],
 money:[T("카드값 보고 놀랐어. 숫자만 봐도 음이 낮아지는 기분이야.","My card bill shocked me. Just seeing numbers lowers my pitch.","カード代に驚いた。数字を見るだけで音が下がる気分。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a careful saver.","お金の管理どうしてる？君はしっかり貯めそう。")],
 study:[T("시험 코앞인데 머리에 안 들어와. 가사가 안 외워지는 날 같아.","The exam's close and nothing sticks, like lyrics that won't memorize.","試験が近いのに頭に入らない。歌詞が覚えられない日みたい。"),T("같이 공부해줄래? 네 목소리면 리듬이 생길 것 같아.","Study with me? Your voice might give it rhythm.","一緒に勉強して？君の声ならリズムが生まれそう。")],
 sport:[T("몸이 무거워. 템포가 느려진 곡 같아.","My body feels heavy, like a song slowed down.","体が重い。テンポが落ちた曲みたい。"),T("같이 운동 시작하자. 러닝부터, 천천히 맞춰서.","Let's start exercising together. Running first, slowly in time.","一緒に運動始めよう。ランニングから、ゆっくり合わせて。")],
 festival:[T("축제 부스 일손이 부족해. 혼자선 화음이 안 맞아.","Our festival booth is short-handed. Alone, the harmony's off.","祭りの屋台、人手が足りない。一人じゃハーモニーが合わない。"),T("도와줄래? 축제 날엔 내 노래 제일 먼저 들려줄게.","Help me? On festival day, you'll hear my song first.","手伝って？祭りの日は僕の歌を一番に聞かせる。")],
 hobby:[T("새 취미 시작했어. 아직 음정이 자꾸 흔들려.","I started a new hobby. My pitch still wavers.","新しい趣味始めた。まだ音程が揺れてしまう。"),T("같이 해보자. 처음엔 다 서툴러, 첫 소절이 그렇잖아.","Try it with me. Everyone's clumsy at first, like a first verse.","一緒にやろう。最初はみんな下手、最初の小節みたいに。")],
 gift:[T("친구 생일 선물 고민 중이야. 마음에 맞는 음을 못 찾겠어.","I'm stuck on a friend's gift. Can't find the right note.","友達の誕生日プレゼント悩んでる。合う音が見つからない。"),T("네 안목 믿어. 예산은 적지만 마음이 전해지는 걸로.","I trust your taste. Small budget, but something that carries feeling.","君の目利きを信じる。予算は少ないけど気持ちが伝わるものを。")],
 misunderstand:[T("어제 답장 없어서 서운했어. 빈 마디가 길게 느껴졌어.","No reply yesterday hurt. The empty measure felt long.","昨日返事がなくて寂しかった。空の小節が長く感じた。"),T("자꾸 신경 쓰여. 그 침묵이 후렴처럼 돌아와.","It keeps bothering me. That silence returns like a chorus.","ずっと気になる。その沈黙がサビみたいに戻ってくる。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 노래 한 곡 들려줄까?","Tomorrow's big, too nervous to sleep. Shall I play you a song?","明日大事な日で緊張して眠れない。一曲聴かせようか？"),T("응원해줄래? 네 한마디면 음정이 잡힐 것 같아.","Cheer me on? One word from you might steady my pitch.","応援して？君の一言で音程が安定しそう。")],
},
 ans:[T("“같이 해준다면, 조용히 시작해볼게. 고마워.”","“If you'll join me, I'll start quietly. Thank you.”","“一緒にしてくれるなら、静かに始めてみる。ありがとう。”"),T("“돈 쓰는 쪽도 괜찮아. 가끔은 악보를 사는 마음으로.”","“Spending is fine too. Sometimes it's like buying sheet music.”","“お金を使う方もいい。たまには楽譜を買う気持ちで。”"),T("“그 말, 가사에 넣고 싶어. 재치가 멜로디 같아.”","“I want that line in my lyrics. Your wit feels like melody.”","“その言葉、歌詞に入れたい。機転がメロディみたい。”")],
 resp:[T("“배려해줘서 고마워. 쉼표가 있어야 곡이 숨을 쉬어.”","“Thanks for the care. A song needs rests to breathe.”","“気遣ってくれてありがとう。休符があって曲は息をする。”"),T("“같이 해주니까 화음이 맞아. 혼자보다 훨씬 따뜻해.”","“With you, the harmony fits. Much warmer than alone.”","“一緒にしてくれるとハーモニーが合う。一人よりずっと温かい。”")],
 res:[T("“오늘은 여기까지. 이 여운, 오래 남을 것 같아.”","“That's it for today. This afterglow will linger.”","“今日はここまで。この余韻、長く残りそう。”"),T("“좋았어. 다음 곡 후렴은 오늘로 지을게.”","“That was good. I'll name the next chorus after today.”","“よかった。次の曲のサビは今日の名前で作る。”")],
 costume:T("“그 옷 입고 왔네. 오늘 멜로디랑 색이 맞아서 눈이 가.”","“You wore that. Its color matches today's melody; my eyes keep going there.”","“その服で来たね。今日のメロディと色が合って目が行く。”")},
kai:{open:{
 favor:[T("카페 대타 부탁받았어. 일정표에 빈칸이 하나도 없어.","I was asked to cover a café shift. My schedule has no gaps.","カフェの代打頼まれた。予定表に空きが一つもない。"),T("같이 가줄래? 끝나고 밥은 내가 살게. 시간은 내가 맞출게.","Come with me? I'll buy food after and handle the timing.","一緒に来て？終わったらご飯おごる。時間は僕が合わせる。")],
 worry:[T("요즘 다들 앞서가는데 나만 멈춘 기분이야. 계획표가 비어 보여.","Everyone's ahead; I feel stalled. My planner looks empty.","みんな進んでるのに僕だけ止まった気分。計画表が空いて見える。"),T("너한테만 하는 얘기야. 새벽 메일에도 안 쓴 말이야.","Only telling you. I didn't even put this in my dawn mail.","君にだけ話す。明け方のメールにも書いてない言葉だ。")],
 rival:[T("옆 팀이 먼저 무대에 선대. 순서표 보고 분했어.","The other team performs first. The lineup annoyed me.","隣のチームが先に立つって。順番表見て悔しかった。"),T("우리 괜찮을까? 준비는 했는데 네 확인이 필요해.","Will we be okay? We're prepared, but I need your check.","僕たち大丈夫かな？準備はしたけど君の確認が要る。")],
 chance:[T("여기서 마주치네. 책 찾는 중인데 위치 기록이 틀렸어.","Meeting you here. I'm hunting a book; my location note was wrong.","ここで会うなんて。本を探してるけど場所の記録が違った。"),T("잠깐 시간 있어? 10분만 빌려줘. 일정은 안 밀릴게.","Got a minute? Lend me ten. I won't push your schedule.","少し時間ある？10分だけ貸して。予定は押さない。")],
 money:[T("카드값 보고 놀랐어. 가계부랑 숫자가 안 맞아.","My card bill shocked me. It doesn't match my ledger.","カード代に驚いた。家計簿と数字が合わない。"),T("돈 관리 어떻게 해? 넌 야무지게 모을 것 같아.","How do you manage money? You seem like a disciplined saver.","お金の管理どうしてる？君はきっちり貯めそうだ。")],
 study:[T("시험 코앞인데 머리에 안 들어와. 계획대로 했는데도 그래.","Exam's close, nothing sticks, even though I followed the plan.","試験が近いのに頭に入らない。計画通りやったのに。"),T("같이 공부해줄래? 시간표 짜서 효율적으로 하자.","Study with me? Let's make a timetable and be efficient.","一緒に勉強して？時間割作って効率よくやろう。")],
 sport:[T("몸이 무거워. 일정에 운동 칸을 비워둔 탓이야.","My body feels heavy. I left exercise out of the schedule.","体が重い。予定に運動の欄を空けたせいだ。"),T("같이 운동 시작하자. 러닝부터, 주 3회로 잡을까.","Let's start exercising together. Running first, three times a week?","一緒に運動始めよう。ランニングから、週3回にしようか。")],
 festival:[T("축제 부스 일손이 부족해. 인력표가 벌써 빨개졌어.","Our festival booth is short-handed. The staffing sheet's already red.","祭りの屋台、人手不足だ。人員表がもう赤くなってる。"),T("도와줄래? 축제 날엔 내가 동선 짜서 놀아줄게.","Help me? On festival day, I'll plan the route and show you around.","手伝って？祭りの日は動線を組んで案内する。")],
 hobby:[T("새 취미 시작했어. 계획은 세웠는데 손이 안 따라와.","I started a new hobby. Plan's set, but my hands won't follow.","新しい趣味始めた。計画は立てたけど手がついてこない。"),T("같이 해보자. 처음엔 다 서툴러. 일정에 넣으면 늘 거야.","Try it with me. Everyone starts clumsy. Schedule it, and you'll improve.","一緒にやろう。最初はみんな下手。予定に入れれば上達する。")],
 gift:[T("친구 생일 선물 고민 중이야. 예산표는 만들었는데 답이 없어.","Stuck on a friend's gift. I made a budget sheet, still no answer.","友達の誕生日プレゼント悩んでる。予算表は作ったのに答えがない。"),T("네 안목 믿어. 예산은 적어. 그 안에서 골라줘.","I trust your taste. Budget's small. Pick within it.","君の目利きを信じる。予算は少ない。その中で選んで。")],
 misunderstand:[T("어제 답장 없어서 서운했어. 새벽 메일을 두 번 확인했어.","No reply yesterday hurt. I checked my dawn mail twice.","昨日返事がなくて寂しかった。明け方のメールを二度確認した。"),T("자꾸 신경 쓰여. 일정에 없던 감정이라 더 그래.","It keeps bothering me. It wasn't in the schedule, so more so.","ずっと気になる。予定になかった感情だから余計に。")],
 cheer:[T("내일 중요한 날인데 긴장돼서 잠이 안 와. 준비는 끝났는데.","Tomorrow matters, nerves keep me up, even though prep is done.","明日大事な日で緊張して眠れない。準備は終わったのに。"),T("응원해줄래? 네 한마디를 내일 일정 맨 앞에 넣을게.","Cheer me on? I'll put your words first in tomorrow's schedule.","応援して？君の一言を明日の予定の最初に入れる。")],
},
 ans:[T("“좋아, 같이 하자. 시간은 내가 정리해서 알려줄게.”","“Okay, let's do it together. I'll organize the time and tell you.”","“いいよ、一緒にやろう。時間は僕が整理して知らせる。”"),T("“돈 쓰는 안도 넣어두자. 예산 안에서면 계획이 흔들리지 않아.”","“Let's include spending too. Within budget, the plan holds.”","“お金を使う案も入れよう。予算内なら計画は揺れない。”"),T("“그 재치, 새벽 메일 제목으로 써도 되겠다. 정확해.”","“That wit could headline my dawn mail. Precise.”","“その機転、明け方のメールの題名に使える。正確だ。”")],
 resp:[T("“배려해줘서 고마워. 계획에 여유가 생겼어.”","“Thanks for the care. My plan has breathing room now.”","“気遣ってくれてありがとう。計画に余裕ができた。”"),T("“같이 해주니까 일정이 아니라 하루가 됐어. 고마워.”","“With you, it became a day, not just a schedule. Thanks.”","“一緒にしてくれると予定じゃなく一日になった。ありがとう。”")],
 res:[T("“오늘 일정은 여기까지. 내일 새벽 메일로 정리해 보낼게.”","“That's today's schedule. I'll summarize it in tomorrow's dawn mail.”","“今日の予定はここまで。明日の明け方メールで整理して送る。”"),T("“좋았어. 다음 계획 맨 앞줄에 네 이름 넣어둘게.”","“Great. I'll put your name at the top of the next plan.”","“よかった。次の計画の一番上に君の名前を入れておく。”")],
 costume:T("“그 옷 입고 왔네. 오늘 일정표보다 먼저 눈에 들어왔어.”","“You wore that. It caught my eye before today's schedule did.”","“その服で来たね。今日の予定表より先に目に入った。”")},
};
function voiceOf(c){return (c&&CHAR_VOICE[c.k])||null;}
/* === 돈 버는 장면·데이트 비용·위기 반응 (2026-12-23) ===
   돈 없는 데이트 반응 유형: 이해해주는 애 / 쿨한 애 / 싫어하는 애(살짝 식음, 만회 가능).
   위기 반응 유형: 침착 / 당황 / 먼저 나섬 / 뒤에 숨음 / 농담·건조. 전부 캐릭터 설정 기준. */
const CHEAP_DATE_TYPE={soeun:'understand',jiyu:'understand',hayoon:'understand',sion:'understand',gangsan:'understand',hadi:'understand',
 chloe:'cool',luna:'cool',rachel:'cool',derek:'cool',orion:'cool',adam:'cool',teo:'cool',maru:'cool',
 mia:'dislike',jiho:'dislike',luca:'dislike',kai:'dislike',sera:'dislike',nana:'dislike'};
const CRISIS_TYPE={rachel:'calm',adam:'calm',teo:'calm',hayoon:'calm',kai:'calm',
 jiyu:'panic',sion:'panic',luna:'panic',soeun:'panic',
 chloe:'charge',derek:'charge',maru:'charge',sera:'charge',luca:'charge',
 mia:'hide',jiho:'hide',nana:'hide',orion:'joke',gangsan:'joke',hadi:'joke'};
const DATE_COST=40;
const CHAR_MONEY={
soeun:{workOpen:[T("서점 사장님이 원고 교정 알바를 구하신대. 같이 해볼래?","The bookstore owner needs help proofreading a manuscript. Want to do it with me?","本屋の店主さんが原稿の校正バイトを探してるって。一緒にやってみない？"),T("너랑 나란히 앉아 읽으면 덜 지칠 것 같아. 끝나면 수당도 있대.","Reading side by side with you would feel less tiring. And there's pay when we finish.","あなたと並んで読めば、疲れも半分になりそう。終わればお礼も出るって。")],earn:T("“수고했어. 이 돈, 오늘 우리가 읽은 문장만큼 따뜻하네.”","“Good work. This money feels as warm as the sentences we read today.”","“お疲れさま。このお金、今日読んだ文章みたいに温かいね。”"),cheap:T("“산책이면 어때. 네 손 잡고 걷는 게 제일 좋은 장면인걸.”","“A walk is fine. Holding your hand is my favorite scene anyway.”","“散歩でいいよ。あなたの手を握って歩くのが一番好きな場面だもん。”"),crisis:T("“어, 어떡해... 아니, 괜찮아. 숨 고르고 같이 보자.”","“Oh, what do we— no, it's okay. Let's breathe and look together.”","“え、どうしよう…いや、大丈夫。深呼吸して、一緒に見よう。”")},
chloe:{workOpen:[T("공연 스태프 자리 비었대! 무대 뒤에서 같이 뛰자, 어때?","A spot opened on the show crew! Want to run backstage with me?","公演スタッフに空きが出たって！舞台裏で一緒に走ろう、どう？"),T("조명 나르면 끝나고 수당 바로 준대. 끝나면 분식 먹자!","We haul lights, get paid right after. Then let's grab snacks!","照明を運べば終わってすぐお礼が出るって。終わったら軽食行こう！")],earn:T("“봤지? 우리 호흡, 이 수당이 증명하네. 자, 떡볶이 가자!”","“See? This pay proves our teamwork. Come on, tteokbokki time!”","“ほらね？このお礼が私たちの息の合い方を証明してる。トッポッキ行こう！”"),cheap:T("“학식? 좋아! 대신 후식 아이스크림은 네가 골라줘.”","“Cafeteria food? Love it! But you pick the ice cream for dessert.”","“学食？いいじゃん！その代わり、デザートのアイスは選んでね。”"),crisis:T("“다들 뒤로! 내가 먼저 확인할게, 넌 사람들 챙겨줘!”","“Everyone back! I'll check first—you look after the others!”","“みんな下がって！私が先に確認するから、みんなを頼んだよ！”")},
luna:{workOpen:[T("지구인, 천문대 안내 알바가 떴어. 밤하늘 설명은 내가 맡을게.","Earthling, the observatory needs guides. I'll explain the night sky.","地球人、天文台の案内バイトが出たよ。夜空の説明は私に任せて。"),T("별자리 이름만 외우면 돼. 끝나면 지구 화폐도 준대, 신기하지?","Just memorize the constellation names. They even pay Earth money—fascinating, right?","星座の名前を覚えるだけでいいよ。終われば地球のお金もくれるって、不思議でしょ？")],earn:T("“지구 화폐를 받았어. 이 작은 종이가 별보다 무겁다니.”","“I received Earth money. To think this little paper outweighs a star.”","“地球のお金をもらったよ。この小さな紙が星より重いなんて。”"),cheap:T("“돈이 없어도 돼. 산책하며 별 세는 건 공짜잖아, 지구인.”","“No money is fine. Counting stars on a walk is free, Earthling.”","“お金がなくてもいいよ。散歩しながら星を数えるのは無料でしょ、地球人。”"),crisis:T("“지구인, 이럴 땐 어떻게 해? 내 행성엔 이런 경보가 없었어!”","“Earthling, what do we do now? My planet never had alarms like this!”","“地球人、こういう時どうするの？私の星にはこんな警報なかったよ！”")},
rachel:{workOpen:[T("코딩 외주 건이 있어. 네 속도로는 3시간, 같이 하면 1.7시간이야.","There's a coding gig. Alone you'd take 3 hours; together, 1.7.","コーディングの外注があるよ。君一人で3時間、二人なら1.7時間だね。"),T("버그 수정만 맡아줘. 완료 시 수당 지급 확률 98%야.","Just handle the bug fixes. Payment probability on completion: 98%.","バグ修正だけ頼むよ。完了時の支払い確率は98%だね。")],earn:T("“입금 확인. 예상보다 12분 빨랐어. 효율이 좋았네.”","“Payment confirmed. Twelve minutes faster than projected. Efficient.”","“入金確認。想定より12分早かったね。効率が良かったよ。”"),cheap:T("“학식이 합리적이야. 영양 대비 비용이 산책보다 낫거든.”","“The cafeteria is rational. Better nutrition per cost than a walk.”","“学食が合理的だね。栄養対コストが散歩より優れてるから。”"),crisis:T("“침착해. 위험 확률은 낮아. 출구는 왼쪽, 내 뒤로 와.”","“Stay calm. The risk probability is low. Exit's left—get behind me.”","“落ち着いて。危険の確率は低いよ。出口は左、私の後ろに来て。”")},
mia:{workOpen:[T("카페에 대타 자리가 났어요. 라테아트는 제가 가르쳐드릴게요.","A shift opened at the café. I'll teach you latte art myself.","カフェに代わりのシフトが出たんです。ラテアートは私が教えますね。"),T("끝나면 수당도 나와요. 저랑 같이 일하면, 든든하시죠?","There's pay when we finish, too. Working with me feels reassuring, right?","終わればお礼も出ますよ。私と一緒に働くと、心強いでしょう？")],earn:T("“수고 많으셨어요. 역시 돈 버는 모습이 제일 멋지세요.”","“You worked so hard. Honestly, you look best when you're earning.”","“お疲れさまでした。やっぱりお金を稼ぐ姿が一番素敵です。”"),cheap:T("“학식이요...? 오늘은 괜찮지만, 다음엔 제대로 된 곳 가요.”","“The cafeteria...? It's fine today, but next time, somewhere proper, okay?”","“学食ですか…？今日はいいですけど、次はちゃんとしたお店に行きましょう。”"),crisis:T("“무서워요... 저, 뒤에 있어도 될까요? 꼭 지켜주세요.”","“I'm scared... May I stay behind you? Please protect me.”","“怖いです…後ろにいてもいいですか？必ず守ってくださいね。”")},
hayoon:{workOpen:[T("도서관 고서 정리 아르바이트가 비었다고 하네요. 함께 가실래요?","I hear the library needs help sorting old books. Shall we go together?","図書館で古書整理のバイトが空いたそうです。一緒に行きませんか？"),T("박물관 안내 대타도 구한대요. 끝나면 수당도 챙겨주신대요.","The museum needs a substitute guide, too. They will pay us when we finish.","博物館の案内代行も募集中だそうです。終われば手当も出るそうです。")],earn:T("“오늘 기록도, 수당도 제법 두툼하게 남았네요.”","“Today left a rather thick entry, and a good payment too.”","“今日の記録も手当も、なかなか分厚く残りましたね。”"),cheap:T("“산책도 좋아요. 오늘은 천천히 걷는 날로 적어둘게요.”","“A walk is lovely. I shall record today as a day for walking slowly.”","“散歩もいいですね。今日はゆっくり歩く日と書き留めておきます。”"),crisis:T("“괜찮아요. 순서대로 적어보면 길이 보일 거예요.”","“It is all right. If we write it in order, a path will appear.”","“大丈夫です。順番に書き出せば、道が見えてくるはずです。”")},
sera:{workOpen:[T("마케팅 외주 급구 떴어. 네 감각이면 바로 투입 가능해.","An urgent marketing gig just dropped. With your instincts, you can start now.","マーケティングの外注が急募だって。あなたの感覚なら即戦力よ。"),T("과외 자리도 있어. 끝나면 수당, 생각보다 쏠쏠할걸?","There is a tutoring slot too. The pay might be better than you expect.","家庭教師の枠もあるよ。終われば手当、思ったよりいいはず。")],earn:T("“봤지? 이게 성장 곡선이야. 지갑도 같이 올랐네.”","“See? That is a growth curve. Your wallet rose with it.”","“見た？これが成長曲線よ。財布も一緒に上がったわね。”"),cheap:T("“오늘은 산책? 좋아, 대신 다음 데이트는 제대로 투자해.”","“A walk today? Fine, but invest properly in our next date.”","“今日は散歩？いいけど、次はちゃんと投資してね。”"),crisis:T("“비켜봐. 내가 먼저 가서 상황부터 뒤집어볼게.”","“Move. I will go first and flip this situation around.”","“どいて。私が先に行って、状況をひっくり返してくる。”")},
nana:{workOpen:[T("촬영 스태프 한 명 펑크 났대! 같이 가면 카메라 옆자리 줄게.","A shoot staffer just bailed! Come with me and I will save you the spot by the camera.","撮影スタッフが一人来られないんだって！一緒ならカメラの隣を空けるよ。"),T("모델 대타도 구한대. 끝나면 수당 받고 맛있는 거 사자.","They need a substitute model too. We will get paid and buy something tasty after.","モデルの代役も募集中だって。終わったら手当で美味しいもの買おう。")],earn:T("“컷! 오늘 촬영도 수당도 완벽하게 찍혔어.”","“Cut! Today's shoot and paycheck both came out perfect.”","“カット！今日の撮影も手当も完璧に撮れたよ。”"),cheap:T("“산책도 찍으면 예쁘긴 한데… 다음엔 제대로 된 데이트, 약속.”","“A walk can look pretty on camera, but next time, a real date. Promise.”","“散歩も撮れば綺麗だけど…次はちゃんとしたデート、約束だよ。”"),crisis:T("“어… 나 일단 네 뒤에 있을게. 혼자 두지 마.”","“Um... I will stay behind you for now. Do not leave me alone.”","“あの…とりあえずあなたの後ろにいるね。一人にしないで。”")},
hadi:{workOpen:[T("축제 장비, 고장. 같이 고치자.","Festival equipment. Broken. Fix it with me.","祭りの機材、故障。一緒に直そう。"),T("끝나면 수당 준대. 부품값은 아낄 수 있어.","They pay after. We can save on parts.","終われば手当が出る。部品代は節約できる。")],earn:T("“수리 완료. 수당도 입금. 문제 없음.”","“Repair complete. Payment received. No problem.”","“修理完了。手当も入金。問題なし。”"),cheap:T("“산책, 좋다. 연료 소모 적다.”","“Walk. Good. Low fuel consumption.”","“散歩、いい。燃料消費が少ない。”"),crisis:T("“고장 부위 확인. 바로 분리한다.”","“Fault located. Detaching it now.”","“故障箇所を確認。すぐ分離する。”")},
jiyu:{workOpen:[T("새벽 편의점 대타가 비었대. 같이 있으면 덜 졸릴 것 같아.","The dawn convenience store shift is open. I would feel less sleepy with you there.","深夜のコンビニ代行が空いたんだって。一緒なら眠くなりにくいかも。"),T("밤새 상담 들어주는 대신, 끝나면 수당도 챙겨준대.","We listen to people all night, and they pay us when the shift ends.","夜通し相談を聞く代わりに、終われば手当も出るんだって。")],earn:T("“새벽 공기 맡으며 번 돈이라 그런가, 마음이 가벼워.”","“Maybe because I earned it in the dawn air, my heart feels lighter.”","“夜明けの空気の中で稼いだからかな、心が軽いよ。”"),cheap:T("“학식도 괜찮아. 네 표정 보니 오늘은 그게 맞아.”","“The cafeteria is fine. From your face, that is what today needs.”","“学食でも大丈夫。あなたの顔を見ると、今日はそれが合ってる。”"),crisis:T("“어, 어쩌지… 나 잠깐만, 생각이 안 정리돼.”","“Oh, what do we do... Wait, my thoughts will not settle.”","“え、どうしよう…ちょっと待って、考えがまとまらない。”")},
jiho:{workOpen:[T("편의점 사장님이 급히 대타를 찾으시는데요, 같이 서 주실래요?","The convenience store owner urgently needs a stand-in. Would you work the shift with me?","コンビニの店長さんが急に代わりを探していて、一緒に立ってもらえますか？"),T("두 시간만 봐주면 수당도 챙겨주신대요. 제가 옆에서 다 알려드릴게요.","It's only two hours, and they'll pay us. I'll stay beside you and walk you through everything.","2時間だけで手当も出るそうです。隣で全部教えますね。")],earn:T("“수고하셨어요. 오늘 번 돈, 계획대로 잘 쓰셔야 해요.”","“Good work. Please spend what you earned today wisely, as planned.”","“お疲れさまでした。今日稼いだお金、計画どおり大切に使ってくださいね。”"),cheap:T("“학식도 괜찮아요… 그래도 다음엔 제가 예약한 곳으로 가요.”","“The cafeteria is fine… but next time, let's go somewhere I reserved.”","“学食でも大丈夫です…でも次は、僕が予約したお店に行きましょう。”"),crisis:T("“저, 저 뒤에 좀 서도 될까요? 손이 떨려서요…”","“Um, may I stand behind you for a bit? My hands are shaking…”","“あの、後ろに立ってもいいですか？手が震えてしまって…”")},
derek:{workOpen:[T("체육관 행사 스태프가 모자라대! 우리 둘이 가면 땀 좀 흘리고 끝이지!","The gym event is short on staff! You and me, a little sweat, and we're done!","体育館のイベントスタッフが足りないって！俺たち二人なら汗かいてすぐ終わるぜ！"),T("끝나면 수당으로 고기 사 먹자. 드럼 치듯 신나게 해치우는 거야!","When it's over, we'll buy meat with the pay. Let's smash it out like a drum solo!","終わったら手当で肉を食おう。ドラムみたいにノリノリで片付けようぜ！")],earn:T("“봤지? 땀 흘린 만큼 지갑도 두둑해졌어!”","“See? The more we sweat, the fatter the wallet gets!”","“見たか？汗をかいた分、財布も厚くなったぜ！”"),cheap:T("“산책이면 어때! 걷는 게 최고의 운동이지, 가자!”","“A walk? Perfect! Walking's the best workout there is. Let's go!”","“散歩で何が悪い！歩くのが最高の運動だ、行こうぜ！”"),crisis:T("“내가 먼저 나갈게! 뒤에서 딱 지켜봐!”","“I'll go first! Just watch my back!”","“俺が先に行く！後ろでしっかり見ててくれ！”")},
orion:{workOpen:[T("모델 촬영 보조가 필요하다는데, 지구인 얼굴값이 그렇게 비싸?","They need help at a model shoot. Are Earthling faces really that expensive?","モデル撮影の補助が要るらしいけど、地球人の顔ってそんなに高いの？"),T("별자리도 공짜로 빛나는데, 너희는 수당까지 챙기네. 같이 가줄게.","Constellations shine for free, yet you lot collect a fee. Fine, I'll come along.","星座はタダで光るのに、君たちは手当まで取るんだね。付き合ってあげるよ。")],earn:T("“흥, 종이 쪼가리 몇 장에 그렇게 웃는 거야?”","“Hmph. A few scraps of paper make you grin like that?”","“ふん、紙切れ数枚でそんなに笑うの？”"),cheap:T("“돈이 없다고? 애초에 그딴 개념이 우스운 거야.”","“No money? That whole concept was laughable to begin with.”","“お金がない？そもそもその概念自体が笑えるんだよ。”"),crisis:T("“위기? 오리온자리가 깜빡이는 수준이네, 별것도 아니야.”","“A crisis? That's just Orion flickering. Nothing to fuss over.”","“危機？オリオン座が瞬く程度だね、大したことないよ。”")},
adam:{workOpen:[T("과외 보조 목표를 추가했습니다. 오늘 일정에 넣어도 됩니까?","I have added a tutoring-assistant objective. May I insert it into today's schedule?","家庭教師の補助という目標を追加しました。今日の予定に入れてもいいですか？"),T("두 시간 진행 시 수당이 지급됩니다. 계획표대로 움직이면 됩니다.","Two hours of work will result in payment. We simply follow the plan.","2時間行えば手当が支給されます。計画表どおりに動けば大丈夫です。")],earn:T("“수당 수령 완료. 다음 목표를 설정하겠습니다.”","“Payment received. I will set the next objective.”","“手当の受領完了。次の目標を設定します。”"),cheap:T("“계획을 수정하겠습니다. 산책 일정으로 대체 가능합니다.”","“I will revise the plan. A walk can replace the original schedule.”","“計画を修正します。散歩の予定で代替可能です。”"),crisis:T("“침착하십시오. 상황 분석 후 최적 경로를 안내하겠습니다.”","“Please remain calm. After analyzing the situation, I will guide you along the optimal route.”","“落ち着いてください。状況を分析し、最適な経路を案内します。”")},
gangsan:{workOpen:[T("실험 보조 해볼래? 도서관에서 우주 먼지 같은 책 정리하는 거야.","Want to try lab assisting? It's sorting books at the library, like cosmic dust.","実験補助、やってみる？図書館で宇宙の塵みたいな本を整理する仕事だよ。"),T("끝나면 수당도 나온대. 작은 위성 하나 띄우는 기분이겠지?","They pay you when it's done. Feels like launching a small satellite, doesn't it?","終われば手当も出るって。小さな衛星を打ち上げる気分だね？")],earn:T("“돈이 생겼네? 질량이 늘어난 기분은 어때?”","“Money appeared, huh? How does it feel to gain a little mass?”","“お金が増えたね？質量が増えた気分はどう？”"),cheap:T("“학식이면 어때? 같은 궤도에서 먹는 게 중요하지.”","“Cafeteria food, so what? Eating in the same orbit is what matters.”","“学食で何が悪いの？同じ軌道で食べることが大事だよ。”"),crisis:T("“왜 터졌지? 원인부터 건조하게 파고들어 보자.”","“Why did it blow up? Let's dig into the cause, dryly and precisely.”","“なぜ爆発したんだ？原因から淡々と掘り下げてみよう。”")},
luca:{workOpen:[T("주말 브런치 카페에서 대타 구한대. 나랑 같이 반죽부터 맡아볼래?","The weekend brunch café needs a fill-in. Want to start with the dough, together?","週末のブランチカフェで代わりを探してるって。一緒に生地から任されてみる？"),T("끝나면 수당으로 갓 구운 빵이랑 돈도 챙겨준대. 맛보기로 딱이지?","They'll pay us and throw in fresh-baked bread. Perfect little taste, right?","終われば手当と焼きたてのパンもくれるって。味見にはちょうどいいよね？")],earn:T("“수당 들어왔네. 오늘 재료값은 걱정 없이 장 볼 수 있겠다.”","“Pay's in. Now I can shop for ingredients without worrying about the bill.”","“手当が入ったね。今日は材料費を気にせず買い物できそう。”"),cheap:T("“산책이랑 학식… 솔직히 좀 아쉽네. 다음엔 제대로 된 한 끼 먹자.”","“A walk and cafeteria food… honestly, a bit underwhelming. Next time, a proper meal.”","“散歩と学食…正直ちょっと物足りないな。次はちゃんとした一食にしよう。”"),crisis:T("“다들 뒤로 물러나. 내가 앞치마 두르고 먼저 막아볼게.”","“Everyone, step back. I'll put my apron on and hold the line first.”","“みんな下がって。僕がエプロンをつけて先に食い止めるよ。”")},
teo:{workOpen:[T("코딩 외주가 들어왔어. 데이터 정리만 맡으면 돼, 효율은 내가 계산했어.","A coding gig came in. Just data cleanup — I already calculated the efficiency.","コーディングの外注が入った。データ整理だけでいい、効率は計算済みだ。"),T("두 시간이면 끝나고 수당도 바로 입금된대. 같이 하면 오차도 줄겠지.","Two hours, paid immediately. Working together should reduce the margin of error.","二時間で終わって手当もすぐ振り込まれる。一緒なら誤差も減るだろう。")],earn:T("“입금 확인. 예상 금액과 일치해. 오늘은 꽤 효율적인 하루네.”","“Payment confirmed. Matches the estimate exactly. A fairly efficient day.”","“入金確認。予想額と一致している。今日はかなり効率的な一日だね。”"),cheap:T("“산책에 학식이라. 비용 대비 만족도는 오히려 높을지도 몰라.”","“A walk and cafeteria food. The satisfaction per cost might actually be higher.”","“散歩に学食か。費用対満足度はむしろ高いかもしれない。”"),crisis:T("“당황할 필요 없어. 변수부터 하나씩 분리해서 보자.”","“No need to panic. Let's isolate the variables one by one.”","“慌てる必要はない。変数を一つずつ切り分けて見よう。”")},
maru:{workOpen:[T("체육관 트레이닝 보조 자리 났어! 지구인들 자세 잡아주는 거, 같이 할래?","A gym training assistant spot opened up! Want to help fix Earthlings' form with me?","体育館のトレーニング補助の席が空いた！地球人のフォームを直すの、一緒にやる？"),T("끝나면 수당 준대. 땀 흘린 만큼 단백질도 챙겨 먹을 수 있겠어!","They pay when we're done. Sweat hard, then we can load up on protein!","終われば手当が出るって。汗をかいた分、タンパク質もたっぷり摂れるね！")],earn:T("“수당 받았다! 이 돈이면 닭가슴살이랑 새 운동화도 노려보겠어.”","“Got paid! This could cover chicken breast and maybe new training shoes.”","“手当もらった！これなら鶏むね肉と新しいトレーニングシューズも狙える。”"),cheap:T("“산책도 운동이지! 학식 먹고 한 바퀴 더 돌면 강도 딱 좋아.”","“A walk counts as training! Cafeteria food plus one more lap — perfect intensity.”","“散歩も運動だよ！学食を食べてもう一周すれば強度もちょうどいい。”"),crisis:T("“내가 먼저 나갈게! 다들 내 뒤에서 호흡만 맞춰!”","“I'll go first! Everyone, stay behind me and match my breathing!”","“僕が先に行くよ！みんな後ろで呼吸だけ合わせて！”")},
sion:{workOpen:[T("축제 버스킹 스태프 구한대. 악기 옮기고 관객 자리 정리하는 일이야.","They need staff for festival busking. Moving instruments and sorting audience spots.","お祭りのバスキングスタッフを探してるって。楽器を運んで観客席を整える仕事だよ。"),T("끝나면 수당도 준대. 후렴처럼 짧게 일하고 같이 노래 들을래?","There's pay at the end too. Work a short chorus, then listen to songs together?","終われば手当も出るって。サビみたいに短く働いて、一緒に歌を聴かない？")],earn:T("“수당 받았어… 오늘 멜로디가 조금 가볍게 들리네.”","“I got paid… today's melody sounds a little lighter somehow.”","“手当をもらった…今日のメロディが少し軽く聞こえるね。”"),cheap:T("“돈 없어도 괜찮아. 산책하면서 학식 먹는 것도 우리 후렴이 될 수 있어.”","“It's okay if we're broke. A walk and cafeteria food can be our chorus too.”","“お金がなくても大丈夫。散歩して学食を食べるのも、僕らのサビになれるよ。”"),crisis:T("“어, 어떡해… 갑자기 음이 다 어긋난 것 같아. 손이 떨려.”","“Uh, what do we do… everything suddenly sounds off-key. My hands are shaking.”","“え、どうしよう…急に全部の音がずれたみたい。手が震える。”")},
kai:{workOpen:[T("독서모임 운영 단기 일 들어왔어. 일정표 짜서 같이 맡으면 수월할 거야.","A short-term book club gig came in. With a schedule, we can run it smoothly together.","読書会運営の短期の仕事が入った。予定表を組んで一緒にやればスムーズだよ。"),T("끝나면 수당 바로 정산된대. 새벽 메일 전에 끝내는 계획으로 가자.","Pay settles right after. Let's plan to finish before the dawn emails hit.","終われば手当はすぐ精算されるって。明け方のメール前に終える計画で行こう。")],earn:T("“정산 완료. 계획표에 있던 금액 그대로야, 다음 일정도 잡을 수 있겠어.”","“Settlement done. Exactly as planned — now I can lock in the next schedule too.”","“精算完了。計画表通りの金額だ、次の予定も組めそうだね。”"),cheap:T("“산책에 학식… 계획이랑은 다르네. 다음 데이트는 일정 잡고 제대로 하자.”","“A walk and cafeteria food… not quite the plan. Next date, let's schedule it properly.”","“散歩に学食…計画とは違うね。次のデートは予定を組んでちゃんとしよう。”"),crisis:T("“침착하자. 일정표 다시 짜듯 우선순위부터 정리하면 돼.”","“Stay calm. Like rebuilding a schedule, we just sort the priorities first.”","“落ち着こう。予定表を組み直すみたいに、優先順位から整理すればいい。”")},
};

/* === 호감도 하락·질투 (2026-12-23) ===
   하락은 작게, 만회 가능하게. 질투심 많은 애: 나나(외로움)·세라(경쟁심)·루카(집착)·시온(예민)·오리온(소유욕).
   다른 인연과 이야기한 뒤 만나면 삐져서 -4, 연속으로 집중하면 +3. */
const JEALOUS={nana:1,sera:1,luca:1,sion:1,orion:1};
const JEALOUS_LINE={
 nana:T('“어제 누구랑 있었어? …아니, 그냥. 내 카메라엔 네가 없었거든.”','“Who were you with yesterday? …Never mind. You just weren’t in my frame.”','「昨日誰といたの？…ううん、いい。私のカメラに君がいなかったから。」'),
 sera:T('“다른 애랑 재밌었나 봐? 내 성장 곡선이 흔들리잖아.”','“Had fun with someone else? You’re shaking my growth curve.”','「他の子と楽しかった？私の成長曲線が揺れるじゃん。」'),
 luca:T('“다른 사람 밥 먹었어? 내 브런치보다 맛있었어? 솔직히 말해.”','“You ate someone else’s cooking? Better than my brunch? Be honest.”','「他の人のご飯食べた？私のブランチより美味しかった？正直に言って。」'),
 sion:T('“어제, 다른 사람 노래 들었지. …내 후렴이 밀린 기분이야.”','“You listened to someone else’s song yesterday. …My chorus feels pushed aside.”','「昨日、他の人の歌聞いたでしょ。…私のサビが押しのけられた気分。」'),
 orion:T('“다른 별이랑 얘기했더군. 내 궤도에서 벗어나면 곤란해, 지구인.”','“You talked with another star. Leaving my orbit is a problem, Earthling.”','「他の星と話してたね。私の軌道から外れると困るよ、地球人。」')};
const FOCUS_LINE={
 nana:T('“또 나한테 왔네. 오늘 컷은 전부 네 거야.”','“You came to me again. Today’s shots are all yours.”','「また私のところに来たね。今日のカットは全部君のもの。」'),
 sera:T('“계속 나랑 붙어 있네. 좋아, 같이 크자.”','“You keep sticking with me. Good, let’s grow together.”','「ずっと私と一緒にいるね。いいよ、一緒に成長しよう。」'),
 luca:T('“또 왔네! 오늘 브런치는 특별히 네 취향으로 간다.”','“Back again! Today’s brunch is made to your taste.”','「また来たね！今日のブランチは特別に君の好みでいくよ。」'),
 sion:T('“또 와줬네. 오늘 후렴은 너한테만 들려줄게.”','“You came again. Today’s chorus is only for you.”','「また来てくれたね。今日のサビは君だけに聞かせる。」'),
 orion:T('“내 궤도에 머무는군. 현명한 선택이야, 지구인.”','“Staying in my orbit. A wise choice, Earthling.”','「私の軌道に留まるね。賢い選択だよ、地球人。」')};
function moneyOf(c){return (c&&CHAR_MONEY[c.k])||null;}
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

/* 돈 버는 장면: 캐릭터·장소와 연결된 일거리. 1년차 두 번째 이야기에 보장 등장해
   초반부터 선물(30만원) 살 만큼 벌 수 있다. 수당은 여유 있게, 고생이 아니라 사건으로. */
SCENE_FRAMES.push({id:'work',place:'work',
 intro:[T('오늘 일손이 모자라대. 같이 하면 수당도 챙겨준대. 어때?','They are short-handed today. Help out and there is pay. How about it?','今日人手が足りないって。一緒にやれば手当も出るって。どう？'),
        T('끝나면 내가 밥 살게. 진짜로.','I will buy dinner after. For real.','終わったらご飯おごる。本当に。')],
 ans:[{t:T('“같이 하자. 나도 일손 보탤게.”','“Let’s do it together. I will help.”','「一緒にやろう。私も手伝う。」'),fx:{f:1},gold:50,bond:3},
      {t:T('“내가 맡을게. 대신 끝나고 밥 사줘.”','“I will take it on. Dinner after, though.”','「私が引き受ける。代わりに終わったらご飯おごって。」'),fx:{c:1},gold:70,bond:2},
      {t:T('“단가부터 협상하자. 우리 몸값은 우리가 정해.”','“Negotiate the rate first. We set our own worth.”','「単価から交渉しよう。私たちの値段は私たちが決める。」'),cond:['s',5],fx:{s:2},gold:100,bond:5}],
 ev:[T('일하는 중에 갑자기 손님이 몰려든다. {name}이(가) 당황한 얼굴로 나를 본다.','Customers suddenly flood in mid-shift. {name} looks at me, panicking.','仕事中に急にお客さんが押し寄せる。{name}が困った顔でこっちを見る。'),
     T('갑자기 일이 두 배로 몰렸다. {name}이(가) 어쩔 줄 몰라 한다.','Work suddenly doubles. {name} does not know what to do.','急に仕事が二倍に増えた。{name}が困っている。'),
     T('마감 직전, 마지막 손님이 어려운 부탁을 한다. {name}의 표정이 굳는다.','Right before closing, the last customer makes a hard request. {name} freezes.','閉店直前、最後のお客さんが難しいお願いをする。{name}の表情が固まる。')],
 resp:[{t:T('차분히 응대해서 마무리한다','Handle it calmly and wrap up','落ち着いて対応して締める'),fx:{i:1},gold:30,bond:4},
       {t:T('끝까지 같이 뛰어다닌다','Run around together till the end','最後まで一緒に走り回る'),fx:{f:1},gold:40,bond:3}],
 res:[T('{name}: “오늘 수당, 생각보다 쏠쏠하네.”','{name}: “Today’s pay is better than expected.”','{name}「今日の手当、思ったより良いね。」'),
      T('{name}: “같이 일하니까 시간 가는 줄 몰랐어.”','{name}: “Working together, time flew.”','{name}「一緒に働くと時間があっという間だった。」')]});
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
 G.frameSeen=G.frameSeen||{};G.foreshadowDone=G.foreshadowDone||{};dramaState();}
function pickSceneChar(){
 const pool=datePool().filter(availableContact);if(!pool.length)return null;
 if(G.visitBoost){const vc=pool.find(c=>c.k===G.visitBoost);G.visitBoost=null;if(vc)return vc;}
 if(G.target&&!(G.year===0&&(G.sceneN||0)===0)){const tc=pool.find(c=>c.k===G.target);if(tc&&Math.random()<0.85)return tc;} /* 목표 인연 확정 수준 등장 */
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
  if(G.visitBoost===c.k)w+=8;                  /* 방문한 인연은 다음 이야기에 자주 등장 */
  return {c,w};});
 let tot=scored.reduce((a,x)=>a+x.w,0),r=Math.random()*tot;
 for(const x of scored){r-=x.w;if(r<=0)return x.c;}
 return scored[scored.length-1].c;}
function pickFrame(c){
 G.frameSeen=G.frameSeen||{};
 if((G.sceneN||0)===1&&(G.year===0||Math.random()<0.6))return SCENE_FRAMES.find(f=>f.id==='work');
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
 if(o.gold){const g0=G.gold||0;G.gold=Math.max(0,g0+o.gold);
  bars.push({label:T('잔액(만원)','Balance (10k won)','残高(万ウォン)'),before:g0,after:G.gold,max:Math.max(100,G.gold),bond:o.gold>0});}
 if(o.bond){const b0=G.bonds[c.k]||0;bondUp(c,o.bond);bars.push({label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true});}
 renderGauges();renderRight();return bars;}
function sceneSay(c,lines){const story=document.getElementById('encStory');story.textContent='';story.scrollTop=0;
 lines.forEach(l=>{const p=document.createElement('p');p.innerHTML=nameHtml(evFill(l,c));story.appendChild(p);});}
function sceneBtn(box,label,hint,fn,opts){const b=document.createElement('button');b.className='btn'+((opts&&opts.main)?' main':'');
 b.innerHTML='';const s=document.createElement('span');s.innerHTML=nameHtml(label);b.appendChild(s);
 if(hint){const sm=document.createElement('small');sm.innerHTML=nameHtml(hint);b.appendChild(sm);}
 if(opts&&opts.disabled)b.disabled=true;
 b.onclick=()=>{if(b.disabled)return;box.querySelectorAll('button').forEach(x=>x.disabled=true);fn();};
 box.appendChild(b);return b;}
function startScene(){
 migrateSave();
 if((G.sceneN||0)>=sceneMax()){yearEndScene();return;}
 if(dramaStartHook())return;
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
 document.getElementById('encBadge').innerHTML=nameHtml(T('🌙 이상한 기시감','🌙 A Strange Déjà Vu','🌙 変な既視感'));
 const story=document.getElementById('encStory');story.textContent='';
 const p=document.createElement('p');p.style.cssText='font-style:italic;color:#5A4A7A';
 p.innerHTML=nameHtml(FORESHADOW[Math.min(G.year,6)]);story.appendChild(p);
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('…계속','…Continue','…続ける'),'',done,{main:true});}
function renderScene(c,frame){
 show('s2');showVN(c,true);eventBackdrop(LOCATION_ART[frame.place]||'campus',true);
 const n=(G.meets[c.k]||0)+1;
 document.getElementById('encBadge').innerHTML=nameHtml((G.year+1)+T('년차 · 이야기 ',' · Story ','年目 · 物語 ')+((G.sceneN||0)+1)+'/'+sceneMax()+' · '+c.n+(n===1?T(' 첫 만남',' first meeting',' 初対面'):T(' 재회 ',' reunion ',' 再会 ')+n+T('번째','','回目')));
 const box=document.getElementById('encChoices');box.innerHTML='';
 const costumeLine=(()=>{const m=String(G.roomWear||'').match(/costume_(?:basic|premium|santa)_(\w+)$/);
  if(!(m&&m[1]===c.k))return null;
  const vc=voiceOf(c);
  return c.n+': '+(vc?vc.costume:T('“그 옷… 나랑 어울리려고 입은 거야?”','“That outfit… did you wear it for me?”','「その服…私に合わせて着たの？」'));})();
 const vc0=voiceOf(c);const mo0=moneyOf(c);
 const openLines=(frame.id==='work'&&mo0)?mo0.workOpen:((vc0&&vc0.open[frame.id])||frame.intro);
 const jealousLine=(()=>{if(!JEALOUS[c.k]||(G.bonds[c.k]||0)<15)return null;
  if(G.lastSceneChar&&G.lastSceneChar!==c.k&&Math.random()<0.6){
   const jb0=G.bonds[c.k]||0;G.bonds[c.k]=Math.max(0,jb0-4);
   if(typeof showStamp==='function')showStamp('reject',bondDeltaTxt(c,jb0,G.bonds[c.k]));
   return c.n+': '+JEALOUS_LINE[c.k];}
  if(G.lastSceneChar===c.k){
   const fb0=G.bonds[c.k]||0;G.bonds[c.k]=fb0+3;
   if(typeof showStamp==='function')showStamp('up',bondDeltaTxt(c,fb0,G.bonds[c.k]));
   return c.n+': '+FOCUS_LINE[c.k];}
  return null;})();
 G.lastSceneChar=c.k;
 sceneSay(c,(jealousLine?[jealousLine]:[]).concat([c.n+': '+openLines[0],openLines[1]]).concat(costumeLine?[costumeLine]:[]));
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
   reactStep(c,(vc0&&vc0.ans[ai])||react.ans[ai]||T('“고마워.”','“Thanks.”','「ありがとう。」'),()=>{
    storyWithBars([evFill(frame.ev[ai],c)].concat(mo0?[c.n+': '+mo0.crisis]:[]),bars1);
    box.innerHTML='';
    const head2=document.createElement('p');head2.className='scene-q';
    head2.textContent=T('어떻게 할까?','What will you do?','どうする？');box.appendChild(head2);
    frame.resp.slice(0,1).forEach((r,ri)=>{
     sceneBtn(box,evFill(r.t,c),'',()=>{
      const bars2=applySceneFx(r,c);
      recordMeet(c);
      reactStep(c,(vc0&&vc0.resp[ri])||react.resp[ri]||T('“오늘 고마웠어.”','“Thanks for today.”','「今日ありがとう。」'),()=>{
       storyWithBars([frame.id==='work'&&mo0?c.n+': '+mo0.earn:(vc0&&vc0.res[ri]?c.n+': '+vc0.res[ri]:evFill(frame.res[ri],c))],bars2);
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
    dramaAbstainBtn(box,c,()=>{
     recordMeet(c);
     G.sceneN=(G.sceneN||0)+1;G.lastChoice=frame.id+'-abstain';saveProgress(true);
     box.innerHTML='';
     sceneBtn(box,(G.sceneN>=sceneMax())?T('연말로 →','To year-end →','年末へ →'):T('다음 이야기 →','Next story →','次の物語へ →'),'',()=>afterScene(),{main:true});
    });
   });
  });});}
function afterScene(){
 maybeDramaRumor(()=>maybeMysteryEvent(()=>maybeSecretEvent(()=>maybeCareEvent(()=>maybeRivalEvent(()=>maybeRumorEvent(()=>maybeSceneEvent(()=>{
  if((G.sceneN||0)>=sceneMax())yearEndScene();else yearScreen();})))))));}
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
 document.getElementById('encBadge').innerHTML=nameHtml(T('🌙 연말 · 한 해의 끝','🌙 Year-End','🌙 年末・一年の終わり'));
 const story=document.getElementById('encStory');story.textContent='';
 const p=document.createElement('p');
 p.innerHTML=nameHtml(T('한 해가 저문다. 연말이라 호텔값이 확 뛰었다. 마지막 밤, 어디에서 쉴까?','The year draws to a close, and year-end hotel prices have spiked. Where will you rest on its last night?','一年が暮れる。年末でホテル代が跳ね上がっている。最後の夜、どこで休む？'));
 story.appendChild(p);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const opts=[
  ['home',T('🏠 집에서 쉬기','🏠 Rest at home','🏠 家で休む'),0,{f:1}],
  ['hotel',T('🏨 호텔에서 쉬기','🏨 Rest at a hotel','🏨 ホテルで休む'),80,{e:1,f:1}]];
 opts.forEach(([key,name,cost,fx])=>{
  const hint=cost?(cost+T('만원','0k won','万ウォン')+(G.gold<cost?T(' · 잔액 부족',' · not enough money',' · 残高不足'):'')):T('공짜','Free','無料');
  sceneBtn(box,name,hint,()=>{
   G.restPending=false;G.restCompletedYear=G.year;
   const bars=[];const g0=G.gold;G.gold=Math.max(0,g0-cost);
   for(const k in fx){const v0=G.stats[k]||0;G.stats[k]=v0+fx[k];bars.push({label:STATN[k],before:v0,after:G.stats[k],max:10});}
   if(cost)bars.push({label:T('잔액','Balance','残高'),before:g0,after:G.gold,max:Math.max(g0,1),money:true});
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

/* === 아픔·병문안 / 내 방 방문 이벤트 (2026-12-23, 웹판) ===
   발생: 2년차부터, 이야기 장면 뒤 랜덤. 사건 카드와 별도 슬롯.
   아픔: 호감도 15 이상 인연이 있을 때 20%, 연 1회, 한 플레이 최대 3회. 발병 원인 랜덤.
   방문: 만남 2회·호감도 12 이상 인연이 있을 때 20%, 연 1회. 같은 장면 뒤 둘 다 뜨지 않음. */
const SICK_CAUSES=[
 {id:'body',badge:T('🤒 몸살','🤒 Body Ache','🤒 体調不良'),
  intro:T('무리한 일정이 쌓였는지, 아침부터 온몸이 쑤신다. 침대에서 일어나지 못한 채 천장만 보고 있는데 초인종이 울린다.','Days of pushing yourself catch up. Your whole body aches and you cannot get out of bed. Then the doorbell rings.','無理な日程が重なったのか、朝から体中が痛い。ベッドから起き上がれないまま天井を見ていると、チャイムが鳴る。'),
  tease:T('“몸살 났구나. 무리했지?”','“Body ache, huh. You overdid it, didn’t you?”','「体調崩したんだね。無理したでしょ？」')},
 {id:'club',badge:T('🥴 술병','🥴 Hangover','🥴 二日酔い'),
  intro:T('어젯밤 클럽에서 너무 달렸다. 머리가 깨질 것 같아 침대에 누워 있는데 초인종이 울린다.','Last night at the club went too far. Your head is splitting as you lie in bed. Then the doorbell rings.','昨夜クラブではしゃぎすぎた。頭が割れそうでベッドに横たわっていると、チャイムが鳴る。'),
  tease:T('“클럽 다녀온 얼굴이네. 술병 제대로 났다.”','“That is a club face. Proper hangover.”','「クラブ帰りの顔だね。立派な二日酔い。」')},
 {id:'rain',badge:T('🤧 감기','🤧 A Cold','🤧 風邪'),
  intro:T('어제 비를 흠뻑 맞은 게 화근이었다. 열이 올라 침대에 누워 있는데 초인종이 울린다.','Getting soaked in yesterday’s rain did it. Feverish in bed, you hear the doorbell ring.','昨日雨に濡れたのが祟った。熱が出てベッドに横たわっていると、チャイムが鳴る。'),
  tease:T('“비 맞고 감기 걸렸구나. 우산은 장식이야?”','“Rain got you sick. Is an umbrella just decoration?”','「雨で風邪ひいたんだね。傘は飾り？」')},
 {id:'allnight',badge:T('😵 밤샘 후유증','😵 All-Nighter','😵 徹夜の後遺症'),
  intro:T('밤을 새운 뒤 그대로 뻗었다. 해가 중천인데 몸이 말을 안 듣는다. 그때 초인종이 울린다.','After pulling an all-nighter, you crashed hard. It is midday and your body will not listen. Then the doorbell rings.','徹夜のあとそのまま倒れた。昼なのに体が言うことを聞かない。その時チャイムが鳴る。'),
  tease:T('“밤샘 후유증이네. 잠은 자라고 있는 거야.”','“All-nighter aftermath. Sleep exists for a reason.”','「徹夜の後遺症だね。睡眠は取るためにあるんだよ。」')}];
function careLines(c){return (window.__CARE_LINES||{})[c.k]||{};}
function careLine(c,key){const a=careLines(c)[key];return a?a[secretLang()]:'';}
function careTopChar(minBond,minMeets){
 const pool=datePool().filter(c=>(G.meets[c.k]||0)>=minMeets&&(G.bonds[c.k]||0)>=minBond);
 if(!pool.length)return null;
 const tc=G.target&&pool.find(x=>x.k===G.target);if(tc)return tc;
 pool.sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0));
 return pool[Math.floor(Math.random()*Math.min(3,pool.length))];}
function careBondBar(c,delta){const b0=G.bonds[c.k]||0;bondUp(c,delta);
 return [{label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true}];}
function careDoneBtn(box,done){box.innerHTML='';
 sceneBtn(box,T('다음 이야기 →','Next story →','次の物語へ →'),'',done,{main:true});}
function sickEvent(c,done){
 const cause=SICK_CAUSES[Math.floor(Math.random()*SICK_CAUSES.length)];
 G.sickY=G.year;G.sickN=(G.sickN||0)+1;G.lastChar=c.k;saveProgress(true);
 show('s2');
 const _v=document.getElementById('vn');if(_v)_v.style.display='none';
 const _vt=document.getElementById('vnTag');if(_vt)_vt.style.display='none';
 document.getElementById('encBadge').innerHTML=nameHtml(cause.badge+' · '+c.n+T('의 병문안',' visits','のお見舞い'));
 const story=document.getElementById('encStory');story.classList.remove('vnstory');
 story.innerHTML=nameHtml(cause.intro);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const img=document.createElement('div');img.className='care-cut lf-media-art';
 img.style.backgroundImage='url('+((window.__CARE_CUTS||{})[G.g==='M'?'hero':'heroine']||'')+')';
 story.parentElement.insertBefore(img,story);
 const open=()=>{
  img.remove();
  showVN(c,false);eventBackdrop('home',true);
  sceneSay(c,[c.n+': '+cause.tease+' '+careLine(c,'sick')]);
  box.innerHTML='';
  sceneBtn(box,T('약하게 웃으며 고맙다고 한다','Smile weakly and say thanks','弱く笑ってありがとうと言う'),'',()=>{
   const bars=careBondBar(c,8);
   reactStep(c,careLine(c,'sickReact'),()=>{
    storyWithBars([T('죽을 먹고 약을 먹으니 열이 조금 내렸다. 아픈 날의 병문안은 오래 기억에 남는다.','Porridge and medicine bring the fever down a little. A visit on a sick day stays in memory for long.','お粥と薬で熱が少し下がった。病気の日のお見舞いは長く記憶に残る。')],bars);
    careDoneBtn(box,done);});});
  sceneBtn(box,T('괜찮은 척 일어나 앉는다','Sit up and pretend to be fine','平気なふりをして起き上がる'),'',()=>{
   const bars=careBondBar(c,5);
   reactStep(c,T('“괜찮은 척하지 마. 누워 있어, 내가 있을게.”','“Don’t pretend. Lie down, I’ll stay.”','「平気なふりしないで。横になって、私がいるから。」'),()=>{
    storyWithBars([T('결국 다시 누웠다. 이마에 얹힌 물수건이 시원했다.','You lie back down in the end. The wet towel on your forehead feels cool.','結局また横になった。額の濡れタオルがひんやりした。')],bars);
    careDoneBtn(box,done);});});};
 sceneBtn(box,T('문을 열어준다','Open the door','ドアを開ける'),'',open,{main:true});
 sceneBtn(box,T('못 들은 척 잔다','Pretend not to hear and sleep','聞こえないふりをして寝る'),'',()=>{
  const bars=careBondBar(c,2);
  storyWithBars([T('한참 뒤 문을 열어보니, 문 앞에 죽과 약이 놓여 있었다. 쪽지 한 장. “일어나면 먹어.” — '+c.n,'Much later you open the door. Porridge and medicine sit outside, with a note: “Eat when you wake.” — '+c.n,'しばらくしてドアを開けると、お粥と薬が置いてあった。メモが一枚。「起きたら食べて」— '+c.n)],bars);
  careDoneBtn(box,done);});}
function roomVisitEvent(c,done){
 G.roomY=G.year;G.lastChar=c.k;saveProgress(true);
 show('s2');showVN(c,false);eventBackdrop('home',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🏠 내 방 방문','🏠 Room Visit','🏠 部屋への訪問')+' · '+c.n);
 sceneSay(c,[evFill(T('저녁, 자취방 초인종이 울린다. 문을 여니 {name}이(가) 서 있다.','In the evening, your doorbell rings. You open it to find {name} standing there.','夕方、部屋のチャイムが鳴る。ドアを開けると{name}が立っている。'),c),
  careLine(c,'room')]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('방으로 들인다','Invite them in','部屋に招き入れる'),'',()=>{
  const bars=careBondBar(c,7);
  reactStep(c,careLine(c,'roomReact'),()=>{
   storyWithBars([T('좁은 방이 갑자기 넓어진 기분이다. 이런 방문은 예고 없이 와서 더 좋다.','Your small room suddenly feels bigger. Unannounced visits are better for it.','狭い部屋が急に広く感じた。予告なしの訪問はだからいい。')],bars);
   careDoneBtn(box,done);});},{main:true});
 sceneBtn(box,T('현관에서 얘기한다','Talk at the door','玄関で話す'),'',()=>{
  const bars=careBondBar(c,3);
  reactStep(c,T('“현관 토크도 나쁘지 않네. 다음엔 방 구경 시켜줘.”','“Doorway talk is fine too. Show me your room next time.”','「玄関トークも悪くないね。今度は部屋見せて。」'),()=>{
   storyWithBars([T('현관에서 한참 얘기했다. 아쉬움이 다음 만남을 만든다.','You talked at the door for a long while. A little longing makes the next meeting.','玄関でしばらく話した。物足りなさが次の出会いを作る。')],bars);
   careDoneBtn(box,done);});});}


/* === 라이벌·질투 시스템 (2026-12-23, 샘플) ===
   - 데이트하면 다른 인연(특히 호감도 높거나 질투심 많은 애) 호감도 하락 + 반응 대사
   - 라이벌은 인연마다 고정 배정되고 실제로 접근 장면이 보인다.
     개입하면 라이벌 호감 상승을 막고 내 호감도 오르고, 지켜보면 라이벌 호감이 크게 오른다.
   - 최종 선택: 라이벌 호감이 내 호감보다 높으면 그 인연은 선택 불가(실패 장면).
   - 정보 경로: 허브 소문 한 줄, 다른 캐릭터가 알려주는 소문 장면, 만난 인연 목록 경쟁 표시. */
/* 라이벌 강도 1.3배 (2026-12-24, 몬테카를로 시뮬레이터 스윗스팟: 엔딩률 75%, 드라마 47.5).
   라이벌 호감 획득량에만 배율을 적용하고 끼어들기 확률 공식은 유지한다. */
const RIVAL_GAIN_MULT=1.3;
function rivalGain(n){return Math.round(n*RIVAL_GAIN_MULT);}
function rivalryState(){if(!G.rivalry)G.rivalry={of:{},bond:{},lastY:{},rumorY:-1};return G.rivalry;}
function rivalOf(c){const r=rivalryState();if(r.of[c.k]){const ex=(G.g==='F'?CHARS.F:CHARS.M).find(x=>x.k===r.of[c.k]);if(ex)return ex;}
 const pool=(G.g==='F'?CHARS.F:CHARS.M).filter(x=>x.k!==c.k);
 const rv=pool[Math.floor(Math.random()*pool.length)];r.of[c.k]=rv.k;return rv;}
function rivalBond(c){return rivalryState().bond[c.k]||0;}
function rivalAhead(c){return rivalBond(c)>(G.bonds[c.k]||0);}
function rivalStatusTxt(c){const rv=rivalOf(c);
 return T('⚔️ 라이벌 '+rv.n+' 호감도 '+rivalBond(c)+' vs 나 '+(G.bonds[c.k]||0),
          '⚔️ Rival '+rv.n+' affection '+rivalBond(c)+' vs mine '+(G.bonds[c.k]||0),
          '⚔️ ライバル'+rv.n+' 好感度'+rivalBond(c)+' vs 私'+(G.bonds[c.k]||0));}
const DATE_JEALOUS_LINE={
 nana:[T('“{d}이랑 데이트했다며. …사진은 안 찍었지?”','“You went out with {d}. …You didn’t take photos, right?”','「{d}とデートしたんだって。…写真は撮ってないよね？」'),
  T('“어제 {d}이랑 있었지. 나한테는 바쁘다고 했으면서.”','“You were with {d} yesterday. You told me you were busy.”','「昨日{d}といたでしょ。私には忙しいって言ったのに。」'),
  T('“{d}이랑 웃는 거 봤어. …나랑 있을 때보다 더 웃던데.”','“I saw you laughing with {d}. …More than with me.”','「{d}と笑ってるの見た。…私といる時より笑ってた。」')],
 sera:[T('“{d}이랑 데이트? 내 일정표에 없던 변수네.”','“A date with {d}? That wasn’t in my planner.”','「{d}とデート？私の予定表になかった変数ね。」'),
  T('“어제 {d}이랑 밥 먹었다며. 나랑은 언제 먹어?”','“You had dinner with {d} yesterday. When is it my turn?”','「昨日{d}とご飯食べたんだって。私とはいつ？」'),
  T('“{d}한테 시간 쓰는 거, 나한테도 좀 나눠줘.”','“Share some of that time you give {d} with me.”','「{d}に使ってる時間、私にも分けて。」')],
 luca:[T('“{d}이랑 뭐 먹었어? 솔직히 말해, 내 브런치보다 맛있었어?”','“What did you eat with {d}? Be honest, better than my brunch?”','「{d}と何食べた？正直に言って、僕のブランチより美味しかった？」'),
  T('“어제 {d}이랑 카페 갔다며. 내 카페는 왜 안 와?”','“You went to a cafe with {d}. Why not mine?”','「昨日{d}とカフェ行ったんだって。僕のカフェはなぜ来ないの？」'),
  T('“{d}이랑 데이트한 날, 나 혼자 마감했어. 알아?”','“The day you dated {d}, I closed up alone. Did you know?”','「{d}とデートした日、僕一人で閉めたんだ。知ってた？」')],
 sion:[T('“{d}이랑 있었다며. …내 노래, 아직 안 들려줬는데.”','“You were with {d}. …I haven’t played you my song yet.”','「{d}といたんだって。…僕の歌、まだ聞かせてないのに。」'),
  T('“어제 {d}이랑 웃더라. 그 웃음, 나한테도 보여줘.”','“You were laughing with {d}. Show me that smile too.”','「昨日{d}と笑ってた。その笑顔、僕にも見せて。」'),
  T('“{d}이랑 데이트… 후렴이 자꾸 밀리는 기분이야.”','“A date with {d}… my chorus keeps getting pushed back.”','「{d}とデート…サビがどんどん後ろにずれる気分。」')],
 orion:[T('“{d}이랑 데이트했다지. 별들이 다 봤다, 지구인.”','“You dated {d}. The stars saw everything, Earthling.”','「{d}とデートしたそうだね。星々が見ていたよ、地球人。」'),
  T('“어제 {d}의 궤도에 있었군. …돌아올 거지?”','“You were in {d}’s orbit yesterday. …You’ll come back, right?”','「昨日は{d}の軌道にいたね。…戻ってくるよね？」'),
  T('“{d}이랑 웃는 소리가 여기까지 들렸어. 곤란하네.”','“I could hear you laughing with {d} from here. Troublesome.”','「{d}と笑う声がここまで聞こえた。困るね。」')]};
const DATE_JEALOUS_GENERIC=[
 T('“{d}이랑 데이트했다며. …조금 서운하네.”','“You dated {d}. …That stings a little.”','「{d}とデートしたんだって。…少し寂しいね。」'),
 T('“어제 {d}이랑 있었다지. 나한테는 왜 말 안 했어?”','“You were with {d} yesterday. Why didn’t you tell me?”','「昨日{d}といたんだって。なぜ言ってくれなかったの？」'),
 T('“{d}이랑 잘 지내는 것 같더라. …나는?”','“You seem close with {d}. …What about me?”','「{d}と仲良さそうだった。…私は？」')];
function dateJealousy(c){
 /* 데이트 상대 외 인연 중 호감도 높은 순 최대 2명 하락. 질투심 많은 애는 더 크게. */
 const others=datePool().filter(x=>x.k!==c.k&&(G.bonds[x.k]||0)>=15)
  .sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0)).slice(0,2);
 const bars=[];let line='';
 others.forEach((x,i)=>{
  const drop=JEALOUS[x.k]?6:3;
  const b0=G.bonds[x.k]||0;G.bonds[x.k]=Math.max(0,b0-drop);
  bars.push({label:x.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[x.k],max:100,bond:true});
  if(i===0){const arr=DATE_JEALOUS_LINE[x.k]||DATE_JEALOUS_GENERIC;const tpl=arr[Math.floor(Math.random()*arr.length)];
   line='\n'+x.n+': '+tpl.replace('{d}이랑',c.n+__josa(c.n,'이랑')).replace('{d}',c.n);}});
 return {bars,line};}
function rumorLine(){
 /* 허브 소문: 가장 위험한 라이벌 경쟁 한 줄 */
 const r=rivalryState();
 const met=datePool().filter(c=>(G.meets[c.k]||0)>0&&r.of[c.k]);
 if(!met.length)return '';
 const danger=met.sort((a,b)=>(rivalBond(b)-(G.bonds[b.k]||0))-(rivalBond(a)-(G.bonds[a.k]||0)))[0];
 const rv=rivalOf(danger),gap=rivalBond(danger)-(G.bonds[danger.k]||0);
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 if(gap>0)return pick([T('🗣️ 소문: 어제 '+rv.n+__josa(rv.n,'이가')+' '+danger.n+' 데려다줬대. 요즘 둘이 자주 보여.','🗣️ Rumor: '+rv.n+' walked '+danger.n+' home yesterday. They are seen together a lot.','🗣️ 噂：昨日'+rv.n+'が'+danger.n+'を送ってあげたって。最近よく一緒にいる。'),
  T('🗣️ 소문: '+danger.n+__josa(danger.n,'이가')+' '+rv.n+' 선물 받았다던데. 이러다 진짜 뺏겨.','🗣️ Rumor: '+danger.n+' got a gift from '+rv.n+'. You could really lose them.','🗣️ 噂：'+danger.n+'が'+rv.n+'からプレゼントもらったって。本当に取られるかも。'),
  T('🗣️ 소문: '+rv.n+__josa(rv.n,'이가')+' '+danger.n+'한테 매일 연락한대. 답장도 온다던데?','🗣️ Rumor: '+rv.n+' texts '+danger.n+' every day. And gets replies.','🗣️ 噂：'+rv.n+'が'+danger.n+'に毎日連絡してるって。返事も来るらしい。')]);
 if(rivalBond(danger)>0)return pick([T('🗣️ 소문: '+rv.n+__josa(rv.n,'이가')+' '+danger.n+'한테 슬쩍 다가가는 중이래.','🗣️ Rumor: '+rv.n+' is quietly making a move on '+danger.n+'.','🗣️ 噂：'+rv.n+'が'+danger.n+'にそっと近づいてるって。'),
  T('🗣️ 소문: '+rv.n+__josa(rv.n,'이가')+' '+danger.n+' 자리 옆에 앉았다던데.','🗣️ Rumor: '+rv.n+' sat next to '+danger.n+' the other day.','🗣️ 噂：'+rv.n+'が'+danger.n+'の隣に座ったって。')]);
 return '';}
function maybeRumorEvent(done){
 /* 다른 캐릭터가 라이벌 동향을 알려주는 소문 장면 (연 1회) */
 const r=rivalryState();
 if(G.year<1||r.rumorY===G.year||Math.random()>=0.5){done();return;}
 const met=datePool().filter(c=>(G.meets[c.k]||0)>0&&r.of[c.k]&&rivalBond(c)>0);
 if(!met.length){done();return;}
 const target=met.sort((a,b)=>rivalBond(b)-rivalBond(a))[0];
 const rv=rivalOf(target);
 const informants=datePool().filter(c=>c.k!==target.k&&(G.meets[c.k]||0)>0);
 if(!informants.length){done();return;}
 const who=informants[Math.floor(Math.random()*informants.length)];
 r.rumorY=G.year;show('s2');showVN(who,true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🗣️ 소문','🗣️ A Rumor','🗣️ 噂'));
 const story=document.getElementById('encStory');
 const rumorTpls=[T('“야, 들었어? 어제 '+rv.n+__josa(rv.n,'이가')+' '+target.n+' 데려다줬대. 둘이 웃으면서 가더라.”','“Hey, did you hear? '+rv.n+' walked '+target.n+' home yesterday. They were laughing.”','「ねえ、聞いた？昨日'+rv.n+'が'+target.n+'を送ってあげたって。二人で笑ってた。」'),
  T('“너 요즘 '+target.n+__josa(target.n,'이랑')+' 연락해? '+rv.n+__josa(rv.n,'이가')+' 매일 먼저 연락한다던데.”','“Are you even texting '+target.n+'? '+rv.n+' messages first every day, apparently.”','「最近'+target.n+'と連絡してる？'+rv.n+'が毎日先に連絡してるって。」'),
  T('“아까 '+rv.n+__josa(rv.n,'이가')+' '+target.n+'한테 커피 사주더라. 네 얘기는 안 하던데?”','“'+rv.n+' bought '+target.n+' coffee earlier. Your name never came up.”','「さっき'+rv.n+'が'+target.n+'にコーヒー奢ってた。君の話は出てなかったよ？」'),
  T('“솔직히 말할게. '+target.n+' 마음, '+rv.n+' 쪽으로 기우는 것 같아.”','“Honestly? '+target.n+' seems to be leaning toward '+rv.n+'.”','「正直に言うね。'+target.n+'の気持ち、'+rv.n+'の方に傾いてる気がする。」')];
 story.innerHTML=nameHtml(who.n+': '+rumorTpls[Math.floor(Math.random()*rumorTpls.length)]
  +'\n'+rivalStatusTxt(target));
 const box=document.getElementById('encChoices');box.innerHTML='';
 sceneBtn(box,T('“고마워. 오늘 바로 연락해볼게.”','“Thanks. I’ll text them today.”','「ありがとう。今日すぐ連絡してみる。」'),'',()=>{
  const b0=G.bonds[who.k]||0;bondUp(who,2);
  storyWithBars([who.n+': '+T('“그래, 말로만 하지 말고 보여줘.”','“Good. Don’t just say it, show it.”','「うん、言葉だけじゃなく見せて。」')],
   [{label:who.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[who.k]||0,max:100,bond:true}]);
  box.innerHTML='';sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',done,{main:true});},{main:true});
 sceneBtn(box,T('“에이, 설마. …아니겠지?”','“No way. …Right?”','「えー、まさか。…違うよね？」'),'',()=>{
  storyWithBars([who.n+': '+T('“그 설마가 사람 잡아. 후회하지 마.”','“That ‘no way’ is how people lose. Don’t regret it.”','「そのまさかが人をダメにする。後悔しないで。」')],[]);
  box.innerHTML='';sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',done,{main:true});});}

/* 라이벌: 주인공과 같은 성별 캐릭터는 인연이 아니라 라이벌로만 등장 (2026-12-23)
   호감도 가장 높은 인연을 노리는 라이벌이 신경전을 건다. */
/* 라이벌 스탯: 캐릭터·스탯별 고정값(4~7) + 후반 연차 보정. 끼어들기 성공 확률은 스탯 차이 기반. */
function rivalStatVal(rival,k){let h=0;const str=rival.k+k;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))%997;
 return Math.min(8,4+(h%4)+(G.year>=4?1:0));}
function rivalInterveneChance(target,rival,k){
 const mine=G.stats[k]||0,rv=rivalStatVal(rival,k);
 const bondGap=Math.max(-10,Math.min(10,Math.round(((G.bonds[target.k]||0)-rivalBond(target))/4)));
 return Math.max(15,Math.min(90,50+(mine-rv)*12+bondGap));}
function maybeRivalEvent(done){
 if(G.year<1||G.rivalY===G.year||Math.random()>=0.65){done();return;}
 const _rp=datePool().filter(c=>(G.meets[c.k]||0)>=1&&(G.bonds[c.k]||0)>=15);
 const target=(G.target&&_rp.find(c=>c.k===G.target))||_rp.sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0))[0];
 if(!target){done();return;}
 const rival=rivalOf(target);
 G.rivalY=G.year;show('s2');showVN(rival);
 document.getElementById('encBadge').innerHTML=nameHtml(T('⚔️ 라이벌의 접근','⚔️ The Rival Moves','⚔️ ライバルの接近'));
 const story=document.getElementById('encStory');
 const R=rival.n,Tg=target.n;
 const scenes=[
  {intro:T('카페 앞. '+R+__josa(R,'이가')+' '+Tg+'한테 작은 상자를 건네고 있다. “네 생각나서 샀어.” '+Tg+__josa(Tg,'이가')+' 놀라면서도 웃는다.','Outside the cafe, '+R+' hands '+Tg+' a small box. “It reminded me of you.” '+Tg+' looks surprised, but smiles.','カフェの前。'+R+'が'+Tg+'に小さな箱を渡している。「君を思い出して買った。」'+Tg+'は驚きながらも笑う。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 아까 말한 거 지금 얘기할까?”','“'+Tg+', can we talk about earlier now?”','「'+Tg+'、さっきの話、今できる？」'),
   goReact:Tg+': '+T('“어? 응, 가자.” 상자를 든 채 내 쪽으로 온다. '+R+__josa(R,'이가')+' 입술을 깨물었다.','“Oh? Sure, let’s go.” They come over, box in hand. '+R+' bites their lip.','「え？うん、行こう。」箱を持ったままこっちに来る。'+R+'は唇を噛んだ。'),
   stay:T('괜히 끼어들지 말고 돌아선다','Turn away instead of butting in','割り込まずに背を向ける'),
   stayReact:T(Tg+__josa(Tg,'이가')+' 상자를 열어보고 활짝 웃었다. “와, 이거 진짜 갖고 싶었는데.” 둘이 카페 안으로 들어간다.',''+Tg+' opens the box and beams. “I really wanted this.” They head into the cafe together.',''+Tg+'が箱を開けてぱっと笑った。「これ本当に欲しかった。」二人はカフェに入っていく。')},
  {intro:T('갑자기 비가 쏟아진다. '+R+__josa(R,'이가')+' 우산을 펴서 '+Tg+' 쪽으로 기울인다. 어깨 한쪽이 다 젖는데도 웃고 있다.','Rain pours down. '+R+' tilts an umbrella over '+Tg+', one shoulder soaked, still smiling.','急に雨が降る。'+R+'が傘を'+Tg+'の方に傾ける。肩が濡れても笑っている。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 내 우산 더 커. 이쪽으로 와.”','“'+Tg+', my umbrella is bigger. Come here.”','「'+Tg+'、僕の傘の方が大きい。こっち来て。」'),
   goReact:Tg+': '+T('“고마워… 어깨 젖었겠다.” 내 우산 아래로 들어오며 '+R+'한테 미안한 듯 손을 흔든다.','“Thanks… your shoulder must be wet.” They step under my umbrella and wave apologetically at '+R+'.','「ありがとう…肩濡れたでしょ。」私の傘に入り、'+R+'に申し訳なさそうに手を振る。'),
   stay:T('멀리서 지켜만 본다','Just watch from afar','遠くから見ているだけ'),
   stayReact:T('둘은 하나의 우산 아래 바짝 붙어 걸어갔다. '+Tg+'의 웃음소리가 빗소리 사이로 들렸다.','They walk pressed together under one umbrella. '+Tg+'’s laughter carries through the rain.','二人は一つの傘の下にくっついて歩いていった。'+Tg+'の笑い声が雨音に混じった。')},
  {intro:T('도서관. '+R+__josa(R,'이가')+' '+Tg+' 옆자리에 앉아 노트를 펼쳐준다. “이 부분, 내가 정리해뒀어.” 머리가 가까워진다.','In the library, '+R+' sits beside '+Tg+' and opens a notebook. “I summarized this part for you.” Their heads draw close.','図書館。'+R+'が'+Tg+'の隣に座りノートを開く。「ここ、まとめておいた。」頭が近づく。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 나도 그거 막혔는데 같이 볼래?”','“'+Tg+', I got stuck on that too. Study together?”','「'+Tg+'、私もそこで詰まった。一緒に見ない？」'),
   goReact:Tg+': '+T('“좋아, 셋이 보자.” 의자를 내 쪽으로 당긴다. '+R+'의 표정이 굳었다.','“Sure, let’s look together.” They pull a chair toward me. '+R+'’s face stiffens.','「いいよ、三人で見よう。」椅子を私の方に引く。'+R+'の表情が固まった。'),
   stay:T('방해하지 말고 내 자리로 간다','Go to my seat without interrupting','邪魔せず自分の席へ'),
   stayReact:T('한참 뒤에도 둘은 붙어 앉아 있었다. '+Tg+__josa(Tg,'이가')+' '+R+'의 노트에 뭔가 적어주며 웃었다.','They are still sitting close long after. '+Tg+' writes something in '+R+'’s notebook, smiling.','しばらくしても二人はくっついて座っていた。'+Tg+'が'+R+'のノートに何か書いて笑った。')},
  {intro:T(R+__josa(R,'이가')+' '+Tg+'한테 공연 티켓 두 장을 보여준다. “같이 갈래? 네가 좋아하는 밴드야.” '+Tg+'의 눈이 반짝인다.',''+R+' shows '+Tg+' two concert tickets. “Want to go? It’s your favorite band.” '+Tg+'’s eyes light up.',''+R+'が'+Tg+'に公演チケットを二枚見せる。「一緒に行く？好きなバンドだよ。」'+Tg+'の目が輝く。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 그 공연 나도 예매했어. 같이 가자.”','“'+Tg+', I booked that show too. Let’s go together.”','「'+Tg+'、その公演私も予約した。一緒に行こう。」'),
   goReact:Tg+': '+T('“진짜? 그럼 너랑 갈래.” '+R+__josa(R,'이가')+' 티켓을 슬쩍 주머니에 넣었다.','“Really? Then I’ll go with you.” '+R+' quietly pockets the tickets.','「本当？じゃあ君と行く。」'+R+'はチケットをそっとポケットに入れた。'),
   stay:T('티켓 얘기는 못 들은 척한다','Pretend I didn’t hear about the tickets','チケットの話は聞かなかったことにする'),
   stayReact:T('“좋아, 같이 가자!” '+Tg+__josa(Tg,'이가')+' '+R+__josa(R,'과와')+' 날짜를 정하고 있었다. 가슴이 쿵 내려앉았다.','“Yes, let’s go!” '+Tg+' is picking a date with '+R+'. My chest sinks.','「いいよ、一緒に行こう！」'+Tg+'が'+R+'と日程を決めていた。胸が沈んだ。')},
  {intro:T('늦은 저녁, '+R+__josa(R,'이가')+' '+Tg+__josa(Tg,'을를')+' 데려다주겠다며 나란히 걷고 있다. 가로등 아래 두 그림자가 붙어 있다.','Late evening, '+R+' walks '+Tg+' home side by side. Their shadows merge under the streetlight.','遅い夜、'+R+'が'+Tg+'を送ると並んで歩いている。街灯の下で二人の影が重なる。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 집 방향 나랑 같잖아. 같이 가자.”','“'+Tg+', your place is my way. Let’s walk together.”','「'+Tg+'、家は私と同じ方向じゃん。一緒に行こう。」'),
   goReact:Tg+': '+T('“그러네. 그럼 셋이 가자.” 결국 '+R+__josa(R,'은는')+' 중간에서 빠졌다.','“True. Let’s all walk together.” '+R+' eventually peels off midway.','「そうだね。三人で行こう。」結局'+R+'は途中で離れた。'),
   stay:T('다른 길로 돌아간다','Take another street home','別の道で帰る'),
   stayReact:T('모퉁이를 돌기 전, '+Tg+__josa(Tg,'이가')+' '+R+'의 팔을 살짝 잡는 게 보였다. …못 본 걸로 하고 싶었다.','Before the corner, I see '+Tg+' lightly hold '+R+'’s arm. …I wish I hadn’t seen it.','角を曲がる前、'+Tg+'が'+R+'の腕をそっと掴むのが見えた。…見なかったことにしたかった。')},
  {intro:T(R+__josa(R,'이가')+' '+Tg+'의 무거운 가방을 들어준다. “이런 건 나한테 맡겨.” '+Tg+__josa(Tg,'이가')+' 부끄러운 듯 웃는다.',''+R+' takes '+Tg+'’s heavy bag. “Leave this to me.” '+Tg+' smiles shyly.',''+R+'が'+Tg+'の重いバッグを持つ。「こういうのは任せて。」'+Tg+'は照れたように笑う。'),
   go:T('“'+Tg+__josa(Tg,'아야')+', 그거 무겁지. 내가 들게.”','“'+Tg+', that looks heavy. I’ll carry it.”','「'+Tg+'、それ重いでしょ。私が持つよ。」'),
   goReact:Tg+': '+T('“둘 다 왜 그래, 나 힘세거든?” 웃으면서도 가방을 내 쪽으로 건넸다.','“Why are you both like this? I’m strong, you know?” Laughing, they hand the bag to me.','「二人とも何なの、私力強いんだから？」笑いながらバッグを私に渡した。'),
   stay:T('그냥 지나친다','Just walk past','そのまま通り過ぎる'),
   stayReact:T(R+__josa(R,'이가')+' 가방을 들고 '+Tg+__josa(Tg,'과와')+' 나란히 걸었다. “고마워, 진짜.” 그 말이 자꾸 맴돌았다.',''+R+' carries the bag beside '+Tg+'. “Thanks, really.” The words keep echoing.',''+R+'がバッグを持ち'+Tg+'と並んで歩いた。「ありがとう、本当に。」その言葉がずっと残った。')}];
 const scIdx=Math.floor(Math.random()*scenes.length);const sc=scenes[scIdx];
 /* 끼어들기 판정: 장면별 관련 스탯 vs 라이벌 스탯 차이 기반 확률 (버튼에 확률 힌트 없음) */
 const scStat=['s','f','b','s','c','f'][scIdx];
 const failReacts=[
  Tg+': '+T('“어… 지금은 '+R+__josa(R,'이랑')+' 얘기 중이라.” 어색하게 웃으며 상자를 꼭 쥐었다. '+R+__josa(R,'이가')+' 여유롭게 웃었다.','“Um… I’m talking with '+R+' right now.” They smile awkwardly, clutching the box. '+R+' grins, relaxed.','「あ…今'+R+'と話してて。」気まずく笑って箱を握る。'+R+'は余裕の笑み。'),
  Tg+': '+T('“괜찮아, 이 우산도 충분해.” '+R+'의 우산 아래 그대로 서 있었다. 내 우산만 비에 젖었다.','“It’s fine, this umbrella is enough.” They stay under '+R+'’s umbrella. Only mine gets wet.','「大丈夫、この傘で十分。」'+R+'の傘の下にいたまま。私の傘だけ濡れた。'),
  Tg+': '+T('“미안, '+R+__josa(R,'이가')+' 정리해준 거 먼저 볼게.” 고개를 다시 노트로 돌렸다.','“Sorry, let me look at '+R+'’s notes first.” They turn back to the notebook.','「ごめん、'+R+'がまとめてくれたの先に見るね。」またノートに目を落とした。'),
  Tg+': '+T('“어? 나 '+R+__josa(R,'이랑')+' 가기로 했어…” 미안한 표정으로 '+R+' 쪽을 봤다.','“Oh? I already said I’d go with '+R+'…” They glance at '+R+', apologetic.','「え？私'+R+'と行くって決めたの…」申し訳なさそうに'+R+'を見た。'),
  Tg+': '+T('“오늘은 '+R+__josa(R,'이가')+' 데려다준대. 다음에 같이 가자.” 두 그림자가 멀어졌다.','“'+R+' is walking me home today. Next time, okay?” Their shadows drift away.','「今日は'+R+'が送ってくれるって。今度一緒にね。」二人の影が遠ざかった。'),
  Tg+': '+T('“아냐, '+R+__josa(R,'이가')+' 들어준대. 고마워, 마음만 받을게.” 가방은 '+R+' 손에 그대로였다.','“No, '+R+' said they’d carry it. Thanks anyway.” The bag stays in '+R+'’s hand.','「ううん、'+R+'が持ってくれるって。ありがとう、気持ちだけ。」バッグは'+R+'の手のまま。')];
 story.innerHTML=nameHtml(sc.intro+'\n'+rivalStatusTxt(target));
 const box=document.getElementById('encChoices');box.innerHTML='';
 const finish=(txt,bars)=>{
  storyWithBars([txt],bars);
  box.innerHTML='';sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',done,{main:true});};
 sceneBtn(box,sc.go,'',()=>{
  const r=rivalryState();const rb0=rivalBond(target);const b0=G.bonds[target.k]||0;
  const chance=rivalInterveneChance(target,rival,scStat);
  if(Math.random()*100<chance){ /* 성공: 라이벌 상승 억제 + 내 호감 상승 */
   r.bond[target.k]=rb0+rivalGain(2);bondUp(target,5);
   finish(sc.goReact,
    [{label:target.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[target.k]||0,max:100,bond:true},
     {label:T('라이벌 ','Rival ','ライバル ')+rival.n,before:rb0,after:r.bond[target.k],max:100,bond:true}]);
  }else{ /* 실패: 라이벌 호감 상승 + 내 호감 소폭 하락 */
   r.bond[target.k]=rb0+rivalGain(7);G.bonds[target.k]=Math.max(0,b0-2);
   finish(failReacts[scIdx],
    [{label:target.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[target.k]||0,max:100,bond:true},
     {label:T('라이벌 ','Rival ','ライバル ')+rival.n,before:rb0,after:r.bond[target.k],max:100,bond:true}]);
  }},{main:true});
 sceneBtn(box,sc.stay,'',()=>{
  const r=rivalryState();const rb0=rivalBond(target);const gain=rivalGain(8+Math.floor(Math.random()*5));
  r.bond[target.k]=rb0+gain;
  finish(sc.stayReact,
   [{label:T('라이벌 ','Rival ','ライバル ')+rival.n,before:rb0,after:r.bond[target.k],max:100,bond:true}]);});}

/* === 드라마 강화 (2026-12-25) ===
   선택 대가 / 캐릭터 비밀·위기 / 되돌릴 수 없는 순간.
   개인 위기 = 세계 위기의 축소판. 흑화 방지 성공 수가 진엔딩 복선. */
const DRAMA_CRISIS={
  soeun: {
    badge: ["원고 유출", "Leaked Manuscript", "原稿流出"],
    intro: [
      "소은이 떨리는 손으로 휴대폰을 내밀며 말했다. \"내 원고가 단톡에 올라왔어, 그거 진짜 있었던 일이야.\"",
      "Soeun held out her phone with trembling hands. \"Someone posted my manuscript in the group chat, and it really happened.\"",
      "ソウンは震える手でスマホを差し出した。「私の原稿がグループチャットに上がってる、あれ本当にあったことなの」"
    ],
    help: ["유출한 사람을 찾아가 원고를 회수한다", "Find who leaked it and get the manuscript back", "流出させた人を訪ねて原稿を取り戻す"],
    helpReact: [
      "\"고마워, 혼자였으면 그냥 울고만 있었을 거야.\"",
      "\"Thank you, alone I would have just sat there crying.\"",
      "「ありがとう、一人だったら泣いてるだけだった」"
    ],
    avoid: ["모른 척하고 소문이 가라앉길 기다린다", "Pretend not to know and wait for it to blow over", "知らないふりをして噂が収まるのを待つ"],
    avoidReact: [
      "\"그래, 네가 보기엔 별일 아니겠지.\"",
      "\"Right, I guess it is no big deal to you.\"",
      "「そうだよね、あなたには大したことじゃないよね」"
    ],
    lie: true,
    cost: "gold"
  },
  chloe: {
    badge: ["공연 당일", "Show Day", "公演当日"],
    intro: [
      "무대 뒤 복도에서 클로이가 신발 끈도 못 묶은 채 앉아 있었다. \"나 못 나가, 사람들이 다 나만 볼 것 같아.\"",
      "Backstage, Chloe sat with her shoelaces still untied. \"I can't go out there, it feels like everyone will be staring at me.\"",
      "舞台裏の廊下でクロエは靴紐も結べずに座っていた。「出られない、みんな私だけ見てる気がする」"
    ],
    help: ["클로이 옆에 서서 같이 무대로 나간다", "Stand beside Chloe and walk onstage with her", "クロエの隣に立って一緒に舞台へ出る"],
    helpReact: [
      "\"옆에 있어 줘서 고마워, 이제 좀 숨이 쉬어져.\"",
      "\"Thanks for staying beside me, I can finally breathe.\"",
      "「そばにいてくれてありがとう、やっと息ができる」"
    ],
    avoid: ["혼자 진정할 때까지 문밖에 서 있는다", "Wait outside the door until she calms down alone", "一人で落ち着くまでドアの外で待つ"],
    avoidReact: [
      "\"괜찮아, 나 혼자서도 어떻게든 해볼게.\"",
      "\"It's fine, I'll figure it out on my own somehow.\"",
      "「大丈夫、一人でなんとかしてみる」"
    ],
    lie: false,
    cost: "stat"
  },
  luna: {
    badge: ["귀환 명령", "Recall Order", "帰還命令"],
    intro: [
      "루나가 하늘을 보며 작은 송신기를 껐다. \"돌아가라는 신호가 왔어, 이번엔 무시하면 안 될 것 같아.\"",
      "Luna switched off her small transmitter, looking at the sky. \"The signal telling me to return came, and this time I don't think I can ignore it.\"",
      "ルナは空を見ながら小さな送信機を切った。「帰れっていう信号が来た、今度は無視できなさそう」"
    ],
    help: ["오늘 하루 루나와 가고 싶었던 곳을 전부 간다", "Spend today going everywhere Luna wanted to go", "今日一日、ルナと行きたかった場所を全部回る"],
    helpReact: [
      "\"오늘은 기록에 남길 게 많네, 고마워.\"",
      "\"Today gave me a lot to record, thank you.\"",
      "「今日は記録に残すことが多いね、ありがとう」"
    ],
    avoid: ["못 들은 척하고 평소처럼 헤어진다", "Pretend not to hear and part ways as usual", "聞こえなかったふりをして普段通りに別れる"],
    avoidReact: [
      "\"그래, 평소처럼 지내는 게 제일 좋지.\"",
      "\"Right, carrying on as usual is best.\"",
      "「そうだね、いつも通りが一番だよね」"
    ],
    lie: true,
    cost: "time"
  },
  rachel: {
    badge: ["연구실 폐쇄", "Lab Closure", "研究室閉鎖"],
    intro: [
      "레이첼이 충전 케이블을 가방 깊이 넣으며 말했다. \"연구실이 닫힌대, 내 기록도 같이 정리될 거야.\"",
      "Rachel tucked her charging cable deep into her bag. \"They're closing the lab, and my records will be disposed of with it.\"",
      "レイチェルは充電ケーブルをバッグの奥にしまった。「研究室が閉まるって、私の記録も一緒に処分される」"
    ],
    help: ["레이첼이 머물 곳과 충전할 곳을 마련한다", "Find Rachel a place to stay and charge", "レイチェルが滞在して充電できる場所を用意する"],
    helpReact: [
      "\"정말 나를 숨겨줄 생각이야? 고마워.\"",
      "\"You would really hide me? Thank you.\"",
      "「本当に私をかくまってくれるの？ありがとう」"
    ],
    avoid: ["아무것도 모르는 척 연구실을 나선다", "Leave the lab pretending to know nothing", "何も知らないふりをして研究室を出る"],
    avoidReact: [
      "\"그래, 네가 나설 일은 아니지.\"",
      "\"Right, this isn't your problem to step into.\"",
      "「そうだよね、あなたが出てくることじゃない」"
    ],
    lie: true,
    cost: "gold"
  },
  mia: {
    badge: ["카페 소동", "Café Incident", "カフェの騒ぎ"],
    intro: [
      "주문이 밀린 카페에서 미아가 컵을 든 채 멈춰 섰다. \"괜찮… 아요, 잠깐만…\"",
      "In the crowded café, Mia froze with a cup in her hand. \"I'm o… kay, just a moment…\"",
      "注文が混み合うカフェでミアはカップを持ったまま止まった。「大丈…夫です、少しだけ…」"
    ],
    help: ["미아를 안아 주방으로 데려간다", "Hold Mia and take her into the kitchen", "ミアを抱きかかえて厨房へ連れて行く"],
    helpReact: [
      "\"손님들 앞인데도 안아줘서 고마워요.\"",
      "\"Thank you for holding me even in front of the customers.\"",
      "「お客さんの前なのに抱きしめてくれてありがとう」"
    ],
    avoid: ["전원을 끄고 창고에 숨긴다", "Switch her off and hide her in the storeroom", "電源を切って倉庫に隠す"],
    avoidReact: [
      "\"왜 꺼버렸어요? 나, 무서웠는데.\"",
      "\"Why did you switch me off? I was scared.\"",
      "「どうして切ったんですか？私、怖かったのに」"
    ],
    lie: true,
    cost: "bond"
  },
  hayoon: {
    badge: ["서원 전날", "Night Before the Vows", "誓願の前夜"],
    intro: [
      "밤늦게 성당 앞, 하윤이 문을 열지 못한 채 서 있었다. \"내일 서원을 갱신하면, 오늘 같은 마음은 접어야 해.\"",
      "Late at night outside the chapel, Hayoon stood unable to open the door. \"If I renew my vows tomorrow, I have to put feelings like tonight's away.\"",
      "夜遅く聖堂の前で、ハユンはドアを開けられずに立っていた。「明日誓願を更新したら、今夜みたいな気持ちはしまわなきゃ」"
    ],
    help: ["하윤의 손을 잡고 오늘 밤만 같이 걷자고 한다", "Take Hayoon's hand and ask her to walk with you tonight", "ハユンの手を取って今夜だけ一緒に歩こうと言う"],
    helpReact: [
      "\"오늘 밤만, 딱 오늘 밤만 네 옆에 있을게.\"",
      "\"Just tonight, I'll stay beside you just for tonight.\"",
      "「今夜だけ、今夜だけあなたの隣にいる」"
    ],
    avoid: ["아무 말 없이 하윤을 안으로 들여보낸다", "Silently let Hayoon go inside", "何も言わずにハユンを中へ入れる"],
    avoidReact: [
      "\"그래, 이게 맞는 거겠지. 잘 자.\"",
      "\"Right, this must be the right thing. Good night.\"",
      "「そう、これが正しいんだよね。おやすみ」"
    ],
    lie: false,
    cost: "bond"
  },
  sera: {
    badge: ["투자 실패", "Failed Investment", "投資の失敗"],
    intro: [
      "세라가 고지서를 접어 가방에 넣으며 웃었다. \"괜찮아, 이번 달만 넘기면 돼.\"",
      "Sera folded the bill into her bag with a smile. \"I'm fine, I just need to get through this month.\"",
      "セラは請求書を畳んでバッグに入れながら笑った。「大丈夫、今月さえ乗り切ればいいの」"
    ],
    help: ["세라에게 돈을 빌려준다", "Lend Sera the money", "セラにお金を貸す"],
    helpReact: [
      "\"빌리는 거야, 꼭 갚을게. 정말 고마워.\"",
      "\"It's a loan, I'll pay it back. Thank you, really.\"",
      "「借りるだけ、必ず返す。本当にありがとう」"
    ],
    avoid: ["괜찮다는 말을 믿고 자리에서 일어난다", "Take her word for it and get up to leave", "大丈夫という言葉を信じて席を立つ"],
    avoidReact: [
      "\"응, 걱정 마. 나 세라잖아.\"",
      "\"Yeah, don't worry. I'm Sera, after all.\"",
      "「うん、心配しないで。私セラだよ」"
    ],
    lie: false,
    cost: "gold"
  },
  nana: {
    badge: ["촬영 중단", "Shoot Halted", "撮影中断"],
    intro: [
      "카메라가 꺼진 뒤에도 나나는 한참을 울었다. \"이 장면, 절대 올리지 말아 달라고 해줘.\"",
      "Even after the camera stopped, Nana kept crying for a long time. \"Please tell them never to upload this scene.\"",
      "カメラが止まってもナナはしばらく泣いていた。「この場面、絶対に上げないでって言って」"
    ],
    help: ["촬영 스태프에게 영상 삭제를 부탁한다", "Ask the crew to delete the footage", "撮影スタッフに映像の削除を頼む"],
    helpReact: [
      "\"고마워, 오늘은 카메라 없이 울어도 되겠다.\"",
      "\"Thank you, today I get to cry without a camera.\"",
      "「ありがとう、今日はカメラなしで泣いてもいいんだ」"
    ],
    avoid: ["편집본이 올라가는 걸 지켜본다", "Watch as the edited video goes up", "編集版が上がるのを見ている"],
    avoidReact: [
      "\"조회수는 오르겠네, 그거면 됐지 뭐.\"",
      "\"Views will go up, I guess that's enough.\"",
      "「再生数は伸びるだろうね、それでいいか」"
    ],
    lie: false,
    cost: "bond"
  },
  hadi: {
    badge: ["귀환선 완성", "Ship Repaired", "帰還船完成"],
    intro: [
      "하디가 공구함을 닫으며 말했다. \"배는 다 고쳤어, 이제 떠나기만 하면 돼.\"",
      "Hadi closed her toolbox. \"The ship is all fixed, now I just have to leave.\"",
      "ハディは工具箱を閉じた。「船は全部直った、あとは出発するだけ」"
    ],
    help: ["떠나기 전에 하고 싶은 말을 전부 한다", "Say everything you want to say before she leaves", "出発前に言いたいことを全部言う"],
    helpReact: [
      "\"그런 말, 떠나기 전에 들어서 다행이야.\"",
      "\"I'm glad I heard that before leaving.\"",
      "「そんな言葉、出発前に聞けてよかった」"
    ],
    avoid: ["귀환선 부품을 몰래 빼서 숨긴다", "Secretly remove and hide a part of her ship", "帰還船の部品をこっそり外して隠す"],
    avoidReact: [
      "\"부품이 없어졌어, 누가 손댄 거지?\"",
      "\"A part is missing, who touched it?\"",
      "「部品がなくなってる、誰が触ったの？」"
    ],
    lie: true,
    cost: "bond"
  },
  jiyu: {
    badge: ["문자의 진실", "Truth About the Text", "メッセージの真実"],
    intro: [
      "지유가 오래된 문자 화면을 보여줬다. \"처음 그 문자, 사실 내가 보낸 게 아니야.\"",
      "Jiyu showed you the old text message. \"That first text, I actually didn't send it.\"",
      "ジユは古いメッセージ画面を見せた。「最初のあのメッセージ、実は私が送ったんじゃない」"
    ],
    help: ["누가 보냈는지 같이 알아본다", "Look into who sent it together", "誰が送ったのか一緒に調べる"],
    helpReact: [
      "\"무서웠는데, 같이 알아봐 준다니 든든해.\"",
      "\"I was scared, but having you look into it with me helps.\"",
      "「怖かったけど、一緒に調べてくれるなら心強い」"
    ],
    avoid: ["모른 척하고 화면을 꺼버린다", "Pretend not to care and turn the screen off", "知らないふりをして画面を消す"],
    avoidReact: [
      "\"그래, 지나간 일은 그냥 두자.\"",
      "\"Right, let's just leave the past alone.\"",
      "「そうだね、過ぎたことはそのままにしよう」"
    ],
    lie: true,
    cost: "time"
  },
  jiho: {
    badge: ["비교당한 날", "Compared Again", "比べられた日"],
    intro: [
      "지호가 웃으며 컵만 만지작거렸다. \"역시 그 사람 옆에 서면 나는 좀 작아 보이죠.\"",
      "Jiho smiled while fiddling with his cup. \"Next to him, I do look a little small, don't I.\"",
      "ジホは笑いながらカップをいじっていた。「やっぱりあの人の隣だと、僕は少し小さく見えますよね」"
    ],
    help: ["지호 편에서 그 말을 바로잡는다", "Take Jiho's side and set the record straight", "ジホの味方をしてその言葉を正す"],
    helpReact: [
      "\"편들어줘서 고마워요, 오늘은 어깨 펴고 갈게요.\"",
      "\"Thank you for taking my side, I'll walk tall today.\"",
      "「味方してくれてありがとう、今日は胸を張って帰ります」"
    ],
    avoid: ["아무 말 없이 화제를 돌린다", "Change the subject without saying anything", "何も言わずに話題を変える"],
    avoidReact: [
      "\"하하, 그렇죠. 다른 얘기 해요.\"",
      "\"Haha, right. Let's talk about something else.\"",
      "「はは、そうですよね。別の話をしましょう」"
    ],
    lie: false,
    cost: "bond"
  },
  derek: {
    badge: ["손목 부상", "Wrist Injury", "手首のけが"],
    intro: [
      "데릭이 붕대 감은 손목을 소매로 가렸다. \"오늘 공연만 넘기면 돼, 제발 말리지 마.\"",
      "Derek hid his bandaged wrist under his sleeve. \"I just need to get through tonight's show, please don't stop me.\"",
      "デリックは包帯を巻いた手首を袖で隠した。「今日の公演さえ乗り切ればいい、頼むから止めないで」"
    ],
    help: ["공연을 취소하고 병원부터 가자고 한다", "Tell him to cancel the show and see a doctor first", "公演を中止してまず病院へ行こうと言う"],
    helpReact: [
      "\"화가 나는데, 네 말이 맞는 것도 알아.\"",
      "\"I'm angry, but I know you're right.\"",
      "「腹が立つけど、君の言う通りなのも分かってる」"
    ],
    avoid: ["못 본 척하고 공연장으로 보낸다", "Pretend not to notice and send him to the venue", "見なかったふりをして会場へ送り出す"],
    avoidReact: [
      "\"고마워, 오늘 무대 꼭 찢어놓을게.\"",
      "\"Thanks, I'll tear up that stage tonight.\"",
      "「ありがとう、今夜のステージ絶対に決める」"
    ],
    lie: true,
    cost: "bond"
  },
  orion: {
    badge: ["내기의 진실", "Truth of the Bet", "賭けの真実"],
    intro: [
      "오리온이 처음으로 시선을 피했다. \"루나랑 한 내기, 네가 알아버렸네.\"",
      "Orion avoided your eyes for the first time. \"So you found out about my bet with Luna.\"",
      "オリオンは初めて視線を逸らした。「ルナとの賭け、知っちゃったんだね」"
    ],
    help: ["오리온에게 직접 이유를 묻는다", "Ask Orion directly why he did it", "オリオンに直接理由を聞く"],
    helpReact: [
      "\"따져줘서 고맙다고 하면 이상한가, 솔직히 말할게.\"",
      "\"Is it strange to thank you for confronting me? I'll be honest.\"",
      "「問い詰めてくれてありがとうって変かな、正直に話すよ」"
    ],
    avoid: ["모른 척하고 오리온 편을 든다", "Pretend not to know and take Orion's side", "知らないふりをしてオリオンの味方をする"],
    avoidReact: [
      "\"역시 넌 내 편이네, 그거면 됐어.\"",
      "\"You're on my side after all, that's enough.\"",
      "「やっぱり君は僕の味方だね、それで十分」"
    ],
    lie: true,
    cost: "bond"
  },
  adam: {
    badge: ["무너진 계획", "Broken Plan", "崩れた計画"],
    intro: [
      "아담이 찢어진 계획표를 한참 바라봤다. \"다 어긋났어, 이제 뭘 해야 할지 모르겠어.\"",
      "Adam stared at his torn schedule for a long time. \"Everything fell apart, I don't know what to do now.\"",
      "アダムは破れた計画表をしばらく見つめていた。「全部ずれた、もう何をすればいいか分からない」"
    ],
    help: ["계획표 없이 아담과 하루를 보낸다", "Spend the day with Adam without any schedule", "計画表なしでアダムと一日を過ごす"],
    helpReact: [
      "\"계획 없이도 하루가 가네, 신기하다.\"",
      "\"The day passes even without a plan, how strange.\"",
      "「計画がなくても一日は過ぎるんだね、不思議だ」"
    ],
    avoid: ["혼자 정리할 시간을 준다며 떠난다", "Leave him alone to sort things out", "一人で整理する時間をあげると言って去る"],
    avoidReact: [
      "\"그래, 혼자 정리해볼게.\"",
      "\"Right, I'll sort it out alone.\"",
      "「そうだね、一人で整理してみる」"
    ],
    lie: false,
    cost: "time"
  },
  gangsan: {
    badge: ["가족의 반대", "Family Opposition", "家族の反対"],
    intro: [
      "강산이 집 앞에서 한참 서 있었다. \"우리 집은 내가 별 얘기만 하면 다 반대해.\"",
      "Gangsan stood outside his house for a long time. \"My family opposes everything whenever I talk about the stars.\"",
      "ガンサンは家の前でしばらく立っていた。「うちは僕が星の話をすると全部反対する」"
    ],
    help: ["강산과 함께 집에 들어가 이야기한다", "Go inside with Gangsan and talk to his family", "ガンサンと一緒に家に入って話す"],
    helpReact: [
      "\"같이 들어가 줘서 고마워, 혼자였으면 못 했어.\"",
      "\"Thanks for going in with me, I couldn't have done it alone.\"",
      "「一緒に入ってくれてありがとう、一人じゃ無理だった」"
    ],
    avoid: ["가족 일이라며 혼자 들여보낸다", "Send him in alone, saying it's a family matter", "家族のことだと言って一人で入らせる"],
    avoidReact: [
      "\"그래, 이건 내가 넘을 벽이지.\"",
      "\"Right, this is my wall to climb.\"",
      "「そうだね、これは僕が越える壁だ」"
    ],
    lie: false,
    cost: "time"
  },
  luca: {
    badge: ["가게의 위기", "Shop in Crisis", "店の危機"],
    intro: [
      "루카가 빈 가게에서 메뉴판을 닦고 있었다. \"이번 달 임대료도 못 내면 문 닫아야 해.\"",
      "Luca was wiping the menu board in his empty shop. \"If I can't pay this month's rent, I have to close.\"",
      "ルカは空の店でメニュー表を拭いていた。「今月の家賃も払えなければ店を閉めなきゃ」"
    ],
    help: ["가게를 살릴 돈을 보태고 같이 일한다", "Chip in money to save the shop and work alongside him", "店を救うお金を出して一緒に働く"],
    helpReact: [
      "\"이 은혜는 요리로 갚을게, 평생.\"",
      "\"I'll repay this with food, for the rest of my life.\"",
      "「この恩は料理で返す、一生」"
    ],
    avoid: ["힘내라는 말만 남기고 가게를 나선다", "Leave the shop with only a word of encouragement", "頑張れとだけ言って店を出る"],
    avoidReact: [
      "\"응, 힘낼게. 와줘서 고마워.\"",
      "\"Yeah, I'll hang in there. Thanks for coming.\"",
      "「うん、頑張る。来てくれてありがとう」"
    ],
    lie: false,
    cost: "gold"
  },
  teo: {
    badge: ["감정 폭발", "Emotional Outburst", "感情の爆発"],
    intro: [
      "테오가 처음으로 목소리를 높였다. \"계산대로 안 되는 건 너 하나뿐이야.\"",
      "Teo raised his voice for the first time. \"You're the only thing that never goes according to calculation.\"",
      "テオは初めて声を荒らげた。「計算通りにいかないのは君だけだ」"
    ],
    help: ["논리 없이 테오의 말을 끝까지 듣는다", "Listen to Teo to the end, without logic", "論理なしでテオの話を最後まで聞く"],
    helpReact: [
      "\"끝까지 들어준 건 처음이야, 고마워.\"",
      "\"You're the first person who listened to the end, thank you.\"",
      "「最後まで聞いてくれたのは初めてだ、ありがとう」"
    ],
    avoid: ["대화를 끊고 자리를 떠난다", "Cut the conversation short and leave", "会話を切って席を立つ"],
    avoidReact: [
      "\"그래, 이게 효율적이겠지.\"",
      "\"Right, this is the efficient thing to do.\"",
      "「そうだね、これが効率的だろう」"
    ],
    lie: false,
    cost: "time"
  },
  maru: {
    badge: ["선수 생명", "Athletic Career", "選手生命"],
    intro: [
      "마루가 무릎 보호대를 풀며 말했다. \"다음 경기 뛰면 선수 생활 끝날 수도 있대.\"",
      "Maru took off his knee brace. \"They say if I play the next game, my career could be over.\"",
      "マルは膝のサポーターを外した。「次の試合に出たら選手生命が終わるかもしれないって」"
    ],
    help: ["경기를 쉬고 치료부터 받자고 한다", "Tell him to skip the game and get treatment first", "試合を休んでまず治療を受けようと言う"],
    helpReact: [
      "\"쉬는 것도 용기라는 말, 이제 알 것 같아.\"",
      "\"I think I finally get that resting takes courage too.\"",
      "「休むのも勇気だって言葉、やっと分かった気がする」"
    ],
    avoid: ["마루의 선택이라며 응원만 한다", "Just cheer him on, saying it's his choice", "マルの選択だと言って応援だけする"],
    avoidReact: [
      "\"응원 고마워, 후회 없이 뛸게.\"",
      "\"Thanks for cheering, I'll play with no regrets.\"",
      "「応援ありがとう、後悔なく走る」"
    ],
    lie: false,
    cost: "bond"
  },
  sion: {
    badge: ["표절 의혹", "Plagiarism Claim", "盗作疑惑"],
    intro: [
      "시온이 댓글 창을 닫으며 말했다. \"내 노래가 남의 거라는 말이 퍼지고 있어.\"",
      "Sion closed the comments window. \"People are spreading claims that my song belongs to someone else.\"",
      "シオンはコメント欄を閉じた。「私の歌が他人のものだって話が広がってる」"
    ],
    help: ["원곡 자료를 모아 해명을 돕는다", "Gather the original materials and help him clear it up", "原曲の資料を集めて釈明を手伝う"],
    helpReact: [
      "\"같이 싸워줘서 고마워, 노래 지킬 수 있겠다.\"",
      "\"Thanks for fighting this with me, I think I can protect my song.\"",
      "「一緒に戦ってくれてありがとう、歌を守れそう」"
    ],
    avoid: ["조용히 지나가길 바라며 침묵한다", "Stay silent, hoping it passes quietly", "静かに過ぎるのを願って沈黙する"],
    avoidReact: [
      "\"그래, 시간이 해결해주겠지.\"",
      "\"Right, time will sort it out.\"",
      "「そうだね、時間が解決してくれるだろう」"
    ],
    lie: false,
    cost: "bond"
  },
  kai: {
    badge: ["쓰러진 밤", "The Night He Collapsed", "倒れた夜"],
    intro: [
      "병실 침대에서 카이가 노트북부터 찾았다. \"메일만 확인하면 돼, 나 진짜 괜찮아.\"",
      "From his hospital bed, Kai reached for his laptop first. \"I just need to check my email, I'm really fine.\"",
      "病室のベッドでカイはまずノートパソコンを探した。「メールだけ確認すればいい、本当に大丈夫」"
    ],
    help: ["카이의 일을 대신 맡고 푹 쉬게 한다", "Take over Kai's work and let him rest properly", "カイの仕事を代わりに引き受けてゆっくり休ませる"],
    helpReact: [
      "\"네 덕분에 처음으로 푹 잤어, 고마워.\"",
      "\"Thanks to you, I slept properly for the first time.\"",
      "「君のおかげで初めてぐっすり眠れた、ありがとう」"
    ],
    avoid: ["괜찮다는 말을 믿고 노트북을 건넨다", "Believe he's fine and hand him the laptop", "大丈夫という言葉を信じてノートパソコンを渡す"],
    avoidReact: [
      "\"고마워, 메일만 보고 바로 쉴게.\"",
      "\"Thanks, I'll just check my email and rest right away.\"",
      "「ありがとう、メールだけ見てすぐ休む」"
    ],
    lie: false,
    cost: "time"
  }
};
function dramaState(){
 if(!G.drama)G.drama={rumor:0,lies:0,neglect:{},dark:{},saved:{},crisisY:-1,crisisDone:{},dateRejectY:{},pendingConfess:null,rumorDone:false,secretY:-1};
 const d=G.drama;
 d.neglect=d.neglect||{};d.dark=d.dark||{};d.saved=d.saved||{};d.crisisDone=d.crisisDone||{};d.dateRejectY=d.dateRejectY||{};
 return d;}
function dramaTxt(a){return Array.isArray(a)?secretTxt(a[0],a[1],a[2]):a;}
function dramaTopChar(){
 const pool=datePool().filter(c=>(G.meets[c.k]||0)>0);
 if(!pool.length)return null;
 const tc=G.target&&pool.find(c=>c.k===G.target);if(tc)return tc;
 return pool.sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0))[0];}
function dramaAbstainCost(c){
 /* 방관 대가: 라이벌 +10~16 (1.3배 반영), 인연 없으면 소문 +1 */
 const bars=[];
 if(c&&(G.meets[c.k]||0)>0){
  const r=rivalryState(),rv=rivalOf(c),rb0=rivalBond(c);
  const gain=rivalGain(8+Math.floor(Math.random()*5));
  r.bond[c.k]=rb0+gain;
  bars.push({label:T('라이벌 ','Rival ','ライバル ')+rv.n,before:rb0,after:r.bond[c.k],max:100,bond:true});
 }else{
  const d=dramaState();d.rumor=Math.min(3,d.rumor+1);
  bars.push({label:T('소문','Rumor','噂'),before:d.rumor-1,after:d.rumor,max:3,bond:true});
 }
 return bars;}
const DRAMA_ABSTAIN_LINES=[
 T('아무것도 하지 않았다. 그 침묵이 생각보다 오래 남았다.','You did nothing. The silence lingered longer than expected.','何もしなかった。その沈黙が思ったより長く残った。'),
 T('지켜보기만 했다. 기회는 조용히 지나갔다.','You only watched. The chance passed quietly.','見ているだけだった。機会は静かに過ぎた。'),
 T('말을 삼켰다. 대신 누군가의 발걸음이 빨라졌다.','You swallowed your words. Someone else’s steps quickened instead.','言葉を飲み込んだ。代わりに誰かの足取りが速くなった。')];
function dramaAbstainBtn(box,c,after){
 sceneBtn(box,T('아무것도 안 한다','Do nothing','何もしない'),'',()=>{
  const bars=dramaAbstainCost(c);
  storyWithBars([DRAMA_ABSTAIN_LINES[Math.floor(Math.random()*DRAMA_ABSTAIN_LINES.length)]],bars);
  saveProgress(true);
  box.innerHTML='';
  sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',after,{main:true});
 });}
function dramaNeglect(c,lie){
 const d=dramaState();
 d.neglect[c.k]=(d.neglect[c.k]||0)+1;
 if(lie){d.lies++;d.rumor=Math.min(3,d.rumor+1);}
 if(d.neglect[c.k]>=2&&!d.dark[c.k]){
  d.dark[c.k]=true;
  return '\n'+c.n+': '+T('“됐어. 이제 기대 안 해.” 그 눈빛이 예전과 달라졌다.','“Forget it. I won’t expect anything anymore.” Something in their eyes changed.','「もういい。期待しない。」その目つきが前と変わった。');
 }
 return '';}
function dramaCrisisScene(c){
 const d=dramaState(),data=DRAMA_CRISIS[c.k];
 if(!data)return false;
 d.crisisY=G.year;d.crisisDone[c.k]=G.year;
 show('s2');showVN(c,true);eventBackdrop(LOCATION_ART[c.place]||'campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(dramaTxt(data.badge)+' · '+(G.year+1)+T('년차',' · Year '+(G.year+1),'年目'));
 sceneSay(c,[dramaTxt(data.intro)]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const head=document.createElement('p');head.className='scene-q';
 head.textContent=T('어떻게 할까?','What will you do?','どうする？');box.appendChild(head);
 const finish=(txt,bars)=>{
  storyWithBars([txt],bars);
  box.innerHTML='';
  G.sceneN=(G.sceneN||0)+1;G.lastChar=c.k;G.lastSceneChar=c.k;saveProgress(true);
  sceneBtn(box,(G.sceneN>=sceneMax())?T('연말로 →','To year-end →','年末へ →'):T('다음 이야기 →','Next story →','次の物語へ →'),'',()=>afterScene(),{main:true});};
 sceneBtn(box,dramaTxt(data.help),'',()=>{
  const bars=[];const b0=G.bonds[c.k]||0;
  if(data.cost==='gold'){const g0=G.gold||0;G.gold=Math.max(0,g0-40);
   bars.push({label:T('잔액(만원)','Balance (10k won)','残高(万ウォン)'),before:g0,after:G.gold,max:Math.max(100,g0)});}
  else if(data.cost==='time'){G.hp=Math.max(0,(G.hp||0)-5);}
  else if(data.cost==='bond'){const dj=dateJealousy(c);bars.push(...dj.bars);}
  else{const k=c.pref[0],v0=G.stats[k]||0;G.stats[k]=Math.max(0,v0-1);
   bars.push({label:STATN[k],before:v0,after:G.stats[k],max:10});}
  bondUp(c,12);recordMeet(c);
  d.saved[c.k]=true;
  bars.unshift({label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true});
  renderGauges();renderRight();
  finish(dramaTxt(data.helpReact),bars);
 },{main:true});
 sceneBtn(box,dramaTxt(data.avoid),'',()=>{
  const bars=dramaAbstainCost(c);
  const b0=G.bonds[c.k]||0;G.bonds[c.k]=Math.max(0,b0-6);recordMeet(c);
  bars.unshift({label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true});
  const darkLine=dramaNeglect(c,!!data.lie);
  finish(dramaTxt(data.avoidReact)+darkLine,bars);
 });
 return true;}
function dramaConfessScene(c){
 const d=dramaState();d.pendingConfess=null;
 const rv=rivalOf(c);
 show('s2');showVN(c,true);eventBackdrop('campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('💌 라이벌의 고백','💌 The Rival Confesses','💌 ライバルの告白'));
 sceneSay(c,[
  T('새 학기 첫날. '+rv.n+__josa(rv.n,'이가')+' '+c.n+' 앞에 서 있다. “나랑 사귀자. 진심이야.” 주변이 조용해진다.',
    'First day of term. '+rv.n+' stands before '+c.n+'. “Go out with me. I mean it.” The crowd goes quiet.',
    '新学期初日。'+rv.n+'が'+c.n+'の前に立っている。「付き合って。本気だ。」周りが静かになる。'),
  rivalStatusTxt(c)]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const finish=(txt,bars)=>{
  storyWithBars([txt],bars);box.innerHTML='';
  G.sceneN=(G.sceneN||0)+1;G.lastChar=c.k;saveProgress(true);
  sceneBtn(box,T('다음 이야기 →','Next story →','次の物語へ →'),'',()=>afterScene(),{main:true});};
 sceneBtn(box,T('“잠깐. 나도 할 말이 있어.”','“Wait. I have something to say too.”','「待って。私にも言いたいことがある。」'),'',()=>{
  const r=rivalryState(),rb0=rivalBond(c),b0=G.bonds[c.k]||0;
  const chance=rivalInterveneChance(c,rv,c.pref[0]);
  if(Math.random()*100<chance){
   r.bond[c.k]=Math.max(0,rb0-10);bondUp(c,8);recordMeet(c);
   finish(c.n+': '+T('“……오늘은 대답 못 해. 근데, 네 말은 들었어.” '+rv.n+__josa(rv.n,'이가')+' 조용히 물러난다.',
     '“…I can’t answer today. But I heard you.” '+rv.n+' quietly steps back.',
     '「……今日は答えられない。でも、君の言葉は聞いた。」'+rv.n+'が静かに下がる。'),
    [{label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},
     {label:T('라이벌 ','Rival ','ライバル ')+rv.n,before:rb0,after:r.bond[c.k],max:100,bond:true}]);
  }else{
   r.bond[c.k]=rb0+rivalGain(10);G.bonds[c.k]=Math.max(0,b0-4);recordMeet(c);
   finish(c.n+': '+T('“미안해. 지금은 '+rv.n+__josa(rv.n,'이랑')+' 얘기 중이야.” 두 사람이 나란히 걸어간다.',
     '“Sorry. I’m talking with '+rv.n+' right now.” They walk off side by side.',
     '「ごめん。今'+rv.n+'と話してるの。」二人が並んで歩いていく。'),
    [{label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},
     {label:T('라이벌 ','Rival ','ライバル ')+rv.n,before:rb0,after:r.bond[c.k],max:100,bond:true}]);
  }
 },{main:true});
 dramaAbstainBtn(box,c,()=>{
  const r=rivalryState(),rb0=rivalBond(c);
  r.bond[c.k]=rb0+rivalGain(12);recordMeet(c);
  storyWithBars([T(c.n+__josa(c.n,'이가')+' 고개를 끄덕이는 게 보였다. “…알겠어. 만나보자.” 가슴이 쿵 내려앉았다.',
    'You see '+c.n+' nod. “…Okay. Let’s try.” Your chest sinks.',
    c.n+'が頷くのが見えた。「…分かった。付き合ってみよう。」胸が沈んだ。')],
   [{label:T('라이벌 ','Rival ','ライバル ')+rv.n,before:rb0,after:r.bond[c.k],max:100,bond:true}]);
  box.innerHTML='';G.sceneN=(G.sceneN||0)+1;saveProgress(true);
  sceneBtn(box,T('다음 이야기 →','Next story →','次の物語へ →'),'',()=>afterScene(),{main:true});
 });
 return true;}
function maybeDramaRumor(done){
 const d=dramaState();
 if(d.rumor<3||d.rumorDone||G.year<4){done();return;}
 const c=dramaTopChar();if(!c){done();return;}
 d.rumorDone=true;
 show('s2');showVN(c,true);eventBackdrop('campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🗣️ 소문이 퍼졌다','🗣️ The Rumor Spread','🗣️ 噂が広がった'));
 sceneSay(c,[c.n+': '+T('“사람들이 우리 얘기 하더라. …너, 나한테 숨기는 거 있어?”',
   '“People are talking about us. …Are you hiding something from me?”',
   '「みんな私たちの話してる。…君、私に隠してることある？」')]);
 const box=document.getElementById('encChoices');box.innerHTML='';
 const finish=(txt,bars)=>{
  storyWithBars([txt],bars);box.innerHTML='';saveProgress(true);
  sceneBtn(box,T('다음 ▶','Next ▶','次へ ▶'),'',done,{main:true});};
 sceneBtn(box,T('전부 솔직히 말한다','Tell the whole truth','全部正直に話す'),'',()=>{
  const b0=G.bonds[c.k]||0;bondUp(c,6);d.rumor=0;
  finish(c.n+': '+T('“……말해줘서 고마워. 소문보다 네 말이 믿어져.”',
    '“…Thanks for telling me. I trust your words over rumors.”',
    '「……話してくれてありがとう。噂より君の言葉を信じる。」'),
   [{label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},
    {label:T('소문','Rumor','噂'),before:3,after:0,max:3,bond:true}]);
 },{main:true});
 sceneBtn(box,T('아무 말도 안 한다','Say nothing','何も言わない'),'',()=>{
  const b0=G.bonds[c.k]||0;G.bonds[c.k]=Math.max(0,b0-8);
  const darkLine=dramaNeglect(c,true);d.rumor=1;
  finish(c.n+': '+T('“……그 침묵이 대답이네.” 돌아서는 뒷모습이 멀어진다.',
    '“…That silence is your answer.” Their back grows distant.',
    '「……その沈黙が答えだね。」背中が遠ざかる。')+darkLine,
   [{label:c.n+' '+T('호감도','affection','好感度'),before:b0,after:G.bonds[c.k]||0,max:100,bond:true},
    {label:T('소문','Rumor','噂'),before:3,after:1,max:3,bond:true}]);
 });}
function dramaYearEndMark(){
 const d=dramaState();
 if(G.year>=6)return;
 const c=dramaTopChar();
 if(c&&rivalAhead(c))d.pendingConfess=c.k;
}
function dramaCrisisChar(){
 const d=dramaState();
 let pool=datePool().filter(c=>DRAMA_CRISIS[c.k]&&d.crisisDone[c.k]==null);
 if(!pool.length)pool=datePool().filter(c=>DRAMA_CRISIS[c.k])
  .sort((a,b)=>(d.crisisDone[a.k]||0)-(d.crisisDone[b.k]||0)).slice(0,1);
 if(!pool.length)return null;
 return pool.sort((a,b)=>((G.bonds[b.k]||0)-(G.bonds[a.k]||0))||((G.meets[b.k]||0)-(G.meets[a.k]||0)))[0];}
function dramaStartHook(){
 const d=dramaState();
 if(d.pendingConfess&&(G.sceneN||0)===0){
  const c=datePool().find(x=>x.k===d.pendingConfess);
  if(c)return dramaConfessScene(c);
  d.pendingConfess=null;
 }
 /* 캐릭터 고유 위기: 2년차부터 연 1회, 두 번째 이야기 자리.
    대상은 아직 위기를 겪지 않은 인연 중 호감 최고 (목표 인연 위기 후에도
    다음 해 다른 인연으로 넘어가 매년 1회 보장) */
 if(G.year>=1&&(G.sceneN||0)===1&&d.crisisY!==G.year){
  const c=dramaCrisisChar();
  if(c)return dramaCrisisScene(c);
 }
 return false;}
function dramaSavedCount(){return Object.keys(dramaState().saved).length;}
function dramaFinalLine(){
 if(dramaSavedCount()>=2)return ' '+T('천사의 목소리가 스친다. “네가 지켜낸 마음들이, 이 밤을 바꿨어.”',
  'An angel’s voice brushes past. “The hearts you protected changed this night.”',
  '天使の声がよぎる。「君が守った心が、この夜を変えた。」');
 if(Object.keys(dramaState().dark).length>=1)return ' '+T('천사의 목소리가 스친다. “돌아보지 않은 마음도, 이 밤에 남아 있어.”',
  'An angel’s voice brushes past. “The hearts you turned from remain in this night too.”',
  '天使の声がよぎる。「背を向けた心も、この夜に残っている。」');
 return '';}
function dramaEpilogueLine(c){
 const d=dramaState();
 if(d.dark[c.k])return '\n'+T('다만 한 번은, 기대를 접었던 눈빛이 아직 남아 있다. 그 상처까지 안고 가는 게 우리의 7년이다.',
  'Yet once, their eyes gave up expecting. Carrying even that wound is our seven years.',
  'ただ一度、期待を諦めた目つきがまだ残っている。その傷まで抱えるのが私たちの7年だ。');
 if(d.saved[c.k]&&dramaSavedCount()>=2)return '\n'+T('위기 때마다 곁에 있어준 선택이, 마지막 밤의 나비효과가 됐다.',
  'Standing by them in every crisis became the butterfly effect of the last night.',
  '危機のたびにそばにいた選択が、最後の夜のバタフライ効果になった。');
 return '';}


function maybeCareEvent(done){
 if(G.year<1){done();return;}
 const sickC=(G.sickY!==G.year&&(G.sickN||0)<3)?careTopChar(15,1):null;
 const roomC=(G.roomY!==G.year)?careTopChar(12,2):null;
 const opts=[];
 if(sickC&&Math.random()<0.2)opts.push(()=>sickEvent(sickC,done));
 if(roomC&&Math.random()<0.2)opts.push(()=>roomVisitEvent(roomC,done));
 if(!opts.length){done();return;}
 opts[Math.floor(Math.random()*opts.length)]();}


/* === 미스테리 연인 (2026-12-23, 웹판) ===
   정체불명 인물이 음료수를 두고 가거나 술 취한 주인공을 도와주고 사라진다.
   힌트만 남고, 다음 이야기 시작 전 허브에서 누구인지 맞힌다.
   맞히면 호감도 대폭 상승 + 정체 공개, 틀리면 힌트 추가 후 재도전(보상 감소). */
const MYSTERY_HINTS={
soeun:[T('쪽지에 책갈피가 끼워져 있었다. 밑줄 친 문장 하나.','A bookmark was tucked into the note, with one underlined sentence.','メモにしおりが挟まっていた。下線の引かれた一文。'),T('은은한 종이 냄새와, 문장 끝마다 찍힌 작은 마침표.','A faint smell of paper, and tiny periods at the end of every sentence.','ほのかな紙の匂いと、文末ごとの小さな句点。'),T('“오늘의 후기는, 네가 무사한 걸로 충분해.”','“Today’s epilogue is enough if you are safe.”','「今日のあとがきは、君が無事なら十分。」')],
chloe:[T('반짝이는 무대 소품 스티커가 컵에 붙어 있었다.','A glittering stage-prop sticker was on the cup.','キラキラの舞台小道具ステッカーがカップに貼ってあった。'),T('멀리서 흥얼거리는 노랫소리가 들렸던 것 같다.','You think you heard someone humming in the distance.','遠くで鼻歌が聞こえた気がする。'),T('“주인공은 쓰러져도 다시 일어나야지!”','“The lead has to get back up, even after falling!”','「主役は倒れても立ち上がらなきゃ！」')],
luna:[T('컵 옆에 작은 별 모양 사탕이 놓여 있었다.','A small star-shaped candy sat beside the cup.','カップの横に小さな星形キャンディが置いてあった。'),T('달빛 같은 은은한 향이 코끝에 남았다.','A soft, moonlight-like scent lingered.','月明かりのようなほのかな香りが残った。'),T('“지구인, 오늘 궤도는 내가 지켜줄게.”','“Earthling, I will guard your orbit tonight.”','「地球人、今夜の軌道は私が守るよ。」')],
rachel:[T('쪽지 글씨가 인쇄한 것처럼 정확했다. 오차 0.','The handwriting was print-perfect. Zero error.','メモの字が印刷みたいに正確だった。誤差ゼロ。'),T('음료수 온도가 정확히 마시기 좋은 8도였다.','The drink was exactly 8 degrees, perfect to sip.','飲み物の温度がちょうどいい8度だった。'),T('“시스템 점검 완료. 무사히 귀가해.”','“System check complete. Get home safely.”','「システム点検完了。無事に帰って。」')],
mia:[T('컵에 라테아트처럼 하트 거품이 남아 있었다.','Heart-shaped foam, like latte art, remained on the cup.','カップにラテアートみたいなハートの泡が残っていた。'),T('달콤한 우유와 원두 향이 났다.','It smelled of sweet milk and coffee beans.','甘いミルクと豆の香りがした。'),T('“손님, 오늘은 제가 지켜드릴게요.”','“Sir, let me look after you today.”','「お客様、今日は私が守りますね。」')],
hayoon:[T('쪽지가 오래된 기록지처럼 단정하게 접혀 있었다.','The note was folded neatly, like an old record.','メモが古い記録紙みたいにきちんと折られていた。'),T('차분한 존댓말로 적힌 짧은 안부.','A short, calm note in polite speech.','落ち着いた敬語で書かれた短い挨拶。'),T('“오늘의 기록에, 무사 귀가를 남겨둘게요.”','“I shall record your safe return today.”','「今日の記録に、無事な帰宅を残しておきます。」')],
sera:[T('컵 홀더에 작은 그래프 스티커가 붙어 있었다.','A tiny graph sticker was on the cup holder.','カップホルダーに小さなグラフのステッカー。'),T('“투자”라는 단어가 쪽지에 두 번 나왔다.','The word “investment” appeared twice in the note.','「投資」という言葉がメモに二回出てきた。'),T('“같이 크려면, 일단 살아 있어야지.”','“To grow together, you have to stay alive first.”','「一緒に育つなら、まず生きてなきゃ。」')],
nana:[T('컵에 카메라 플래시처럼 반짝이는 스티커.','A sticker sparkled like a camera flash on the cup.','カップにカメラのフラッシュみたいなステッカー。'),T('어디선가 셔터 소리가 난 것 같았다.','You think you heard a shutter click somewhere.','どこかでシャッター音がした気がする。'),T('“오늘 컷은 비밀이야. 대신 무사히 들어가.”','“Today’s shot is secret. Just get home safe.”','「今日のカットは秘密。代わりに無事に帰って。」')],
hadi:[T('고장 난 우산 손잡이가 말끔히 고쳐져 있었다.','Your broken umbrella handle had been neatly fixed.','壊れた傘の柄がきれいに直っていた。'),T('기름 냄새가 살짝 나는 작업 장갑 자국.','A faint trace of work gloves and machine oil.','油の匂いが少しする作業手袋の跡。'),T('“부러지면 고쳐줄게. 몸도 마찬가지야.”','“If it breaks, I’ll fix it. Same for you.”','「壊れたら直してあげる。体も同じだよ。」')],
jiyu:[T('새벽 편의점 영수증이 쪽지 뒤에 붙어 있었다.','A dawn convenience-store receipt was stuck to the note.','明け方のコンビニのレシートがメモの裏に。'),T('따뜻한 캔 음료와, 말없이 건네는 다정함.','A warm canned drink, and kindness without words.','温かい缶飲料と、無言の優しさ。'),T('“말 안 해도 알아. 오늘은 쉬어.”','“I know without words. Rest today.”','「言わなくても分かる。今日は休んで。」')],
jiho:[T('캔커피가 아직 따뜻했다. 세심하게 데워둔 것 같다.','The canned coffee was still warm, carefully heated.','缶コーヒーがまだ温かかった。丁寧に温めたみたい。'),T('존댓말로 적힌 짧고 다정한 쪽지.','A short, kind note in polite speech.','敬語で書かれた短くて優しいメモ。'),T('“밥은 꼭 챙겨 드세요. 제가 걱정돼서요.”','“Please eat properly. I was worried.”','「ご飯はちゃんと食べてください。心配で。」')],
derek:[T('컵 옆에 드럼 스틱 모양 빨대가 꽂혀 있었다.','A drumstick-shaped straw stuck out of the cup.','カップの横にドラムスティック型のストロー。'),T('땀 냄새와 함께 시원한 웃음소리가 기억난다.','You recall a bright laugh along with the scent of sweat.','汗の匂いと一緒に爽やかな笑い声を思い出す。'),T('“쓰러지면 내가 일으켜줄게. 걱정 마!”','“If you fall, I’ll lift you up. Don’t worry!”','「倒れたら起こしてやる。心配するな！」')],
orion:[T('쪽지에 별자리 그림이 그려져 있었다.','A constellation was drawn on the note.','メモに星座の絵が描かれていた。'),T('냉소적인 한마디가 오히려 다정하게 남았다.','A cynical line that somehow felt kind.','皮肉な一言が逆に優しく残った。'),T('“궤도를 벗어나면, 내가 끌어당겨줄게.”','“If you drift off orbit, I’ll pull you back.”','「軌道を外れたら、引き戻してやる。」')],
adam:[T('쪽지에 시간표처럼 정리된 귀가 경로가 있었다.','The note had a timetable-neat route home.','メモに時間表みたいな帰宅ルートがあった。'),T('목표와 계획이라는 단어가 또박또박 적혀 있었다.','The words goal and plan were written crisply.','目標と計画という言葉がきっちり書かれていた。'),T('“계획에 없던 밤이지만, 너는 예외야.”','“An unplanned night, but you are the exception.”','「計画にない夜だけど、君は例外だ。」')],
gangsan:[T('쪽지 끝에 질문이 하나 적혀 있었다. “왜 사람은 넘어질까?”','A question ended the note: “Why do people fall?”','メモの最後に質問が一つ。「なぜ人は倒れるんだろう？」'),T('우주 얘기를 하던 목소리가 희미하게 기억난다.','You faintly recall a voice talking about the universe.','宇宙の話をしていた声をぼんやり思い出す。'),T('“답은 같이 찾자. 일단 집에 가자.”','“Let’s find the answer together. Home first.”','「答えは一緒に探そう。まず家に帰ろう。」')],
luca:[T('음료수 옆에 작은 브런치 쿠키가 놓여 있었다.','A small brunch cookie sat beside the drink.','飲み物の横に小さなブランチクッキーが。'),T('버터와 허브 향이 은은하게 났다.','A soft scent of butter and herbs lingered.','バターとハーブの香りがほのかにした。'),T('“먹으면 살아나. 내 요리는 약이거든.”','“Eat and you’ll revive. My cooking is medicine.”','「食べれば生き返る。僕の料理は薬だから。」')],
teo:[T('쪽지가 표처럼 정리돼 있었다. 항목 1, 2, 3.','The note was tabled neatly. Items 1, 2, 3.','メモが表みたいに整理されていた。項目1、2、3。'),T('효율이라는 단어가 두 번 나왔다.','The word efficiency appeared twice.','効率という言葉が二回出てきた。'),T('“네 로직이 궁금해서, 그냥 둘 수 없었어.”','“Your logic intrigued me. I couldn’t leave you.”','「君のロジックが気になって、放っておけなかった。」')],
maru:[T('스포츠 음료가 얼음까지 챙겨져 있었다.','A sports drink, with ice thoughtfully included.','スポーツドリンクに氷まで用意されていた。'),T('운동 후 땀 냄새와 든든한 팔의 기억.','The scent of post-workout sweat and a sturdy arm.','運動後の汗の匂いと頼もしい腕の記憶。'),T('“몸이 재산이야. 오늘은 내가 부축할게.”','“Your body is your wealth. I’ll support you tonight.”','「体が財産だよ。今夜は支えてやる。」')],
sion:[T('쪽지에 후렴처럼 반복되는 한 줄이 있었다.','One line repeated like a chorus on the note.','メモにサビみたいに繰り返す一文があった。'),T('이어폰 한쪽에서 흘러나오던 멜로디가 기억난다.','You recall a melody leaking from one earbud.','イヤホンの片方から漏れるメロディを思い出す。'),T('“내 노래에 네 밤을 얹어줄게.”','“I’ll lay your night over my song.”','「僕の歌に君の夜を乗せてあげる。」')],
kai:[T('쪽지가 새벽 메일처럼 제목부터 붙어 있었다.','The note had a subject line, like a dawn email.','メモに明け方のメールみたいな件名があった。'),T('계획은 곧 다정함이라는 문장이 적혀 있었다.','It read: a plan is a form of kindness.','計画は優しさだという文が書かれていた。'),T('“내일 계획에, 네 무사 귀가를 넣어뒀어.”','“I put your safe return in tomorrow’s plan.”','「明日の計画に、君の無事な帰宅を入れておいた。」')]};
function mysteryState(){if(!G.mystery)G.mystery={k:null,stage:0,hintN:0,pending:false,solved:false,lastY:-1,wrong:0};return G.mystery;}
function mysteryChar(){const m=mysteryState();return m.k?datePool().find(c=>c.k===m.k):null;}
function mysteryPick(){
 const pool=datePool().filter(availableContact);if(!pool.length)return null;
 const tc=G.target&&pool.find(c=>c.k===G.target);if(tc)return tc;
 const met=pool.filter(c=>(G.meets[c.k]||0)>=1).sort((a,b)=>(G.bonds[b.k]||0)-(G.bonds[a.k]||0));
 if(met.length)return met[Math.floor(Math.random()*Math.min(3,met.length))];
 return pool[Math.floor(Math.random()*pool.length)];}
function mysteryArt(box,emoji){const d=document.createElement('div');d.className='mystery-art lf-media-art';
 d.innerHTML='<div class="ma-emoji">'+emoji+'</div><div class="ma-q">? ? ?</div>';
 /* 프레임워크 1 대화 장면: 이미지는 대사 위 미디어 슬롯(flex:1) */
 const st=document.getElementById('encStory');st.parentElement.insertBefore(d,st);return d;}
function mysteryHideVN(){const v=document.getElementById('vn');if(v)v.style.display='none';
 const vt=document.getElementById('vnTag');if(vt)vt.style.display='none';
 const story=document.getElementById('encStory');if(story)story.classList.remove('vnstory');}
function maybeMysteryEvent(done){
 const m=mysteryState();
 if(G.year<1||m.solved||m.lastY===G.year||m.stage>=3){done();return;}
 const p=m.stage===0?0.65:0.55;
 if(Math.random()>=p){done();return;}
 if(!m.k){const c=mysteryPick();if(!c){done();return;}m.k=c.k;}
 const c=mysteryChar();if(!c){done();return;}
 const hint=(MYSTERY_HINTS[c.k]||[])[Math.min(m.hintN,2)]||'';
 m.stage++;m.hintN=Math.min(3,m.hintN+1);m.pending=true;m.lastY=G.year;saveProgress(true);
 show('s2');mysteryHideVN();eventBackdrop('campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🕵️ 미스테리 연인','🕵️ Mystery Lover','🕵️ ミステリー恋人')+' · '+T('단서 ','Clue ','手がかり ')+m.hintN+'/3');
 const scenes=[
  T('자리로 돌아오니, 누군가 몰래 음료수를 두고 갔다. 이름은 없고 힌트만 남았다.','Back at your seat, someone had secretly left a drink. No name, only a clue.','席に戻ると、誰かがこっそり飲み物を置いていった。名前はなく、手がかりだけ。'),
  T('술에 취해 비틀거렸던 밤. 누군가 부축해 집 앞까지 데려다줬는데, 얼굴이 기억나지 않는다.','A drunken, stumbling night. Someone supported you all the way home, but you cannot recall their face.','酔ってふらついた夜。誰かが支えて家の前まで送ってくれたのに、顔が思い出せない。'),
  T('비 오는 날, 현관 앞에 우산과 쪽지가 놓여 있었다. 또 그 사람이다.','On a rainy day, an umbrella and a note waited at your door. It is that person again.','雨の日、玄関前に傘とメモが置いてあった。またあの人だ。')];
 const story=document.getElementById('encStory');story.textContent='';
 [scenes[Math.min(m.stage-1,2)],T('힌트: ','Clue: ','手がかり：')+hint,
  T('다음 이야기 시작 전에, 허브에서 누구인지 맞혀보자.','Before the next story, guess who it is from the hub.','次の物語の前に、ハブで誰か当ててみよう。')].forEach(l=>{
  const p=document.createElement('p');p.innerHTML=nameHtml(l);story.appendChild(p);});
 const box=document.getElementById('encChoices');box.innerHTML='';
 mysteryArt(box,['🥤','🌙','☂️'][Math.min(m.stage-1,2)]);
 sceneBtn(box,T('단서를 품고 돌아간다','Head back with the clue','手がかりを抱えて戻る'),'',done,{main:true});}
function mysteryReveal(c,guessed,done){
 const m=mysteryState();m.solved=true;m.pending=false;saveProgress(true);
 show('s2');showVN(c,false);eventBackdrop('campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🕵️ 미스테리 연인 · 정체 공개','🕵️ Mystery Lover · Revealed','🕵️ ミステリー恋人・正体公開'));
 const gain=guessed?Math.max(8,20-5*m.wrong):10;
 const bars=careBondBar(c,gain);
 reactStep(c,guessed
  ?T('“들켰네. 맞아, 그 음료수도, 그 밤도 나였어.”','“You found me. Yes, the drink and that night were me.”','「バレたね。そう、あの飲み物もあの夜も私だった。」')
  :T('“기다리다 지쳐서 직접 왔어. 그 음료수, 나였어.”','“I got tired of waiting and came myself. That drink was me.”','「待つのに疲れて直接来たよ。あの飲み物、私だった。」'),()=>{
  storyWithBars([T('정체는 '+c.n+__josa(c.n,'이었다')+'. 몰래 챙겨주던 마음이, 이제는 대놓고 가까워진다.',
   'It was '+c.n+' all along. The secret care now comes openly closer.',
   '正体は'+c.n+'だった。こっそり気遣う気持ちが、今度は堂々と近づく。')],bars);
  const box=document.getElementById('encChoices');box.innerHTML='';
  sceneBtn(box,T('다음 이야기 →','Next story →','次の物語へ →'),'',done||(()=>yearScreen()),{main:true});});}
function mysteryGuess(){
 const m=mysteryState();const c=mysteryChar();if(!c||m.solved){yearScreen();return;}
 show('s2');mysteryHideVN();eventBackdrop('campus',true);
 document.getElementById('encBadge').innerHTML=nameHtml(T('🕵️ 미스테리 연인 맞히기','🕵️ Guess the Mystery Lover','🕵️ ミステリー恋人を当てる'));
 const story=document.getElementById('encStory');story.textContent='';
 const head=document.createElement('p');
 head.textContent=T('모인 힌트를 떠올려보자. 몰래 챙겨준 사람은 누구일까?',
  'Recall the clues. Who has been secretly looking after you?',
  '集まった手がかりを思い出そう。こっそり気遣ってくれたのは誰？');
 story.appendChild(head);
 (MYSTERY_HINTS[c.k]||[]).slice(0,Math.max(1,m.hintN)).forEach((h,i)=>{
  const p=document.createElement('p');p.innerHTML=nameHtml((i+1)+'. '+h);story.appendChild(p);});
 const pool=datePool().filter(x=>x.k!==c.k);
 const met=pool.filter(x=>(G.meets[x.k]||0)>=1);
 const decoy=(met.length?met:pool)[Math.floor(Math.random()*(met.length?met.length:pool.length))];
 const cands=Math.random()<0.5?[c,decoy]:[decoy,c];
 const box=document.getElementById('encChoices');box.innerHTML='';
 cands.forEach(x=>{
  sceneBtn(box,T(x.n+'인 것 같다','I think it is '+x.n,x.n+'だと思う'),'',()=>{
   if(x.k===c.k){mysteryReveal(c,true);}
   else{
    m.wrong++;saveProgress(true);
    if(m.hintN>=3){mysteryReveal(c,false);return;}
    m.hintN=Math.min(3,m.hintN+1);saveProgress(true);
    show('s2');mysteryHideVN();
    document.getElementById('encBadge').innerHTML=nameHtml(T('🕵️ 미스테리 연인 · 새 힌트','🕵️ Mystery Lover · New Clue','🕵️ ミステリー恋人・新しい手がかり'));
    const s2=document.getElementById('encStory');s2.textContent='';
    [T('아니었다. 그날 밤, 또 하나의 힌트가 도착했다.','Wrong. That night, another clue arrived.','違った。その夜、もう一つの手がかりが届いた。'),
     T('힌트: ','Clue: ','手がかり：')+((MYSTERY_HINTS[c.k]||[])[m.hintN-1]||'')].forEach(l=>{
      const p=document.createElement('p');p.innerHTML=nameHtml(l);s2.appendChild(p);});
    const b2=document.getElementById('encChoices');b2.innerHTML='';
    sceneBtn(b2,T('다시 맞혀본다','Guess again','もう一度当てる'),'',()=>mysteryGuess(),{main:true});
    sceneBtn(b2,T('허브로 돌아간다','Back to hub','ハブに戻る'),'',()=>yearScreen());
    mysteryArt(b2,'🕵️');
   }});});
 mysteryArt(box,'🕵️');}

/* === 목표 인연 고정 튜토리얼 (2026-12-25) ===
   1단 첫 진입 스포트라이트 / 2단 허브 말풍선 힌트(위 hints에 추가) / 3단 고정 확인 말풍선 */
(function(){
 function tutState(){try{return JSON.parse(window.__poglMem.getItem('it_targetpin_tut')||'{}');}catch(e){return {};}}
 function saveTut(s){try{window.__poglMem.setItem('it_targetpin_tut',JSON.stringify(s));}catch(e){}}
 function eligible(){
  if(guideSeen('targetPin'))return false;
  const pool=CHARS[G.g==='M'?'F':'M'];
  const met=pool.filter(c=>(G.meets&&G.meets[c.k])>0);
  if(!met.length||G.target)return false;
  const s=tutState();
  if(s.laterYear!=null&&(G.year||0)<=s.laterYear)return false; /* 나중에: 다음 해에 한 번 더 */
  return true;
 }
 function spotlight(){
  if(!eligible())return;
  const btns=[...document.querySelectorAll('#encChoices .btn')];
  const pin=btns.find(b=>b.innerText.includes('🎯')&&!b.innerText.includes('공략 중'));
  if(!pin)return;
  pin.scrollIntoView({block:'center'});
  requestAnimationFrame(()=>{
   const r=pin.getBoundingClientRect();
   const dim=document.createElement('div');dim.id='targetPinDim';
   dim.style.cssText='position:fixed;inset:0;z-index:9000;background:rgba(20,24,48,.55);clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 '+(r.top-6)+'px,'+(r.left-6)+'px '+(r.top-6)+'px,'+(r.left-6)+'px '+(r.bottom+6)+'px,'+(r.right+6)+'px '+(r.bottom+6)+'px,'+(r.right+6)+'px '+(r.top-6)+'px,0 '+(r.top-6)+'px)';
   document.body.appendChild(dim);
   const ring=document.createElement('div');
   ring.style.cssText='position:fixed;z-index:9001;pointer-events:none;border:3px solid #E8C87A;border-radius:16px;box-shadow:0 0 0 4px rgba(232,200,122,.35),0 0 24px rgba(232,200,122,.8);left:'+(r.left-6)+'px;top:'+(r.top-6)+'px;width:'+(r.width+6)+'px;height:'+(r.height+6)+'px';
   document.body.appendChild(ring);
   const bubble=document.createElement('div');
   const bw=Math.min(320,innerWidth-32);
   const bTop=Math.min(r.bottom+22,innerHeight-220);
   bubble.style.cssText='position:fixed;z-index:9002;width:'+bw+'px;left:'+((innerWidth-bw)/2)+'px;top:'+Math.max(12,bTop)+'px;background:#FFFDF6;border:2px solid #C9A25E;border-radius:16px;padding:14px 16px 12px;box-shadow:0 10px 28px rgba(20,24,48,.35);color:#1E2A4A;font-family:inherit;box-sizing:border-box';
   bubble.innerHTML=
    '<div style="font-weight:800;font-size:16px;margin-bottom:4px">'+secretTxt('👼 마음에 드는 사람이 있어?','👼 Anyone catch your eye?','👼 気になる人はいる？')+'</div>'
    +'<div style="font-size:14.5px;line-height:1.55">'+secretTxt('🎯를 누르면 그 사람을 <b>목표 인연</b>으로 고정해.<br>이야기가 그 사람 중심으로 이어져.','Tap 🎯 to pin them as your <b>target</b>.<br>The story will revolve around them.','🎯を押すとその人を<b>目標の縁</b>に固定するよ。<br>物語がその人中心に進む。')+'</div>'
    +'<div style="display:flex;gap:8px;margin-top:12px">'
    +'<button id="targetPinOk" style="flex:1;padding:11px;border-radius:12px;border:2px solid #C9A25E;background:#1E2A4A;color:#F3E3B8;font-weight:800;font-size:15px;font-family:inherit">'+secretTxt('알겠어, 눌러볼게','Got it','わかった、押してみる')+'</button>'
    +'<button id="targetPinLater" style="flex:0 0 84px;padding:11px;border-radius:12px;border:2px solid #D8CDB4;background:#fff;color:#6B5F45;font-weight:700;font-size:14px;font-family:inherit">'+secretTxt('나중에','Later','あとで')+'</button></div>';
   document.body.appendChild(bubble);
   const close=()=>{dim.remove();ring.remove();bubble.remove();};
   bubble.querySelector('#targetPinOk').onclick=()=>{markGuide('targetPin');close();};
   bubble.querySelector('#targetPinLater').onclick=()=>{
    const s=tutState();s.shows=(s.shows||0)+1;s.laterYear=G.year||0;saveTut(s);
    if(s.shows>=2)markGuide('targetPin');
    close();
   };
  });
 }
 const _origShowCollection2=showCollection;
 showCollection=function(){_origShowCollection2();setTimeout(spotlight,60);};
 const _origSetTarget=setTarget;
 setTarget=function(k){
  const was=G.target;_origSetTarget(k);
  if(k&&G.target===k&&was!==k){
   const c=targetChar();if(!c)return;
   const t=document.createElement('div');
   t.style.cssText='position:fixed;z-index:9002;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 64px);width:min(320px,calc(100vw - 32px));background:#FFFDF6;border:2px solid #C9A25E;border-radius:16px;padding:12px 16px;box-shadow:0 10px 28px rgba(20,24,48,.35);color:#1E2A4A;font-family:inherit;font-size:15px;font-weight:700;text-align:center;box-sizing:border-box;transition:opacity .4s';
   t.innerHTML=secretTxt('👼 좋아, 이제 <b>'+c.n+'</b> 중심으로 이야기가 이어질 거야.','👼 Good — the story will now revolve around <b>'+c.n+'</b>.','👼 いいね、これからは<b>'+c.n+'</b>中心に物語が進むよ。');
   document.body.appendChild(t);
   setTimeout(()=>{t.style.opacity='0';setTimeout(()=>t.remove(),450);},2600);
  }
 };
})();
