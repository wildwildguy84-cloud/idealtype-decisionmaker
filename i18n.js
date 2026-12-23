/* KO/EN/JA language support prototype.
   Loaded before patch.js/game.js (see main.js). Every Korean string literal in
   game.js/patch.js is wrapped in __L(...) at build time (tools/transform.js);
   __L returns the translation for the active language, or the Korean original.
   Static index.html text is translated once here by exact-match dictionary. */
(function () {
  var DICT = window.__I18N_DICT || { en: {}, ja: {} };
  // Strings added after the generated dictionary (shop descriptions, settings).
  var EXTRA = {
    en: {
      '▶ 이어하기': '▶ Continue',
      '년차': 'yr',
      '처음부터 시작': 'Start over',
      '🎮 다른 게임 더 보기': '🎮 More games',
      '☕ 개발자 응원하기 (커피 한 잔)': '☕ Support the developer (a cup of coffee)',
      '다른 테스트도 해보기': 'Try other tests',
      '나의 전생은?': 'My Past Life?',
      '10번의 선택으로 보는 손그림 타로 테스트': 'A hand-drawn tarot test in 10 choices',
      '해보기 ›': 'Try it ›',
      '나의 직업은?': 'My Job?',
      '성향으로 알아보는 내 천직과 AI 대체율': 'Your calling and its AI replacement rate',
      '기본 의상은 무료예요. 마음에 드는 옷을 골라 입어보세요.': 'The basic outfits are free. Pick one you like.',
      '<b>천사의 선물함</b>': "<b>Angel's Gift Box</b>",
      '👼 선물': '👼 Gifts',
      '천사의 선물함': "Angel's Gift Box",
      '아직 받은 선물이 없어요. 진행하다 보면 천사가 가끔 선물을 줘요.': 'No gifts yet. The angel will occasionally give you one as you play.',
      '<br><small>천사의 선물함에서 사용할 수 있어요.</small>': '<br><small>You can use it from the Angel Gift Box.</small>',
      '설정': 'Settings',
      '언어를 바꾸는 곳이에요.': 'Change the language here.',
      '← 돌아가기': '← Back',
      '데이트 실패 시 한 번 더 도전해요. 성공하면 호감도 +20': 'Retry once after a failed date. Success gives +20 affection.',
      '인연 1명의 중시 스탯과 가장 좋아하는 선물을 알려줘요': "Reveals one person's key stat and favorite gift.",
      '행동력 +10 (한 해에 1번만 사용 가능)': '+10 action points (once per year).',
      '인연 코스튬 6종이 열려요. 입고 만나면 호감도 +10 확정': 'Unlocks 6 costumes. Wear one when meeting them for a guaranteed +10 affection.',
      '보유 중': 'Owned',
      '고마워요': 'Thank you',
      '<br><small>천사의 상점에서 사용할 수 있어요.</small>': '<br><small>You can use it in the Angel Shop.</small>',
      '👼 2년차도 힘내요. 써보라고 하나 줄게요.': "👼 Keep it up in year two. Here's one to try out.",
      '👼 마지막 해가 다가와요. 운명을 한 번 더 붙잡아봐요.': '👼 The final year is near. Grab fate one more time.',
      '👼 전역 축하해요! 고생한 당신에게, 전역 기념으로 세 가지 선물을 줄게요.': '👼 Congratulations on your discharge! Three gifts to celebrate your service.',
      '잔액': 'Balance',
      '😬 실패… ': '😬 Failed… ',
      '<b>천사의 상점</b>': "<b>Angel's Shop</b>",
      '보유 ': 'Owned: ',
      '구매가 완료되지 않았어요.': 'The purchase did not go through.',
      '행동력이 부족해요. 돌아가서 등록한 스케줄을 실행하고 휴식으로 회복하세요.': 'Not enough action points. Go back, run your schedule, and rest to recover.',
      '💗 재회 성공! ': '💗 Reunion success! ',
      '⚡ 에너지 드링크! ': '⚡ Energy drink! ',
      '✨ 천사의 응원! ': "✨ Angel's cheer! ",
      '재력 수입 ': 'Wealth income ',
      '이(가) 코스튬을 좋아해요! ': ' loves the costume! ',
      ' · 조금 더 서로를 알아가 보자': " · Let's get to know each other more",
      "무대 위 배우가 됐다. 작은 극장에서 시작한 연기가 이제는 내 이름이 걸린 공연이 됐고, 관객석에서 웃는 얼굴을 찾는 게 여전히 제일 좋다.": "I became a stage actress. The acting that started in a small theater is now a show with my name on it, and I still love finding smiling faces in the audience.",
      "시스템 설계자가 됐다. 도시의 흐름을 한 줄의 로직으로 정리하는 일 — 논리 없는 대화는 여전히 거부하지만, 네 일정표의 빈 칸만은 예외다.": "I became a systems designer. I organize a city's flow into a single line of logic — I still reject illogical conversation, but the empty slot in your schedule is the exception.",
      "카페의 간판 바리스타가 됐다. 라떼 아트 1등은 여전하고, 손님들의 하루를 기억하는 게 내 취미이자 자랑이다. 네 잔만은 매일 얼굴로 그린다.": "I became my café's star barista. I'm still number one at latte art, and remembering each customer's day is my hobby and my pride. Your cup alone gets your face drawn on it every day.",
      "박물관 큐레이터가 됐다. 시간을 견딘 물건들 곁에서 그 이야기를 기록하는 일 — 연대기 노트의 마지막 장에는 여전히 우리 이야기가 적혀 있다.": "I became a museum curator. I record the stories of objects that have endured through time — and the last page of my chronicle still holds our story.",
      "마케팅 디렉터가 됐다. 브랜드를 키우는 캠페인마다 사람들이 같이 성장하는 모습을 본다. 재능은 부려먹어야 맛있다는 말, 아직도 유효하다.": "I became a marketing director. With every campaign that grows a brand, I watch people grow together. Talent is best put to work — that still holds true.",
      "우주선 정비사로 지구와 수성계를 오간다. 부러지면 고쳐주는 손은 여전하고, 말보다 손이 먼저 가는 다정함은 고향에서도 통했다.": "I travel between Earth and the Mercury system as a spaceship mechanic. My hands still fix whatever breaks, and kindness that acts before it speaks worked back home too.",
      "밤의 상담사가 됐다. 말 안 해도 알아채는 일이 직업이 됐고, 새벽 편의점 우유 한 잔으로 시작된 인연은 지금 내 밤을 다 챙겨준다.": "I became a nighttime counselor. Noticing what goes unsaid is now my job, and the bond that began with a carton of milk at a dawn convenience store now looks after all my nights.",
      "세무·재무 전문가가 됐다. 세심함이 숫자를 챙기는 직업이 됐지만, 밥 같이 먹어주는 사람을 챙기는 마음은 변한 게 없다.": "I became a tax and finance specialist. My attentiveness turned into a job of looking after numbers, but my heart for sharing a meal with someone hasn't changed.",
      "체육 지도자가 됐다. 테토는 유지 중이고, 같이 놀던 기운으로 이제는 남들의 몸을 깨운다. 시원시원하게 웃는 하루가 제일 좋다.": "I became a sports coach. The testosterone is still going strong, and the energy I used to play with now wakes up other people's bodies. A day of big, hearty laughter is still the best.",
      "행성 간 항로의 안내자가 됐다. 별 수집은 여전하고, 지구에서 모은 밤하늘 사진이 내 지도에 제일 먼저 붙어 있다. 정해진 틀은 여전히 싫다.": "I became a guide on interplanetary routes. I still collect stars, and the night-sky photos from Earth are pinned first on my map. I still hate fixed frames.",
      "물리학 연구자가 됐다. 우주의 질문을 붙잡고 답을 같이 찾는 일 — 질문 많은 사람이 좋다는 말은 지금도 그대로다.": "I became a physics researcher. I hold onto the universe's questions and search for answers together with others — I still love people full of questions.",
      "브런치 카페의 셰프가 됐다. 같이 먹으면 세상 다 먹는 거라는 말대로, 내 브런치 세트는 이제 동네의 아침이 됐다.": "I became the chef of a brunch café. Just as I said that eating together means eating the whole world, my brunch set has become the neighborhood's morning.",
      "데이터 시스템 설계자가 됐다. 효율적인 인연을 찾던 로직은 여전하지만, 논리 바깥의 감정 하나만은 계산에서 빼두기로 했다.": "I became a data systems designer. My logic for finding an efficient bond is unchanged, but I've decided to leave one feeling outside logic out of the calculations.",
      "행성 체육대회 감독이 됐다. 몸 움직이는 사람이 좋다는 말대로 매일 뛰고, 쉬어가는 것도 재능이라는 말은 이제 선수들에게 해준다.": "I became coach of the planetary sports festival team. True to loving people who move their bodies, I run every day, and now I tell my athletes that resting is also a talent.",
      "인디뮤지션으로 첫 앨범을 냈다. 누군가의 하루를 내 멜로디에 얹는 일 — 축제 버스킹에서 시작한 노래가 이제는 사람들의 밤에 닿는다.": "I released my first album as an indie musician. Laying someone's day over my melody — the songs that began as festival busking now reach people's nights.",
      "스타트업 대표가 됐다. 새벽 메일로 시작된 계획은 회사가 됐고, 계획은 곧 다정함이라는 문장대로 오늘도 일정표를 채운다.": "I became a startup CEO. The plan that began with dawn emails became a company, and true to the line that planning is kindness, I fill my schedule again today.",
    },
    ja: {
      '▶ 이어하기': '▶ つづきから',
      '년차': '年目',
      '처음부터 시작': '最初から始める',
      '🎮 다른 게임 더 보기': '🎮 他のゲームを見る',
      '☕ 개발자 응원하기 (커피 한 잔)': '☕ 開発者を応援する（コーヒー1杯）',
      '다른 테스트도 해보기': '他のテストもやってみる',
      '나의 전생은?': '私の前世は？',
      '10번의 선택으로 보는 손그림 타로 테스트': '10回の選択で見る手描きタロットテスト',
      '해보기 ›': 'やってみる ›',
      '나의 직업은?': '私の職業は？',
      '성향으로 알아보는 내 천직과 AI 대체율': '性格で見る天職とAI代替率',
      '기본 의상은 무료예요. 마음에 드는 옷을 골라 입어보세요.': '基本の服は無料です。好きな服を選んで着てみてください。',
      '<b>천사의 선물함</b>': '<b>天使のギフトボックス</b>',
      '👼 선물': '👼 ギフト',
      '천사의 선물함': '天使のギフトボックス',
      '아직 받은 선물이 없어요. 진행하다 보면 천사가 가끔 선물을 줘요.': 'まだギフトがありません。進めていくと天使がときどきくれます。',
      '<br><small>천사의 선물함에서 사용할 수 있어요.</small>': '<br><small>天使のギフトボックスから使えます。</small>',
      '설정': '設定',
      '언어를 바꾸는 곳이에요.': '言語を変更できます。',
      '← 돌아가기': '← 戻る',
      '데이트 실패 시 한 번 더 도전해요. 성공하면 호감도 +20': 'デート失敗時にもう一度挑戦できます。成功で好感度+20。',
      '인연 1명의 중시 스탯과 가장 좋아하는 선물을 알려줘요': '相手1人の重視ステータスと一番好きなプレゼントを教えます。',
      '행동력 +10 (한 해에 1번만 사용 가능)': '行動力+10（1年に1回だけ使用可能）。',
      '인연 코스튬 6종이 열려요. 입고 만나면 호감도 +10 확정': '衣装6種が解放されます。着て会うと好感度+10確定。',
      '보유 중': '所有中',
      '고마워요': 'ありがとう',
      '<br><small>천사의 상점에서 사용할 수 있어요.</small>': '<br><small>天使のお店で使えます。</small>',
      '👼 2년차도 힘내요. 써보라고 하나 줄게요.': '👼 2年目も頑張って。試しに一つあげるね。',
      '👼 마지막 해가 다가와요. 운명을 한 번 더 붙잡아봐요.': '👼 最後の年が近づいてる。運命をもう一度つかんでみて。',
      '👼 전역 축하해요! 고생한 당신에게, 전역 기념으로 세 가지 선물을 줄게요.': '👼 除隊おめでとう！頑張ったあなたに、除隊記念の贈り物を三つあげるね。',
      '잔액': '残高',
      '😬 실패… ': '😬 失敗…',
      '<b>천사의 상점</b>': '<b>天使のお店</b>',
      '보유 ': '所有 ',
      '구매가 완료되지 않았어요.': '購入が完了しませんでした。',
      '행동력이 부족해요. 돌아가서 등록한 스케줄을 실행하고 휴식으로 회복하세요.': '行動力が足りません。戻ってスケジュールを実行し、休息で回復してください。',
      '💗 재회 성공! ': '💗 再会成功！',
      '⚡ 에너지 드링크! ': '⚡ エナジードリンク！',
      '✨ 천사의 응원! ': '✨ 天使の応援！',
      '재력 수입 ': '財力収入 ',
      '이(가) 코스튬을 좋아해요! ': 'が衣装を気に入ってる！',
      ' · 조금 더 서로를 알아가 보자': ' · もう少しお互いを知ろう',
      "무대 위 배우가 됐다. 작은 극장에서 시작한 연기가 이제는 내 이름이 걸린 공연이 됐고, 관객석에서 웃는 얼굴을 찾는 게 여전히 제일 좋다.": "舞台俳優になった。小さな劇場から始めた演技が、今では私の名前が掲げられた公演になり、客席で笑う顔を探すのが今も一番好きだ。",
      "시스템 설계자가 됐다. 도시의 흐름을 한 줄의 로직으로 정리하는 일 — 논리 없는 대화는 여전히 거부하지만, 네 일정표의 빈 칸만은 예외다.": "システム設計者になった。街の流れを一行のロジックに整理する仕事——論理のない会話は今も拒否するけれど、あなたの予定表の空欄だけは例外だ。",
      "카페의 간판 바리스타가 됐다. 라떼 아트 1등은 여전하고, 손님들의 하루를 기억하는 게 내 취미이자 자랑이다. 네 잔만은 매일 얼굴로 그린다.": "カフェの看板バリスタになった。ラテアート1位は今も健在で、お客さんの一日を覚えるのが私の趣味であり自慢だ。あなたのカップだけは毎日顔を描いている。",
      "박물관 큐레이터가 됐다. 시간을 견딘 물건들 곁에서 그 이야기를 기록하는 일 — 연대기 노트의 마지막 장에는 여전히 우리 이야기가 적혀 있다.": "博物館のキュレーターになった。時を耐えた品々のそばでその物語を記録する仕事——年代記ノートの最後のページには今も私たちの物語が書かれている。",
      "마케팅 디렉터가 됐다. 브랜드를 키우는 캠페인마다 사람들이 같이 성장하는 모습을 본다. 재능은 부려먹어야 맛있다는 말, 아직도 유효하다.": "マーケティングディレクターになった。ブランドを育てるキャンペーンのたびに、人々が一緒に成長する姿を見る。才能は使ってこそ味が出るという言葉は今も有効だ。",
      "우주선 정비사로 지구와 수성계를 오간다. 부러지면 고쳐주는 손은 여전하고, 말보다 손이 먼저 가는 다정함은 고향에서도 통했다.": "宇宙船整備士として地球と水星系を行き来している。壊れたら直す手は今も健在で、言葉より手が先に出る優しさは故郷でも通じた。",
      "밤의 상담사가 됐다. 말 안 해도 알아채는 일이 직업이 됐고, 새벽 편의점 우유 한 잔으로 시작된 인연은 지금 내 밤을 다 챙겨준다.": "夜のカウンセラーになった。言わなくても気づくことが仕事になり、明け方のコンビニの牛乳一杯から始まった縁は今、私の夜をすべて見守ってくれる。",
      "세무·재무 전문가가 됐다. 세심함이 숫자를 챙기는 직업이 됐지만, 밥 같이 먹어주는 사람을 챙기는 마음은 변한 게 없다.": "税務・財務の専門家になった。細やかさが数字を見守る仕事になったけれど、一緒にご飯を食べる人を気遣う気持ちは変わっていない。",
      "체육 지도자가 됐다. 테토는 유지 중이고, 같이 놀던 기운으로 이제는 남들의 몸을 깨운다. 시원시원하게 웃는 하루가 제일 좋다.": "スポーツ指導者になった。テトは維持中で、一緒に遊んでいた勢いで今は他人の体を目覚めさせている。爽やかに笑う一日が一番好きだ。",
      "행성 간 항로의 안내자가 됐다. 별 수집은 여전하고, 지구에서 모은 밤하늘 사진이 내 지도에 제일 먼저 붙어 있다. 정해진 틀은 여전히 싫다.": "惑星間航路の案内人になった。星集めは今も続けていて、地球で集めた夜空の写真が私の地図に一番最初に貼ってある。決められた枠は今も嫌いだ。",
      "물리학 연구자가 됐다. 우주의 질문을 붙잡고 답을 같이 찾는 일 — 질문 많은 사람이 좋다는 말은 지금도 그대로다.": "物理学研究者になった。宇宙の問いを掴んで答えを一緒に探す仕事——質問の多い人が好きだという言葉は今もそのままだ。",
      "브런치 카페의 셰프가 됐다. 같이 먹으면 세상 다 먹는 거라는 말대로, 내 브런치 세트는 이제 동네의 아침이 됐다.": "ブランチカフェのシェフになった。一緒に食べれば世界を全部食べることになるという言葉どおり、私のブランチセットは今や街の朝になった。",
      "데이터 시스템 설계자가 됐다. 효율적인 인연을 찾던 로직은 여전하지만, 논리 바깥의 감정 하나만은 계산에서 빼두기로 했다.": "データシステム設計者になった。効率的な縁を探していたロジックは今も同じだが、論理の外にある感情一つだけは計算から外しておくことにした。",
      "행성 체육대회 감독이 됐다. 몸 움직이는 사람이 좋다는 말대로 매일 뛰고, 쉬어가는 것도 재능이라는 말은 이제 선수들에게 해준다.": "惑星体育大会の監督になった。体を動かす人が好きだという言葉どおり毎日走り、休むことも才能だという言葉は今は選手たちに伝えている。",
      "인디뮤지션으로 첫 앨범을 냈다. 누군가의 하루를 내 멜로디에 얹는 일 — 축제 버스킹에서 시작한 노래가 이제는 사람들의 밤에 닿는다.": "インディーミュージシャンとして初のアルバムを出した。誰かの一日を私のメロディーに乗せる仕事——祭りのバスキングから始まった歌が今は人々の夜に届く。",
      "스타트업 대표가 됐다. 새벽 메일로 시작된 계획은 회사가 됐고, 계획은 곧 다정함이라는 문장대로 오늘도 일정표를 채운다.": "スタートアップの代表になった。明け方のメールから始まった計画は会社になり、計画はすなわち優しさだという一文どおり今日も予定表を埋めている。",
    }
  };
  var EXTRA2 = {
 "en": {
  "또 같은 자리네. 오늘은 내가 먼저 인사할게.": "Same seat again. I'll say hi first today.",
  "이 책 다 읽으면 너한테 빌려줄게. 약속이야, 잊지 마.": "When I finish this book, I'll lend it to you. It's a promise.",
  "또 왔네! 오늘 합주, 네 자리 비워뒀어.": "You came again! I saved your spot at rehearsal.",
  "다음 공연 첫 곡, 네가 골라줘. 그게 내 부적일 것 같아.": "Pick the first song for my next show. It'll be my lucky charm.",
  "지구인, 또 만났네. 오늘 밤하늘은 내가 안내할게.": "Earthling, we meet again. I'll guide tonight's sky.",
  "내 행성 지도에 네 이름 적어뒀어. 지울 생각 없어.": "I wrote your name on my star map. I'm not erasing it.",
  "재회 확률, 계산보다 높네. 흥미로워.": "Our reunion rate beats my calculations. Interesting.",
  "내 일정표에 네 칸이 생겼어. 논리로는 설명이 안 돼.": "My schedule has a slot for you now. Logic can't explain it.",
  "오늘 라떼 아트, 또 네 얼굴로 갈까?": "Shall today's latte art be your face again?",
  "손님 명단에서 네 이름만 따로 표시해뒀어요.": "I marked only your name on the guest list.",
  "연대기 노트에 네 이름이 또 등장했어요.": "Your name appeared in my chronicle again.",
  "기록하지 않아도 기억나는 사람이 생겼어요.": "There's someone I remember without writing it down.",
  "또 왔네, 내 과외생. 오늘은 세 배속으로 간다.": "Back again, my student. Triple speed today.",
  "같이 크자고 했지? 그 말, 진심으로 한 거야.": "I said let's grow together. I meant it.",
  "카메라가 또 너를 찾네. 이건 운명이야.": "The camera found you again. This is fate.",
  "다음 영상 주인공, 너로 정했어. 거절은 없어.": "You're the star of my next video. No refusing.",
  "또 고장 났어? 아, 그냥 온 거야? 반갑네.": "Broken again? Oh, you just came? Glad to see you.",
  "내 공구함에 네 전용 렌치 하나 넣어뒀어.": "I keep a wrench just for you in my toolbox.",
  "새벽에 또 보네. 오늘은 우유 내가 살게.": "Dawn again. Milk's on me today.",
  "말 안 해도 아는 사이, 우리 그거 된 것 같아.": "Knowing without words — I think we're there.",
  "또 오셨네요. 오늘 캔커피는 제가 살게요.": "You're back. Canned coffee is on me today.",
  "밥 같이 먹는 날이 제일 기다려져요, 솔직히.": "Honestly, meals with you are what I look forward to most.",
  "또 왔네! 오늘은 내가 제대로 놀아줄게.": "Back again! Today I'll show you a real good time.",
  "내 무대 앞자리, 이제 네 자리로 정했어.": "Front row at my stage — it's yours now.",
  "지구의 밤, 또 너랑 겹쳤네. 심심하지 않겠어.": "Earth's night overlapped with you again. Never boring.",
  "내 별자리 지도에 네 이름이 제일 크게 빛나.": "Your name shines biggest on my constellation map.",
  "계획표 빈 칸, 아직 네 이름 그대로야.": "The blank in my plan still has your name.",
  "목표를 같이한다는 말, 이제 내 계획의 1번이야.": "Sharing a goal is now item one in my plan.",
  "또 질문하러 왔어? 좋아, 오늘도 같이 찾자.": "More questions? Good, let's search together again.",
  "답보다 같이 찾는 시간이 좋아졌어. 이상하지.": "I like searching together more than answers now. Strange.",
  "또 왔네! 오늘 브런치는 신메뉴로 간다.": "Back again! Today's brunch is a new menu.",
  "내 팝업 카페 간판에 네 이름도 넣을까 해.": "I'm thinking of putting your name on my pop-up café sign.",
  "코드 리뷰 2장째 준비했어. 읽어줄래?": "I prepared page two of your code review. Read it?",
  "효율로 설명 안 되는 게 생겼어. 너 때문이야.": "Something efficiency can't explain appeared. It's you.",
  "또 왔네! 오늘은 강도 내가 맞춰줄게.": "Back again! I'll match your intensity today.",
  "쉬어가는 것도 재능이라더니, 네 옆이 제일 쉬어져.": "Resting is a talent, they say. Beside you I rest best.",
  "다음 곡 후렴, 네 별명으로 지었어. 들어볼래?": "The next chorus is named after you. Want to hear it?",
  "내 노래에 네 하루를 얹는 거, 이제 습관이야.": "Putting your day into my songs is a habit now.",
  "새벽 메일, 오늘도 보냈어. 읽었어?": "Sent today's dawn mail. Did you read it?",
  "계획표 두 개가 같은 곳을 가리키기 시작했어.": "Our two planners started pointing the same way.",
  "선배의 족보": "The Senior's Notes",
  "학과 선배가 족보 파일을 건넸다. \"이거면 시험은 걱정 없어.\"": "A senior hands you exam notes. \"With these, no worries.\"",
  "고맙게 받는다": "Take them gratefully",
  "족보 덕에 시험은 수월했다. 선배와도 가까워졌다.": "The notes made exams easy, and you grew closer to the senior.",
  "밥을 사며 친해진다": "Buy them a meal instead",
  "족보보다 사람 공부가 됐다. 선배가 든든한 아군이 됐다.": "You learned people, not just notes. A solid ally gained.",
  "직접 정리해 공유한다": "Make and share your own",
  "내 정리본이 동기들 사이에 퍼졌다. 이름이 알려졌다.": "Your summary spread among classmates. Your name is known.",
  "선배의 추천": "The Senior's Recommendation",
  "그 선배가 연락했다. \"좋은 자리 났는데, 너 추천할까?\"": "That senior called. \"A good spot opened. Want my recommendation?\"",
  "추천을 받는다": "Accept the recommendation",
  "선배 덕에 좋은 기회를 잡았다. 인연은 이렇게 돌아온다.": "A great chance, thanks to the senior. Favors come back around.",
  "후배에게 양보한다": "Pass it to a junior",
  "후배가 고마워했다. 나도 언젠가 선배가 된다.": "The junior was grateful. Someday you'll be the senior.",
  "길에서 주운 지갑": "A Wallet on the Street",
  "길가에 지갑이 떨어져 있다. 안에 현금이 꽤 들어 있다.": "A wallet lies on the street, cash inside.",
  "주인을 찾아준다": "Find the owner",
  "주인이 연신 고마워했다. 마음이 가벼워졌다.": "The owner thanked you again and again. Your heart feels light.",
  "사례금을 받는다": "Accept the reward",
  "사례금이 두둑했다. 오늘은 운이 좋다.": "A generous reward. Lucky day.",
  "비 오는 날의 우산": "One Umbrella in the Rain",
  "갑자기 비가 쏟아진다. {name}이(가) 처마 밑에서 난감해하고 있다.": "Rain pours down. {name} looks stranded under the eaves.",
  "우산을 씌워준다": "Share your umbrella",
  "어깨는 젖었지만 거리는 가까워졌다.": "Your shoulder got wet, but the distance shrank.",
  "편의점 우산을 사준다": "Buy them a convenience-store umbrella",
  "{name}이(가) 웃으며 우산을 받았다.": "{name} accepted the umbrella with a smile.",
  "비 맞고 뛴다": "Run through the rain",
  "흠뻑 젖었지만 왠지 상쾌했다.": "Soaked, but somehow refreshed.",
  "축제의 밤": "Festival Night",
  "축제 부스가 북적인다. 일손이 모자라 다들 허둥댄다.": "The festival booth is packed and short-handed.",
  "무대에 올라 분위기를 띄운다": "Take the stage and hype the crowd",
  "환호가 터졌다. 오늘의 주인공은 나였다.": "Cheers erupted. Tonight, you were the star.",
  "뒷정리를 돕는다": "Help clean up",
  "운영진이 수고비를 챙겨줬다. 묵묵함도 재능이다.": "The staff paid you for helping. Quiet work pays too.",
  "사장님의 보너스": "The Boss's Bonus",
  "사장님이 말했다. \"오늘 바쁜데, 더 해줄 수 있어?\"": "The boss asks, \"Busy today — can you do extra?\"",
  "열심히 더 한다": "Work the extra shift",
  "보너스가 두둑했다. 몸은 고되지만 통장은 웃는다.": "A fat bonus. Tired body, happy bank account.",
  "동료와 나눠 한다": "Split it with a coworker",
  "동료와 친해졌다. 일터에도 인연이 있다.": "You bonded with your coworker. Workplaces hold fate too.",
  "동아리 회식": "Club Dinner",
  "동아리 회식 자리, 분위기가 무르익었다.": "The club dinner is warming up.",
  "끝까지 함께한다": "Stay till the end",
  "웃음이 끊이지 않았다. 이런 밤이 쌓여 인연이 된다.": "Laughter never stopped. Nights like this build bonds.",
  "먼저 귀가해 쉰다": "Head home and rest",
  "푹 잤다. 내일의 내가 고마워할 것이다.": "You slept well. Tomorrow's you says thanks.",
  "밤샘의 갈림길": "The All-Nighter Crossroads",
  "과제 마감이 코앞이다. 밤을 새울까, 잘까.": "The deadline is near. Pull an all-nighter, or sleep?",
  "밤을 새운다": "Pull the all-nighter",
  "새벽에 제출 완료. 머리는 맑고 몸은 무겁다.": "Submitted at dawn. Clear head, heavy body.",
  "적당히 하고 잔다": "Do enough and sleep",
  "잘 잤더니 오히려 아이디어가 떠올랐다.": "Sleep brought a better idea.",
  "체육관의 기록": "A Gym Record",
  "오늘따라 몸이 가볍다. 기록에 도전해볼까.": "Your body feels light today. Go for a record?",
  "무리해서 기록을 세운다": "Push for the record",
  "기록 경신! 거울 속 내가 달라 보인다.": "New record! The mirror shows a different you.",
  "쉬엄쉬엄 회복한다": "Take it easy and recover",
  "스트레칭만으로 몸이 풀렸다. 쉬는 것도 훈련이다.": "Stretching loosened everything. Rest is training too.",
  "SNS 화제": "Going Viral",
  "우연히 찍힌 사진이 SNS에서 화제가 됐다.": "A candid photo of you went viral.",
  "적극 활용한다": "Ride the wave",
  "팔로워가 늘고 제안도 들어왔다. 인기는 기회다.": "Followers and offers rolled in. Fame is opportunity.",
  "조용히 지낸다": "Keep a low profile",
  "소문은 금방 가라앉았다. 내 페이스가 제일이다.": "The buzz faded fast. Your own pace wins.",
  "고향에서 온 전화": "A Call from Home",
  "부모님 전화다. \"밥은 먹고 다니니?\"": "Your parents call. \"Are you eating properly?\"",
  "용돈을 받는다": "Accept the allowance",
  "용돈이 입금됐다. 부모님 마음은 늘 크다.": "Allowance received. Parents' hearts are always big.",
  "선물을 보내드린다": "Send them a gift",
  "부모님이 좋아하셨다. 나도 어른이 되어간다.": "They loved it. You're becoming an adult too.",
  "공모전 포스터": "A Contest Poster",
  "상금이 걸린 공모전 포스터가 눈에 들어왔다.": "A contest poster with prize money catches your eye.",
  "도전한다": "Enter the contest",
  "입상했다! 상금과 자신감을 얻었다.": "You placed! Prize money and confidence gained.",
  "구경만 한다": "Just watch",
  "남의 작품에서 영감을 얻었다. 다음엔 내 차례다.": "Others' work inspired you. Next time is yours.",
  "{name}의 고민": "{name}'s Worry",
  "{name}이(가) 조용히 고민을 털어놓았다.": "{name} quietly shared a worry with you.",
  "끝까지 들어준다": "Listen to the end",
  "{name}의 표정이 풀렸다. 들어주는 것도 힘이다.": "{name}'s face relaxed. Listening is strength too.",
  "조언을 건넨다": "Offer advice",
  "조언이 도움이 됐나 보다. 고맙다는 말이 돌아왔다.": "Your advice helped. Thanks came back to you.",
  "이사 갈 방": "A New Room",
  "계약 만료가 다가온다. 방을 옮길 때다.": "The lease is ending. Time to move.",
  "좋은 방으로 옮긴다": "Move to a nicer room",
  "햇빛 드는 방에서 아침이 달라졌다.": "Sunlight changed your mornings.",
  "싼 방으로 버틴다": "Endure in a cheap room",
  "돈은 아꼈지만 방이 좁다. 그래도 꿈은 넓다.": "Money saved, room small. Dreams stay wide.",
  "연말의 선물": "A Year-End Gift",
  "연말이다. {name}에게 뭔가 전하고 싶다.": "Year's end. You want to give {name} something.",
  "선물을 건넨다": "Give a gift",
  "{name}이(가) 환하게 웃었다. 한 해가 따뜻해졌다.": "{name} beamed. The year turned warm.",
  "혼자 케이크를 먹는다": "Eat cake alone",
  "달콤한 혼자만의 연말. 이것도 나쁘지 않다.": "A sweet solo year-end. Not bad at all.",
  "벚꽃 아래에서": "Under the Blossoms",
  "벚꽃이 만개했다. {name}이(가) 꽃잎을 올려다보고 있다.": "Blossoms in full bloom. {name} gazes up at the petals.",
  "함께 산책한다": "Walk together",
  "꽃잎이 어깨에 앉았다. 봄이 짧아서 더 좋다.": "Petals landed on your shoulders. Spring is short, so sweeter.",
  "사진을 찍어 올린다": "Take and post photos",
  "사진이 잘 나왔다. 봄은 기록하는 맛이다.": "Great shots. Spring is for recording.",
  "훈련소 동기": "Training Camp Buddy",
  "{mil} 훈련소, 옆자리 동기가 밤마다 울먹인다.": "At {mil} training camp, your bunkmate sniffles every night.",
  "챙겨준다": "Look after them",
  "동기가 웃었다. 나도 조금 단단해졌다.": "Your buddy smiled. You grew a little tougher too.",
  "내 훈련에 집중한다": "Focus on your training",
  "몸이 먼저 기억하기 시작했다.": "Your body started remembering first.",
  "면회와 편지": "Calls and Letters",
  "휴대폰을 볼 수 있는 짧은 시간. 누구에게 연락할까?": "A brief window with your phone. Who do you contact?",
  "마음에 걸리는 사람에게 연락한다": "Contact the person on your mind",
  "짧은 통화였지만 마음이 닿았다.": "A short call, but it reached them.",
  "가족에게 전화한다": "Call your family",
  "엄마가 용돈을 보냈다. 목소리만으로 힘이 난다.": "Mom sent allowance. Her voice alone gives strength.",
  "PX의 유혹": "The PX Temptation",
  "PX 앞, 냉동식품 냄새가 진동한다.": "In front of the PX, frozen food smells divine.",
  "실컷 먹는다": "Feast",
  "행복은 멀리 있지 않았다. PX에 있었다.": "Happiness wasn't far. It was at the PX.",
  "아껴둔다": "Save your money",
  "월급이 쌓인다. 전역 후가 보인다.": "Pay is stacking up. Life after discharge is in sight.",
  "후임 교육": "Training the New Guy",
  "새로 온 후임이 자꾸 실수한다.": "The new recruit keeps making mistakes.",
  "차근차근 가르친다": "Teach patiently",
  "후임이 따라오기 시작했다. 가르치는 것도 실력이다.": "He's catching on. Teaching is a skill too.",
  "엄하게 다잡는다": "Be strict",
  "군기가 잡혔다. 나도 선임이 됐다.": "Discipline set in. You're a senior now.",
  "휴가 전야": "The Night Before Leave",
  "휴가가 코앞이다. 마음이 벌써 밖에 있다.": "Leave is almost here. Your heart is already outside.",
  "보고 싶은 사람에게 전화한다": "Call the person you miss",
  "\"휴가 때 보자\"는 약속이 생겼다.": "You made a plan to meet on leave.",
  "복무금을 모은다": "Save your service pay",
  "통장이 든든해졌다. 전역 후 계획이 선다.": "Your account grew. Post-discharge plans take shape.",
  "전역 앞둔 고민": "Before Discharge",
  "전역이 가까워진다. 나가면 뭘 할까?": "Discharge nears. What will you do out there?",
  "계획을 세운다": "Make a plan",
  "노트 한 장에 앞으로가 정리됐다.": "One page sorted out your future.",
  "일단 쉰다": "Rest for now",
  "푹 쉬었다. 고민은 전역 후에 해도 늦지 않다.": "Well rested. Worries can wait until after discharge.",
  "계속": "Continue",
  "모두 호감도 +": "Everyone's affection +",
  "행동력": "Action",
  "호감도": "Affection",
  "🌙 마지막 밤": "🌙 The Last Night",
  "7년의 마지막 밤. 내일이면 졸업이다. 책상 위에 편지지 한 장이 놓여 있다.": "The last night of seven years. Graduation tomorrow. A letter sheet lies on the desk.",
  "{name}의 얼굴이 자꾸 떠오른다.": "{name}'s face keeps coming to mind.",
  "수집한 인연 {n}/20": "Collected bonds {n}/20",
  "다른 선택이면 다른 인연이 기다려요.": "Different choices, different bonds await.",
  "편지를 쓴다": "Write the letter",
  "밤새 쓴 편지를 봉투에 넣었다. 마음은 전해질 것이다.": "You sealed the letter written all night. It will reach them.",
  "마지막까지 일에 몰두한다": "Work till the very end",
  "새벽까지 일했다. 통장이 든든해졌다.": "You worked till dawn. Your account grew.",
  "모두에게 감사 인사를 보낸다": "Thank everyone",
  "짧은 인사에 답장이 줄줄이 왔다. 7년이 헛되지 않았다.": "Replies poured in. Seven years were not wasted."
 },
 "ja": {
  "또 같은 자리네. 오늘은 내가 먼저 인사할게.": "また同じ席だね。今日は私から挨拶するね。",
  "이 책 다 읽으면 너한테 빌려줄게. 약속이야, 잊지 마.": "この本、読み終わったら貸してあげる。約束だよ。",
  "또 왔네! 오늘 합주, 네 자리 비워뒀어.": "また来たね！今日の合奏、君の席空けといたよ。",
  "다음 공연 첫 곡, 네가 골라줘. 그게 내 부적일 것 같아.": "次のライブの1曲目、君が選んで。私のお守りになりそう。",
  "지구인, 또 만났네. 오늘 밤하늘은 내가 안내할게.": "地球人、また会ったね。今夜の星空は私が案内するよ。",
  "내 행성 지도에 네 이름 적어뒀어. 지울 생각 없어.": "私の星図に君の名前を書いたよ。消すつもりはない。",
  "재회 확률, 계산보다 높네. 흥미로워.": "再会の確率、計算より高いね。興味深い。",
  "내 일정표에 네 칸이 생겼어. 논리로는 설명이 안 돼.": "私の予定表に君の枠ができた。論理では説明できない。",
  "오늘 라떼 아트, 또 네 얼굴로 갈까?": "今日のラテアート、また君の顔にしようか？",
  "손님 명단에서 네 이름만 따로 표시해뒀어요.": "お客様リストで君の名前だけ特別に印をつけたよ。",
  "연대기 노트에 네 이름이 또 등장했어요.": "年代記ノートに君の名前がまた登場したよ。",
  "기록하지 않아도 기억나는 사람이 생겼어요.": "記録しなくても覚えている人ができたよ。",
  "또 왔네, 내 과외생. 오늘은 세 배속으로 간다.": "また来たね、私の生徒。今日は3倍速でいくよ。",
  "같이 크자고 했지? 그 말, 진심으로 한 거야.": "一緒に成長しようって言ったよね。本気だったよ。",
  "카메라가 또 너를 찾네. 이건 운명이야.": "カメラがまた君を見つけた。これは運命だよ。",
  "다음 영상 주인공, 너로 정했어. 거절은 없어.": "次の動画の主役、君に決めた。拒否はなしだよ。",
  "또 고장 났어? 아, 그냥 온 거야? 반갑네.": "また壊れた？あ、ただ来たの？嬉しいな。",
  "내 공구함에 네 전용 렌치 하나 넣어뒀어.": "工具箱に君専用のレンチを入れてあるよ。",
  "새벽에 또 보네. 오늘은 우유 내가 살게.": "明け方にまた会ったね。今日は牛乳おごるよ。",
  "말 안 해도 아는 사이, 우리 그거 된 것 같아.": "言わなくても分かる仲、私たちそうなった気がする。",
  "또 오셨네요. 오늘 캔커피는 제가 살게요.": "また来ましたね。今日の缶コーヒーは私がおごります。",
  "밥 같이 먹는 날이 제일 기다려져요, 솔직히.": "正直、君とご飯を食べる日が一番楽しみです。",
  "또 왔네! 오늘은 내가 제대로 놀아줄게.": "また来たね！今日は本気で遊んであげる。",
  "내 무대 앞자리, 이제 네 자리로 정했어.": "私のステージの最前列、もう君の席に決めたよ。",
  "지구의 밤, 또 너랑 겹쳤네. 심심하지 않겠어.": "地球の夜、また君と重なった。退屈しないね。",
  "내 별자리 지도에 네 이름이 제일 크게 빛나.": "私の星座図で君の名前が一番大きく光ってる。",
  "계획표 빈 칸, 아직 네 이름 그대로야.": "計画表の空欄、まだ君の名前のままだよ。",
  "목표를 같이한다는 말, 이제 내 계획의 1번이야.": "目標を共にすること、それが今の計画の1番だよ。",
  "또 질문하러 왔어? 좋아, 오늘도 같이 찾자.": "また質問しに来た？いいね、今日も一緒に探そう。",
  "답보다 같이 찾는 시간이 좋아졌어. 이상하지.": "答えより一緒に探す時間が好きになった。不思議だね。",
  "또 왔네! 오늘 브런치는 신메뉴로 간다.": "また来たね！今日のブランチは新メニューだよ。",
  "내 팝업 카페 간판에 네 이름도 넣을까 해.": "ポップアップカフェの看板に君の名前も入れようかな。",
  "코드 리뷰 2장째 준비했어. 읽어줄래?": "コードレビューの2ページ目を用意した。読んでくれる？",
  "효율로 설명 안 되는 게 생겼어. 너 때문이야.": "効率で説明できないものができた。君のせいだよ。",
  "또 왔네! 오늘은 강도 내가 맞춰줄게.": "また来たね！今日は強度を合わせてあげる。",
  "쉬어가는 것도 재능이라더니, 네 옆이 제일 쉬어져.": "休むのも才能だって言うけど、君の隣が一番休まる。",
  "다음 곡 후렴, 네 별명으로 지었어. 들어볼래?": "次の曲のサビ、君のあだ名で作った。聞いてみる？",
  "내 노래에 네 하루를 얹는 거, 이제 습관이야.": "私の歌に君の一日を乗せるのが、もう習慣だよ。",
  "새벽 메일, 오늘도 보냈어. 읽었어?": "明け方のメール、今日も送ったよ。読んだ？",
  "계획표 두 개가 같은 곳을 가리키기 시작했어.": "二つの予定表が同じ場所を指し始めたよ。",
  "선배의 족보": "先輩の過去問",
  "학과 선배가 족보 파일을 건넸다. \"이거면 시험은 걱정 없어.\"": "学科の先輩が過去問ファイルをくれた。「これで試験は安心だよ。」",
  "고맙게 받는다": "ありがたく受け取る",
  "족보 덕에 시험은 수월했다. 선배와도 가까워졌다.": "過去問のおかげで試験は楽だった。先輩とも仲良くなった。",
  "밥을 사며 친해진다": "ご飯をおごって仲良くなる",
  "족보보다 사람 공부가 됐다. 선배가 든든한 아군이 됐다.": "過去問より人の勉強になった。先輩が頼もしい味方になった。",
  "직접 정리해 공유한다": "自分でまとめて共有する",
  "내 정리본이 동기들 사이에 퍼졌다. 이름이 알려졌다.": "私のまとめが同期の間に広がった。名前が知られた。",
  "선배의 추천": "先輩の推薦",
  "그 선배가 연락했다. \"좋은 자리 났는데, 너 추천할까?\"": "あの先輩から連絡が来た。「いい席が空いたけど、推薦しようか？」",
  "추천을 받는다": "推薦を受ける",
  "선배 덕에 좋은 기회를 잡았다. 인연은 이렇게 돌아온다.": "先輩のおかげでいい機会をつかんだ。縁はこうして巡る。",
  "후배에게 양보한다": "後輩に譲る",
  "후배가 고마워했다. 나도 언젠가 선배가 된다.": "後輩が感謝した。私もいつか先輩になる。",
  "길에서 주운 지갑": "道で拾った財布",
  "길가에 지갑이 떨어져 있다. 안에 현금이 꽤 들어 있다.": "道端に財布が落ちている。中に現金がかなり入っている。",
  "주인을 찾아준다": "持ち主を探す",
  "주인이 연신 고마워했다. 마음이 가벼워졌다.": "持ち主が何度も感謝した。心が軽くなった。",
  "사례금을 받는다": "謝礼を受け取る",
  "사례금이 두둑했다. 오늘은 운이 좋다.": "謝礼が多かった。今日は運がいい。",
  "비 오는 날의 우산": "雨の日の傘",
  "갑자기 비가 쏟아진다. {name}이(가) 처마 밑에서 난감해하고 있다.": "突然雨が降り出した。{name}が軒下で困っている。",
  "우산을 씌워준다": "傘に入れてあげる",
  "어깨는 젖었지만 거리는 가까워졌다.": "肩は濡れたけど、距離は近くなった。",
  "편의점 우산을 사준다": "コンビニの傘を買ってあげる",
  "{name}이(가) 웃으며 우산을 받았다.": "{name}が笑って傘を受け取った。",
  "비 맞고 뛴다": "雨に濡れて走る",
  "흠뻑 젖었지만 왠지 상쾌했다.": "びしょ濡れだけど、なぜか爽快だった。",
  "축제의 밤": "祭りの夜",
  "축제 부스가 북적인다. 일손이 모자라 다들 허둥댄다.": "祭りのブースが混んでいる。人手が足りずみんな慌てている。",
  "무대에 올라 분위기를 띄운다": "ステージに上がって盛り上げる",
  "환호가 터졌다. 오늘의 주인공은 나였다.": "歓声が上がった。今夜の主役は私だった。",
  "뒷정리를 돕는다": "後片付けを手伝う",
  "운영진이 수고비를 챙겨줬다. 묵묵함도 재능이다.": "運営が手当をくれた。黙々と働くのも才能だ。",
  "사장님의 보너스": "社長のボーナス",
  "사장님이 말했다. \"오늘 바쁜데, 더 해줄 수 있어?\"": "社長が言った。「今日忙しいけど、もっとやってくれる？」",
  "열심히 더 한다": "頑張って追加で働く",
  "보너스가 두둑했다. 몸은 고되지만 통장은 웃는다.": "ボーナスが多かった。体は疲れたけど通帳は笑う。",
  "동료와 나눠 한다": "同僚と分けて働く",
  "동료와 친해졌다. 일터에도 인연이 있다.": "同僚と仲良くなった。職場にも縁がある。",
  "동아리 회식": "サークルの飲み会",
  "동아리 회식 자리, 분위기가 무르익었다.": "サークルの飲み会、雰囲気が盛り上がってきた。",
  "끝까지 함께한다": "最後まで一緒にいる",
  "웃음이 끊이지 않았다. 이런 밤이 쌓여 인연이 된다.": "笑いが絶えなかった。こんな夜が積もって縁になる。",
  "먼저 귀가해 쉰다": "先に帰って休む",
  "푹 잤다. 내일의 내가 고마워할 것이다.": "ぐっすり寝た。明日の私が感謝するだろう。",
  "밤샘의 갈림길": "徹夜の分かれ道",
  "과제 마감이 코앞이다. 밤을 새울까, 잘까.": "課題の締切が近い。徹夜するか、寝るか。",
  "밤을 새운다": "徹夜する",
  "새벽에 제출 완료. 머리는 맑고 몸은 무겁다.": "明け方に提出完了。頭は冴えて体は重い。",
  "적당히 하고 잔다": "ほどほどにして寝る",
  "잘 잤더니 오히려 아이디어가 떠올랐다.": "よく寝たらむしろアイデアが浮かんだ。",
  "체육관의 기록": "ジムの記録",
  "오늘따라 몸이 가볍다. 기록에 도전해볼까.": "今日は体が軽い。記録に挑戦してみようか。",
  "무리해서 기록을 세운다": "無理して記録を出す",
  "기록 경신! 거울 속 내가 달라 보인다.": "記録更新！鏡の中の私が違って見える。",
  "쉬엄쉬엄 회복한다": "ゆっくり回復する",
  "스트레칭만으로 몸이 풀렸다. 쉬는 것도 훈련이다.": "ストレッチだけで体がほぐれた。休むのも訓練だ。",
  "SNS 화제": "SNSで話題",
  "우연히 찍힌 사진이 SNS에서 화제가 됐다.": "偶然撮られた写真がSNSで話題になった。",
  "적극 활용한다": "積極的に活用する",
  "팔로워가 늘고 제안도 들어왔다. 인기는 기회다.": "フォロワーが増えて提案も来た。人気は機会だ。",
  "조용히 지낸다": "静かに過ごす",
  "소문은 금방 가라앉았다. 내 페이스가 제일이다.": "噂はすぐ収まった。自分のペースが一番だ。",
  "고향에서 온 전화": "故郷からの電話",
  "부모님 전화다. \"밥은 먹고 다니니?\"": "両親から電話だ。「ご飯は食べてるの？」",
  "용돈을 받는다": "お小遣いを受け取る",
  "용돈이 입금됐다. 부모님 마음은 늘 크다.": "お小遣いが振り込まれた。親の心はいつも大きい。",
  "선물을 보내드린다": "プレゼントを送る",
  "부모님이 좋아하셨다. 나도 어른이 되어간다.": "両親が喜んだ。私も大人になっていく。",
  "공모전 포스터": "コンテストのポスター",
  "상금이 걸린 공모전 포스터가 눈에 들어왔다.": "賞金のかかったコンテストのポスターが目に入った。",
  "도전한다": "挑戦する",
  "입상했다! 상금과 자신감을 얻었다.": "入賞した！賞金と自信を得た。",
  "구경만 한다": "見学だけする",
  "남의 작품에서 영감을 얻었다. 다음엔 내 차례다.": "他人の作品から刺激を受けた。次は私の番だ。",
  "{name}의 고민": "{name}の悩み",
  "{name}이(가) 조용히 고민을 털어놓았다.": "{name}が静かに悩みを打ち明けた。",
  "끝까지 들어준다": "最後まで聞いてあげる",
  "{name}의 표정이 풀렸다. 들어주는 것도 힘이다.": "{name}の表情がほぐれた。聞くことも力だ。",
  "조언을 건넨다": "アドバイスをする",
  "조언이 도움이 됐나 보다. 고맙다는 말이 돌아왔다.": "アドバイスが役立ったようだ。ありがとうが返ってきた。",
  "이사 갈 방": "引っ越し先の部屋",
  "계약 만료가 다가온다. 방을 옮길 때다.": "契約満了が近づく。部屋を移る時だ。",
  "좋은 방으로 옮긴다": "いい部屋に引っ越す",
  "햇빛 드는 방에서 아침이 달라졌다.": "日差しの入る部屋で朝が変わった。",
  "싼 방으로 버틴다": "安い部屋で耐える",
  "돈은 아꼈지만 방이 좁다. 그래도 꿈은 넓다.": "お金は節約できたけど部屋は狭い。それでも夢は広い。",
  "연말의 선물": "年末のプレゼント",
  "연말이다. {name}에게 뭔가 전하고 싶다.": "年末だ。{name}に何か伝えたい。",
  "선물을 건넨다": "プレゼントを渡す",
  "{name}이(가) 환하게 웃었다. 한 해가 따뜻해졌다.": "{name}がぱっと笑った。一年が温かくなった。",
  "혼자 케이크를 먹는다": "一人でケーキを食べる",
  "달콤한 혼자만의 연말. 이것도 나쁘지 않다.": "甘い一人だけの年末。これも悪くない。",
  "벚꽃 아래에서": "桜の下で",
  "벚꽃이 만개했다. {name}이(가) 꽃잎을 올려다보고 있다.": "桜が満開だ。{name}が花びらを見上げている。",
  "함께 산책한다": "一緒に散歩する",
  "꽃잎이 어깨에 앉았다. 봄이 짧아서 더 좋다.": "花びらが肩に乗った。春は短いからこそいい。",
  "사진을 찍어 올린다": "写真を撮って投稿する",
  "사진이 잘 나왔다. 봄은 기록하는 맛이다.": "写真がよく撮れた。春は記録する楽しみだ。",
  "훈련소 동기": "訓練所の同期",
  "{mil} 훈련소, 옆자리 동기가 밤마다 울먹인다.": "{mil}の訓練所、隣の同期が毎晩すすり泣いている。",
  "챙겨준다": "世話をしてあげる",
  "동기가 웃었다. 나도 조금 단단해졌다.": "同期が笑った。私も少し強くなった。",
  "내 훈련에 집중한다": "自分の訓練に集中する",
  "몸이 먼저 기억하기 시작했다.": "体が先に覚え始めた。",
  "면회와 편지": "面会と手紙",
  "휴대폰을 볼 수 있는 짧은 시간. 누구에게 연락할까?": "携帯を見られる短い時間。誰に連絡しようか？",
  "마음에 걸리는 사람에게 연락한다": "気になる人に連絡する",
  "짧은 통화였지만 마음이 닿았다.": "短い通話だったけど心が届いた。",
  "가족에게 전화한다": "家族に電話する",
  "엄마가 용돈을 보냈다. 목소리만으로 힘이 난다.": "母がお小遣いを送ってくれた。声だけで力が湧く。",
  "PX의 유혹": "PXの誘惑",
  "PX 앞, 냉동식품 냄새가 진동한다.": "PXの前、冷凍食品の匂いが漂う。",
  "실컷 먹는다": "思い切り食べる",
  "행복은 멀리 있지 않았다. PX에 있었다.": "幸せは遠くになかった。PXにあった。",
  "아껴둔다": "節約する",
  "월급이 쌓인다. 전역 후가 보인다.": "給料が貯まる。除隊後が見えてきた。",
  "후임 교육": "後任の教育",
  "새로 온 후임이 자꾸 실수한다.": "新しく来た後任がよくミスをする。",
  "차근차근 가르친다": "丁寧に教える",
  "후임이 따라오기 시작했다. 가르치는 것도 실력이다.": "後任がついてき始めた。教えるのも実力だ。",
  "엄하게 다잡는다": "厳しく締める",
  "군기가 잡혔다. 나도 선임이 됐다.": "規律が整った。私も先任になった。",
  "휴가 전야": "休暇前夜",
  "휴가가 코앞이다. 마음이 벌써 밖에 있다.": "休暇が目の前だ。心はもう外にある。",
  "보고 싶은 사람에게 전화한다": "会いたい人に電話する",
  "\"휴가 때 보자\"는 약속이 생겼다.": "「休暇に会おう」という約束ができた。",
  "복무금을 모은다": "服務金を貯める",
  "통장이 든든해졌다. 전역 후 계획이 선다.": "通帳が心強くなった。除隊後の計画が立つ。",
  "전역 앞둔 고민": "除隊を控えた悩み",
  "전역이 가까워진다. 나가면 뭘 할까?": "除隊が近づく。出たら何をしようか？",
  "계획을 세운다": "計画を立てる",
  "노트 한 장에 앞으로가 정리됐다.": "ノート一枚にこれからが整理された。",
  "일단 쉰다": "とりあえず休む",
  "푹 쉬었다. 고민은 전역 후에 해도 늦지 않다.": "ゆっくり休んだ。悩みは除隊後でも遅くない。",
  "계속": "続ける",
  "모두 호감도 +": "みんなの好感度 +",
  "행동력": "行動力",
  "호감도": "好感度",
  "🌙 마지막 밤": "🌙 最後の夜",
  "7년의 마지막 밤. 내일이면 졸업이다. 책상 위에 편지지 한 장이 놓여 있다.": "7年最後の夜。明日は卒業だ。机の上に便箋が一枚ある。",
  "{name}의 얼굴이 자꾸 떠오른다.": "{name}の顔が浮かんでくる。",
  "수집한 인연 {n}/20": "集めた縁 {n}/20",
  "다른 선택이면 다른 인연이 기다려요.": "違う選択なら違う縁が待っているよ。",
  "편지를 쓴다": "手紙を書く",
  "밤새 쓴 편지를 봉투에 넣었다. 마음은 전해질 것이다.": "一晩書いた手紙を封筒に入れた。心は届くだろう。",
  "마지막까지 일에 몰두한다": "最後まで仕事に没頭する",
  "새벽까지 일했다. 통장이 든든해졌다.": "明け方まで働いた。通帳が心強くなった。",
  "모두에게 감사 인사를 보낸다": "みんなに感謝を送る",
  "짧은 인사에 답장이 줄줄이 왔다. 7년이 헛되지 않았다.": "短い挨拶に返事が次々来た。7年は無駄じゃなかった。"
 }
};

  var EXTRA3 = {
    en: {
      '💼 알바 등록<small>편의점 +30만원(재력+1) · 과외 +70만원(두뇌+2) · 모델 +100만원(외모+2)</small>': '💼 Part-time jobs<small>Store +300k (Wealth+1) · Tutoring +700k (Brains+2) · Modeling +1M (Looks+2)</small>',
      '+30만원 · 재력+1': '+300k · Wealth+1',
      '<b>📋 등록한 스케줄</b>': '<b>📋 Scheduled</b>',
      '만원': '0k won',
      ' · 반복 체감 적용': ' · repeat diminishing applied',
      '✕취소': '✕Cancel',
      '예상 잔액 변화 ': 'Expected balance change ',
      '만원 · 실행 후 잔액 ': '0k won · balance after ',
      '<b>📋 등록한 스케줄</b><br><small>아직 없어요. 활동을 등록하면 순서와 예상 비용이 여기 보여요.</small>': '<b>📋 Scheduled</b><br><small>Nothing yet. Register activities to see order and expected costs here.</small>',
      '인연은 만났지만 연인으로 이어지지는 않았다. 그래도 7년은 헛되지 않았다. 20살의 아침은 언제나 다시 온다.': 'I met people, but none became my partner. Still, the 7 years were not wasted. The morning of age 20 always comes again.',
      '아직 운명의 인연을 만나지 못했다. 하지만 20살의 아침은 언제나 다시 온다.': 'I have not met my fated one yet. But the morning of age 20 always comes again.',
      '% · 호감도 ': '% · Affection ',
      '회': ' times',
      ' · 만남 ': ' · Met ',
            ' ': ' ',
      ' 정중히 거절했어요. · 호감도 변화 없음 · 금액 차감 없음': ' politely declined. · No affection change · No charge',
      '의 인연이 운명으로 이어질 준비가 됐다」': "'s connection is ready to become destiny」",
      '</span>': '</span>',
      ' 되었고 <span class="pink">': ' and ended up with <span class="pink">',
      ' 이어졌다 <span class="heart">♥</span>': ' <span class="heart">♥</span>',
      ' 나와 함께 저마다의 7년을 기억한다.': ' remembers the seven years we spent together.',
      ' 중시해.': ' most.',
      ' 코스튬을 좋아해요! ': ' loves the costume! ',
      ' 되었고 ': ' and ',
      ' 이어졌다': ' and I ended up together',
      '인연은 다음 생에…': 'my fated one waits in the next life…',
      '복사에 실패했어요. 아래 내용을 직접 복사해 주세요.\n': 'Copy failed. Please copy the text below manually.\n'
    },
    ja: {
      '💼 알바 등록<small>편의점 +30만원(재력+1) · 과외 +70만원(두뇌+2) · 모델 +100만원(외모+2)</small>': '💼 バイト登録<small>コンビニ +30万ウォン(財力+1) · 家庭教師 +70万ウォン(頭脳+2) · モデル +100万ウォン(外見+2)</small>',
      '+30만원 · 재력+1': '+30万ウォン · 財力+1',
      '<b>📋 등록한 스케줄</b>': '<b>📋 登録したスケジュール</b>',
      '만원': '万ウォン',
      ' · 반복 체감 적용': ' · 繰り返し逓減適用',
      '✕취소': '✕取消',
      '예상 잔액 변화 ': '予想残高変化 ',
      '만원 · 실행 후 잔액 ': '万ウォン · 実行後の残高 ',
      '<b>📋 등록한 스케줄</b><br><small>아직 없어요. 활동을 등록하면 순서와 예상 비용이 여기 보여요.</small>': '<b>📋 登録したスケジュール</b><br><small>まだありません。活動を登録すると順序と予想費用がここに表示されます。</small>',
      '인연은 만났지만 연인으로 이어지지는 않았다. 그래도 7년은 헛되지 않았다. 20살의 아침은 언제나 다시 온다.': '縁には出会ったけれど、恋人にはならなかった。それでも7年間は無駄じゃなかった。20歳の朝はいつもまた来る。',
      '아직 운명의 인연을 만나지 못했다. 하지만 20살의 아침은 언제나 다시 온다.': 'まだ運命の相手に出会えていない。でも20歳の朝はいつもまた来る。',
      '% · 호감도 ': '% · 好感度 ',
      '회': '回',
      ' · 만남 ': ' · 出会い ',
            ' ': '',
      ' 정중히 거절했어요. · 호감도 변화 없음 · 금액 차감 없음': 'は丁寧に断った。 · 好感度変化なし · 請求なし',
      '의 인연이 운명으로 이어질 준비가 됐다」': 'との縁が運命へつながる準備ができた」',
      '</span>': '</span>',
      ' 되었고 <span class="pink">': 'になり、<span class="pink">',
      ' 이어졌다 <span class="heart">♥</span>': 'と結ばれた <span class="heart">♥</span>',
      ' 나와 함께 저마다의 7년을 기억한다.': 'は、私と過ごした7年間を覚えている。',
      ' 중시해.': 'を重視してる。',
      ' 코스튬을 좋아해요! ': 'が衣装を気に入ってる！',
      ' 되었고 ': 'になって、',
      ' 이어졌다': 'と結ばれた',
      '인연은 다음 생에…': '運命の相手は次の人生で…',
      '복사에 실패했어요. 아래 내용을 직접 복사해 주세요.\n': 'コピーに失敗しました。下の内容を直接コピーしてください。\n'
    }
  };

  var EXTRA4 = {
 "en": {
  "20살로 돌아가면, 누구와 이어질까?": "If you went back to 20, who would you end up with?",
  "20살로 돌아가기": "Go back to age 20",
  "남자": "Male",
  "여자": "Female",
  "성별": "Gender",
  "“마지막 밤에 다시 만나자. 네 선택, 지켜볼게.”": "“Let’s meet again on the last night. I’ll be watching your choices.”",
  "갑자기 100만원이 생겼다!": "You suddenly get 1 million won!",
  "일단 저축·투자": "Save and invest it",
  "옷이랑 머리부터 바꾼다": "New clothes and hair first",
  "듣고 싶던 강의를 산다": "Buy that course you wanted",
  "축제에서 내 자리는?": "At the festival, your role is?",
  "부스 돈 계산 담당": "Booth money manager",
  "무대 앞 얼굴 담당": "Face of the stage",
  "기획·동선 담당": "Planning and flow",
  "7년 뒤 나는?": "Seven years from now, I am…",
  "돈 걱정 없는 사람": "Free from money worries",
  "어딜 가도 눈에 띄는 사람": "Someone who stands out anywhere",
  "뭐든 해내는 사람": "Someone who gets anything done",
  "☀️ 눈떠보니 학교 · 스무 살 첫날": "☀️ You wake up at school · Day one at 20",
  "…어? 여긴 어디지. 분명 어제까지는… 거울 속 얼굴이 스무 살이다. 학교? 진짜로 돌아온 거야?": "…Huh? Where am I? Just yesterday I was… The face in the mirror is twenty. School? Did I really come back?",
  "멀어지는 목소리 — “마지막 밤에 다시 만나자. 네 선택, 지켜볼게.”": "A fading voice — “Let’s meet again on the last night. I’ll be watching your choices.”",
  "저기, 괜찮아? 얼굴이 하얗게 질렸어. 나 지유야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.": "Hey, are you okay? You look pale. I’m Jiyu, a fellow freshman. The orientation hall is that way. Let’s go together.",
  "저기, 괜찮아? 멍하니 서 있길래. 나 지호야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.": "Hey, are you okay? You were just standing there. I’m Jiho, a fellow freshman. The orientation hall is that way. Let’s go together.",
  "따라가기 · 첫날 시작": "Follow · Start day one"
 },
 "ja": {
  "20살로 돌아가면, 누구와 이어질까?": "20歳に戻れたら、誰と結ばれる？",
  "20살로 돌아가기": "20歳に戻る",
  "남자": "男性",
  "여자": "女性",
  "성별": "性別",
  "“마지막 밤에 다시 만나자. 네 선택, 지켜볼게.”": "「最後の夜にまた会おう。あなたの選択、見守ってるね。」",
  "갑자기 100만원이 생겼다!": "突然100万ウォンが手に入った！",
  "일단 저축·투자": "まず貯金・投資",
  "옷이랑 머리부터 바꾼다": "服と髪を変える",
  "듣고 싶던 강의를 산다": "聞きたかった講座を買う",
  "축제에서 내 자리는?": "学園祭で私の担当は？",
  "부스 돈 계산 담당": "屋台のお金担当",
  "무대 앞 얼굴 담당": "ステージ前の顔担当",
  "기획·동선 담당": "企画・動線担当",
  "7년 뒤 나는?": "7年後の私は？",
  "돈 걱정 없는 사람": "お金の心配がない人",
  "어딜 가도 눈에 띄는 사람": "どこでも目立つ人",
  "뭐든 해내는 사람": "何でもやり遂げる人",
  "☀️ 눈떠보니 학교 · 스무 살 첫날": "☀️ 目覚めたら学校・20歳の初日",
  "…어? 여긴 어디지. 분명 어제까지는… 거울 속 얼굴이 스무 살이다. 학교? 진짜로 돌아온 거야?": "…え？ここはどこ。昨日までは確かに…鏡の中の顔は20歳。学校？本当に戻ってきたの？",
  "멀어지는 목소리 — “마지막 밤에 다시 만나자. 네 선택, 지켜볼게.”": "遠ざかる声——「最後の夜にまた会おう。あなたの選択、見守ってるね。」",
  "저기, 괜찮아? 얼굴이 하얗게 질렸어. 나 지유야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.": "ねえ、大丈夫？顔が真っ青だよ。私はジユ、同じ新入生。OTの教室はあっち。一緒に行こう。",
  "저기, 괜찮아? 멍하니 서 있길래. 나 지호야, 같은 신입생. OT 강의실은 저쪽이야. 같이 가자.": "ねえ、大丈夫？ぼーっと立ってたから。私はジホ、同じ新入生。OTの教室はあっち。一緒に行こう。",
  "따라가기 · 첫날 시작": "ついていく・初日スタート"
 }
};
  // 2026-12-23 전수 점검 누락분: __L() 버튼·안내 문구 7 + 정적 가이드 5 + aria-label 1
  var EXTRA5 = {
    en: {
      '잔액이 부족해요. (': 'Not enough balance. (',
      '만원 필요)': '0k won needed)',
      '💗 조금 더 다가가 본다': '💗 Move a little closer',
      '🤝 먼저 친구가 되자': "🤝 Let's be friends first",
      '<h4>누구를 만나러 갈까?</h4><p style="font-size:12.5px;margin:0 0 8px;opacity:.85">방문하면 호감도 +3(연 1회) · 선물 취향 공개 · 이야기 시작을 누르면 그 사람과 이야기가 이어져요.</p>': '<h4>Who will you visit?</h4><p style="font-size:12.5px;margin:0 0 8px;opacity:.85">Visiting gives +3 affection (once a year) · reveals their gift taste · press Begin the story and it continues with them.</p>',
      ' 더 필요해': ' needs to be higher',
      '선물 취향이 맞아야 호감도가 크게 올라. 그 사람 취향에 맞는 선물을 골라봐.': 'Affection jumps when the gift matches their taste. Pick a gift they will love.',
      '대화와 사건': 'Dialogue and Events',
      '한 해는': 'Each year flows through',
      '대화 장면 세 번과 연말 장면': 'three dialogue scenes and a year-end scene',
      '으로 흐릅니다. 인연이 먼저 말을 걸고, 답을 고르면 사건이 일어나며, 대응에 따라 스탯·돈·호감도가 달라집니다. 스탯이 높으면 특별한 답이 열리고, 연말에는 쉴 곳을 골라 한 해를 닫습니다.': '. Your match speaks first; pick a reply and an event unfolds, and your stats, money, and affection change with how you respond. Higher stats unlock special replies, and at year-end you choose where to rest and close out the year.',
      '결과 화면에서는 7년 뒤 이어질 인연 두 명의 카드를 먼저 보고, 마지막에 직업과 함께 내 7년이 정리됩니다. 답을 고를 때 올리고 싶은 스탯과 만나고 싶은 상대의 조건을 함께 보세요. 같은 7년이라도 어떤 답을 골랐는지에 따라 전혀 다른 사람이 됩니다.': 'On the results screen, you first see the cards of the two people you could end up with after seven years, and finally your seven years are summed up along with your job. When choosing a reply, weigh the stat you want to raise against what the person you want to meet values. The same seven years can make you a completely different person, depending on the replies you choose.',
      '꿈속 천사 오프닝 영상': 'Angel in a dream opening video'
    },
    ja: {
      '잔액이 부족해요. (': '残高が足りません。（',
      '만원 필요)': '万ウォン必要）',
      '💗 조금 더 다가가 본다': '💗 もう少し近づいてみる',
      '🤝 먼저 친구가 되자': '🤝 まず友達になろう',
      '<h4>누구를 만나러 갈까?</h4><p style="font-size:12.5px;margin:0 0 8px;opacity:.85">방문하면 호감도 +3(연 1회) · 선물 취향 공개 · 이야기 시작을 누르면 그 사람과 이야기가 이어져요.</p>': '<h4>誰に会いに行く？</h4><p style="font-size:12.5px;margin:0 0 8px;opacity:.85">訪問すると好感度+3（年1回）・プレゼントの好み公開・「物語を始める」を押すとその人と話が続きます。</p>',
      ' 더 필요해': 'がもっと必要',
      '선물 취향이 맞아야 호감도가 크게 올라. 그 사람 취향에 맞는 선물을 골라봐.': '好みに合ったプレゼントだと好感度が大きく上がる。その人の好みに合うものを選んでみて。',
      '대화와 사건': '会話と事件',
      '한 해는': '1年は',
      '대화 장면 세 번과 연말 장면': '会話場面3回と年末場面',
      '으로 흐릅니다. 인연이 먼저 말을 걸고, 답을 고르면 사건이 일어나며, 대응에 따라 스탯·돈·호감도가 달라집니다. 스탯이 높으면 특별한 답이 열리고, 연말에는 쉴 곳을 골라 한 해를 닫습니다.': 'で進みます。相手が先に話しかけ、答えを選ぶと事件が起き、対応によってステータス・お金・好感度が変わります。ステータスが高いと特別な答えが開き、年末には休む場所を選んで1年を閉じます。',
      '결과 화면에서는 7년 뒤 이어질 인연 두 명의 카드를 먼저 보고, 마지막에 직업과 함께 내 7년이 정리됩니다. 답을 고를 때 올리고 싶은 스탯과 만나고 싶은 상대의 조건을 함께 보세요. 같은 7년이라도 어떤 답을 골랐는지에 따라 전혀 다른 사람이 됩니다.': '結果画面では、7年後に結ばれるかもしれない二人のカードを先に見て、最後に職業と一緒に私の7年がまとめられます。答えを選ぶときは、上げたいステータスと会いたい相手の条件を合わせて見てください。同じ7年でも、どんな答えを選んだかでまったく違う人になります。',
      '꿈속 천사 오프닝 영상': '夢の中の天使オープニング映像'
    }
  };
  ['en', 'ja'].forEach(function (l) {
    DICT[l] = DICT[l] || {};
    for (var k in EXTRA[l]) DICT[l][k] = EXTRA[l][k];
    for (var k2 in EXTRA2[l]) DICT[l][k2] = EXTRA2[l][k2];
    for (var k3 in EXTRA3[l]) DICT[l][k3] = EXTRA3[l][k3];
    for (var k4 in EXTRA4[l]) DICT[l][k4] = EXTRA4[l][k4];
    for (var k5 in EXTRA5[l]) DICT[l][k5] = EXTRA5[l][k5];
  });
  function savedLang() {
    try { var v = window.__poglMem && window.__poglMem.getItem('it_lang'); if (v) return v; } catch (e) {}
    try { return localStorage.getItem('it_lang'); } catch (e) { return null; }
  }
  function pickLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    var v = q || savedLang();
    if (v === 'ko' || v === 'en' || v === 'ja') return v;
    var nav = (navigator.language || 'ko').toLowerCase();
    if (nav.indexOf('ja') === 0) return 'ja';
    if (nav.indexOf('ko') === 0) return 'ko';
    return 'en';
  }
  var lang = pickLang();
  window.__LANG = lang;
  window.__i18nMissing = {};
  window.__L = function (s) {
    if (lang === 'ko') return s;
    var t = DICT[lang] && DICT[lang][s];
    if (t === undefined) { window.__i18nMissing[s] = 1; return s; }
    return t;
  };
  window.__setLang = function (v) {
    // Cover the screen before reload so the opening angel never flashes.
    try {
      var cover = document.createElement('div');
      cover.style.cssText = 'position:fixed;inset:0;background:#FFF8E7;z-index:99999';
      document.body.appendChild(cover);
    } catch (e) {}
    // Save the run in progress so switching language does not restart the game.
    // patch.js restores this snapshot once after reload (functions in G, e.g.
    // afterEnc, are dropped by JSON; restore lands on the dream questions or
    // the year screen with stats/bonds/plan intact).
    try {
      if (typeof G !== 'undefined' && G && (G.dreamStarted || G.dreamAwake)) {
        var scrEl = document.querySelector('.screen.on');
        var snap = JSON.stringify({ G: G, screen: scrEl ? scrEl.id : null });
        try { if (window.__poglMem) window.__poglMem.setItem('it_lang_state', snap); } catch (e) {}
        try { localStorage.setItem('it_lang_state', snap); } catch (e) {}
      }
    } catch (e) {}
    try { if (window.__poglMem) window.__poglMem.setItem('it_lang', v); } catch (e) {}
    try { localStorage.setItem('it_lang', v); } catch (e) {}
    var u = new URL(location.href); u.searchParams.delete('lang');
    var go = function () { location.replace(u.toString()); };
    go();
  };
  document.documentElement.lang = lang;
  if (lang !== 'ko') {
    document.title = window.__L('나의 이상형은?');
    // Translate static HTML text nodes + attributes by exact dictionary match.
    var walk = function (node) {
      if (node.nodeType === 3) {
        var v = node.nodeValue;
        if (/[가-힣]/.test(v)) {
          var t = DICT[lang][v];
          if (t === undefined) {
            var trimmed = v.trim();
            if (DICT[lang][trimmed] !== undefined)
              t = v.replace(trimmed, DICT[lang][trimmed]);
          }
          if (t !== undefined) node.nodeValue = t;
          else window.__i18nMissing[v] = 1;
        }
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE') return;
      ['title', 'aria-label', 'alt'].forEach(function (a) {
        var v = node.getAttribute && node.getAttribute(a);
        if (v && /[가-힣]/.test(v) && DICT[lang][v] !== undefined) node.setAttribute(a, DICT[lang][v]);
      });
      for (var i = 0; i < node.childNodes.length; i++) walk(node.childNodes[i]);
    };
    walk(document.body);
  }
  // Language selector: first screen (top of #s0) + drawer (mid-game).
  var LABELS = { ko: '한국어', en: 'English', ja: '日本語' };
  function selector() {
    var wrap = document.createElement('div');
    wrap.className = 'lang-select';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language');
    ['ko', 'en', 'ja'].forEach(function (code) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = LABELS[code];
      b.className = 'lang-btn' + (code === lang ? ' on' : '');
      b.setAttribute('aria-pressed', code === lang ? 'true' : 'false');
      b.onclick = function () { if (code !== lang) window.__setLang(code); };
      wrap.appendChild(b);
    });
    return wrap;
  }
  var s0 = document.getElementById('s0');
  if (s0) s0.insertBefore(selector(), s0.firstChild);
  var drawer = document.getElementById('drawer');
  if (drawer) {
    var inner = drawer.firstElementChild;
    var closeBtn = inner && inner.querySelector('button[onclick*="closeDrawer"]');
    var row = document.createElement('div');
    row.className = 'lang-row';
    var cap = document.createElement('span');
    cap.textContent = lang === 'ja' ? '言語' : lang === 'en' ? 'Language' : '언어';
    row.appendChild(cap);
    row.appendChild(selector());
    if (closeBtn) inner.insertBefore(row, closeBtn); else if (inner) inner.appendChild(row);
  }
})();
