// 메인 홈 ③ 데이터 스타일. 문구는 content/main/main-home.ts(MAIN_HOME_STATS),
// 움직임은 custom/main-home-stats.tsx, 변수를 쓰는 모양(물결 칸 높이 · 겹침 · 가장자리 · 글자 크기 · 큰 값 · 숫자 굴림)은 styles/main-home.css '메인 홈 ③' 블록.
// 배치 — 모든 화면에서 구획은 화면 한 칸(최소 100svh)이고 [제목 · 큰 값 · 이름표] → [소개 · 세 칸]을 위에서부터 쌓는다.
//        큰 값 → 아래 문구는 화면 높이에 따라 예시 화면과 같은 비율로 준다(40svh − 228, 최소 24), 남는 높이는 맨 아래(뒤 구획 앞)에 생긴다.
//        간격은 화면 높이(svh)에 맞춰 줄어 구획 전체(제목 ~ 세 칸)가 한 화면에 보인다. 내용이 화면보다 크면 구획이 그만큼 늘어난다(잘리지 않음).
//        모바일은 글자를 한 단계 줄이고 꾸밈인 유리 이름표를 뺀다. 물결은 구획 전체 뒤에 깔린다.
// 구획 사이 간격 — 흐르는 글 → 제목은 모든 화면에서 화면 높이의 17%(PC 1920 × 1080 에서 184 — 예시 182 와 같은 비율) — 구획 위 여백(pt-main-stats-gap)
//        하나로 정한다. 앞 구획(평가 · 보고서) 띠 아래 여백은 0(theme/main-home-features.variants).
// 등장 — 제목(다 보이면) · 물결 그림 · 가운데(40% 보이면) · 아래 문구(40% 보이면)가 각각 data-revealed 를 받고 흐림 → 또렷하게 떠오른다
// (main-blur-rise, 늦춤 --d). 동작 줄이기면 처음부터 다 보인다.

// ── 구획 · 제목 ──
// 바탕 맨 위는 앞 구획(평가 · 보고서) 바탕에서 이 구획 바탕으로 서서히 바뀐다(bg-main-stats-surface) — 경계선 없이 이어진다.
// 위 여백(pt-main-stats-gap)은 화면 높이 17% — 태블릿 · 모바일은 머리글이 늘 화면 위에 떠 있어(숨지 않음, PC 만 내릴 때 숨는다) 머리글 높이보다 작아지지 않는다.
export const mainStatsClassName =
    'bg-main-stats-surface pt-main-stats-gap relative isolate flex min-h-svh flex-col overflow-clip'
export const mainStatsHeadClassName = 'relative px-5 text-center md:px-10 lg:px-20'
// 제목 — 모바일 min(30, 화면 폭 8%) · 태블릿 44 · PC clamp(44, 화면 폭 3.9%, 56).
export const mainStatsTitleClassName = 'text-main-stats-title text-main-strong break-keep'
// 제목 줄 — 모바일은 '기보 25년의 / 노하우가 집약된 / 개방형 …' 세 줄, 태블릿부터 앞 두 구절을 한 줄로.
export const mainStatsTitleLineClassName = 'main-blur-rise inline-block'
export const mainStatsTitleBreakClassName = 'md:hidden'

// ── 물결 · 가운데 큰 값 ──
// 물결 칸 — [큰 값 · 이름표]만 감싼다. 물결 그림의 기준 상자 — 태블릿 · 모바일은 이 칸(relative, 구획 폭 전체), PC 는 구획(static).
export const mainStatsWaveClassName = 'group/wave relative lg:static'
// 물결 그림 — 구획 맨 뒤 층(-z-10, 구획이 isolate 로 쌓임 맥락을 만든다)이라 제목 · 큰 값 · 이름표 · 아래 문구가 늘 그 위에 그려진다.
// 가운데 큰 값과 함께(물결 칸 40% 보이면) 1.2초에 걸쳐 서서히 나타난다(먼저 그림만 덩그러니 보이지 않게).
// 자리(예시 화면과 같게) — PC 는 구획 전체, 태블릿 · 모바일은 큰 값을 가운데에 두고 위아래로 펼친 높이 684 띠(h-main-stats-wave).
export const mainStatsWaveBgClassName =
    'main-stats-wave-mask h-main-stats-wave pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 lg:inset-y-0 lg:h-auto lg:translate-y-0 opacity-0 transition-opacity duration-1200 ease-roll group-data-revealed/wave:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none'
export const mainStatsCanvasClassName = 'absolute inset-0 block size-full'
// 큰 값 묶음 — 제목 아래 여백은 화면 높이에 맞춰 준다(태블릿 · 모바일 clamp(20, 3.5svh, 48) · PC clamp(36, 5.5vh, 56)).
// [큰 값] → 이름표 간격: 태블릿 16 + 8 · PC 14 + 8.
export const mainStatsCenterClassName =
    'pt-main-stats-center pointer-events-none relative flex flex-col items-center gap-3 text-center md:gap-4 lg:gap-3.5'
export const mainStatsStatClassName =
    'flex translate-y-3 flex-col items-center gap-2 md:gap-3 opacity-0 transition-[opacity,translate] duration-800 ease-roll group-data-revealed/wave:translate-y-0 group-data-revealed/wave:opacity-100 motion-reduce:transition-none'
// 작은 이름 — 바뀔 때 위로 빠지며 흐려지고(data-state=out), 아래에서 들어온다(data-state=pre → 없음).
// 작은 이름 — 모바일 14 · 태블릿 16 · PC 17(굵게 600). 칸 높이는 글자 크기의 1.6배 안팎.
export const mainStatsLabelClassName =
    'text-main-stats-label text-foreground-subtle relative block h-6 overflow-hidden md:h-7'
export const mainStatsLabelTextClassName =
    'block transition-[opacity,translate,filter] duration-350 ease-roll data-[state=out]:-translate-y-3/5 data-[state=out]:opacity-0 data-[state=out]:blur-sm data-[state=pre]:translate-y-3/5 data-[state=pre]:opacity-0 data-[state=pre]:blur-sm data-[state=pre]:transition-none motion-reduce:transition-none'
export const mainStatsValueClassName =
    'text-main-stat-value text-main-strong relative flex items-center justify-center whitespace-nowrap'
// 숫자 값 덩어리 — 바뀔 때 위로 빠지며 흐려지고(data-state=out), 처음엔 아래에 흐리게(pre) 있다가 올라온다.
export const mainStatsCountClassName =
    'flex items-baseline gap-2 transition-[opacity,translate,filter] duration-400 ease-roll data-[state=out]:-translate-y-7 data-[state=out]:opacity-0 data-[state=out]:blur-sm data-[state=pre]:translate-y-6 data-[state=pre]:opacity-0 data-[state=pre]:blur-sm data-[state=pre]:transition-none motion-reduce:transition-none'
export const mainStatsUnitClassName = 'text-main-stat-unit'
export const mainStatsTextClassName =
    'inline-flex transition-opacity duration-250 data-[state=out]:opacity-0 motion-reduce:transition-none'
export const mainStatsTextCharWrapClassName = 'inline-block pb-main-stat-char overflow-hidden whitespace-pre'
export const mainStatsTextCharClassName = 'main-stat-char motion-reduce:translate-y-0 motion-reduce:opacity-100'
// 유리 이름표 — 큰 값이 나타난 0.9초 뒤부터 0.08초 간격으로 올라온다. 모양은 Badge glass.
// 유리 이름표 줄 — 꾸밈이라 화면 읽기에서 뺀다(aria-hidden).
export const mainStatsTagsClassName = 'mt-2 flex flex-wrap justify-center gap-2 px-6'
// 이름표 — 모바일(767 이하)은 유리 재질(뒤 흐림 · 채도 · 그림자)을 빼고 Badge outline neutral 모양(카드 면 + 회색 테두리)으로 그린다
//   (뒤 화면을 한 번 더 그리는 비용을 아낀다). 크기 · 글자는 Badge glass-md 그대로.
export const mainStatsTagBadgeClassName =
    'max-md:bg-card max-md:text-badge-outline-neutral-foreground max-md:border max-md:border-badge-outline-neutral max-md:shadow-none max-md:backdrop-filter-none'
// 이름표 유리 굴절 필터를 담는 빈 svg — 화면에 자리를 차지하지 않는다(custom/glass-refraction 이 채운다).
export const mainStatsGlassDefsClassName = 'pointer-events-none absolute size-0 overflow-hidden'
export const mainStatsTagClassName =
    'translate-y-2.5 opacity-0 transition-[opacity,translate] delay-(--d) duration-600 ease-roll group-data-revealed/wave:translate-y-0 group-data-revealed/wave:opacity-100 motion-reduce:transition-none'

// ── 숫자 굴림 조각(custom/main-home-counter 가 만든다) ──
export const mainCounterClassName =
    'relative inline-flex items-baseline leading-none whitespace-nowrap tabular-nums select-none'
export const mainCounterDigitClassName = 'relative inline-block text-center leading-none'
export const mainCounterGhostClassName = 'invisible'
export const mainCounterWindowClassName = 'main-counter-window'
export const mainCounterStripClassName = 'absolute inset-0'
export const mainCounterNumberClassName = 'absolute inset-0 flex items-center justify-center will-change-transform'
export const mainCounterFilterClassName = 'absolute size-0 overflow-hidden'
export const mainCounterCommaClassName = 'relative inline-flex justify-center overflow-hidden'
export const mainCounterCommaTextClassName = 'inline-block whitespace-pre'

// ── 아래 소개 문구 · 세 칸 ──
// 큰 값 묶음 → 아래 문구 — 화면 높이 40% − 228, 최소 24(styles mt-main-stats-row — 예시 화면과 같은 증가율). PC 아래 여백은 pb-main-stats-row.
// PC 는 왼쪽 소개 | 오른쪽 세 칸(간격 24), 태블릿 · 모바일은 소개 → 세 칸(모바일 24 · 태블릿 40 띄움)을 위아래로 쌓는다.
// 아래 여백은 태블릿 · 모바일 없음(가운데 정렬로 남는 높이가 위아래에 생긴다).
// 머리글 · 다른 구획과 같은 페이지 격자(grid-layout — 가장자리 여백 · 콘텐츠 폭)에 담는다.
export const mainStatsRowWrapClassName = 'grid-layout mt-main-stats-row relative'
export const mainStatsRowClassName =
    'group/row pb-main-stats-row col-span-full flex flex-col gap-6 md:gap-10 lg:flex-row lg:items-start lg:gap-6'
export const mainStatsIntroClassName = 'flex flex-1 flex-col gap-2 md:gap-4 lg:gap-3.5'
// 글 위계 — 소개 제목(20 · 26 · PC clamp(24, 1.8vw, 26)) > 세 칸 제목(15 · 18, 굵게 600) > 소개 설명 · 세 칸 설명(14 · 16 · PC 15).
// 태블릿 소개 설명은 글 폭 상한 600, PC 는 소개 제목 · 설명 모두 560.
export const mainStatsIntroTitleClassName =
    'main-blur-rise text-main-stats-intro-title text-main-strong break-keep lg:max-w-140'
export const mainStatsIntroDescriptionClassName =
    'main-blur-rise text-main-stats-body text-foreground-subtle main-blur-rise-next break-keep md:max-w-150 lg:max-w-140'
// 세 칸 — 모바일은 위아래로 쌓고 칸마다 [이름(폭 132) | 설명]을 나란히, 칸 위에 가로선.
// 태블릿 · PC 는 세 칸을 나란히(왼쪽 세로선으로 나눔 · 선에서 글까지 16 · PC 24).
export const mainStatsPointsClassName = 'main-reveal-children flex flex-1 flex-col gap-3 md:flex-row md:gap-5 lg:gap-3'
export const mainStatsPointClassName =
    'border-subtle-3 flex flex-1 translate-y-6 flex-row gap-4 border-t pt-3 opacity-0 transition-[opacity,translate] delay-(--d) duration-1000 ease-roll group-data-revealed/row:translate-y-0 group-data-revealed/row:opacity-100 motion-reduce:transition-none md:flex-col md:gap-1 md:border-t-0 md:border-l md:pt-0 md:pl-4 lg:pl-6'
export const mainStatsPointTitleClassName =
    'text-main-stats-point-title text-main-strong break-keep max-md:w-33 max-md:shrink-0'
export const mainStatsPointDescriptionClassName = 'text-main-stats-body text-foreground-subtle break-keep'
