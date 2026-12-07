// 서비스 소개 > 탄소중립(기업 · 기관 공용) 화면 전용 스타일 — custom/intro-carbon-neutrality(.tsx · -visuals.tsx)가 쓴다.
// 배치 · 글자는 공용 theme/intro-layout.variants(정보 목록 2단 introInfo* 등)를 쓰고, 이 파일은 이 화면에만 있는 배치 · 그림 칸 · 버튼만 둔다.
// 그림 무대 속 좌표 · 모양 · 움직임은 styles/intro-carbon-neutrality.css 의 .intro-cn-* 화면 클래스다(무대 기준 px 을 그대로 옮긴 값).
// 초록 포인트는 tokens.json 의 intro-cn-* 토큰이다 — intro-cn-point(선 · 점 · 강조 면) · intro-cn-text(초록 글자) · intro-cn-tint(옅은 초록 면).
// 임의값([…]) · 원시 색은 쓰지 않는다 — 비율 · 격자는 globals.css 의 이름 있는 토큰(aspect-intro-* · grid-cols-intro-*)을 쓴다.
import {
    introLeadTextClassName,
    introNoteTextClassName,
    introSubheadingTextClassName,
} from '@/components/theme/intro-layout.variants'

// ── 그림 칸 공통 ──
// 칸(role="img") — 무대 색 이름표 · 넘침 자르기는 화면 클래스 intro-cn-art.
export const introCnArtClassName = 'intro-cn-art w-full'
// 그림 칸은 판이 있든 없든 노이즈(globals.css intro-noise)를 깐다 — 무대 안 떠 있는 카드(intro-cn-lift · intro-cn-verdict)도 같다.
// 01 그림 칸 — 회색 판 + 위쪽 흰 번짐, 595 : 396.
export const introCnPanelArtClassName =
    'intro-noise bg-intro-panel intro-panel-glow aspect-intro-art rounded-panel xl:rounded-4xl'

// ── 02 쉽게 시작하는 이유 3가지 — 뒤에 초록 번짐(intro-cn-halo) · 아이콘 칸 + 제목 + 설명 ──
// 구획은 번짐의 기준(relative)이자 쌓임 맥락(isolate). 내용은 relative 로 번짐 위에 올린다.
export const introCnDiffSectionClassName = 'relative isolate'
export const introCnDiffContentClassName = 'relative'
export const introCnDiffListClassName = 'grid gap-10 xl:gap-15'
export const introCnDiffIconClassName =
    'bg-accent-subtle text-label-foreground grid size-13 place-items-center rounded-xl [&_svg]:size-6'
export const introCnDiffTitleClassName = `${introSubheadingTextClassName} mt-6`
// 설명 — 제목 아래 8, 16 → 18(1.25vw) lead 글자(01 항목 설명과 같은 크기).
export const introCnDiffTextClassName = `${introLeadTextClassName} mt-2`

// ── 03 배출량 진단부터 감축계획까지 — 가운데 머리(제목 · 설명 · 버튼) + 넓은 그림(카드 2장) + 주석 ──
export const introCnLeadingHeadClassName = 'flex flex-col items-center text-center'
// 넓은 그림 칸 — 판 없이(번짐 · 카드 그림자 · 노이즈만, 모서리는 01 판과 같게) xl 1213 : 469, 그 아래 1920 : 930(카드 2장 + 양옆 여백 — 무대 가운데 1920 폭).
export const introCnDiagArtClassName =
    'intro-noise rounded-panel xl:rounded-4xl mt-8 aspect-intro-cn-diag-mobile xl:mt-12 xl:aspect-intro-wide'
export const introCnNoteClassName = `${introNoteTextClassName} mt-4 text-center`

// ── 04 녹색경제활동인지 직접 확인합니다 — 왼쪽 머리 | 오른쪽 그림(xl 1 : 1.1, 세로 가운데) ──
export const introCnCheckClassName = 'grid items-center gap-x-6 gap-y-8 xl:grid-cols-intro-cn-check'
export const introCnCheckHeadClassName = 'flex flex-col items-start'
// 그림 칸 — 판 없이 xl 814 : 539, 그 아래 640 : 539.
export const introCnCheckArtClassName =
    'intro-noise rounded-panel xl:rounded-4xl aspect-intro-cn-check-mobile xl:aspect-intro-cn-check'

// ── 진단 시작 버튼(바깥 탄소중립 플랫폼 · 새 창) — 회색 알약 48, 화살표는 올리면 살짝 오른쪽 위로 ──
// PROJECT-STYLE: Button secondary 는 테두리 있는 연파랑 사각 버튼이지만, 이 화면 시작 버튼은 테두리 없는 회색 알약이라
// 면은 panel-inset(라이트 gray.50 · 다크 gray.700 — 다크 바닥 gray.900 보다 두 단계 밝아 바닥과 갈린다),
// 올림 · 누름 panel-inset-hover(gray.100 · gray.600), 누름은 면 색에 더해 살짝 작아진다(움직임 줄이기 설정이면 색만).
// 포커스는 Button 기본 outline(ring · 2px · 바깥 2px)이 알약 모서리를 따른다. 테두리는 투명, rounded-full · 높이 48 · 좌우 20.
export const introCnStartLinkClassName =
    'group/link typo-body-l-bold bg-panel-inset text-foreground interactive:hover:bg-panel-inset-hover interactive:hover:text-foreground interactive:active:bg-panel-inset-hover interactive:active:text-foreground motion-safe:interactive:active:scale-98 mt-8 h-12 gap-1.5 rounded-full border-transparent px-5 [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-250 [&_svg]:ease-roll motion-safe:group-hover/link:[&_svg]:translate-x-0.5 motion-safe:group-hover/link:[&_svg]:-translate-y-0.5'
