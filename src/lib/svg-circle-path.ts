// 원을 <path> 의 d 값으로 그린다.
// pathLength 로 둘레를 정해 선을 그리는 원(도넛 · 진행 고리)은 <circle> 대신 이 값을 쓴 <path> 로 만든다.
// W3C 검사기(SVG 1.1 규칙)는 pathLength 를 <path> 에만 허용해, <circle pathLength> 를 마크업 오류로 잡는다[8.1.1].
// <circle> 과 같이 3시 방향에서 시작해 시계 방향으로 돈다 — 기존 회전(rotate(-90) 등)은 그대로 둔다.
export const circlePathD = (cx: number, cy: number, r: number) =>
    `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
