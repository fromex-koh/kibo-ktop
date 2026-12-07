// [퍼블리싱 가이드 전용] 컴포넌트 가이드 문서의 섹션(h2) 이름 · 순서 · 주소(#id)의 단일 소스.
// 문서는 사이드메뉴 구획과 맞춘 네 유형으로 나누고, 유형마다 섹션 이름과 순서를 고정한다.
// 해당 없는 섹션은 이름을 바꾸지 말고 빼기만 한다. 문서마다 필요한 특수 내용은 섹션 안의 소제목(h3)으로 넣는다.
//   · component — 공통 컴포넌트(사이드메뉴 '컴포넌트')
//   · token     — 디자인 토큰(Primitive · Semantic · 형태 · 효과 · 레이아웃 토큰)
//   · screen    — 업무 · 화면 전용. 컴포넌트 순서 앞에 '화면 구성'을 둔다.
//   · doc       — 프로젝트 정보 · 패턴 문서
const COMPONENT_SECTIONS = [
    '기본 사용',
    '변형',
    '상태',
    '조합 예시',
    '데이터 연결',
    '컴포넌트 선택',
    '접근성',
    'Props API',
] as const

export const GUIDE_SECTION_ORDER = {
    component: COMPONENT_SECTIONS,
    token: ['적용 방식', '단계 (서비스 화면 공용)', '전용 값', '사용 규칙', '바꾸는 법'],
    screen: ['화면 구성', ...COMPONENT_SECTIONS],
    doc: ['요약', '규칙', '목록', '바꾸는 법', '바꾼 뒤 확인'],
} as const

export type GuideDocType = keyof typeof GUIDE_SECTION_ORDER
export type GuideSectionName = (typeof GUIDE_SECTION_ORDER)[GuideDocType][number]

// 섹션 주소(#id). 문서 안 목차와 다른 문서에서 거는 링크가 같은 주소를 쓴다.
export const GUIDE_SECTION_IDS: Record<GuideSectionName, string> = {
    '기본 사용': 's-basic',
    변형: 's-variant',
    상태: 's-state',
    '조합 예시': 's-composition',
    '데이터 연결': 's-data',
    '컴포넌트 선택': 's-choice',
    접근성: 's-a11y',
    'Props API': 's-props',
    '적용 방식': 's-apply',
    '단계 (서비스 화면 공용)': 's-scale',
    '전용 값': 's-dedicated',
    '사용 규칙': 's-usage-rules',
    '바꾸는 법': 's-change',
    '화면 구성': 's-screen',
    요약: 's-summary',
    규칙: 's-rules',
    목록: 's-list',
    '바꾼 뒤 확인': 's-verify',
}
