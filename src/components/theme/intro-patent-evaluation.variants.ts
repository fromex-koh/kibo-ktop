// 특허평가 소개(기업 · 기관 공용) 고유 그림 스타일 — custom/intro-patent-evaluation(.tsx · -visuals.tsx)가 쓴다.
// 공용 배치(히어로 · 구획 · 2단 · 안내 · 다른 서비스)는 theme/intro-layout.variants, 여기에는 이 화면 그림만 둔다.
// 색은 시맨틱 토큰(띠 회색 = muted · 강조 띠 = --ds-blue-400 단계 변수[PB-20] · 강조 글자 = primary), 글자 크기는 typo-* 다.
//
// 움직임 규칙 — 그림 뿌리(group/pe-*)에 스크립트가 data-* 를 붙이고, 안쪽은 group-data-*: 변형으로 상태를 바꾼다.
//   · data-play=false 면 처음(숨긴) 모습, true 면 나타난 모습. 동작 줄이기면 처음부터 true 다.
//   · 전환은 motion-safe: 에서만 걸어 동작 줄이기면 바로 최종 모습이 된다[6.3.1].
// 임의값([…]) · 원시 색은 쓰지 않는다 — 계산값 · 비율 · 격자 · 면은 globals.css 의 이름 있는 토큰 · 유틸리티(§ 2 · § 4)와 styles/intro-patent-evaluation.css 의 화면 클래스를 쓴다.
// left-point-x · top-point-y · delay-intro-pe-* 는 원고 · 순번(--x · --y · --i)을 읽는다.
import {introNoteTextClassName} from '@/components/theme/intro-layout.variants'

// ── 01 평가등급 흐름 그림 ──
// 판 없이 흰 바탕 위 — 왼쪽 회색 번호 카드 → 세 갈래 띠 → 오른쪽 항목 이름 + 큰 등급 글자(옆으로 옅어지는 띠).
// 모바일 · 태블릿은 세로로 쌓고(띠 대신 아래 화살표), lg 부터 세 칸 300 | 80 ~ 220 | 360 + 위아래 여백 40 · PC 56.
export const introPeFlowClassName =
    'group/pe-flow grid grid-cols-1 items-center justify-center gap-3 pt-2 lg:grid-cols-intro-pe-flow lg:gap-0 lg:py-10 xl:py-14'
// 특허번호 카드 — 회색 판(intro-panel) + 노이즈(globals.css intro-noise). 모바일은 가운데 정렬.
export const introPeFlowInputClassName =
    'intro-noise bg-intro-panel relative rounded-2xl px-6.5 py-5.5 text-center lg:text-left'
export const introPeFlowInputLabelClassName = 'typo-intro-pe-flow-label-semibold text-foreground-subtle'
export const introPeFlowNumberClassName =
    'typo-intro-pe-flow-number-bold text-foreground mt-1.5 whitespace-nowrap tabular-nums'
// 모바일 전용 아래 화살표(띠 대신).
export const introPeFlowArrowClassName = 'text-foreground-subtle size-icon-lg justify-self-center lg:hidden'
// 세 갈래 띠 — lg 부터 보인다. 높이 340 = 등급 칸 높이.
export const introPeFlowLinesClassName = 'hidden h-85 w-full lg:block'
// 띠 한 줄 — 처음엔 오른쪽을 다 잘라 두고(clip-path), 나타나면 왼쪽부터 펼친다. 순번(--i)마다 0.16초 늦게.
export const introPeRibbonClassName =
    'motion-safe:ease-roll clip-reveal-start motion-safe:transition-all delay-intro-pe-ribbon motion-safe:duration-900 clip-reveal-end'

// 등급 칸 — 제목 자리는 비워 두고(갈래 끝과 항목 높이를 맞춘다) 항목 세 줄.
export const introPeGradeClassName = 'lg:h-85 lg:py-6.25'
export const introPeGradeTitleClassName = 'invisible block h-7.5 max-lg:hidden'
// lg 이상은 띠 끝(가운데 109 · 194 · 279)에 칸 가운데가 오도록 칸 76 · 사이 9 · 위 16 으로 맞춘다.
export const introPeGradeListClassName = 'grid gap-2.5 lg:mt-4 lg:gap-2.25'
// 항목 — 옆으로 옅어지는 회색 띠(+ 노이즈) 위 이름 + 큰 등급. 오른쪽에서 12 밀려 있다가 띠 다음(0.7초 뒤)에 차례로 들어온다. data-on = 강조 항목(파랑).
export const introPeGradeItemClassName =
    'group/pe-grade intro-noise relative typo-intro-pe-grade-label-semibold text-foreground-subtle from-accent-subtle flex flex-col items-start justify-center gap-1 rounded-l-lg bg-linear-to-r to-transparent px-5 py-3.5 md:px-6 md:py-4 lg:h-19 lg:py-0 motion-safe:ease-roll motion-safe:transition delay-intro-pe-grade motion-safe:duration-500 group-data-[play=false]/pe-flow:translate-x-3 group-data-[play=false]/pe-flow:opacity-0 data-on:from-primary/15 data-on:text-primary'
export const introPeGradeValueClassName =
    'typo-intro-pe-grade-value-extrabold text-foreground group-data-on/pe-grade:text-primary'
export const introPeNoteClassName = `${introNoteTextClassName} mt-3.5 text-center`

// ── 02 그림 카드 공통 — 회색 판(intro-panel) + 위쪽 흰 번짐 + 노이즈(globals.css intro-noise), 라운드 24 · md 32 ──
// 세 카드 모두 595 : 396 판 안을 무대(1024 × 682)가 꽉 채운다(여백 없음). 무대 안 그림은 styles/intro-patent-evaluation.css '무대'.
const introPePanelClassName =
    'bg-intro-panel intro-panel-glow intro-noise rounded-2xl md:rounded-panel xl:rounded-panel'
export const introPeStageCardClassName = `${introPePanelClassName} aspect-intro-art min-h-0 p-0 md:min-h-0 md:p-0 xl:min-h-0 xl:p-0`

// ── 02 · 03 무대 그림 — 고정 크기 무대(1024 × 682 · 1640 × 634)를 판 크기에 맞춰 축소(--k)한다.
// 무대 안 좌표 · 글자 크기 · 색은 styles/intro-patent-evaluation.css '무대' 의 intro-pe-* 클래스다.
// 03 결과 보고서 — 넓은 회색 판(1213 : 469, 모바일 660 : 469). 쪽은 스스로 넘어가고, 쪽 버튼은 두지 않는다(예시 그림과 같게).
export const introPeReportClassName = 'grid'
export const introPeReportPanelClassName = `${introPePanelClassName} relative aspect-intro-pe-report-mobile w-full overflow-hidden md:aspect-intro-wide`
