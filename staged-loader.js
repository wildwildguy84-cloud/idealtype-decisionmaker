/* 단계별 이미지 로딩 (2026-12-28)
   1단계 코어: 오프닝·천사 질문에 필요한 것만 먼저 연다.
   2단계 성별: 성별 선택 후 해당 인연 풀 + 주인공 스타일만 백그라운드로 받는다.
      주인공 남자 -> 여성 인연(stage-m), 주인공 여자 -> 남성 인연(stage-f)
   3단계 반대 풀: 라이벌·재시작 대비로 한참 뒤 유휴 시간에 받는다. */
(function(){
  var V = window.__STAGE_V || '';
  var promises = {}, done = {};
  function applyOverrides(){
    try{
      var o = window.__CHAR_OVERRIDES || {}, np = window.__NP_CUTS || {};
      if (typeof STUDENT !== 'undefined'){
        Object.keys(STUDENT).forEach(function(k){
          if (o[k+'_student']) STUDENT[k] = o[k+'_student'];
          if (np[k]) STUDENT[k] = np[k]; /* 명찰 제거본이 최종 */
        });
        var hero = document.getElementById('hero');
        if (hero) ['kai','luna','nana','sion','derek'].forEach(function(k,i){
          var img = hero.children[i] && hero.children[i].querySelector('img');
          if (img && STUDENT[k] && img.getAttribute('src') !== STUDENT[k]) img.src = STUDENT[k];
        });
      }
      if (typeof ILLUST !== 'undefined' && o.hadi_illust) ILLUST.hadi = o.hadi_illust;
    }catch(e){}
  }
  function loadStage(g){
    if (g !== 'M' && g !== 'F') return Promise.resolve(false);
    if (promises[g]) return promises[g];
    promises[g] = new Promise(function(resolve){
      var s = document.createElement('script');
      s.src = (g === 'M' ? 'stage-m.js' : 'stage-f.js') + V;
      s.onload = function(){ done[g] = true; applyOverrides(); resolve(true); };
      s.onerror = function(){ delete promises[g]; resolve(false); }; /* 실패해도 파일 이미지 폴백으로 진행 */
      document.head.appendChild(s);
    });
    return promises[g];
  }
  function loadOppositeLater(g){
    var other = g === 'M' ? 'F' : 'M';
    var run = function(){ loadStage(other); };
    setTimeout(function(){
      if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 30000 });
      else run();
    }, 45000);
  }
  window.__stageLoad = function(g){
    var p = loadStage(g);
    p.then(function(ok){ if (ok) loadOppositeLater(g); });
    return p;
  };
  window.__stageReady = function(g){ return !!done[g]; };
  window.__applyStageOverrides = applyOverrides;
  /* 성별 카드에 손이 닿으면 그 단계부터 미리 받기 시작 */
  document.querySelectorAll('.gender-card').forEach(function(card){
    var g = card.getAttribute('data-g');
    ['pointerenter','touchstart','focus'].forEach(function(ev){
      card.addEventListener(ev, function(){ loadStage(g); }, { passive: true });
    });
  });
  /* 이어하기 저장이 있으면 그 성별 단계를 먼저 받아둔다 */
  try{
    var raw = window.__poglMem && window.__poglMem.getItem('it_progress_v1');
    var saved = raw && JSON.parse(raw);
    if (saved && saved.G && (saved.G.g === 'M' || saved.G.g === 'F')) window.__stageLoad(saved.G.g);
  }catch(e){}
})();
