/* 아이콘 교체: 이모지 -> SVG */
(function(){
 var ICONS={
 '취미':'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#EBD49C"/><circle cx="17" cy="19" r="4" fill="#B85C6E"/><circle cx="27" cy="15" r="4" fill="#5E4FA0"/><circle cx="32" cy="25" r="4" fill="#2E7D4F"/><circle cx="20" cy="31" r="4" fill="#C9A25E"/></svg>',
 '알바':'<svg viewBox="0 0 48 48"><rect x="8" y="17" width="32" height="21" rx="4" fill="#EBD49C"/><path d="M18 17v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#C9A25E" stroke-width="3.5"/><rect x="8" y="25" width="32" height="3.5" fill="#C9A25E"/><rect x="21" y="23" width="6" height="7" rx="1.5" fill="#1E2748"/></svg>',
 '교육':'<svg viewBox="0 0 48 48"><polygon points="24,9 44,19 24,29 4,19" fill="#EBD49C"/><path d="M13 24v9c0 3.5 5 6 11 6s11-2.5 11-6v-9l-11 5.5z" fill="#C9A25E"/><line x1="42" y1="20" x2="42" y2="33" stroke="#EBD49C" stroke-width="3"/></svg>',
 '동아리':'<svg viewBox="0 0 48 48"><circle cx="18" cy="32" r="10" fill="#C9A25E"/><circle cx="18" cy="32" r="3.5" fill="#1E2748"/><circle cx="26" cy="23" r="6.5" fill="#EBD49C"/><line x1="29" y1="20" x2="41" y2="8" stroke="#EBD49C" stroke-width="4" stroke-linecap="round"/></svg>',
 '체육관':'<svg viewBox="0 0 48 48"><rect x="4" y="18" width="6" height="12" rx="2" fill="#EBD49C"/><rect x="11" y="13" width="6" height="22" rx="2" fill="#C9A25E"/><rect x="17" y="22" width="14" height="4" fill="#EBD49C"/><rect x="31" y="13" width="6" height="22" rx="2" fill="#C9A25E"/><rect x="38" y="18" width="6" height="12" rx="2" fill="#EBD49C"/></svg>',
 '상점':'<svg viewBox="0 0 48 48"><path d="M10 16h28l-2.5 24a3 3 0 0 1-3 2.6h-17a3 3 0 0 1-3-2.6z" fill="#EBD49C"/><path d="M17 20v-3a7 7 0 0 1 14 0v3" fill="none" stroke="#C9A25E" stroke-width="3.5"/><circle cx="17" cy="20" r="2.2" fill="#1E2748"/><circle cx="31" cy="20" r="2.2" fill="#1E2748"/></svg>'};
 function swap(){
  document.querySelectorAll('#choices .btn').forEach(function(b){
   var t=b.textContent;
   for(var k in ICONS){if(t.includes(k)&&!b.dataset.svg){b.dataset.svg='1';
    var bi=b.querySelector('.bi');if(bi)bi.innerHTML=ICONS[k];
    else b.insertAdjacentHTML('afterbegin','<span class="bi">'+ICONS[k]+'</span>');
   }}
  });
 }
 new MutationObserver(swap).observe(document.getElementById('choices'),{childList:true,subtree:true});
 swap();
})();


/* 오프닝 스킵 버튼 */
(function(){
 var wrap=document.getElementById('opening914');if(!wrap)return;
 if(document.getElementById('openingSkip'))return;var b=document.createElement('button');b.id='openingSkip';b.type='button';b.textContent='SKIP ›';
 b.onclick=function(){if(typeof beginDream914==='function')beginDream914();};
 wrap.appendChild(b);
})();

/* 소리 버튼 구석으로 */
(function(){var a=document.getElementById('openingAudio'),w=document.getElementById('opening914');
 if(a&&w){w.appendChild(a);a.style.cssText='position:absolute;top:14px;left:14px;z-index:4;background:rgba(30,39,72,.5);color:#FFF4D6;border:1px solid rgba(255,244,214,.55);border-radius:999px;padding:7px 14px;font-size:13px;backdrop-filter:blur(4px)';}})();

/* 소리 버튼 스피커 아이콘 (처음 음소거) */
(function(){var a=document.getElementById('openingAudio');if(!a)return;
 var muted='<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#FFF4D6"/><line x1="16" y1="9" x2="21" y2="15" stroke="#FFF4D6" stroke-width="2"/><line x1="21" y1="9" x2="16" y2="15" stroke="#FFF4D6" stroke-width="2"/></svg>';
 var on='<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#FFF4D6"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="#FFF4D6" stroke-width="2"/></svg>';
 a.innerHTML=muted;a.setAttribute('aria-label','소리 켜기');
 a.addEventListener('click',function(){setTimeout(function(){
  var v=document.getElementById('openingVideo');
  a.innerHTML=(v&&!v.muted)?on:muted;},50);});
})();

/* 오프닝 자막 (영상 밖) */
(function(){var w=document.getElementById('opening914');if(!w||document.getElementById('openingCaption'))return;
 var c=document.createElement('div');c.id='openingCaption';
 c.textContent='“당신의 꿈에 왔어요. 과거로 돌아가 새로운 인연을 시작하세요.”';
 c.style.cssText='margin:12px 20px 0;padding:12px 16px;border:1.5px solid #C9A25E;border-radius:14px;background:#FFFDF4;color:#4A3F2A;font-family:Gowun Batang,serif;text-align:center;font-size:15px';
 var a=w.querySelector('.opening-actions');w.insertBefore(c,a);})();

/* 배경음악 제거 */
(function(){document.querySelectorAll('audio').forEach(function(a){a.pause();a.removeAttribute('src');a.load();});
 window.playBgm=function(){};window.setBgm=function(){};window.toggleBgm=function(){};
 })();
(function(){var a=document.getElementById('openingAudio');if(a)a.style.display='none';})();
/* 배경음악·스피커 제거 (수정본) */
(function(){
  try{ bgmMuted=true; }catch(e){}
  try{ if(typeof bgmEls!=='undefined') bgmEls.forEach(function(a){ if(a){a.pause(); a.removeAttribute('src');} }); }catch(e){}
  window.playBGM=function(){};
  window.toggleMute=function(){};
  window.setVol=function(){};
  var a=document.getElementById('openingAudio'); if(a) a.style.display='none';
  var m2=document.getElementById('muteBtn2');
  if(m2 && m2.parentElement) m2.parentElement.style.display='none';
  /* muteBtn은 내 서랍(🧺) 버튼이라 숨기지 않음 */
})();

/* 버튼 라벨 이모지 제거 (아이콘 중복 방지) */
(function(){function clean(){document.querySelectorAll('#choices .btn').forEach(function(b){
 b.childNodes.forEach(function(n){if(n.nodeType===3)n.textContent=n.textContent.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu,'').trim();});});}
 new MutationObserver(clean).observe(document.getElementById('choices'),{childList:true,subtree:true});clean();})();
