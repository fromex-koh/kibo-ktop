// 서비스 소개 > 기술평가(기업 · 기관 공용) 화면 고유 스타일 — custom/intro-technology-evaluation(.tsx · -visuals.tsx)가 쓴다.
// 공용 배치(히어로 · 구획 · 행 · 카드)는 theme/intro-layout.variants 이고, 여기는 이 화면의 예시 그림 · 신청 절차 · 보고서 기기 · 기업 · 기관 카드만 둔다.
// 색은 모두 시맨틱 토큰이다 — 그림 속 아이콘 원 · 두 갈래 선도 intro-te-icon-* · intro-te-strand-* 를 쓴다.
// 유틸리티로 적기 어려운 규칙(판 번짐 · 노이즈 · 슬라이드 위치 · 기기 그림)은 styles/intro-technology-evaluation.css 의 intro-te-* 클래스다.
//
// 움직임 상태는 그림 뿌리의 data-phase 로 나뉜다(-visuals 의 useFigurePhase).
//   final = 동작 줄이기 · 스크립트 전(최종 모습) / armed = 재생 준비(처음 모습, 전환 없음) / play = 화면에 들어와 재생 중
// 임의값([…]) · 원시 색은 쓰지 않는다 — 계산값 · 비율 · 격자 · 면은 globals.css 의 이름 있는 토큰 · 유틸리티(§ 2 · § 4)를 쓴다.
import {
    introBodyTextClassName,
    introHeadingTextClassName,
    introLeadTextClassName,
    introSubheadingTextClassName,
} from '@/components/theme/intro-layout.variants'

// ── 예시 그림 판 — 회색 판(intro-panel) + 위쪽 흰 번짐(intro-panel-glow) + 노이즈(intro-noise). 판 안에 흰 카드를 두지 않는다 ──
// VisualCard 의 기본 면 · 모서리 · 여백을 바꾼다. 01 행 = 태블릿은 열 폭을 다 채우고 16 : 9, PC 는 393 : 291 비율. 02 = 그림만큼 높이(여백은 그림이 가진다).
// 모바일은 비율을 두지 않는다 — 폭 343 에서 비율 높이(254)가 체크리스트(약 300)보다 낮아 마지막 항목이 잘린다. 대신 최소 높이 240.
// 모서리는 판마다 — 01 = rounded-intro-te-model(28 ~ 48), 02 · 03 = rounded-intro-te-panel(28 ~ 52). VisualCard 기본 모서리(2xl · md panel · xl 3xl)를 단계마다 바꾼다.
export const introTePanelCardClassName = 'intro-noise bg-intro-panel intro-panel-glow'
const INTRO_TE_MODEL_RADIUS = 'rounded-intro-te-model md:rounded-intro-te-model xl:rounded-intro-te-model'
const INTRO_TE_PANEL_RADIUS = 'rounded-intro-te-panel md:rounded-intro-te-panel xl:rounded-intro-te-panel'
export const introTeModelCardClassName = `min-h-60 w-full p-5 md:aspect-video md:min-h-0 md:p-8 xl:aspect-intro-te-model ${INTRO_TE_MODEL_RADIUS}`
export const introTeSplitCardClassName = `block min-h-0 p-6 md:min-h-0 md:px-9 md:py-9 xl:min-h-0 xl:px-13 xl:py-12 ${INTRO_TE_PANEL_RADIUS}`
export const introTePanelTitleClassName = 'typo-intro-te-panel-title-bold text-foreground'

// ── KTRS-FM 체크리스트 ──
// 체크리스트 폭 — 모바일 · PC 330, 태블릿은 넓어진 판(열 폭 전체) 가운데에 480 으로 두고 글자를 키운다(typo-intro-te-*, 태블릿만 커짐).
export const introTeCheckClassName = 'mx-auto w-full max-w-82.5 md:max-w-120 xl:max-w-82.5'
export const introTeCheckListClassName = 'mt-2.5 grid'
// [번호 | 아이콘 원 | 항목 · 값 | 체크 원]
export const introTeCheckItemClassName =
    'border-subtle-3 grid grid-cols-intro-te-check items-center gap-2 border-t py-3 first:border-t-0 md:grid-cols-intro-te-check-wide md:gap-2.5'
export const introTeCheckNumberClassName = 'typo-body-l-bold text-primary-strong text-center'
export const introTeCheckIconClassName =
    'text-intro-te-icon-foreground grid size-7.5 place-items-center rounded-full md:size-8.5 [&_svg]:size-4 md:[&_svg]:size-4.5'
// 아이콘 원 색 — 항목을 나누는 구분용 색(뜻을 전하지 않는다). 시맨틱 intro-te-icon-*(다크에서 카드 면과 구분되게 한 단계 조정).
export const INTRO_TE_CHECK_TONE_CLASS = {
    blue: 'bg-intro-te-icon-blue',
    navy: 'bg-intro-te-icon-navy',
    green: 'bg-intro-te-icon-green',
} as const
export const introTeCheckLabelClassName = 'typo-intro-te-check-label-bold text-label-foreground'
export const introTeCheckValueClassName = 'typo-intro-te-check-value-bold text-primary-strong mt-0.5 block'
export const introTeCheckPendingClassName = 'typo-intro-te-check-value-bold text-foreground-subtle mt-0.5 block'
// 체크 원 — 선택 전은 옅은 회색 + 흐린 체크, 선택되면 파랑. 선택되는 순간 커지며 나타난다(재생 중에만).
export const introTeCheckMarkClassName =
    'bg-primary text-primary-foreground grid size-5.5 place-items-center rounded-full transition-colors duration-350 [&_svg]:size-3 data-pending:bg-subtle-2 data-pending:[&_svg]:opacity-55'
export const introTeCheckPopClassName =
    'motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-450 motion-safe:ease-roll'

// ── 01 Tech-Index 점수 판 — 라벨 → 큰 점수(끝에 입력 막대) → 구간 알약 5개 ──
// PC = 왼쪽 정렬 · 알약은 판 아래. 모바일 · 태블릿 = 판이 열 폭을 다 채워 넓으므로 세 줄을 판 가운데에 모으고,
// 태블릿은 넓어진 판에 맞춰 라벨 · 점수 · 알약을 키운다(글자는 태블릿만 커지는 typo-intro-te-* 토큰).
export const introTeScoreCardClassName =
    'flex size-full flex-col items-center justify-center text-center xl:items-stretch xl:justify-start xl:px-1 xl:pt-1.5 xl:pb-0.5 xl:text-left'
export const introTeScoreCardLabelClassName = 'typo-intro-te-panel-title-bold text-foreground-subtle'
export const introTeScoreCardValueClassName =
    'typo-intro-te-score-value-bold text-foreground mt-2 flex items-center md:mt-3 xl:mt-2'
export const introTeScoreCardNumberClassName = 'tabular-nums'
// 입력 막대 — 1초에 한 번 깜빡인다(intro-te-caret). 높이는 점수 글자 크기를 따라 바뀐다.
export const introTeScoreCaretClassName =
    'intro-te-caret bg-primary ml-0.75 h-6.5 w-0.5 md:ml-1 md:h-10 xl:ml-0.75 xl:h-6.5'
export const introTeScoreGradesClassName =
    'mt-6 flex flex-wrap justify-center gap-1.5 md:mt-9 md:gap-2 xl:mt-auto xl:justify-start xl:gap-1.5'
// 알약 — 지금 점수의 구간만 파란 면 · 흰 글자. 태블릿은 한 단계 크게.
export const introTeScoreGradeClassName =
    'typo-intro-te-score-grade-semibold text-foreground-subtle bg-segmented-matte-track grid h-9 min-w-13 place-items-center rounded-full px-3 transition-colors duration-300 data-on:bg-primary data-on:text-primary-foreground md:h-11 md:min-w-16 md:px-4 xl:h-9 xl:min-w-13 xl:px-3'

// ── 01 투자모형 — 그림 대신 아이콘 3줄 ──
export const introTeInvRowsClassName = 'grid gap-5 self-center md:gap-6 xl:gap-8'
export const introTeInvRowClassName = 'grid grid-cols-intro-te-icon-row items-start gap-4'
export const introTeInvRowIconClassName = 'text-foreground grid h-7 w-6 place-items-center [&_svg]:size-5.5'
export const introTeInvRowTitleClassName = 'typo-title-m-bold text-foreground block xl:typo-title-l-bold'
export const introTeInvRowTextClassName = `${introLeadTextClassName} mt-1 block`

// ── 03 점 분포 ──
// 지수 분포 — 모바일 · PC = [라벨 · 점수 / 점 분포] 세로. 태블릿만 넓은 판이라 [라벨 · 점수(왼쪽 위) | 점 분포] 가로로 나눈다.
export const introTeScoreClassName =
    'w-full md:grid md:grid-cols-intro-te-figure-side md:items-start md:gap-x-10 xl:block'
export const introTeScoreTitleClassName = 'typo-intro-score-label-semibold text-foreground-subtle'
export const introTeScoreValueClassName = 'typo-title-m-bold text-foreground mt-0.5'
export const introTeScoreNumberClassName = 'typo-intro-score-number-extrabold text-foreground me-0.5 tabular-nums'
export const introTeDistributionClassName =
    'mt-1.5 block h-auto w-full overflow-visible md:mt-0 md:self-center xl:mt-1.5'
// 점 — 위에서 26 내려앉는다(점마다 22ms 씩 늦게). 강조 칸은 옅은 파랑.
export const introTeDotClassName =
    'fill-intro-te-chart-idle transform-fill ease-roll transition duration-550 data-on:fill-blue-300 group-data-[phase=armed]/te:-translate-y-6.5 group-data-[phase=armed]/te:opacity-0 group-data-[phase=armed]/te:transition-none'
// '우리 기업' 점 · 번지는 원 · 글자 — 점이 다 쌓인 뒤(1.05초) 작게 → 제자리 크기로.
export const introTeMeClassName =
    'transform-fill origin-center ease-roll transition delay-1050 duration-500 group-data-[phase=armed]/te:scale-30 group-data-[phase=armed]/te:opacity-0 group-data-[phase=armed]/te:transition-none'
export const introTeMeDotClassName = 'fill-primary'
export const introTeMeHaloClassName = 'fill-primary opacity-20'
// 재생 중에만 1.5초 뒤부터 번지는 원이 반복된다.
export const introTeMeHaloPulseClassName = 'motion-safe:group-data-[phase=play]/te:animate-ping'
export const introTeMeLabelClassName = 'fill-primary'
export const introTeAxisClassName = 'stroke-intro-te-chart-idle'
export const introTeAxisLabelClassName = 'fill-foreground-subtle data-on:fill-label-foreground'

// ── 03 4대 부문 ──
// 4대 부문 — 모든 폭에서 [점수 목록 | 원] 한 묶음을 판 가운데에 둔다(목록은 내용 폭, 원은 모바일 최대 200 · 태블릿부터 260, 좁으면 줄어든다).
// 목록 줄은 subgrid 로 부문 이름 칸을 맞춘다 — 모바일은 가장 긴 이름 폭, 태블릿부터 72.
export const introTePartsClassName = 'flex w-full items-center justify-center gap-6 md:gap-16 xl:gap-12'
export const introTePartsListClassName =
    'grid shrink-0 grid-cols-intro-te-figure-side gap-x-3 gap-y-3 md:grid-cols-intro-te-ring md:gap-x-2.5 md:gap-y-4 xl:gap-y-5'
export const introTePartsRowClassName = 'group/part col-span-2 grid grid-cols-subgrid items-baseline'
export const introTePartsTermClassName =
    'typo-intro-part-term-semibold text-foreground-subtle transition-colors duration-300 group-data-on/part:text-foreground'
export const introTePartsValueClassName =
    'typo-intro-part-value-bold text-foreground-subtle tabular-nums transition-colors duration-300 group-data-on/part:text-primary'
export const introTeRingsClassName = 'block h-auto w-full max-w-50 min-w-0 md:max-w-65 xl:max-w-57'
// 원 바탕 — 카드(intro-panel)보다 한 단계 어두워야 보인다(gauge-track 은 카드보다 밝아 묻힌다).
export const introTeRingTrackClassName = 'stroke-muted fill-none'
// 원 — 바깥부터 0.12초씩 늦게 차오른다(dasharray 는 스크립트가 넣는다).
export const introTeRingClassName =
    'stroke-intro-te-chart-idle fill-none ease-roll transition-all duration-1200 data-on:stroke-primary group-data-[phase=armed]/te:transition-none'

// ── 02 신속표준모형 평가 항목수 — [모델 · 대상 | 막대 · 개수], 모바일은 두 줄 ──
// 막대 길이(width)와 줄마다 늦게 시작(transition-delay)은 스크립트가 넣는다. 재생 준비(armed)에는 폭 0 에서 기다린다.
export const introTeCountRowsClassName = 'mt-4.5 grid gap-3.5 md:mt-6 md:gap-5 xl:mt-7'
export const introTeCountRowClassName = 'group/count grid gap-1.5 md:grid-cols-intro-te-count md:items-center md:gap-4'
export const introTeCountNameClassName =
    'typo-intro-te-count-name-bold text-label-foreground block group-data-on/count:text-primary'
export const introTeCountTargetClassName =
    'typo-caption-regular text-foreground-subtle mt-0.5 block break-keep group-data-on/count:text-label-foreground'
export const introTeCountBarRowClassName = 'grid grid-cols-intro-te-count-bar items-center gap-2.5'
export const introTeCountBarClassName =
    'bg-intro-te-chart-idle block h-7.5 origin-left justify-self-start rounded-sm ease-roll transition-transform duration-1000 group-data-on/count:bg-primary group-data-[phase=armed]/te:scale-x-0 group-data-[phase=armed]/te:transition-none md:h-8.5 xl:h-9.5'
export const introTeCountValueClassName =
    'typo-intro-te-count-name-bold text-label-foreground whitespace-nowrap tabular-nums group-data-on/count:text-primary'

// ── 02 신속표준모형 예상 평가 시간 — [30분 원] → [5분 원(강조 · 더 큼)] ──
// 원은 svg 두 겹(바탕 · 채움), 숫자는 같은 칸에 겹쳐 가운데 둔다. 채우는 양(dasharray)은 스크립트가 넣는다.
export const introTeTimeDialsClassName =
    'mt-4.5 flex items-center justify-center gap-4 md:mt-6 md:gap-8 xl:mt-7 xl:gap-10'
export const introTeTimeDialClassName = 'group/dial grid justify-items-center gap-2.5'
export const introTeTimeFaceClassName =
    'grid size-26 place-items-center *:col-start-1 *:row-start-1 group-data-on/dial:size-31 xl:size-33 xl:group-data-on/dial:size-40 [&_svg]:size-full'
// 바탕 — 카드(intro-panel)보다 한 단계 어두운 muted(4대 부문 원 바탕과 같다).
export const introTeTimeTrackClassName = 'stroke-muted fill-none'
export const introTeTimeFillClassName = 'stroke-intro-te-chart-idle fill-none group-data-on/dial:stroke-primary'
export const introTeTimeValueClassName =
    'typo-intro-te-time-value-bold text-label-foreground group-data-on/dial:text-primary'
export const introTeTimeValueOnClassName = 'typo-intro-te-time-value-on-bold text-primary'
export const introTeTimeLabelClassName =
    'typo-intro-te-time-label-semibold text-foreground-subtle group-data-on/dial:text-primary'
export const introTeTimeArrowClassName = 'text-foreground-subtle size-7 shrink-0'
// 5분 원이 다 차면 한 번 톡 커진다(재생 중에만).
export const introTeTimePopClassName = 'motion-safe:animate-in motion-safe:zoom-in-90 motion-safe:duration-500'

// ── 04 투자용 평가등급 ──
// 그림 판 ↔ 특징 묶음 사이 — 모바일 48 · 태블릿 48 · PC 가로 80. 특징끼리 사이(모바일 40 · 태블릿 24 ~ 32)보다 넓게 두어 묶음을 나눈다.
export const introTeInvestmentClassName =
    'mt-intro-rows-top grid items-start gap-12 xl:grid-cols-intro-te-invest xl:gap-x-20'
// 그림 판 — PC 는 548 : 661 비율, 모바일은 열 폭 전체(정사각형에 가깝다).
// 태블릿은 판을 열 폭 전체 · 16 : 9 로 넓히고 그림은 판 높이에 맞춰 가운데(svg 기본 비율 맞춤 = xMidYMid meet).
export const introTeStrandsCardClassName = `w-full p-5 md:aspect-video md:p-6 lg:p-8 xl:aspect-intro-te-strands xl:p-9 ${INTRO_TE_PANEL_RADIUS}`
export const introTeStrandsFigureClassName = 'group/te w-full md:size-full md:min-h-0 xl:h-auto'
export const introTeStrandsClassName = 'block h-auto w-full overflow-visible md:h-full xl:h-auto'
// 두 갈래 선 색 — 시맨틱 intro-te-strand-*(성장 = 라이트 mint.700 · 다크 turquoise, 밸류업 = iris). 카드 면 위 3:1 이상.
export const introTeStrandGrowthClassName = 'stroke-intro-te-strand-growth fill-none'
export const introTeStrandValueUpClassName = 'stroke-intro-te-strand-value fill-none'
export const introTeStrandEndClassName = 'fill-foreground'
export const introTeStrandLabelClassName = 'fill-label-foreground'
export const introTeStrandTitleClassName = 'fill-foreground'
export const introTeStrandSubClassName = 'fill-foreground-subtle'
export const introTeStrandSubStrongClassName = 'fill-label-foreground'
// 재생 준비(armed)에서는 라벨 · 선 · 끝점을 숨긴다 — 재생 중 투명도는 스크립트가 매 프레임 넣는다.
export const introTeStrandHiddenClassName = 'group-data-[phase=armed]/te:opacity-0'
// 특징 3개 — 모바일 한 줄씩(아이콘 · 글 가운데 정렬, 사이 40), 태블릿은 그림 판 아래 3칸으로 나란히(사이 24 · 32), PC 는 그림 오른쪽에 한 줄씩(사이 36 ~ 72).
// 특징 안 — 아이콘 → 제목 20, 제목 → 설명 10(introItemDescriptionClassName).
export const introTeFeaturesClassName =
    'grid gap-10 self-center text-center break-keep md:grid-cols-3 md:text-left md:gap-6 lg:gap-8 xl:grid-cols-1 xl:gap-intro-te-features'
export const introTeFeatureIconClassName =
    'bg-segmented-matte-track text-label-foreground mx-auto grid size-13 place-items-center rounded-md md:mx-0 [&_svg]:size-5.5'
export const introTeFeatureTitleClassName = `${introSubheadingTextClassName} mt-5`

// ── 기술평가 신청부터 결과 확인까지 — 왼쪽 단계 목록 + 오른쪽 화면 슬라이드 ──
// xl 이상 = [제목 / 단계 목록 | 화면] — 화면 높이는 목록 높이에 맞춘다(contain-size 로 화면이 줄 높이를 밀어 올리지 않게).
// 그 아래 = 제목 → 화면 → 단계 목록(DOM 순서 그대로).
// 제목 · 화면 · 목록 사이는 intro-demo-gap(24 ~ 44, 화면 폭 비례) — 화면 판 위아래 여백(24 · 32)이 더해진다.
// PC 제목 아래(목록 위)는 평가모형 행 목록과 같은 mt-intro-rows-top(48).
export const introTeProcessClassName = 'grid gap-intro-demo-gap xl:grid-cols-intro-4-7 xl:gap-y-0'
// 나타나기 — 감싼 ScrollReveal(hasRise=false)이 시점만 알리고, 제목(h2)은 그 자리에서 채워지기만 하며 화면 · 단계 목록만 떠오른다.
export const introTeProcessRevealClassName =
    'motion-safe:[&>:not(h2)]:ease-roll motion-safe:[&>:not(h2)]:transition-[opacity,translate] motion-safe:[&>:not(h2)]:duration-900 motion-safe:group-data-[revealed=false]/reveal:[&>:not(h2)]:translate-y-12 motion-safe:group-data-[revealed=false]/reveal:[&>:not(h2)]:opacity-0'
// 제목은 공용 구획 제목(introSectionTitleClassName)에 자리만 더한다 — PC 는 한 줄로 오른쪽 빈 곳(화면 위)까지 이어진다.
export const introTeProcessTitleClassName = 'xl:col-start-1 xl:row-start-1 xl:mb-intro-rows-top xl:whitespace-nowrap'
export const introTeProcessStepsClassName = 'border-subtle-3 border-b xl:col-start-1 xl:row-start-2'
export const introTeProcessStepClassName = 'border-subtle-3 border-t'
// 단계 글자 — 접힘 foreground-subtle → 올림 · 키보드 초점 foreground + 번호 강조 → 펼침 foreground.
// 접힌 단계도 누를 수 있는 버튼이라 본문 대비 4.5:1 이상인 색을 쓴다(platform-scroll-ghost 는 라이트 3:1 로 미달) [5.3.3].
export const introTeProcessButtonClassName =
    'group/step text-foreground-subtle hover:text-foreground focus-visible:text-foreground outline-ring focus-visible:outline-ring flex w-full items-baseline gap-4 rounded-sm pt-5 pb-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 aria-expanded:text-foreground md:pt-5.5 md:pb-4 motion-reduce:transition-none'
export const introTeProcessNumberClassName =
    'typo-body-m-bold w-9 shrink-0 transition-colors duration-200 group-hover/step:text-primary-strong group-focus-visible/step:text-primary-strong group-aria-expanded/step:text-primary-strong motion-reduce:transition-none'
export const introTeProcessStepTitleClassName = 'typo-title-m-bold'
// 펼침 — 0fr ↔ 1fr 로 높이가 부드럽게 바뀐다.
export const introTeProcessBodyClassName =
    'grid grid-rows-collapse transition-[grid-template-rows] duration-550 ease-roll data-on:grid-rows-expand motion-reduce:transition-none'
export const introTeProcessBodyInnerClassName = 'min-h-0 overflow-hidden'
// 펼친 단계 — 번호 칸(36) + 간격(16)만큼 들여 제목과 같은 시작선에 둔다.
export const introTeProcessTextClassName = `${introBodyTextClassName} ps-13 pb-4 md:pb-5`
export const introTeProcessChipsClassName = 'mt-0 ps-13 pb-5 md:pb-6'
// 화면 판 — 슬라이드 위치 · 끌기는 intro-te-shots · intro-te-shot(styles). 위아래 여백 = 작아진 옆 화면 · 그림자 자리(모바일 12 · 20).
export const introTeShotsClassName =
    'intro-te-shots grid pt-3 pb-5 md:pt-6 md:pb-8 xl:col-start-2 xl:row-start-2 xl:-my-6 xl:grid-rows-1 xl:self-stretch xl:py-6 xl:contain-size'
// 화면 캡처 — 폭 모바일 78% · 태블릿 74% · PC 높이 맞춤(최대 70%), 모서리 22 ~ 36(화면 폭 비례).
// 경계는 그림자 대신 안쪽 1px outline — ring(inset box-shadow)은 캡처 이미지에 가려 보이지 않는다.
export const introTeShotClassName =
    'intro-te-shot intro-noise intro-te-noise-soft bg-card outline-subtle-3 relative w-39/50 overflow-hidden rounded-intro-shot outline -outline-offset-1 md:w-37/50 xl:h-full xl:w-auto xl:max-w-7/10 [&_img]:size-full [&_img]:object-cover [&_img]:object-top'

// ── 평가가 끝나면 보고서로 바로 확인합니다 — 가운데 머리 + 모형 탭 + 노트북 · 휴대폰 ──
export const introTeReportHeadClassName = 'grid justify-items-center gap-1 text-center'
export const introTeReportTitleClassName = 'mb-3'
export const introTeReportTextClassName = `${introLeadTextClassName} max-w-225`
// 머리 아래 간격은 평가모형 행 목록과 같은 mt-intro-rows-top(28 ~ 48).
export const introTeDevicesClassName = 'mt-intro-rows-top grid justify-items-center gap-7 lg:gap-9 xl:gap-12'
// 모형 탭 · 기업 · 기관 탭 — 매트 트랙(머리글 기업 | 기관 전환과 같은 색) 위 알약.
export const introTeTabsClassName = 'bg-segmented-matte-track relative isolate inline-flex rounded-full p-1'
export const introTeTabClassName =
    'typo-button-m-semibold text-segmented-matte-foreground hover:text-segmented-matte-active-foreground focus-visible:outline-ring h-10 rounded-full px-3.25 transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 aria-selected:bg-segmented-matte-thumb aria-selected:text-segmented-matte-active-foreground aria-selected:shadow-1 md:px-4.5 motion-reduce:transition-none'
// 평가결과 조회 카드 묶음 — 모형이 바뀔 때 아래에서 떠오른다.
export const introTeListSetClassName =
    'intro-te-ls-set motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1.5 motion-safe:duration-450'

// ── 기업과 기관이 K-TechON에서 할 수 있는 일 — 탭 + 어두운 사진 카드 ──
export const introTeUsageClassName = 'flex flex-col items-center'
export const introTeUsageTitleClassName = `${introHeadingTextClassName} text-center`
export const introTeUsageTabsClassName = 'mt-intro-rows-top grid grid-cols-2'
// 미끄러지는 선택 표시 — 고른 칸(0 · 1)만큼 옮긴다.
export const introTeUsageThumbClassName =
    'bg-segmented-matte-thumb pointer-events-none absolute inset-y-1 right-1/2 left-1 rounded-full shadow-1 transition-transform duration-450 ease-roll data-on:translate-x-full motion-reduce:transition-none'
export const introTeUsageTabClassName =
    'typo-button-m-semibold text-segmented-matte-foreground focus-visible:outline-ring relative h-10 w-18 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 aria-selected:text-segmented-matte-active-foreground lg:w-21 motion-reduce:transition-none'
export const introTeUsageStageClassName = 'mt-8 w-full'
// 카드 — 사진 · 그늘 · 글 · 노이즈를 DOM 순서로 쌓는다(z-index 없음). lg 이상 = 사진 오른쪽 64%.
export const introTeUsageCardClassName =
    'intro-noise intro-noise-light bg-intro-visual-dark text-intro-visual-dark-foreground relative flex flex-col overflow-hidden rounded-3xl lg:min-h-132.5 lg:flex-row lg:rounded-4xl'
export const introTeUsagePhotoClassName =
    'relative h-intro-te-photo-band w-full shrink-0 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-16/25 [&_img]:size-full [&_img]:object-cover'
export const introTeUsageShadeClassName =
    'intro-te-usage-shade absolute inset-x-0 top-0 h-intro-te-photo-band lg:inset-y-0 lg:h-auto'
export const introTeUsageBodyClassName =
    'relative flex w-full flex-col justify-center break-keep px-6 pt-7 pb-8 lg:max-w-150 lg:py-12 lg:pr-0 lg:pl-15'
export const introTeUsageEyebrowClassName = 'typo-intro-te-usage-eyebrow-semibold text-white/65'
export const introTeUsageCardTitleClassName = 'typo-intro-te-usage-title-bold mt-3'
export const introTeUsageTextClassName = 'typo-intro-lead-regular mt-3 max-w-130 text-pretty text-white/80 lg:mt-5'
export const introTeUsageListClassName = 'mt-7 border-t border-white/20 lg:mt-9'
export const introTeUsageItemClassName = 'border-b border-white/20'
// 줄 — xl 이상 [제목 170 | 설명 | 화살표], 그 아래(lg 카드의 좁은 글 칸 포함) [제목 · 설명 | 화살표].
export const introTeUsageRowClassName =
    'grid grid-cols-intro-te-usage-compact items-baseline gap-x-3 gap-y-0.5 px-0.5 py-4 xl:grid-cols-intro-te-usage xl:gap-5 xl:px-1'
export const introTeUsageRowPlainClassName =
    'grid items-baseline gap-y-0.5 px-0.5 py-4 xl:grid-cols-intro-te-usage-plain xl:gap-5 xl:px-1'
export const introTeUsageLinkClassName =
    'group/usage focus-visible:outline-ring rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2'
export const introTeUsageItemTitleClassName = 'typo-intro-te-usage-item-title-bold'
export const introTeUsageItemTextClassName =
    'typo-intro-te-usage-item-text-regular text-white/75 transition-colors duration-200 group-hover/usage:text-white text-pretty max-xl:col-start-1'
export const introTeUsageArrowClassName =
    'size-5 self-center text-white/60 transition duration-300 ease-roll group-hover/usage:translate-x-1 group-hover/usage:text-white group-focus-visible/usage:translate-x-1 max-xl:col-start-2 max-xl:row-span-2 max-xl:row-start-1'
