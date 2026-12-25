// 이루다 새해 숏츠 시리즈: "새해 새희망 새출발"
// 각 장면: { t: 시작 초, d: 길이 초, kind: 장면 종류, ... }
// 시간은 모두 초 단위. 마지막 장면(end)은 공통 엔딩 카드.

const SERIES = '새해 새희망 새출발';

const EPISODES = [
  {
    id: 'ep01',
    date: '2026-12-26',
    title: '성탄 찬양까지, 올해도 수고하셨습니다',
    hue: 'night',
    scenes: [
      { t: 0, d: 4.2, kind: 'title', kicker: '성탄 찬양을 마친', lines: ['반주자, 지휘자,', '찬양대원 여러분'] },
      { t: 4.2, d: 5.6, kind: 'lines', lines: ['한 해 동안 매주', '악보 고치고, 키 바꾸고', '편성 맞추느라'], accent: '정말 수고 많으셨습니다' },
      { t: 9.8, d: 5.2, kind: 'sheetToArranged', top: '새해엔', bottom: '그 시간을 조금\n돌려드릴게요' },
      { t: 15, d: 5, kind: 'lines', lines: ['악보 사진 한 장이면'], accent: 'AI가 자동으로 편곡' },
      { t: 20, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep02',
    date: '2026-12-28',
    title: '올해 편곡에 쓴 시간, 계산해 봤어요',
    hue: 'night',
    scenes: [
      { t: 0, d: 3.8, kind: 'title', kicker: '반주자의 2026년', lines: ['편곡에 쓴 시간,', '계산해 봤어요'] },
      { t: 3.8, d: 5.4, kind: 'counter', top: '매주 3시간씩이라면', formula: '3시간 × 52주', to: 156, unit: '시간' },
      { t: 9.2, d: 4.6, kind: 'counter', top: '하루 24시간으로 바꾸면', formula: '156 ÷ 24', to: 6.5, unit: '일', decimals: 1, note: '꼬박 엿새 반' },
      { t: 13.8, d: 6.2, kind: 'sheetToArranged', top: '새해엔 사진 한 장으로', bottom: '그 시간을\n찬양 연습에' },
      { t: 20, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep03',
    date: '2026-12-30',
    title: '2027 새해 결심 리스트',
    hue: 'dawn',
    scenes: [
      { t: 0, d: 3.4, kind: 'title', kicker: '한 해를 마무리하며', lines: ['2027년', '새해 결심 리스트'] },
      {
        t: 3.4, d: 9.6, kind: 'checklist', heading: '나의 새해 결심',
        items: ['성경 1독', '매일 30분 걷기', '토요일 밤엔 일찍 자기', '악보 편곡은 이루다에게'],
        highlight: 3,
      },
      { t: 13, d: 4, kind: 'lines', lines: ['4번을 지켜야'], accent: '3번이 지켜집니다' },
      { t: 17, d: 3.4, kind: 'title', kicker: '올 한 해 감사했습니다', lines: ['새해 복', '많이 받으세요'] },
      { t: 20.4, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep04',
    date: '2027-01-01',
    title: '새해 첫 악보, 3단계면 끝',
    hue: 'dawn',
    scenes: [
      { t: 0, d: 3.6, kind: 'title', kicker: '새해 첫 악보', lines: ['3단계면', '편곡 끝'] },
      { t: 3.6, d: 4.4, kind: 'step', n: 1, label: '악보를 찍고', visual: 'phone' },
      { t: 8, d: 4.4, kind: 'step', n: 2, label: '편성을 고르면', visual: 'choose' },
      { t: 12.4, d: 4.6, kind: 'step', n: 3, label: '총보·파트보 완성', visual: 'arranged' },
      { t: 17, d: 3.6, kind: 'lines', lines: ['새해 첫 주일 찬양,'], accent: '지금 준비하세요' },
      { t: 20.6, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep05',
    date: '2027-01-03',
    title: '토요일 밤 11시 vs 9시',
    hue: 'night',
    scenes: [
      { t: 0, d: 3.4, kind: 'title', kicker: '반주자의 토요일 밤', lines: ['작년과 올해,', '무엇이 달라졌을까'] },
      { t: 3.4, d: 5.2, kind: 'clock', tag: '작년', time: '23:00', lines: ['내일 부를 곡, 키가 안 맞는다', '악보를 처음부터 다시…'], mood: 'tired' },
      { t: 8.6, d: 5.2, kind: 'clock', tag: '올해', time: '21:00', lines: ['사진 찍고, 편곡 끝', '이제 자러 갑니다'], mood: 'happy' },
      { t: 13.8, d: 6.2, kind: 'lines', lines: ['채널 이름이', '"자다 일어난 TV"지만'], accent: '이젠 푹 자고 일어납니다' },
      { t: 20, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep06',
    date: '2027-01-05',
    title: '지휘자 이승환이 이루다를 만든 이유',
    hue: 'dawn',
    scenes: [
      { t: 0, d: 3.8, kind: 'title', kicker: '지휘자 이승환', lines: ['제가 이루다를', '만든 이유'] },
      { t: 3.8, d: 4.6, kind: 'bigstat', value: '15년', caption: '네 교회에서 찬양대를 지휘했습니다' },
      { t: 8.4, d: 4.6, kind: 'lines', lines: ['찬양대마다', '인원도, 편성도 달랐고'], accent: '악보는 매주 새로 써야 했습니다' },
      { t: 13, d: 3.6, kind: 'lines', lines: ['그래서 만들었습니다'], accent: '악보 사진 한 장으로 편곡' },
      { t: 16.6, d: 3.8, kind: 'title', kicker: '새해 새희망', lines: ['모든 찬양대가', '마음껏 찬양하도록'] },
      { t: 20.4, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep07',
    date: '2027-01-07',
    title: '작은 찬양대의 새해 소망',
    hue: 'dawn',
    scenes: [
      { t: 0, d: 3.6, kind: 'title', kicker: '작은 교회 찬양대', lines: ['우리의', '새해 소망'] },
      { t: 3.6, d: 5, kind: 'choir', counts: [3, 3, 1, 1], caption: '대원 8명, 테너는 한 명' },
      { t: 8.6, d: 4.8, kind: 'lines', lines: ['인원이 적어도', '편성이 달라도'], accent: '우리에게 맞는 악보로' },
      { t: 13.4, d: 6.6, kind: 'sheetToArranged', top: '악보 사진 한 장이면', bottom: 'AI가 자동 편곡' },
      { t: 20, d: 5, kind: 'end' },
    ],
  },
  {
    id: 'ep08',
    date: '2027-01-09',
    title: '새해 새출발, 이루다 베타 기간 무료',
    hue: 'sunrise',
    scenes: [
      { t: 0, d: 3.6, kind: 'title', kicker: '새해 새출발', lines: ['이루다를', '시작하세요'] },
      { t: 3.6, d: 4.8, kind: 'screen', top: '편곡자 AI 이루다', img: 'assets/ruda-hero.png', w: 820, bottom: '휴대폰 · PC 어디서나' },
      { t: 8.4, d: 4.2, kind: 'bigstat', value: '무료', caption: '베타 기간 · 결과를 확인한 뒤에만 결제' },
      { t: 12.6, d: 4, kind: 'lines', lines: ['합창 + 오케스트라 · 밴드', '16가지 악기'], accent: '칸타타 반주까지' },
      { t: 16.6, d: 3.4, kind: 'lines', lines: ['써 보시고', '댓글로 의견 남겨 주세요'], accent: '바로 고치겠습니다' },
      { t: 20, d: 5, kind: 'end' },
    ],
  },
];

if (typeof module !== 'undefined') module.exports = { EPISODES, SERIES };
