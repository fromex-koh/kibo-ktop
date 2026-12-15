// 서비스 소개 화면 공용 배치(기사형) 스타일 — custom/intro-layout 이 쓴다.
// 기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립 소개(기업 · 기관 공용)가 함께 쓰고, 화면 고유 그림은 각 화면 파일이 따로 둔다.
// 글자 크기는 tokens.json 의 typo-intro-* · 색은 시맨틱 토큰이다(값은 tokens.json 에서만 고친다).
// 임의값([…]) · 원시 색은 쓰지 않는다 — 계산값 · 비율 · 격자 · 면은 globals.css 의 이름 있는 토큰 · 유틸리티(§ 2 · § 4)를 쓴다.
// ── 글자 역할 — 네 화면이 함께 쓰는 글자 크기 + 색 조합 ──
// 같은 역할의 글자는 화면 · 자리에 상관없이 아래 상수에서 시작하고, 자리마다 다른 여백 · 폭 · 정렬만 뒤에 더한다.
// 화면 파일(intro-<화면>.variants)도 본문 글자는 여기서 가져다 쓴다 — 그 화면의 예시 그림 · 목업 글자만 따로 둔다.
// 구획 제목(48 · 반응형) — 구획 머리 · 가운데 제목
export const introHeadingTextClassName = 'typo-intro-heading-bold text-label-foreground break-keep text-balance'
// 항목 제목(20 · 22 · 24) — 행 · 2단 항목 · 정보 목록 · 카드 제목
export const introSubheadingTextClassName = 'typo-intro-subheading-bold text-label-foreground break-keep text-balance'
// 리드(16 · 17 · 18) — 구획 · 항목 설명
export const introLeadTextClassName = 'typo-intro-lead-regular text-foreground-subtle break-keep text-pretty'
// 본문(body-xl) — 정보 목록 본문 · 글머리 목록 · 2단 왼쪽 설명
export const introBodyTextClassName = 'typo-body-xl-regular text-foreground-subtle break-keep text-pretty'
// 정해진 줄 한 줄(<br /> 로 나눈 줄) — 폭에 들어가면 정해진 줄 그대로, 넘치는 화면(좁은 모바일)에서만 그 줄 안에서 고르게 나눠 줄바꿈한다(한 단어만 다음 줄로 떨어지지 않게).
export const introLineClassName = 'inline-block text-balance'
// 주석(body-l · 옅은 색) — 구획 아래 '※ …' 안내
export const introNoteTextClassName = 'typo-body-l-regular text-foreground-subtle'

// <main> · 콘텐츠 폭 · 구획 간격(96 · 128 · 192). 마지막 구획 아래는 '다른 서비스' 구획이 여백을 둔다.
// 화면 전체 고운 노이즈(page-grain — 메인 홈과 같은 결)를 고정으로 얇게 덮는다.
// 휴대폰(md 미만)은 노이즈를 모두 끈다(PC · 태블릿은 그대로) — 화면 전체 · 박스 노이즈(intro-noise) · 특허 원그래프 윗면 노이즈.
//   노이즈는 혼합 모드(mix-blend)라 화면 크기 그래픽 층이 늘고 움직이는 그림 위에서 매 장면 다시 계산돼 구형 아이폰에서 끊긴다.
export const introMainClassName =
    'page-grain bg-page text-foreground flex-1 overflow-x-clip max-md:after:hidden max-md:[&_.intro-noise]:after:hidden max-md:[&_.intro-pe-pie-noise]:hidden'
export const introWrapClassName = 'grid-layout *:col-span-full'
export const introSectionClassName = 'pt-24 md:pt-32 xl:pt-48'

// ── 히어로 ──
export const introHeroClassName = 'pt-10 md:pt-14 xl:pt-20'
export const introHeroEyebrowClassName = 'typo-intro-eyebrow-bold text-foreground-subtle'
// 제목 | 설명 두 칸(xl 이상) — 설명은 제목 아래 끝에 맞춘다.
// 태블릿(md~xl)은 콘텐츠 폭(792)이 좁아 두 칸이면 설명 칸이 260px 남짓으로 줄어 설명이 길게 늘어지므로, 모바일처럼 위아래로 쌓는다.
export const introHeroTopClassName =
    'mt-2.5 grid gap-5 md:mt-3 xl:mt-4.5 xl:grid-cols-intro-hero xl:items-end xl:gap-x-16'
// 제목 크기는 화면 폭에 비례(3.9vw · 긴 제목 3.55vw)하고 줄은 lines 한 칸 = 한 줄이다.
// 모바일에서 줄이 나뉠 때 끝 두 단어는 붙인 공백(\u00A0, content 의 titleLines)으로 함께 넘어간다.
export const introHeroTitleClassName = 'typo-intro-title-bold text-foreground'
// 제목이 긴 화면(탄소중립 · K-BIGx) — 두 칸일 때 제목 칸을 넓히고(2.2 : 1) 태블릿 이상에서 글자를 한 단계 줄여 둘째 줄이 한 줄에 들어가게 한다.
export const introHeroTopCompactClassName = 'xl:grid-cols-intro-hero-compact'
export const introHeroTitleCompactClassName = 'typo-intro-title-compact-bold text-foreground'
// 설명 — 단어 중간에서 줄이 갈리지 않게 낱말 단위로 줄을 바꾼다(break-keep).
export const introHeroDescriptionClassName = `${introLeadTextClassName} pb-2 break-keep [&_strong]:text-foreground [&_strong]:font-bold`
// 대표 사진 — PC 비율 1218 : 557, 모바일 4 : 4.4.
export const introHeroMediaClassName =
    'intro-noise bg-accent-subtle relative mt-5 aspect-intro-hero-mobile overflow-hidden rounded-2xl md:mt-6 md:aspect-intro-hero md:rounded-panel xl:mt-8 xl:rounded-3xl'
export const introHeroActionsClassName =
    'mt-4 flex flex-wrap items-center justify-start gap-x-7 gap-y-2.5 md:justify-end'
export const introHeroHintClassName = 'typo-body-m-regular text-foreground-subtle basis-full md:me-auto md:basis-auto'

// 글자 링크(공유하기 · ~ 이용하기 ↗) — 화살표 · 아이콘 14.
export const introTextLinkClassName =
    'typo-body-xl-bold text-label-foreground hover:text-primary-strong focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-2xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:size-3.5'

// ── 구획 머리 ──
// 구획 번호표(01 · 02 …)는 두지 않는다(시안 버전3 — 번호는 행 목록 IntroRow 에만).
export const introSectionHeadClassName = 'grid justify-items-start gap-4 md:gap-5 xl:gap-7'
export const introSectionTitleClassName = introHeadingTextClassName
export const introSectionLeadClassName = `${introLeadTextClassName} max-w-160`
export const introSectionNoteClassName = introNoteTextClassName

// ── 행 목록: [번호 | 제목 · 설명 | 그림] ──
// 모바일 — 한 칸으로 쌓는다(번호 → 제목 · 설명 → 그림). 번호 칸을 두면 375 폭에서 글이 270 남짓으로 좁아진다.
// 태블릿(md~xl) — [번호 | 글] 두 칸, 그림은 글 칸 아래에 글과 같은 시작선으로 둔다. PC(xl) — [번호 | 글 | 그림] 세 칸.
export const introRowsClassName = 'border-subtle-3 mt-intro-rows-top border-t'
export const introRowClassName =
    'border-subtle-3 grid grid-cols-1 items-start gap-x-intro-row-gap gap-y-6 border-b py-intro-row-y break-keep md:grid-cols-intro-row-compact xl:grid-cols-intro-row'
// 번호 — 모바일은 제목 바로 위 머리글(아래 간격 12 = 행 간격 24 − 12).
export const introRowNumberClassName = 'typo-title-m-bold text-foreground-subtle -mb-3 tabular-nums md:mb-0'
export const introRowTitleSubClassName = 'typo-body-xl-bold text-foreground-subtle mt-0.5 block'
export const introRowDescriptionClassName = `${introLeadTextClassName} mt-3 max-w-140`
export const introRowNoteClassName = 'typo-body-xl-regular text-foreground-subtle mt-3'
// 그림 칸 — 모바일은 전체 폭, 태블릿은 글 칸(2열)에 맞춰 들여 쓰고, PC 는 세 번째 칸.
export const introRowMediaClassName = 'md:col-start-2 xl:col-start-auto'

// 글머리 목록 — 작은 점 + 들여쓰기.
export const introBulletListClassName =
    "mt-3.5 grid gap-2 *:relative *:pl-4 *:before:bg-subtle-2 *:before:absolute *:before:top-bullet-dot *:before:left-0.5 *:before:size-1.5 *:before:rounded-full *:before:content-['']"
export const introBulletItemClassName = `${introBodyTextClassName} [&_strong]:text-label-foreground`

// ── 가운데(왼쪽 정렬) 문구 ──
export const introCenterClassName = 'grid justify-items-start gap-4.5'
// 가운데 정렬 — 설명은 최대 900 폭(두 줄)으로 가운데.
export const introCenterCenteredClassName = 'justify-items-center text-center [&>p]:max-w-225 [&>p]:text-balance'
export const introCenterTextClassName = `${introLeadTextClassName} max-w-180`
// 설명 → 그림 — 사이 18 에 더해 모바일 · 태블릿 32 · 1024 36 · PC 46.
export const introCenterMediaClassName = 'mt-3.5 w-full lg:mt-4.5 xl:mt-7'

// ── 고정 제목 2단(IntroSplit) — 왼쪽 머리(제목 · 설명)는 xl 에서 헤더 아래 고정, 오른쪽은 항목 목록 ──
// 네 화면(기술평가 02 · 특허평가 02 · K-BIGx 02 · 탄소중립 01 · 02)이 같은 값을 쓴다 — 탄소중립 예시 화면 기준.
// xl 이상 두 단(사이 24) — 오른쪽 목록 열 600(좁으면 절반) · 남는 폭은 왼쪽. 머리는 헤더 + clamp(40, 10vh, 100) 에 고정 · 오른쪽 여백 40.
// 한 줄로 쌓일 때(xl 미만) 머리와 목록 사이 40.
export const introSplitClassName = 'grid items-start gap-x-6 gap-y-10 xl:grid-cols-intro-split'
export const introSplitLeftClassName = 'grid justify-items-start gap-4 xl:sticky xl:top-intro-split-head xl:pe-10'
// 왼쪽 설명 — 16 → 18(1.25vw) · 줄 간격 1.6(lead 글자).
export const introSplitTextClassName = introLeadTextClassName

// ── 오른쪽 항목 목록(IntroItem · IntroInfoItem) — 항목마다 위 구분선 → 제목 + 설명 → 그림 ──
// 2단(xl)에서 첫 항목 제목이 왼쪽 큰 제목과 같은 높이에서 시작하도록 목록을 16 끌어올린다(구분선은 제목보다 위).
export const introInfoListClassName = 'grid xl:-mt-4'
// 항목 위 32 · 아래 48(xl 80) · 마지막 항목 아래 0.
export const introInfoItemClassName = 'border-subtle-3 border-t pt-8 pb-12 last:pb-0 xl:pb-20'
// 항목 설명 — 제목 아래 12, 16 → 18(1.25vw) · 줄 간격 1.6(lead 글자).
export const introInfoTextClassName = `${introLeadTextClassName} mt-3`
// 설명 아래 그림 — 24(xl 40).
export const introInfoMediaClassName = 'mt-6 xl:mt-10'
// 기술평가 03 특징 설명(IntroSplit 밖) — 제목 아래 10, lead 글자.
export const introItemDescriptionClassName = `${introLeadTextClassName} mt-2.5`

// ── 예시 그림 카드(VisualCard) — 옅은 면(기본) · 어두운 면(dark) · 키 큰 · 여백 없음 ──
export const introVisualCardClassName =
    'bg-accent-subtle relative grid min-h-55 place-items-center overflow-hidden rounded-2xl p-6 md:min-h-60 md:rounded-panel md:p-9 xl:min-h-80 xl:rounded-3xl xl:p-11'
export const introVisualCardDarkClassName = 'bg-intro-visual-dark text-intro-visual-dark-foreground bg-intro-dark-stage'
export const introVisualCardTallClassName = 'min-h-80 md:min-h-90 xl:min-h-130'
export const introVisualCardFlushClassName = 'p-0 md:p-0 xl:p-0 [&_img]:size-full [&_img]:object-cover'
// 오른쪽 위 '예시' 꼬리표.
export const introVisualTagClassName =
    'typo-micro-bold text-foreground-subtle bg-accent-subtle absolute top-4 right-4.5 rounded-xs px-2 py-0.75'
// ── 이용 안내(아코디언) ──
// 아코디언 테마(accordion.variants — FAQ 카드: 흰 면 · 여백 · 본문 위 구분선 · 문단 아래 16)를 이 자리에서 걷어 내고
// 위 · 아래 선만 있는 펼침으로 쓴다. 제목 줄 16 semibold · 위아래 22, 본문 15 / 1.75 · 아래 26.
// 본문 안 간격 — 소제목(IntroGuideTitle) 위 22(첫 소제목 제외), 소제목 → 문단 4, 소제목 → 칩 · 목록 10.
// 본문은 제목 줄보다 들여 쓴다(모바일 20 · 태블릿부터 24, 제목은 4) — 제목 ↔ 소제목 위계가 보이게.
export const introGuideClassName = 'border-subtle-3 border-y'
export const introGuideItemClassName = 'rounded-none border-b-0 bg-transparent p-0'
// 제목 줄 — 셸의 위 · 아래 화살표는 숨기고 더하기(+) 아이콘을 쓴다. 펼치면 45° 돌아 × 가 된다(0.35초).
// 아이콘 칸 24 = 선 길이 14(lucide 는 24 칸 안 14 만 그린다) · 선 굵기 1.5.
export const introGuideTriggerClassName =
    'typo-intro-guide-title-semibold text-foreground-subtle items-center px-1 py-5.5 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden'
export const introGuideIconClassName =
    'size-icon-lg shrink-0 transition-transform duration-350 ease-roll group-aria-expanded/accordion-trigger:rotate-45 motion-reduce:transition-none'
export const introGuideBodyClassName =
    'typo-intro-guide-text-regular text-foreground-subtle mt-0 border-t-0 break-keep px-1 pt-0 pb-6.5 [&_p:not(:last-child)]:mb-0 [&>p]:mt-1 [&>ul]:mt-2.5'
export const introGuideTitleClassName = 'typo-intro-guide-heading-bold text-label-foreground mt-5.5 first:mt-0.5'
// 안내 칩 — 15(구획 안 칩 13 보다 한 단계 크다).
export const introGuideChipClassName = 'typo-intro-guide-chip-medium'
export const introGuideListItemClassName = 'typo-intro-guide-text-regular'

// ── 다른 서비스도 살펴보세요 ──
export const introMoreClassName = 'pt-24 pb-20 md:pt-32 md:pb-28 xl:pt-48 xl:pb-36'
export const introMoreTitleClassName = 'typo-intro-more-title-bold text-label-foreground'
// 제목 → 카드 48 · PC 60. md~lg 는 가로 카드(사진 | 글)를 한 줄씩, xl 부터 세로 카드를 나란히.
export const introMoreGridClassName = 'mt-12 grid gap-x-6 gap-y-9 md:gap-y-8 xl:mt-15 xl:grid-cols-2'
// 카드 3장 — xl 부터 세 칸(그 아래는 카드 폭이 좁아 제목이 3~4줄로 끊긴다).
export const introMoreGridTrioClassName = 'xl:grid-cols-3'
export const introMoreCardClassName =
    'group/more focus-visible:outline-ring block rounded-2xl break-keep focus-visible:outline-2 focus-visible:outline-offset-4 md:grid md:grid-cols-5 md:items-center md:gap-x-8 xl:block'
// transform-gpu · mask-t-from-100% — Safari 는 확대(transform)되는 사진을 둥근 모서리로 자르지 못해 모서리가 각진다.
//   틀을 자체 합성 층으로 올리고(translateZ) 마스크를 씌워 모서리 자르기를 강제한다.
export const introMoreMediaClassName =
    'intro-noise bg-accent-subtle relative transform-gpu mask-t-from-100% aspect-intro-more md:col-span-2 overflow-hidden rounded-2xl xl:rounded-panel [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-1000 [&_img]:ease-roll motion-safe:group-hover/more:[&_img]:scale-104'
// 글 묶음 — 가로 카드(md~lg)에서 오른쪽 3/5.
export const introMoreBodyClassName = 'md:col-span-3'
export const introMoreEyebrowClassName = 'typo-body-l-bold text-foreground-subtle mt-4.5 md:mt-0 xl:mt-4.5'
export const introMoreCardTitleClassName = `${introSubheadingTextClassName} mt-1.5`
