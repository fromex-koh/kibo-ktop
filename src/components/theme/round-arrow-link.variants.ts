// 원형 화살표 링크(composite/round-arrow-link) — 반투명 면 + 같은 색 안쪽 테두리 + 뒤 흐림의 원.
// 면 · 테두리 색은 styles/round-arrow.css 'round-arrow-surface' — 남색(main-feature-tint) 라이트 5% · 다크 흰색 11% 가
// hover · 포커스 · pressed 때 12% · 22% 로 0.2초에 짙어진다(테마마다 투명도가 달라 CSS 에 둔다).
// 크기는 48(아이콘 20) — 사용처가 className 의 size-* 로 바꿀 수 있다(아이콘은 가운데 고정).
// 상태 — hover: 면이 짙어지고 화살표 교체 · 포커스: hover 와 같고 링 2px · 바깥 2px[6.1.2] ·
//        pressed: 짙은 면 그대로 94% 로 줄어든다(동작 줄이기면 크기 그대로, 면 색만 바뀐다).
// 평상시에도 outline-ring 을 지정해 포커스 순간 색이 번지지 않게 한다.
const ROUND_ARROW_SURFACE =
    'round-arrow-surface text-foreground relative block size-12 shrink-0 overflow-hidden rounded-full backdrop-blur-md transition-[background-color,box-shadow,scale] duration-200 ease-roll motion-reduce:transition-none'
export const roundArrowLinkClassName = `group/round-arrow ${ROUND_ARROW_SURFACE} outline-ring focus-visible:outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid active:scale-94 motion-reduce:active:scale-100`

// 원형 화살표 표시(RoundArrowMark) — 카드 전체가 링크일 때 그 안에 두는 꾸밈 원. 스스로는 초점을 받지 않고,
// 감싼 링크(className 에 group/round-arrow)를 가리키거나 초점이 가면 링크와 똑같이 면이 짙어지고(round-arrow.css)
// 화살표가 바뀌며, 누르면 94% 로 줄어든다. 포커스 링은 감싼 링크가 그린다.
export const roundArrowMarkClassName = `${ROUND_ARROW_SURFACE} group-active/round-arrow:scale-94 motion-reduce:group-active/round-arrow:scale-100`

// 화살표 둘 — 겹쳐 두고 hover · 포커스 때 지금 것은 오른쪽으로 36 빠지고, 들어올 것이 왼쪽 36 밖에서 제자리로 온다(0.5초 · ease-roll).
// 원 밖은 잘린다(overflow-hidden). 동작 줄이기 설정이면 움직이지 않고 지금 화살표만 남는다[6.3.1].
export const roundArrowIconClassName =
    'size-icon-md absolute inset-0 m-auto transition-[translate] duration-500 ease-roll motion-reduce:transition-none'
export const roundArrowIconEnterClassName =
    '-translate-x-9 group-hover/round-arrow:translate-x-0 group-focus-visible/round-arrow:translate-x-0'
export const roundArrowIconLeaveClassName =
    'group-hover/round-arrow:translate-x-9 group-focus-visible/round-arrow:translate-x-9'
