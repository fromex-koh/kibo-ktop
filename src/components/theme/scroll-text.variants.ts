// 글자 단위 연출(custom/scroll-text) 스타일 — 메인 홈 · 서비스 소개 화면이 함께 쓴다.
// 움직임 규칙 — 뿌리(group/split)에 스크립트가 data-shown 을 붙이면 안쪽이 group-data-shown/split: 변형으로 최종 모습이 된다.
// 전환은 motion-safe: 에서만 걸어 동작 줄이기면 처음부터 최종 모습이다[6.3.1].

// SplitText 뿌리.
export const splitTextClassName = 'group/split'

// 글자 조각 묶음(aria-hidden) — Safari · Chrome 줄바꿈을 같게 맞춘다(브라우저 차이 우회).
//   · block: 줄(block) 을 inline 안에 두면 Safari 의 text-balance 가 짧은 줄도 갈라 놓는다(예: '한 / 곳에서').
//   · 커닝 끔: Chrome 은 조각 span 사이에도 커닝을 넣고 Safari 는 넣지 않아, Safari 에서 1 ~ 2px 넓어져 줄바꿈 자리가 달라진다.
//   글자를 조각으로 나누지 않는 날 지운다.
export const scrollTextLinesClassName = 'block [font-kerning:none]'

// SplitText 글자 — 아래(split-rise)에서 떠오르며 흐림 → 또렷 · 투명 → 불투명(0.9초, 지연은 글자마다 인라인).
export const splitTextCharClassName =
    'inline-block motion-safe:translate-y-split-rise motion-safe:opacity-0 motion-safe:blur-sm motion-safe:transition motion-safe:duration-900 motion-safe:ease-roll motion-safe:group-data-shown/split:translate-y-0 motion-safe:group-data-shown/split:opacity-100 motion-safe:group-data-shown/split:blur-none'

// SplitText 강조 구간의 형광 밑줄 — 글자가 다 떠오른 뒤 왼쪽에서 오른쪽으로 칠해진다(지연은 사용처 인라인).
// 면 색은 사용처가 bg-* 유틸리티(예: bg-platform-highlight)로 정한다.
export const splitTextHighlightSweepClassName =
    'text-inherit bg-transparent bg-no-repeat bg-size-sweep-end motion-safe:bg-size-sweep-start motion-safe:transition-all motion-safe:duration-900 motion-safe:ease-roll motion-safe:group-data-shown/split:bg-size-sweep-end'

// SplitText 강조 구간의 글자 그라데이션 채움(effect='gradient') — 본문 색 글자 안을 왼쪽부터 블루 그라데이션이 채우고(1.4초),
// 채운 뒤에도 색 띠가 한 방향으로 계속 흐르며 일렁인다(4초 한 바퀴). 동작 줄이기면 처음부터 채워진 채 멈춰 있다.
// 글자 조각마다 안쪽 span 에 칠한다(떠오르는 조각은 별도 층이라 부모의 background-clip:text 가 닿지 않는다). 지연은 사용처 인라인.
export const splitTextFillClassName =
    'text-fill-gradient text-fill-end motion-safe:text-fill-start motion-safe:animate-text-fill-wave motion-safe:duration-1400 motion-safe:ease-roll motion-safe:group-data-shown/split:text-fill-end'
export const splitTextFillMarkClassName = 'text-inherit bg-transparent'

// ScrubText 글자 — 스크롤에 맞춰 옅은 색 → 본문 색(data-on). 0.12초로 짧게 바뀌어 차오르는 앞머리가 또렷하다(서비스 소개).
// 메인 홈(hasFlash)은 글자 하나씩 켜지는 계단이 끊겨 보이지 않게 0.35초에 걸쳐 바뀐다(scrubTextCharSoftClassName). 동작 줄이기면 처음부터 본문 색.
export const scrubTextCharClassName = 'transition-colors duration-120 ease-linear'
export const scrubTextCharSoftClassName = 'duration-350 ease-out'
// 차오름 전 글자는 큰 글자 3:1 을 지키는 가장 옅은 회색 — 라이트 extra.fog #8e949b(흰 바탕 3.06:1) · 다크 extra.smoke #646c72(gray.900 바탕 3.06:1).
export const scrubTextCharMotionClassName = 'text-platform-scroll-ghost data-on:text-inherit'
// 앞머리 빛남(hasFlash 인 사용처만 — 메인 홈) — 3:1 아래로 옅게 할 수 없어 차오르는 앞머리가 덜 보이므로,
// 막 채워진 글자가 키컬러로 잠깐(0.7초) 빛났다 본문 색으로 돌아온다(globals 의 animate-scrub-flash, 다크는 빛나지 않는다).
// 서비스 소개 화면은 빛남 없이 색만 바뀐다. 동작 줄이기면 빛나지 않는다.
export const scrubTextCharFlashClassName = 'motion-safe:data-on:animate-scrub-flash'
