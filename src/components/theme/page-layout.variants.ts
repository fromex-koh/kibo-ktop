// 페이지 레이아웃 공통 스타일. 쓰는 곳: theme/header.variants(fluid) · custom/main-home-screen(메인 홈 루트)
//
// 넓은 그리드 — 데스크톱(lg 1024 이상)의 기준 컨테이너. 구간마다 폭이 정해져 있고 메뉴 수 등에 따라 바뀌지 않는다.
//   · lg ~ 2xl 미만(1024 ~ 1535): min(화면 − 좌우 40, 1200). 예: 1024 → 944 · 1280 ~ 1535 → 1200(서비스 화면과 같은 폭).
//   · 2xl(1536) 이상: 좌우 160 · 상한 1600(container.header). 예: 1536 → 1216 · 1920 → 1600.
//   lg 미만(모바일 · 태블릿)은 기본 grid-layout(모바일 100% · md 792)과 같다.
// grid-layout 의 폭 계산식(min(100% − 2×margin, container))은 그대로 두고 그 식이 읽는 변수만 바꾼다. 변수는 물려받으므로
// 이 클래스를 단 요소 아래의 grid-layout 은 모두 같은 폭이 된다(메인 홈은 화면 루트에 달아 머리글 · 본문 · 푸터 정렬선을 맞춘다).
// w-* 로 덮지 않는 이유 — tokens.css 의 .grid-layout 이 나중에 선언돼 이긴다.
// [SC-01] 예외: grid-layout 이 읽는 변수를 바꾸는 값이라 arbitrary property 로 둔다(값은 spacing · container 토큰).
export const wideGridClassName =
    'lg:[--ds-grid-margin:--spacing(10)] lg:[--ds-grid-container:var(--container-content)] 2xl:[--ds-grid-margin:--spacing(40)] 2xl:[--ds-grid-container:var(--container-header)]'
