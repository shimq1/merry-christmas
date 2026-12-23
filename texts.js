// ═══════════════════════════════════════════════════════════════════
//  ✏️ for_jina.html 화면에 나오는 글은 전부 여기서 고치면 돼.
//
//  · "따옴표" 안의 글자만 바꾸기. 따옴표랑 줄 끝 쉼표는 그대로.
//  · `백틱` 으로 감싼 긴 글(편지·타임캡슐)은 엔터 친 그대로 줄바꿈 돼.
//  · 짧은 화면 문구에서 줄바꿈이 필요하면 <br>, 추억 카드 내용은 \n
//  · {to} {call} {from} {toEn} 은 아래 이름으로 자동으로 바뀌어.
//    {n} {month} {time} 같은 다른 중괄호도 자동으로 채워지는 자리라 지우지 말기.
//  · 확인: for_jina.html?preview 로 열기 (잠금 무시)  →  다 됐으면 git push
// ═══════════════════════════════════════════════════════════════════

// ── 이름 · 날짜 ─────────────────────────────────────────────────────
const TO_NAME   = "진아누나";   // {to}   받는 사람
const TO_CALL   = "누나";       // {call} 부를 때
const TO_EN     = "jina";       // {toEn} 영문 (이스터에그 키워드 · 파일명)
const FROM_NAME = "규원";       // {from} 보내는 사람
const FROM_EN   = "gyuwon";

const START_DATE  = "2026-06-02";        // 사귀기 시작한 날 (D+ 계산)
const LOCK_UNTIL  = "2026-12-25T00:00";  // 이 시각 전엔 카운트다운만 보여줌
const FUTURE_DATE = "2027-12-25T00:00";  // 타임캡슐이 열리는 시각

const TEXT = {
  title: "To. {to}",   // 브라우저 탭 제목
  next: "다음 →",      // 장면이 끝나면 뜨는 버튼

  // ── 잠금 화면 (LOCK_UNTIL 전) ──────────────────────────────────────
  lock: {
    error: "error: 아직 못 열어!",
    countdown: "열리기까지 {time}",
    come: "{month}월 {date}일 {hour}시에 열립니닷. 그때 다시 와주세용",
  },

  // ── 0 · 터미널 ──────────────────────────────────────────────────────
  s0: {
    hint: "아무 키를 누르거나 화면을 터치해주세요 · 🎧 소리를 켜면 더 좋아용",
    growing: "  트리가 자라는 중 ",
    topper: "  와.. 너무 예쁘다.. 감동...",
    received: "  ✓ 편지 수신 완료 — From. {to}",
    say1: "잘 받았어. 진짜 감동이었어...",
    say2: "코딩 왕초보가 이걸 만들었다고?",
    say2After: "  ✓ 선생님 감동 +100",
    say3: "그래서 이번엔 내 차례야 히히",
  },

  // ── 1 · 봉투 ────────────────────────────────────────────────────────
  s1: {
    hint: "빨간 밀랍 도장을 눌러봐",
    addrTo: "To. {to}",                   // 봉투 겉면
    addrFrom: "from. {from}",
    postmark: "SEOUL<br>2026.12.25<br>♥",  // 소인
    to: "To. {to}",                       // 봉투 안 카드
    line: "내 보답 선물이야<br>재밌게 봐줘!",
    from: "사랑해 ♥  From. {from}",
  },

  // ── 2 · 성에 낀 창문 ────────────────────────────────────────────────
  s2: {
    cap: "소소한 상호작용 기능을 넣어봤어",
    hint: "손가락으로 창문을 문질러봐!!",
    revealed: "어때? 귀엽지 히히",
  },

  // ── 3 · 스노우볼 ───────────────────────────────────────────────────
  s3: {
    cap1: "누나가 만들어줬던 그 트리야",
    cap2: "스노우볼 안에 넣어봤어",
    hint: "스노우볼을 흔들어봐 · 드래그하거나 폰을 흔들어도 돼",
    cap3: "진짜 고마워. 너무 감동이었어",
    sub3: "마음속에 계속 간직할게 ♥",
    plaque: "누나의 트리 선물! · 2026",   // 스노우볼 받침 명패
  },

  // ── 4 · 별자리 (별 하나 = 추억 하나, 순서대로 이어져서 하트가 됨) ──
  s4: {
    cap: "우리 추억들을 한번 모아봤어",
    hint: "반짝이는 별을 순서대로 눌러봐",
    btn: "계속 ✦",
    btnLast: "완성 ✦",
    tapSound: "🔇 탭하면 소리",
    endCap: "{month}월 {date}일부터 오늘까지",
    endSub: "D+{n} · 앞으로도 잘 부탁해 :)",

    // D+는 날짜로 자동 계산돼. photo 에 사진/영상 경로를 적으면 카드에 떠.
    // photo: "tree" 라고 쓰면 사진 대신 누나가 만든 트리가 자라나는 애니메이션이 떠.
    // pos: 사진 잘리는 위치 조정 ("center 80%" = 아래쪽을 더 보여줌)
    memories: [
      { date: "2026-06-02", title: "우리의 첫날", text: "고민할 시간을 2주 달라고 했던 누나. 원래는 직접 만나서 대답을 들으려 했지만 내가 못참겠어서 통화로 들어도 좋다고 했다. 돌아오는 대답은 '나는 널 좋아하는게 맞는 것 같아' 였다. 온 몸이 떨렸다. 나를 선택해줘서 고마워 누나", photo: "" },
      { date: "2026-06-03", title: "첫 데이트", text: "고양이카페에 갔다가 한강에 갔던 날! 첫 날 누나가 줬던 꽃 너무 감동이었어. 이 때만 생각하면 몽글몽글한 감정이 올라온다.. 헤헤", photo: "photos/web/260603.jpg" },
      { date: "2026-07-08", title: "강아지 카페", text: "강아지들 너무너무 귀여웠어.. 다음에 또 가자! 갈색 긴 머리 추억이당.. 여름에 열심히 데이트 했었는데 벌써 겨울이네", photo: "photos/web/260708.jpg" },
      { date: "2026-08-12", title: "부산 여행", text: "광안대교 보면서 먹은 컵라면!! 너무 맛있었고 행복했어. 이 때 이후로 종종 육개장이랑 김치사발면 사서 나눠 먹는게 우리의 루틴이 되었지. 많은 추억이 있는 부산 여행이었어. 여름에 또 가자!!!", photo: "photos/web/260812.jpg" },
      { date: "2026-09-05", title: "한강 불꽃축제", text: "내 버킷리스트였던 누나랑 불꽃축제 보기! 누나랑 같이 보기 위해 아침부터 한강에 가서 하루종일 있었는데도 기다리는 시간이 하나도 힘들지 않고 너무 설렜어. 도시락도 싸와서 같이 먹고 히히. 이때 눈에 담은 그 풍경이 아직도 생생해. 동영상도 종종 돌려봐.. 너무 행복했어. 몸 아팠는데도 같이 와주고.. 감동이었어", photo: "photos/web/260905.mp4", poster: "photos/web/260905_poster.jpg" },
      { date: "2026-09-09", title: "100일 데이트", text: "맛있는 한식집에서 밥도 먹고 재즈바도 가고 너무 행복했어.. 번지점프는 내년에 꼭 같이 해보자!! 100일 선물 기대해..! ㅋㅋㅋ 빨리 주고 싶다.", photo: "photos/web/260909.jpg" },
      { date: "2026-10-02", title: "할로윈 롯데월드", text: "누나가 열심히 분장해줘서 너무 신기한 경험이었던 롯데월드!! 누나의 분장 솜씨 엄청났어.. 분장하고 놀이공원 처음 가보는데 너무 재미있었던 경험이었어. 완전 추억이다!! 나에게 이런 행복한 추억을 선물해줘서 너무 고마워", photo: "photos/web/261002.jpg", pos: "center 80%" },
      { date: "2026-11-14", title: "누나가 트리를 보내준 날", text: "전날 찝찝한 기분으로 잠들었었는데, 일어나니까 누나가 뭘 보여주겠다며 전화를 걸었다. 그러곤 이 트리를 보여주는데.. 정말 너무 감동이어서 눈물이 날 것 같았다. 코딩 처음 배우는 누나가 나를 위해서 열심히 만들어준 정성과 마음씨가 크게 와닿았다. 꼭 보답을 해야겠다는 생각을 했다. 그리고 바로 이걸 준비하기 시작했다. 정말 고마워 누나.. 내가 더 더 더 잘할게. 진심이야. 발전하는 모습 보여줄게.", photo: "tree" },
      { date: "2026-12-18", title: "200일 · 내 생일", text: "200일이자 내 생일이었던 날!! 케이크랑 꽃이랑 편지 너무 감동이었어. 헤드폰 선물도!! 정말 너무 행복한 날이었어. 봄에 글램핑장 또 가자!!! 꼭! 아 그리고 스토리에 빠트렸던 말.. 사랑해♥♥♥♥♥♥", photo: "photos/web/261218.jpg" },
      { date: "2026-12-25", title: "우리의 첫 크리스마스", text: "그리고 오늘, 메리 크리스마스!", photo: "" },
    ],
  },

  // ── 5 · LP + 편지 ──────────────────────────────────────────────────
  s5: {
    cap: "이번엔 내가 노래 틀어줄게.",
    hint: "톤암(오른쪽 위 바늘)을 레코드 위로 옮겨줘 · 레코드를 눌러도 돼",
    playing: "♪ 사랑하기 때문에 — for {to}",
    paused: "바늘을 다시 올리면 이어서 써져",
    waiting: "노래 곧 나와 · 광고가 나오면 '건너뛰기', 멈춰 있으면 영상의 ▶를 눌러줘",   // 노래 시작 전 (광고·로딩 중)

    // 바늘을 올리면 나오는 노래. 유튜브 주소만 바꾸면 다른 노래가 돼.
    // 유튜브를 못 불러오면(주소를 비우거나 네트워크 오류) 원래 Silent Night 재즈가 대신 나와.
    youtube: "https://youtu.be/bxkJPEyylrI",
    song: "사랑하기 때문에<small>유재하 · piano (누군가의 곁)</small>",   // 영상 옆 설명
    recordTitle: "사랑하기 때문에",                                    // 레코드 라벨 제목
    playingFallback: "♪ Silent Night — jazz waltz, for {to}",
    label: "for {to} ♥",   // 레코드 가운데 라벨
    typingSpeed: 18,       // 편지 글씨 속도 (1초에 나오는 글자 수, 처음엔 13)
    recordRpm: 24,         // 레코드 도는 속도 (1분에 몇 바퀴, 처음엔 33.3)

    // LP를 틀면 한 글자씩 써지는 편지. ✏️ 줄은 꼭 네 말로 바꿔줘!
    letter: `
To. {to}

누나가 보내준 트리 잘 받았어.
진짜 깜짝 놀랐어.

파이썬을 처음 배우는 누나가
내가 알려준 걸로 이걸 직접 만들었다는 게
제일 감동이었어..
클로드랑 같이 열심히 만들었을 생각하니까
너무 감동이어서 괜히 웃음이 나더라.

크리스마스랑 재즈 좋아하는 거 기억해 줘서 고마워.
나 생각해서 이런 선물 만들어준 것도 정말 고마워.
기억에 오래 남을 것 같아. 진심으로.

이 기억을 오래 간직하고 싶기도 하고,
보답하고 싶어서 하나 만들어봤어.

저번에 누나가 전화로 노래 틀어줬던 거 생각나서
이번엔 내가 틀어봤어.
내가 누나한테 편지 쓸 때 마다 듣는 노래인
"사랑하기 때문에" 라는 노래야.


나는 누나의 이런 자상함과 다정함이 너무 좋아.
늘 말하지만, 누나를 사랑하지 않을 수가 없어.
이렇게 좋은 사람이 나를 좋아해줘서 하루하루가 감사해.
나도 누나에게 더 좋은 사람이 되어야겠다 매일 다짐하고.

누나에게 정말 고마운 것들이 많아. 내 일상을 돌아보거나 내 주위를 둘러보면,
누나의 사랑이 스치지 않은 곳이 없어.
너무나도 좋은 사람이고, 놓치고 싶지 않은 소중한 사람이기에
나도 누나에게 더 잘해주고 싶은 마음이 계속 드는 것 같아.

우리 앞으로도 계속 서로를 소중히 여기며 사랑하자.

누나에게 좋은 사람이 되어주고픈 마음이 너무 커서 항상 나를 돌아보는 시간을 갖곤 해.
그렇게 나를 돌아보다 보면, 후회가 되는 행동이나 말들이 너무나도 많더라
내가 누나에게 상처를 주거나 잘못을 할 때에도
나를 한 번 더 믿어주고, 기회를 주고, 이해해주고, 용서해주는 누나에게 항상 고마워.

편안해지고 익숙해지며 서로의 삶에 스며드는 와중에도
소중함을 절대 잊지 않고, 이 모든 것이 당연하지 않음을 새기며 살아갈게.

가장 좋아하는 계절인 겨울을 누나와 보낼 수 있어서 너무 행복하다!
가장 좋아하는 날인 크리스마스를 누나와 보낼 수 있어서 더욱 더 행복해.
누나 덕분에 더욱 행복한 크리스마스가 될 것 같아.
우리 크리스마스 행복하게 보내고, 행복했던 2026년을 잘 마무리 하고, 2027년도 행복하게 잘 살아보자.

그리고 내년 크리스마스에도, 그 다음에도 같이 보내자.

사랑해. 많이 좋아해.
From. {from}
`,
  },

  // ── 6 · 타임캡슐 + 약속 도장 ───────────────────────────────────────
  s6: {
    capTitle: "{year}년 {month}월 {date}일에 열리는 편지",
    capSub: "그때도 우리 같이 열자.",
    canOpen: "이제 열 수 있어 — 눌러봐 ♥",
    notYet: "아직이야! 1년만 기다려줘",
    close: "닫기",

    // 1년 뒤 편지 (FUTURE_DATE 가 지나야 열림). 소스를 봐도 못 읽게 암호화해 둔 것.
    // 원문은 future_letter.txt (GitHub 에는 안 올라감). 고치려면 그 파일을 고치고 Claude 한테 다시 변환해 달라고 하기.
    future: "b64:MeuFhCDrkqTsnZgg7YGs66as7Iqk66eI7Iqk66W8IOuztOuCtOqzoCDsnojsnYQg64iE64KY7JeQ6rKMIOuztOuCtOuKlCDtjrjsp4AuCgrslYjrhZUg64iE64KYPyAyMDI264WEIDEy7JuUIDIz7J287J2YIOq3nOybkOydtOyVvC4K64K064WEIO2BrOumrOyKpOuniOyKpOuKlCDtmZTsnbTtirgg7YGs66as7Iqk66eI7Iqk7JW8PyDqtoHquIjtlZjri6QuCgrsp4DquIgg64iE64KYIOyYhuyXlCDriITqsIAg7J6I7J2E6rmMPwrrgpjsmIDsnLzrqbQg7KCV66eQIOyii+qyoOuLpC4KCuuEiOustCDrhIjrrLQg7Iqs7ZSE6rKg7KeA66eMLi4g66eM7JW9IOuCtOqwgCDsmIbsl5Ag7J6I7KeAIOyViuuLpOuptC4uCuydtCDtjrjsp4Drpbwg7J297J2EIOydvOydgCDsl4bqsqDsp4Drp4wuLgrriITrgpjripQg7KKL7J2AIOyCrOuejOydtOuLiOq5jCDqvK0g7ZaJ67O17ZWcIO2BrOumrOyKpOuniOyKpCDrs7TrgrQhCgrqt7jsuZjrp4wg64iE64KYIOyYhuyXkCDrgrTqsIAg7J6I7J2E6rGw7JW8ISEgKOyVhOuniOuPhC4g7KCc67CcLikKCuyngOq4iOycvOuhnOu2gO2EsCDslb0gMeuFhOqwhCDrjZQg7IKs6reEIOyasOumrOuKlCDslrTrlqQg66qo7Iq17J286rmMCjHrhYTrj5nslYgg66eO7J2AIOy2lOyWteydhCDsjJPquLDrj4Qg7ZWY6rOgIOunjuydtCDri6TtiKzquLDrj4Qg7ZWY6rKg7KeAPwrshJzroZzsl5Ag64yA7ZW0IOuNlCDrp47snbQg7JWM7JWE6rCA6rOgLCDrlYzroaAg7Iuk66ed64+EIO2VmOqzoCwg65WM66GgIOqwkOuPmeuPhCDtlojqsqDsp4AKCjHrhYTsnbTrnbzripQg7Iuc6rCE66eM7YG8LiDslYTri4gg6re4IOydtOyDgeycvOuhnCDrjZQg7IaM7KSR7ZW07KeEIOyasOumrOyYgOycvOuptCDsoovqsqDri6QuCgrsp4DquIjrs7Tri6Trj4Qg642UIOuBiOuBiO2VnCDqtIDqs4TqsIAg65CY7Ja0IOyEnOuhnOulvCDsgqzrnpHsnLzroZwg6rCA65OdIOyxhOybjOyjvOuKlCDqt7jrn7Ag6rSA6rOE7JiA7Jy866m0IOyii+qyoOuEpAoK64KY64qUIOuMgO2VmeybkOyDneydtCDrkJjslrTsnojsnYTquYw/IOy3qOyXheydhCDtlojsnYTquYw/CuuIhOuCmOuKlCDslrTrlqQg7J287J2EIO2VmOqzoCDsnojsnYTquYw/IOq2geq4iO2VnCDqsoPrk6TsnbQg7LC4IOunjuyVhC4K7Ja065WMPyAx64WEIOuSpOydmCDsmrDrpqzripQg7Ja065akIOuqqOyKteydtOyVvD8KCuu2gOuUlCDsp4DquIjsnZgg7IaM7KSR7ZWo7J2EIOyeiuyngCDslYrqs6AsCuyEnOuhnOyXkOqyjCDsg4Hsspgg7KO864qUIOydvCDsl4bsnbQg7KeA64KY6rCEIDHrhYTsnbTquLgg67CU6528LgoK64KY7JmAIO2VqOq7mCDtlbTspJjshJwg64SI66y0IOqzoOuniOybjCDriITrgpguCgox64WEIOuSpOyXkOuPhCDriITrgpjqsIAg7J20IO2OuOyngOulvCDsnb3snYQg7IiYIOyeiOuPhOuhnSDrgrTqsIAg7LWc7ISg7J2EIOuLpO2VtCDriITrgpjrpbwg7IKs656R7ZWg6rKMLgrsoJzrsJwg7Ius6rec7JuQIOydtCDrmKXsnpDsi53snbQg7IKs6rOgIOy5mOyngCDslYrquLguLi4g64iE64KY7ZWc7YWMIOyemO2VtOudvCDsnbTsnpDsi50uIOuIhOuCmCDrhpPsuZjrqbQg64K06rCAIOqwgOunjCDslYgg65GU64ukLi4KCuuCtOuFhCDrv5Ag7JWE64uI6528IOyVnuycvOuhnCDrgrQg7J247IOd7J2YIOuqqOuToCDtgazrpqzsiqTrp4jsiqTsl5Ag64iE64KY6rCAIO2VqOq7mOyYgOycvOuptCDsoovqsqDri6QuCuyasOumrCDsmKTrnpgg67O07J6QCgrsgqzrnpHtlbQuIOunjuydtCDsoovslYTtlbQuIOynhOyLrOydtOyVvC4KCi0g6rec7JuQ7J206rCALg==",

    promise: "새끼손가락 대신, 꾹 눌러서 약속 도장 찍어줘",
    promiseHint: "하트를 길게 눌러줘",
    promised: "약속했다 !!♥",
    promisedSub: "내년도, 그 다음도 함께하자!",
    stamp: "약속",
    certBtn: "약속 증서 저장하기 ↓",
    certTitle: "크리스마스 약속 증서",
    certLines: ["{from}과 {to}는", "내년 크리스마스에도,", "그 다음 크리스마스에도", "함께하기로 약속합니다!!"],
    certSaved: "약속 증서를 저장했습니당",
  },

  // ── 7 · 엔딩 ────────────────────────────────────────────────────────
  s7: {
    title: "Merry Christmas,",   // 아래 줄에 {to} 이름이 붙음
    sub: "끝! 재밌게 봤으면 좋겠다.",
    xmas: " · 우리의 {nth} 크리스마스",   // 12/24~26 에만 D+ 옆에 붙음
    replay: "처음부터 다시 보기",
    eggHintPC: "p.s. 키보드로 {toEn} 를 쳐봐 ♥",
    eggHintPhone: "p.s. 제목을 다섯 번 눌러봐 ♥",
    egg: "♥ 사랑해",
  },

  // ── 개발자 도구(F12) 콘솔에 숨겨둔 말 ───────────────────────────────
  console1: "{call}, 개발자 도구까지 찾아 들어왔어?\n내 코딩 수업 제대로 들었네 ♥  — {from} 선생님",
  console2: "(타임캡슐 편지는 소스 뒤져서 보면 반칙이야 :P)",
};
