import {CARBON_NEUTRAL_HOME_URL} from '@/constants/header-navigation'

// 메인 홈 화면의 문구 · 링크 · 그림 경로(기업 · 기관 공용). 모양은 theme/main-home*.variants, 움직임은 custom/main-home-*.
// [프론트엔드 연동] 링크는 기업 경로(/corp/…)로 적는다 — 기관 화면에서는 lib/user-type-href 가 /org/… 로 바꿔 그린다.
// 화면 구성(위에서 아래로): ① 히어로(영상 → 슬로건 → 노트북 → 서비스 4종) · ② 평가 · 분석 · ③ 데이터 · ④ 플랫폼(카드 격자) · ⑤ 시작하기.

// ① 히어로 — 고정 무대 한 장에서 다음 순서로 바뀐다.
//   영상 카드(3장면 영상, 칸마다 다음 장면 · 장면별 타이틀) → 하얀 막 위에 슬로건 → 슬로건 가운데 선이 노트북 받침이 되고
//   뚜껑(화면)이 열리며 노트북 속 '서비스 선택' 화면(카드 3장)이 떠오름 → 화면이 커져 화면 카드 자리로 →
//   서비스 목록(아코디언)과 함께 서비스마다 '가상 커서가 카드를 눌러 펼침 → 그 서비스 대표 화면'을 차례로 보여 준다.
//   lg(1024) 이상 · 가로 태블릿은 왼쪽 목록 | 오른쪽 화면 카드, 세로 태블릿 · 모바일은 위 화면 카드 · 아래 목록.
//   video.clips — 영상(16.5초) 안의 서비스별 구간(초). 사이 0.5초는 겹침 전환이라 빼 둔 깨끗한 구간이다. 영상을 다시 합치면 함께 바꾼다.
//   select — 노트북 속 첫 화면 '서비스 선택'(꾸밈 그림, 화면 읽기 제외). cards 순서 = services.items 순서(커서가 같은 번호 카드를 누른다).
//     shape: 카드 아래 도형(rings 겹친 원 · bars 막대 · leaves 잎) · tone: 카드 색(main-select-{tech·bigx·carbon}(-to) 토큰).
//     description: 카드 설명 — 배열 한 칸이 한 줄(카드 폭에 맞춘 줄바꿈).
//   services.items[].screen — 서비스 대표 화면 그림 키(그림 · 다음 화면 조각은 custom/main-home-service-parts.tsx 의 SERVICE_SCREENS).
const MAIN_HOME_HERO = {
    label: 'K-TechON 소개와 서비스',
    video: {
        // 기술보증기금 건물 → 보고서 넘기는 손 → 태양광 지붕 3장면(16.5초, 0.5초씩 겹쳐 전환 · 소리 없음).
        // 장면 순서가 영상별 타이틀(기술평가 → K-BIGx 보고서 → 탄소중립)과 같다.
        src: '/videos/main/hero-main.mp4',
        mobileSrc: '/videos/main/hero-main-m.mp4',
        clips: [
            [0, 4.92],
            [5.46, 7],
            [7.46, 16.46],
        ],
    },
    slogan: {before: '빠르고 간편하게', after: '하나의 플랫폼에서'},
    select: {
        cards: [
            {
                tone: 'tech',
                shape: 'rings',
                eyebrow: 'KTRS-FM · Tech-Index · 투자모형',
                name: '기술평가',
                description: [
                    '기업의 기술력·사업성·성장 가능성을',
                    '평가모형별로 진단합니다. 신속표준모형,',
                    '혁신성장역량지수, 투자모형 중 선택해',
                    '평가를 시작해 보세요.',
                ],
            },
            {
                tone: 'bigx',
                shape: 'bars',
                eyebrow: 'AI 기업혁신성장 보고서',
                name: 'K-BIGx',
                description: [
                    'AI가 기업의 기술력·재무현황을 통합 분석해',
                    '신뢰할 수 있는 의사결정 근거를 제공하는',
                    '기업혁신성장 보고서입니다.',
                ],
            },
            {
                tone: 'carbon',
                shape: 'leaves',
                eyebrow: 'Carbon Neutral',
                name: '탄소중립',
                description: [
                    '기업의 탄소배출 현황을 진단해 감축계획 수립을',
                    '돕고, 한국형 녹색분류체계(K-택소노미) 적합성',
                    '판단을 지원합니다.',
                ],
            },
        ],
    },
    services: {
        titleLines: ['K-TechON에서 제공하는', '서비스를 확인하세요'],
        items: [
            {
                name: '기술평가',
                description: ['기업의 기술가치를 다양하게 평가할 수 있도록', '3가지 서비스를 제공합니다.'],
                cta: '시작하기',
                href: '/corp/home/technology-evaluation-model-selection',
                screen: 'tech',
                screenAlt: '기술평가 평가모형 선택 화면',
            },
            {
                name: 'K-BIGx 보고서',
                description: [
                    '기업·기술·특허·산업 데이터를 연계해',
                    '기업의 현황과 성장 가능성을 다각도로 보여줍니다.',
                ],
                cta: '조회하기',
                href: '/corp/k-bigx-report/innovation-growth-report',
                screen: 'bigx',
                screenAlt: 'K-BIGx 기업혁신성장 보고서 조회 화면',
            },
            {
                name: '탄소중립',
                description: ['온실가스 배출 현황과 감축 역량을 진단해', '탄소중립 전환 전략 수립을 지원합니다.'],
                cta: '진단하기',
                href: CARBON_NEUTRAL_HOME_URL,
                isExternal: true,
                screen: 'carbon',
                screenAlt: '탄소중립 플랫폼 첫 화면',
            },
        ],
    },
} as const

// ② 평가 · 분석 — 제목 · 키워드 줄 · 서비스 카드 3장(PC 간격 없이 한 줄 · 태블릿 · 모바일 세로) · 흐르는 키워드 띠.
//   모양은 theme/main-home-features.variants.ts · styles/main-home-features.css, 움직임은 custom/main-home-features.tsx 가 맡는다.
//   keywords.pills — 카드 순서와 같다(0 등급 · 1 보고서 · 2 지수). 가리킨 카드의 알약이 들린다(cards[].pill).
//   cards[].title — 카드 아래 제목(줄 단위) · cards[].label — 그 아래 작은 글자(서비스 이름).
//   cards[].link — 카드(전체가 링크)가 가는 곳. 링크 이름은 카드 글(제목 + 서비스 이름)로 읽힌다.
//   cards[].visual — 카드 그림(꾸밈, 화면 읽기에서 뺀다). 글자 · 수치는 연출용 예시다[콘텐츠 수급 필요].
//     labels   위쪽 작은 글자 [진행 중, 완료]
//     check    체크리스트 줄 [항목, 결과 답] · 마지막 줄은 등급(초록)
//     report   보고서 항목 [이름, 막대 길이 %] · 평소 전체 진행률이 20 → 40 → 60 → 80% 로 바뀌고 결과 상태에서 100%
//     score    앞면 점수 · 뒤집으면 4대 혁신역량 점수(막대 높이 % = 가장 높은 값 기준)
const MAIN_HOME_FEATURES = {
    id: 'features',
    title: ['기술혁신 지원을 위한', '개방형 기술평가 플랫폼'],
    keywords: {before: '기술력을', pills: ['등급', '보고서', '지수'], after: '세 가지로 확인합니다'},
    cards: [
        {
            label: '자가진단 하기',
            title: ['체크리스트에 답하면', '기술등급이 나옵니다'],
            link: {href: '/corp/home/technology-evaluation-model-selection'},
            pill: 0,
            visual: {
                kind: 'check',
                labels: ['체크리스트 입력 중...', '자가진단 완료'],
                heading: 'KTRS-FM · 신속표준모형',
                rows: [
                    ['신청기술 기술 구분', '전문기술'],
                    ['기술성숙도(TRL)', '7단계'],
                    ['기술 수명주기', '성장기'],
                    ['기술사업평가등급', 'BBB'],
                ],
            },
        },
        {
            label: 'K-BIGx 보고서',
            title: ['지원할 기업의 정보를', '보고서 한 장으로'],
            link: {href: '/corp/k-bigx-report/innovation-growth-report'},
            pill: 1,
            visual: {
                kind: 'report',
                labels: ['기업 정보 모으는 중...', '보고서 완성'],
                all: '전체',
                done: '완료',
                idle: ['20', '40', '60', '80'],
                final: '100',
                items: [
                    ['기업 현황', 100],
                    ['기술혁신정보', 89],
                    ['Tech-Index', 78],
                    ['신용/재무정보', 67],
                    ['활동성 정보', 56],
                ],
            },
        },
        {
            label: 'Tech-Index(일반용·창업용)',
            title: ['혁신성장역량을', '지수로 확인합니다'],
            link: {href: '/corp/technology-evaluation/tech-index/selection'},
            pill: 2,
            visual: {
                kind: 'score',
                label: 'Tech-Index Score',
                score: '64.3',
                ok: '양호',
                segments: 5,
                activeSegment: 3,
                range: ['0', '100'],
                backLabel: '4대 혁신역량 점수',
                bars: [
                    ['인프라', '58.1', 81],
                    ['투입', '71.9', 100],
                    ['활동', '49.5', 69],
                    ['성과', '42.3', 59],
                ],
            },
        },
    ],
    band: {
        title: '86만 건의 데이터로 기업을 분석합니다',
        rows: [
            [
                '기술력',
                '특허',
                'TRL',
                '등급',
                '재무',
                '성장성',
                '시장성',
                '권리성',
                'R&D',
                '매출',
                '고용',
                '투자',
                '보증',
                '탄소',
                '배출량',
            ],
            [
                '감축',
                'ESG',
                '업종',
                '산업',
                '혁신',
                '인프라',
                '투입',
                '활동',
                '성과',
                '기술성',
                '사업성',
                '위험도',
                '수명주기',
                '지식재산',
                '택소노미',
            ],
        ],
    },
} as const

// ③ 데이터 — 제목 · 물결 그림(가운데 큰 값이 번갈아 바뀜 + 유리 이름표) · 아래 소개 문구와 세 칸.
//   모양은 theme/main-home-stats.variants.ts, 움직임은 custom/main-home-stats.tsx(물결 그림 main-home-wave · 숫자 굴림 main-home-counter).
//   stats — 가운데에 번갈아 보이는 값. count 가 있으면 숫자가 굴러 올라가고(3.8초 머묾), text 면 한 글자씩 올라온다(2.6초).
//   화면 낭독기는 stats 를 목록으로 읽는다(큰 글자는 꾸밈).
const MAIN_HOME_STATS = {
    id: 'stats',
    title: ['기보 25년의', '노하우가 집약된', '개방형 기술평가 플랫폼'],
    stats: [
        {label: '기술평가 빅데이터', count: 860000, unit: '건', text: '', spoken: '기술평가 빅데이터 86만 건'},
        {label: '기술평가 업력', count: 0, unit: '', text: '25년', spoken: '기술평가 업력 25년'},
        {label: '평가 목적에 최적화된', count: 0, unit: '', text: 'AI 모델', spoken: '평가 목적에 최적화된 AI 모델'},
    ],
    tags: ['기업 현황', '기술혁신정보', 'Tech-Index', '신용/재무정보', '활동성 정보'],
    intro: {
        // 줄 — 모든 화면에서 두 줄(줄마다 끊는다).
        title: ['기술평가 전문성과 데이터로', '기업의 혁신성장을 지원합니다'],
        description:
            'K-TechON은 기술보증기금의 기술평가 노하우와 축적된 빅데이터를 바탕으로 기업의 혁신성장역량 평가, 기술사업성 평가를 통한 신속자금지원, 기술의 원천기술 평가를 제공하는 누구나 사용 가능한 개방형 기술평가 플랫폼입니다.',
    },
    points: [
        {title: '기술평가 업력 25년', description: '기술보증기금의 축적된 기술평가 경험과 노하우'},
        {title: '빅데이터 86만 건', description: '기술평가 및 기업 관련 데이터 활용'},
        {title: 'AI 모델', description: '평가 목적에 최적화된 AI 모델'},
    ],
} as const

// ④ 플랫폼(카드 격자) — 6열 격자(가운데 4열에 서비스 세로 카드, 사이사이 수치 타일 · 회색 타일)를 스크롤에 맞춰 정렬 → 확대 →
//   어두워진 화면 가운데 문구로 이어 간다. 모양은 theme/main-home-gallery.variants.ts, 움직임은 custom/main-home-gallery.tsx.
//   columns[] — 열마다 위에서 아래 순서의 칸. kind: tall(서비스 세로 카드 · art = 도형) · stat(수치 타일) · blank(회색 타일, isDotted = 점무늬).
//   order — 타일이 나타나는 순서(0부터).
//   카드 속 수치 · 등급은 이해를 돕기 위한 예시다(꾸밈 — 화면 읽기에서 뺀다).
//   타일 안 글 배치 — 가장 중요한 글을 가운데 세로 카드 줄 쪽에 모은다. [카테고리 · 큰 수치 · 설명] 한 묶음이
//   세로 카드 위 칸은 타일 아래쪽, 아래 칸은 타일 위쪽에 붙는다(custom/main-home-gallery.tsx 의 StatTile isBelow).
const MAIN_HOME_GALLERY = {
    id: 'gallery',
    copy: {
        title: '하나의 플랫폼에서',
        description: ['기술평가부터 특허평가, K-BIGx 보고서, 탄소중립 진단까지', '목적에 맞는 서비스를 제공합니다.'],
    },
    future: {
        title: '함께 만드는 기술평가',
        description: [
            '기술보증기금의 기술평가 노하우와 축적된 빅데이터를 바탕으로',
            '누구나 사용 가능한 개방형 기술평가 플랫폼입니다.',
        ],
    },
    columns: [
        [
            {kind: 'blank', order: 5},
            {kind: 'blank', order: 10},
            {kind: 'blank', order: 1},
        ],
        [
            {kind: 'blank', order: 8, isDotted: true},
            {kind: 'tall', art: 'gauge', tone: 'tech', name: '기술평가', sub: '세 가지 평가모형'},
            {
                kind: 'stat',
                order: 3,
                tag: '평가모형',
                big: 'AI 모델',
                unit: '',
                caption: '평가 목적에 최적화된 AI 모델',
            },
        ],
        [
            {
                kind: 'stat',
                order: 12,
                tag: '혁신성장역량지수',
                big: '0~100',
                unit: '점',
                caption: '기술혁신역량과 미래성장가능성을 지수로',
            },
            {kind: 'tall', art: 'bars', tone: 'patent', name: '특허평가', sub: '9개 등급으로 보는 특허가치'},
            {
                kind: 'stat',
                order: 6,
                tag: '기업',
                big: '중소벤처기업',
                unit: '',
                caption: '자가진단으로 기술역량을 확인합니다',
            },
        ],
        [
            {
                kind: 'stat',
                order: 0,
                tag: '기술평가 업력',
                big: '25',
                unit: '년',
                caption: '기술보증기금의 축적된 기술평가 경험과 노하우',
            },
            {kind: 'tall', art: 'donut', tone: 'bigx', name: 'K-BIGx 보고서', sub: '기업 정보를 보고서 한 권으로'},
            {
                kind: 'stat',
                order: 9,
                tag: '기술평가 빅데이터',
                big: '86만',
                unit: '건',
                caption: '기술평가 및 기업 관련 데이터 활용',
            },
        ],
        [
            {
                kind: 'stat',
                order: 4,
                tag: '기관',
                big: '금융·기관',
                unit: '',
                caption: '데이터 기반 의사결정을 지원합니다',
            },
            {kind: 'tall', art: 'trend', tone: 'carbon', name: '탄소중립', sub: '탄소감축부터 K-택소노미까지'},
            {kind: 'blank', order: 11, isDotted: true},
        ],
        [
            {kind: 'blank', order: 2},
            {kind: 'blank', order: 13},
            {kind: 'blank', order: 7},
        ],
    ],
} as const

// ⑤ 시작하기 — 어두운 바탕에 스크롤로 차오르는 제목 · 시작 버튼 2개(나란히). 모양은 theme/main-home-start.variants.ts.
//   ctas — 지금 보는 유형(기업 · 기관)의 경로로 바꿔 그린다(toUserTypeHref). 순서 = 화면 순서(기술평가 → K-BIGx).
const MAIN_HOME_START = {
    id: 'start',
    title: ['필요한 서비스를 선택하고', '평가·분석 정보를 확인하세요'],
    ctas: [
        {label: '기술평가 시작하기', href: '/corp/home/technology-evaluation-model-selection'},
        {label: 'K-BIGx 시작하기', href: '/corp/k-bigx-report/innovation-growth-report'},
    ],
} as const

// 왼쪽 스크롤 위치 표시 — 구획 순서대로. 구획을 추가하면 함께 늘린다.
//   target — 이동할 곳. section: 그 구획 맨 위 · services: 히어로 고정 무대 안 서비스 4종이 나오는 스크롤 위치.
const MAIN_HOME_SCROLL_NAV = {
    label: '콘텐츠 탐색',
    items: [
        {id: 'hero', label: '소개', target: 'section'},
        {id: 'services', label: '서비스', target: 'services'},
        {id: 'features', label: '평가 · 보고서', target: 'section'},
        {id: 'stats', label: '데이터', target: 'section'},
        {id: 'gallery', label: '플랫폼', target: 'section'},
        {id: 'start', label: '시작하기', target: 'section'},
    ],
} as const

// 화면 아래 가운데 스크롤 안내(custom/main-home-scroll-cue) — 보이는 글자 · 버튼 이름(서비스 화면 전 · 그 뒤).
const MAIN_HOME_SCROLL_CUE = {
    text: 'SCROLL',
    labelToServices: '아래로 스크롤해 서비스 화면 보기',
    labelToNext: '아래로 스크롤해 다음 영역 보기',
} as const

export {
    MAIN_HOME_FEATURES,
    MAIN_HOME_GALLERY,
    MAIN_HOME_HERO,
    MAIN_HOME_SCROLL_CUE,
    MAIN_HOME_SCROLL_NAV,
    MAIN_HOME_START,
    MAIN_HOME_STATS,
}
