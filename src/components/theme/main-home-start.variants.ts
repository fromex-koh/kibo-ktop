// 메인 홈 ⑤ 시작하기 스타일 — 제목(스크롤에 맞춰 글자가 차오름) · 시작 버튼 2개. 문구는 content/main/main-home.ts(MAIN_HOME_START).
// 바탕은 앞 구획(플랫폼) 마지막 화면 · 푸터와 같은 밤색(bg-main-start)이라 위 · 아래 모두 경계 없이 이어진다.
// 바탕 색은 앞 구획과 같은 테마 값을 읽어야 해서 구획에는 dark 범위를 씌우지 않고, 늘 어두운 면 위 내용인 안쪽 틀에만 씌운다.
// 여백 — 위 clamp(140, 22vh, 240) · 모바일 clamp(96, 16vh, 140) · 아래 clamp(160, 14vw, 200)(styles/main-home.css py-main-start).

// relative — 같은 틀 안 앞 구획(데이터)의 고정(sticky) 상자가 이 구획 위로 비치지 않게, DOM 순서대로 그 위에 그린다(z-index 없이).
export const mainStartClassName = 'bg-main-start py-main-start relative'
// 안쪽 틀 — 머리글 · 푸터와 같은 grid-layout(좌우 정렬선이 맞는다).
export const mainStartInnerClassName = 'dark text-main-intro-foreground grid-layout'
// 제목 → 버튼 36, 가운데 정렬.
export const mainStartHeadClassName = 'col-span-full flex flex-col items-center gap-9 text-center'
// 제목 — clamp(30, 화면 폭 3.9%, 56) 굵게 · 행간 1.3. 차오르기 전 글자는 흰 22%(ScrubText 글자 data-on 전).
// 움직임 줄이기면 ScrubText 가 차오름을 계산하지 않아 data-on 이 붙지 않으므로, 흐린 상태는 motion-safe 에서만 건다(처음부터 본문 색).
export const mainStartTitleClassName =
    'text-main-start-title break-keep motion-safe:[&_[data-char]:not([data-on])]:text-main-intro-foreground/22'
// 버튼 줄 — 간격 12. 모바일(767 이하)은 줄 폭 100%(최대 360)에 두 버튼이 반씩 나눈다.
export const mainStartActionsClassName =
    'flex flex-wrap items-center justify-center gap-3 max-md:w-full max-md:max-w-90 max-md:flex-nowrap'
// 시작 버튼 — composite/main-cta-link(파란 · 선, md). 여기서는 모바일(767 이하) 배치만 더한다 — 두 버튼이 줄을 반씩 나누고 좌우 14.
export const mainStartCtaClassName = 'max-md:flex-1 max-md:px-3.5'

// ── 플랫폼 마지막 문구 → 시작하기 제목을 잇는 세로 선(custom/main-home-future-line) ──
export const mainFutureLineClassName = 'main-future-line'
