// 서비스 소개 > K-BIGx 보고서(기업 · 기관 공용) 문구 · 데이터 — 화면은 custom/intro-k-bigx-report(서버) · intro-k-bigx-report-visuals(그림).
// 그림 속 기업명 · 수치는 모두 예시 데이터다(가상 기업명 기보기업(주)).
// 화면 구성(위에서 아래로): 히어로 → 01 기업 정보를 보고서 한 권으로(부채꼴 그림) → 02 확인할 수 있는 정보(왼쪽 고정 머리 | 그림 카드 4장)
//   → 03 검색하면 바로, 보고서는 PDF로(카드 2장 반복 재생) → 이용 안내(펼침) → 다른 서비스 소개 보기(content/service/intro-more).

// ── 히어로 ──
export const INTRO_BX_HERO = {
    titleId: 'intro-bx-title',
    eyebrow: 'K-BIGx 보고서',
    // 줄이 좁아 나뉠 때 끝 두 단어가 떨어지지 않게 붙이는 공백(\u00A0) — '보고서 K-BIGx' 는 한 덩어리로 넘어간다.
    titleLines: ['기술에 대한 혁신 인사이트', 'AI 기반 기업혁신성장 보고서\u00A0K-BIGx'],
    // 설명 — md 이상에서 강조 문장 앞에서 줄을 바꾼다.
    description: {
        before: 'AI가 기업의 기술력·재무현황을 통합 분석하여,',
        strong: '신뢰할 수 있는 의사결정 근거를 제공합니다.',
    },
    imageAlt: '노트북 키보드를 두드리는 손 위로 흐르는 트렌드 그래프와 세계 지도 데이터',
} as const

// ── 01 서비스 소개(가운데 정렬) — 보고서 카드 5장이 부채꼴로 펼쳐지는 그림 ──
export const INTRO_BX_FEATURES = {
    id: 'intro',
    titleId: 'intro-bx-features-title',
    titleLines: ['기업 정보를 보고서 한 권으로'],
    // 두 문장 — xl 이상에서 두 번째 문장 앞에서 줄을 바꾼다.
    texts: [
        'K-BIGx는 기업의 재무 · 비재무정보와 함께 기술정보를 체계적으로 수집 · 분석하여',
        '투자자 · 금융기관 · 기업이 활용할 수 있는 분석 보고서를 제공하는 서비스입니다.',
    ],
    figureLabel:
        'K-BIGx 보고서 그림: 기업 정보 · 기술분야 비교 · 기술혁신정보 · 신용등급 · AI 분석 보고서 카드 5장이 펼쳐지고, K-BIGx 보고서 분석 완료(결과정보 5가지), 기업정보 · 기술혁신정보 · 신용·재무정보 · 활동성정보 표시',
} as const

// 부채꼴 카드 5장 속 글자 — 앞 4장은 이름, 마지막 장은 'AI 분석 보고서' 표지. 기울기 · 모양은 그림 파일(visuals)이 정한다.
export const INTRO_BX_FAN = {
    labels: {company: '기업 정보', compare: '기술분야 비교', innovation: '기술혁신정보', credit: '신용등급'},
    grade: 'BBB0',
    pill: 'K-BIGx',
    reportTitleLines: ['AI 분석', '보고서'],
    corp: '기보기업(주)',
    indexLabel: 'Tech-Index',
    indexValue: '73.8',
    indexUnit: ' 점',
    summaryTitle: 'K-BIGx 보고서',
    summaryText: '분석 완료 · 결과정보 5가지',
    // 보고서 구성 4가지 칩 — 나타나는 순서대로(자리는 theme 의 INTRO_BX_FAN_CHIP_POSITION_CLASS).
    chips: ['기업정보', '기술혁신정보', '신용·재무정보', '활동성정보'],
} as const

// ── 02 확인할 수 있는 정보 — 왼쪽 머리(xl 고정) | 오른쪽 그림 카드 4장(차례로) ──
// 그림은 실제 보고서 구간을 단순화한 일러스트다(흰 보고서 판). 화면에 들어오면 목록 · 원 · 막대가 한 번 채워진다. 수치는 모두 예시.
// 원 그래프 조각(share) = 비율(%) · 합 100. 막대 높이 · 길이(value) = 0 ~ 1.
export type IntroBxArt = 'compose' | 'peer' | 'patent' | 'growth'

export const INTRO_BX_INFO = {
    id: 'functions',
    titleId: 'intro-bx-info-title',
    titleLines: ['확인할 수 있는 정보'],
    lead: '신용 · 재무정보에 기술혁신정보를 더해, 기업을 한 번에 폭넓게 파악할 수 있습니다.',
    cards: [
        {
            title: 'AI 기반 기업혁신성장보고서',
            texts: ['AI 기반의 기술정보에 재무정보와 활동성 정보 등이 결합된', '종합 분석 보고서를 제공합니다.'],
            art: 'compose',
            artLabel: 'K-BIGx 보고서 구성: 기업현황, 기술혁신정보, 신용/재무, 활동성',
        },
        {
            title: '기술분야 비교 분석',
            texts: ['동일 기술분야 기업과의 비교로', '기업의 기술경쟁력을 한 눈에 파악할 수 있습니다.'],
            art: 'peer',
            artLabel:
                '기술분야 비교 예시: 매출 규모별 기업수 비중과 특허수 비중, 경쟁기업 사업실적(매출액 · 영업이익률) 막대 중 우리 기업 강조. 수치는 예시입니다.',
        },
        {
            title: '기술 동향 정보',
            texts: ['우수특허, 개발이슈, 기술분야별 발전정보와 같은', '기술 동향 정보를 기업 맞춤형으로 제공합니다.'],
            art: 'patent',
            artLabel:
                '우수특허 목록 예시: 피인용 지수가 높은 특허 5건(4.2 · 3.8 · 3.5 · 3.3 · 3.1). 특허명 · 수치는 예시입니다.',
        },
        {
            title: '인사이트 제공',
            texts: [
                '고성장 기업정보, R&D 전문기관, 정부 R&D 사업정보 등을 통해',
                '기업에 기술혁신 인사이트를 제공합니다.',
            ],
            art: 'growth',
            artLabel:
                '성장률 우수기업 예시: 매출 100억원 이하 · 초과 기업별 최근 3년 매출액 연평균 성장률 막대와 평균 · 우리 기업 위치. 수치는 예시입니다.',
        },
    ],
    // ① 보고서 구성 — 위에서부터 차례로 나타나며 체크된다.
    compose: {title: 'K-BIGx 보고서 구성', items: ['기업현황', '기술혁신정보', '신용/재무', '활동성']},
    // ② 기술분야 비교 — 원 그래프 2개 + 경쟁기업 막대 7개(meIndex = 우리 기업).
    peer: {
        title: '기술혁신정보 · 기술분야 비교',
        donuts: [
            {label: '기업수 비중', shares: [56, 24, 14, 6]},
            {label: '특허수 비중', shares: [14, 33, 26, 27]},
        ],
        bars: [0.82, 0.7, 0.8, 0.66, 0.62, 0.7, 0.58],
        meIndex: 5,
        meLabel: '우리 기업',
    },
    // ③ 우수특허 — 표 머리 + 5행(score = 피인용 지수, 막대 길이 = score ÷ 4.5).
    patent: {
        title: '맞춤형 기술정보 · 우수특허',
        heads: ['No', '특허명', '피인용 지수'],
        maxScore: 4.5,
        rows: [
            {name: '식물성 원료를 이용한 친환경 생분해성 포장재', score: 4.2},
            {name: '자동차용 내비게이션 소프트웨어', score: 3.8},
            {name: '고효율 태양광 패널 접합 기술', score: 3.5},
            {name: '딥러닝 기반 객체 인식 카메라 시스템', score: 3.3},
            {name: '자율 주행 차량용 고성능 레이더 센서', score: 3.1},
        ],
    },
    // ④ 성장률 우수기업 — 가운데 기준 왼쪽(100억원 이하) · 오른쪽(100억원 초과) 막대. isStar = 별 표시, tag = 평균 · 우리 기업 줄.
    growth: {
        title: '성장률 우수기업',
        rows: [
            {left: {value: 0.979, label: '23.5%'}, right: {value: 0.783, label: '18.8%'}, isStar: true},
            {left: {value: 0.896, label: '21.5%'}, right: {value: 0.733, label: '17.6%'}, isStar: true},
            {left: {value: 0.717, label: '17.2%'}, right: {value: 0.629, label: '15.1%'}},
            {left: {value: 0.7, label: '16.8%'}, right: {value: 0.533, label: '12.8%'}},
        ],
        average: {tag: '평균', left: {value: 0.19, label: '4.5%'}, right: {value: 0.11, label: '2.5%'}},
        me: {tag: '우리 기업', left: {value: 0.34, label: '8.2%'}},
    },
} as const

// ── 03 검색하면 바로, 보고서는 PDF로 — 카드 2장(검색 → 보고서 완성 / 점수 → PDF 받기) ──
export const INTRO_BX_FLOW = {
    id: 'process',
    titleId: 'intro-bx-flow-title',
    titleLines: ['검색하면 바로,', '보고서는 PDF로'],
    search: {
        figureLabel:
            "보고서 만들기 화면 예시: 기보기업(주)를 검색해 기업을 고르고, 특허 2건을 선택하면 보고서를 만들어 '보고서가 완성되었습니다'와 PDF 열람하기 버튼이 표시됨",
        captionLines: [
            '기업명 또는 사업자등록번호로 기업을 찾으면 보고서가 만들어집니다.',
            '(특허가 있는 기업은 기술혁신정보 포함)',
        ],
        query: '기보기업(주)',
        patents: ['무선 통신 제어 정보 송수신 방법', '5G 기지국 전송 제어 장치'],
        makingMessage: '보고서를 만들고 있습니다',
        doneMessage: '보고서가 완성되었습니다',
        // 단계별 아래 버튼 글자.
        buttons: {search: '다음', patent: '보고서 만들기', make: '만드는 중…', done: 'PDF 열람하기'},
    },
    pdf: {
        figureLabel:
            'PDF 받기 화면 예시: 기보기업(주) 진단브리핑의 혁신성장역량지수 73.8이 표시되고, 보고서 받기를 누르면 받기 완료로 바뀜',
        captionLines: ['핵심 내용을 한 페이지로 요약한 진단브리핑과 함께,', '보고서를 PDF로 내려받습니다.'],
        label: '진단브리핑',
        corp: '기보기업(주)',
        score: 73.8,
        scoreCaption: '혁신성장역량지수',
        badge: 'PDF',
        download: '보고서 받기',
        done: '받기 완료',
    },
    // 반복 재생 그림의 정지 · 재생 버튼(보이지 않는 이름)[6.2.2].
    pauseLabel: '그림 움직임 정지',
    playLabel: '그림 움직임 재생',
} as const

// ── 이용 안내(펼쳐 둠) ──
export const INTRO_BX_GUIDE = {
    id: 'guide',
    title: 'K-BIGx 보고서 이용 안내',
    usage: {
        title: '이용 방법',
        // 문장 가운데 '가격정책' 링크.
        before: '이용권 종류와 요금은 ',
        link: {label: '가격정책', href: '/corp/pricing'},
        after: '에서 확인할 수 있습니다.',
        note: '* 기준일 이후 기업 변동 내용이 반영되지 않을 수 있으며, 해당 정보를 활용한 어떠한 의사결정에 대해서도 기술보증기금은 어떠한 책임도 지지 않습니다.',
    },
    structure: {
        title: '보고서 생성 구조',
        text: 'LLM으로 특허(기술)를 분석해 기술분야를 구분하고, 기술분야별로 기술혁신정보를 구축합니다. 보고서는 기업정보와 Tech-Index 정보에 기업의 기술에 따라 맞춤형으로 선택된 기술혁신정보가 결합되어 제공됩니다.',
    },
    briefing: {
        title: '진단브리핑에 담기는 내용',
        text: '기업 정보, 기술혁신정보, 혁신성장역량지수, 신용 · 재무와 활동성까지 한 페이지로 요약해 보여 줍니다.',
    },
    techInfo: {
        title: '보고서에 담기는 기술혁신정보',
        items: [
            '사업실적 우수기업',
            '고성장기업',
            '우수특허',
            '최다 특허 보유 기업',
            '경쟁기업군',
            '이머징 기술',
            'R&D 이슈',
            '정부 R&D 과제',
            'R&D 전문기관 현황',
        ],
    },
} as const
