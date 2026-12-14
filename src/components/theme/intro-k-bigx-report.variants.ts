// 서비스 소개 > K-BIGx 보고서(기업 · 기관 공용) 화면 고유 스타일 — custom/intro-k-bigx-report · intro-k-bigx-report-visuals 가 쓴다.
// 공용 배치(히어로 · 구획 머리 · 이용 안내 등)는 theme/intro-layout.variants 이고, 여기에는 이 화면 그림 · 배치만 둔다.
//
// 그림 무대(stage) 읽는 법
//   그림은 고정 좌표 무대(01 = 1024 × 678, 03 = 857 × 1024 · 단위 px)에 그리고, 칸 폭에 맞춰 통째로 줄인다(scale = 칸 폭 ÷ 무대 폭).
//   그래서 무대 안 위치 · 크기는 spacing 숫자(1 = 4px)로 '무대 기준 px ÷ 4' 를 적는다 — 예: left-117.5 = 470px.
//   화면 폭과 무관한 그림 좌표라 [ST-004] 고정 크기 금지의 예외다. 줄이는 비율(--intro-bx-scale)은 스크립트가 칸 폭을 재서 넣는다.
//   글자는 무대 기준 크기에 가장 가까운 고정 typo-*(반응형 아닌 것)를 쓴다.
// 임의값([…]) · 원시 색은 쓰지 않는다 — 계산값 · 비율 · 격자 · 면은 globals.css 의 이름 있는 토큰 · 유틸리티(§ 2 · § 4)와 styles/intro-k-bigx-report.css 의 화면 클래스를 쓴다.
// scale-intro-bx-stage · rotate-intro-bx-fan 은 스크립트 · 순번 변수를 읽는다.
// 휴대폰(md 미만)은 무대 속 흐림 · 마스크를 끈다(PC · 태블릿은 그대로) — 구형 아이폰 메모리 · 버벅임 대응.
//   · 흐림(backdrop-blur): 줄이기 전 무대 크기 × 화면 배율로 그래픽 층이 생겨(무대 1장 30MB↑) Safari 그래픽 처리가 한도(300MB)를 넘어 강제 종료.
//     면이 85 ~ 90% 불투명이라 흐림 없어도 거의 같다.
//   · 01 부채꼴: 카드 묶음 마스크가 그래픽 메모리 30MB.
//     마스크 대신 아래 흐림 띠에 바탕색 그러데이션을 깔아 같은 모양으로 흐려지게 한다.
// 띄운 면 그림자는 shadow-device — 다크에서도 검정이다(shadow-md · lg 는 다크에서 흰 빛).
// 떠 있는 흰 면(칩 · 큰 표 · 보고서 판)은 intro-panel-raised(다크 gray.700), 판 · 카드 · 큰 표에는 노이즈(intro-noise).

// ── 그림 무대 공통 ──
// 칸(role="img") — 무대를 가운데 두고 넘치는 부분은 자른다.
export const introBxStageBoxClassName = 'relative isolate overflow-hidden'
// 무대 — 칸 가운데에 두고 --intro-bx-scale 만큼 줄인다. 그림 글자는 줄바꿈 없이 한 줄.
export const introBxStageClassName =
    'text-foreground absolute top-1/2 left-1/2 origin-center -translate-x-1/2 -translate-y-1/2 scale-intro-bx-stage break-keep whitespace-nowrap tabular-nums'
// 무대 속 움직임 공통 가속도 · 시간(0.7초) — 선 그리기는 1.4초.
export const introBxEaseClassName = 'ease-roll duration-700'
export const introBxLineEaseClassName = 'ease-roll duration-1400'

// ── 01 서비스 소개 — 제목 · 본문 가운데 정렬 + 부채꼴 그림 ──
export const introBxIntroClassName = 'grid justify-items-center gap-4.5 text-center'
export const introBxIntroMediaClassName = 'mt-5 w-full md:mt-8 xl:mt-11'
// 그림 칸 — 무대(1024 × 678) 비율, xl 에서 콘텐츠 폭의 2/3.
export const introBxFanBoxClassName = 'mx-auto aspect-intro-bx-fan w-full xl:w-2/3'
// 카드 5장 묶음 — 아래쪽 64% 부터 흐려진다.
export const introBxFanDeckClassName = 'absolute inset-0 mask-b-from-64% mask-b-to-97% max-md:mask-none'
// 카드 한 장(300 × 470, 무대 470 · 92) — 카드 아래 바깥(50% 120%)을 축으로 --intro-bx-fan-rotate 만큼 기운다.
export const introBxFanCardClassName =
    'intro-noise shadow-device absolute top-23 left-117.5 h-117.5 w-75 origin-intro-bx-fan overflow-hidden rounded-panel bg-linear-160'
// 카드 바탕 — 앞(옅은 회청색) → 뒤(진한 청보라) 5단계. 카드마다 노이즈(globals.css intro-noise).
export const INTRO_BX_FAN_SURFACE_CLASS = [
    'from-intro-bx-fan-1-from to-intro-bx-fan-1-to',
    'from-intro-bx-fan-2-from to-intro-bx-fan-2-to',
    'from-intro-bx-fan-3-from to-intro-bx-fan-3-to',
    'from-intro-bx-fan-4-from to-intro-bx-fan-4-to',
    'from-intro-bx-fan-5-from to-intro-bx-fan-5-to',
] as const
export const introBxFanInnerClassName = 'absolute top-10 left-8.5 w-58'
export const introBxFanLabelClassName = 'typo-title-l-bold text-intro-bx-fan-label'
export const introBxFanLabelInkClassName = 'typo-title-l-bold text-intro-bx-fan-label-ink'
export const introBxFanLabelLightClassName = 'typo-title-l-bold text-white/70'
// 기업 정보 카드의 글줄(막대 5개).
export const introBxFanLinesClassName = 'mt-4.5 grid gap-3'
export const introBxFanLineClassName = 'bg-foreground/10 block h-2.5 rounded-full'
// 기술분야 비교 카드의 막대(우리 기업 · 비교 기업 3쌍).
export const introBxFanBarsClassName = 'mt-5.5 flex h-30 items-end gap-4'
export const introBxFanBarPairClassName = 'flex items-end gap-1'
export const introBxFanBarClassName = 'bg-intro-bx-fan-bar block w-4.5 origin-bottom rounded-t-xs'
export const introBxFanBarSubClassName = 'bg-intro-bx-fan-bar/30 block w-4.5 origin-bottom rounded-t-xs'
// 기술혁신정보 카드의 칸 6개.
export const introBxFanTilesClassName = 'mt-5 grid grid-cols-3 gap-2'
export const introBxFanTileClassName = 'block h-11.5 rounded-sm bg-white/20 data-on:bg-white/70'
// 신용등급 카드.
export const introBxFanGradeClassName = 'typo-display-m-bold mt-1.5 text-white'
export const introBxFanGaugeClassName = 'mt-5.5 h-auto w-37.5'
// AI 분석 보고서 카드.
export const introBxFanPillClassName = 'typo-body-xl-bold inline-block rounded-full bg-white/15 px-3 py-1 text-white/80'
export const introBxFanTitleClassName = 'typo-h2-bold mt-4 text-white'
export const introBxFanCorpClassName = 'typo-title-m-regular mt-2 text-white/50'
export const introBxFanTrendClassName = 'absolute top-58 left-8.5 h-22.5 w-58'
export const introBxFanIndexClassName = 'absolute top-88 left-8.5'
export const introBxFanIndexLabelClassName = 'typo-body-xl-bold text-white/50'
export const introBxFanIndexValueClassName = 'typo-display-m-bold block text-white'
export const introBxFanIndexUnitClassName = 'typo-title-l-medium text-white/60'
// 카드 묶음 아래 흐림 띠(높이 230) — 휴대폰은 흐림 · 마스크 대신 바탕색 그러데이션.
export const introBxFanBlurClassName =
    'pointer-events-none absolute inset-x-0 bottom-0 h-57.5 backdrop-blur-md mask-t-from-25% mask-t-to-100% max-md:mask-none max-md:bg-linear-to-t max-md:from-page max-md:from-10% max-md:to-transparent max-md:backdrop-blur-none'
// 보고서 구성 칩 4개 — 자리(무대 좌표)는 INTRO_BX_FAN_CHIP_POSITION_CLASS(150 · 372 / 736 · 330 / 690 · 450 / 110 · 470).
export const introBxFanChipSlotClassName = 'absolute'
export const INTRO_BX_FAN_CHIP_POSITION_CLASS = [
    'top-93 left-37.5',
    'top-82.5 left-184',
    'top-112.5 left-172.5',
    'top-117.5 left-27.5',
] as const
export const introBxChipClassName =
    'typo-h4-medium text-foreground-subtle bg-intro-panel-raised/90 shadow-device flex items-center gap-3 rounded-full py-3 pr-6.5 pl-3 backdrop-blur-md max-md:backdrop-blur-none'
// 아이콘 원 — 칩이 반투명(90%)이라 뒤 배경(흰 판 · 파란 부채꼴)에 따라 칩 색이 바뀐다. 불투명 tile 색이면 파란 위에서 원이 사라지므로
// 칩 색 위에 글자색 5% 를 덧대 어디서나 같은 정도로 보이게 한다.
export const introBxChipIconClassName =
    'bg-foreground/5 text-secondary-foreground grid size-11 place-items-center rounded-full [&_svg]:size-icon-lg'
// 'K-BIGx 보고서 · 분석 완료' 큰 표(420 × 120, 무대 106 · 207).
export const introBxSummaryClassName =
    'intro-noise bg-intro-panel-raised/85 shadow-device absolute top-52 left-26.5 flex h-30 w-105 items-center gap-5 rounded-full pr-10 pl-7.5 backdrop-blur-md max-md:backdrop-blur-none'
export const introBxSummaryIconClassName =
    'from-intro-bx-badge-from to-intro-bx-badge-to text-intro-bx-badge-foreground grid size-14 flex-none place-items-center rounded-full bg-linear-160 [&_svg]:size-7'
export const introBxSummaryTitleClassName = 'typo-display-s-bold text-foreground block'
export const introBxSummaryTextClassName = 'typo-title-xl-bold text-secondary-foreground flex h-8.5 items-center'

// ── 02 확인할 수 있는 정보 — 공용 IntroSplit(왼쪽 고정 머리 | 오른쪽 항목) · 항목 글자는 theme/intro-layout 의 introInfo* ──
// 흰 보고서 판 — 595 × 396 비율, 판 안 글자 · 간격은 styles/intro-k-bigx-report.css 의 .intro-bx-* (판 폭 비례 em).
export const introBxInfoArtClassName =
    'intro-bx-art intro-noise bg-intro-panel-raised shadow-device relative mt-6 aspect-intro-art w-full overflow-hidden rounded-panel xl:mt-10 xl:rounded-4xl'

// ── 03 검색하면 바로, 보고서는 PDF로 — 왼쪽 머리 | 오른쪽 카드 2장(엇갈림) ──
export const introBxFlowClassName = 'grid items-start gap-x-16 gap-y-8 xl:grid-cols-intro-5-7'
export const introBxFlowHeadClassName = 'grid justify-items-start gap-4'
export const introBxFlowCardsClassName = 'grid items-start gap-10 md:grid-cols-2 md:gap-6 xl:gap-10'
// 두 번째 카드는 아래로 내려 엇갈리게(md 이상). 한 줄로 쌓일 때도 제목과 같은 폭을 채운다(가운데로 좁혀 두지 않는다).
export const introBxStepClassName = 'w-full'
export const introBxStepDownClassName = 'md:mt-30 xl:mt-50'
// 그림 칸 — 무대(857 × 1024) 비율, 회색 판(intro-panel) + 위쪽 흰 번짐(intro-panel-glow) + 노이즈.
// sm ~ md(한 줄로 쌓이는 넓은 화면)는 세로로 너무 길어지지 않게 4 : 3 으로 눕히고, 무대는 가운데 · 좌우는 판 색으로 채운다.
export const introBxStepArtClassName =
    'intro-noise bg-intro-panel intro-panel-glow aspect-intro-bx-card sm:aspect-4/3 md:aspect-intro-bx-card w-full rounded-panel xl:rounded-4xl'
export const introBxStepCaptionClassName = 'typo-title-l-bold text-foreground mt-6 break-keep text-pretty xl:mt-8'
// 카드 1 — 흰 박스 없이 회색 판에 바로 그린다(705 × 784 자리, 무대 76 · 120).
export const introBxSearchCardClassName = 'absolute top-30 left-19 h-196 w-176.25'
export const introBxSearchBarClassName =
    'bg-muted absolute top-12 left-11 flex h-26 w-154.25 items-center gap-4.5 rounded-panel px-7.5'
export const introBxSearchIconClassName = 'size-icon-2xl text-foreground-subtle'
export const introBxSearchQueryClassName = 'typo-display-s-medium text-foreground'
export const introBxCaretClassName = 'bg-primary ms-1 inline-block h-9 w-0.75 rounded-2xs align-middle'
export const introBxSearchBodyClassName = 'absolute top-49 left-11 h-100 w-154.25'
// 오른쪽 체크(44)는 왼쪽 타일(68)보다 작아 같은 여백이면 끝에 붙어 보이므로, 끝 여백은 검색창 안쪽 여백(30)과 맞춘다.
export const introBxSearchRowClassName =
    'mb-3.5 flex h-26 items-center gap-5 rounded-panel ps-5 pe-7.5 data-picked:h-28 data-picked:bg-primary/10'
export const introBxSearchRowTextClassName = 'typo-h2-bold text-foreground flex-1'
export const introBxSearchTileClassName =
    'bg-muted text-label-foreground grid size-17 place-items-center rounded-xl [&_svg]:size-icon-xl'
export const introBxCheckClassName =
    'bg-primary text-primary-foreground grid size-11 place-items-center rounded-full [&_svg]:size-6.5'
export const introBxMakePaneClassName = 'flex flex-col items-center'
export const introBxRingClassName = 'relative grid size-62.5 place-items-center'
export const introBxRingSvgClassName =
    'absolute inset-0 size-full -rotate-90 motion-safe:transition motion-safe:duration-500 motion-safe:ease-roll'
export const introBxRingSvgDoneClassName = 'scale-75 opacity-0'
export const introBxRingPercentClassName = 'typo-intro-bx-figure-number-bold text-foreground'
// 완성 표시 — 100% 가 되면 고리(게이지)는 작아지며 사라지고(introBxRingSvgDoneClassName), 그 자리에 primary 원이
// 가운데서 떠오르며(intro-bx-pop) 흰 체크가 그어진다. 회색 카드 바닥 위에서도 또렷한 진한 면 + 흰 체크.
export const introBxRingDoneClassName =
    'intro-bx-pop bg-primary text-primary-foreground grid size-32 place-items-center rounded-full shadow-1 [&_svg]:size-16'
export const introBxMakeMessageClassName = 'typo-h1-bold text-foreground mt-7'
export const introBxSearchButtonClassName =
    'typo-h1-bold bg-primary text-primary-foreground absolute top-160 left-11 grid h-24 w-154.25 place-items-center rounded-panel transition-opacity duration-300 data-busy:opacity-55'

// 카드 2 — 진단브리핑(어두운 문서, 600 × 820 · 무대 140 · 380) + 받기 막대(657 × 170 · 무대 100 · 150).
export const introBxDocClassName =
    'from-intro-visual-dark-glow via-intro-visual-dark to-intro-visual-dark-glow text-intro-visual-dark-foreground shadow-device absolute top-95 left-35 h-205 w-150 -rotate-4 rounded-3xl bg-linear-120'
export const introBxDocLabelClassName = 'typo-h4-medium absolute top-14 left-14 text-white/50'
export const introBxDocCorpClassName = 'typo-display-m-bold absolute top-23 left-14 text-white'
export const introBxDocGaugeClassName = 'absolute top-60 left-30 flex w-90 flex-col items-center'
export const introBxDocGaugeSvgClassName = 'h-auto w-80'
export const introBxDocScoreClassName = 'typo-intro-bx-figure-number-bold -mt-18.5 text-white'
export const introBxDocCaptionClassName = 'typo-title-xl-medium mt-4 text-white/50'
export const introBxBarClassName =
    'bg-intro-panel-raised/90 shadow-device absolute top-37.5 left-25 h-42.5 w-164.25 rounded-3xl backdrop-blur-md max-md:backdrop-blur-none'
export const introBxBarBadgeClassName =
    'typo-h3-bold bg-primary-subtle text-primary-strong absolute top-9.25 left-9 grid size-24 place-items-center rounded-2xl'
export const introBxBarTextClassName = 'typo-display-m-bold text-label-foreground absolute top-13.5 left-40'
export const introBxBarGoClassName =
    'bg-primary text-primary-foreground absolute top-9.25 right-9.25 grid size-24 place-items-center rounded-full [&_svg]:size-11'
// 받는 중 테두리 원(96 원 바깥 10).
export const introBxBarSpinClassName = 'absolute -inset-2.5 size-29 -rotate-90 opacity-0 data-on:opacity-100'

// ── 이용 안내 속 ──
export const introBxGuideNoteClassName = 'typo-body-l-regular text-foreground-subtle'
// 안내 속 링크(가격정책) — primary 글자 · 세미볼드 · 밑줄(글자와 3 띄움). 글자 크기는 문단을 따른다.
export const introBxGuideLinkClassName =
    'text-primary font-semibold underline-offset-3 outline-ring focus-visible:outline-ring rounded-2xs underline focus-visible:outline-2 focus-visible:outline-offset-2'
