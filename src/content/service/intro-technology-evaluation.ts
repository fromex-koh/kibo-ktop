// 서비스 소개 > 기술평가(기업 · 기관 공용) 화면 문구 · 예시 그림 값 — custom/intro-technology-evaluation(.tsx · -visuals.tsx)가 쓴다.
// 그림 속 점수 · 분포는 이해를 돕는 예시 값이다(실제 평가 결과가 아니다). 제목 줄바꿈은 lines 배열 한 칸 = 한 줄.

const INTRO_TE_HERO = {
    titleId: 'intro-te-title',
    eyebrow: '기술평가',
    // 줄이 좁아 나뉠 때 끝 두 단어가 떨어지지 않게 붙이는 공백(\u00A0) — '성장 가능성을' 은 한 덩어리로 넘어간다.
    titleLines: ['기업의 기술력과 성장\u00A0가능성을', '확인하는 기술평가'],
    descriptionLines: ['기업 특성과 활용 목적에 따라', '기업의 기술역량을 객관적으로 파악할 수 있도록 지원합니다.'],
    imageAlt: '유리창에 비친, 태블릿을 든 작업자의 모습과 도시 풍경',
} as const

// ── 01 목적에 맞는 세 가지 평가모형 ──
const INTRO_TE_MODELS = {
    titleId: 'intro-te-models-title',
    titleLines: ['목적에 맞는 세\u00A0가지 평가모형'],
    rows: {
        ktrsFm: {
            title: '체크리스트로 끝나는 KTRS-FM',
            description:
                '기보 17년간의 평가 데이터로 꼭 필요한 10개 항목만 골라 만든 AI기반 신속표준모형입니다. 기업정보 4가지와 해당하는 체크리스트만 고르면, 약 30분 걸리던 평가가 약 5분이면 끝납니다.',
            note: '* 창업초기기업 · 신속보증 지원평가에 활용합니다.',
        },
        techIndex: {
            title: '혁신성장역량을 지수로 확인하는 Tech-Index',
            description:
                '중소기업의 기술혁신역량과 미래성장가능성을 정량화하여 0~100점의 지수로 보여 줍니다. 기업 선별 · 성과관리 · 정책 분석에 활용할 수 있습니다.',
            note: '* 일반기업과 창업기업의 특성을 고려한 두 가지 서비스를 제공합니다.',
        },
        investment: {
            title: '투자 적합성 및 사업화 가능성을 중점적으로 분석하는 투자모형',
            description: '기술사업성장모형과 밸류업모형을 결합하여 기업의 투자가치를 종합적으로 확인합니다.',
        },
    },
} as const

// KTRS-FM 체크리스트 그림 — 항목 하나씩 '선택 전' → 값 + 체크로 바뀐다. tone = 아이콘 원 색.
type IntroTeCheckTone = 'blue' | 'navy' | 'green'
type IntroTeCheckIcon = 'database' | 'bars' | 'trend'

const INTRO_TE_CHECKLIST = {
    title: 'KTRS-FM 체크리스트',
    pendingLabel: '선택 전',
    ariaLabel:
        'KTRS-FM 체크리스트 예시: 1 신청기술 기술 구분 전문기술, 2 기술성숙도(TRL) 단계 7단계, 3 기술 수명주기 단계 성장기',
    items: [
        {label: '신청기술 기술 구분', value: '전문기술', tone: 'blue', icon: 'database'},
        {label: '기술성숙도(TRL) 단계', value: '7단계', tone: 'navy', icon: 'bars'},
        {label: '기술 수명주기 단계', value: '성장기', tone: 'green', icon: 'trend'},
    ],
} as const satisfies {
    title: string
    pendingLabel: string
    ariaLabel: string
    items: readonly {label: string; value: string; tone: IntroTeCheckTone; icon: IntroTeCheckIcon}[]
}

// 01 Tech-Index 점수 판 — 라벨 → 점수가 0 → score 로 오르며(끝에 깜빡이는 입력 막대) 해당 구간 알약이 켜진다.
const INTRO_TE_SCORE_CARD = {
    label: 'Tech-Index',
    score: 72.4,
    unit: '점',
    ariaLabel: 'Tech-Index 72.4점 예시, 구간 양호',
    // 구간 — max 이하이면 그 구간(0~20 취약 · 21~40 미흡 · 41~60 보통 · 61~80 양호 · 81~100 우수).
    grades: [
        {label: '취약', max: 20},
        {label: '미흡', max: 40},
        {label: '보통', max: 60},
        {label: '양호', max: 80},
        {label: '우수', max: 100},
    ],
} as const

// 01 투자모형 — 그림 대신 아이콘 3줄.
type IntroTeInvestmentRowIcon = 'trend' | 'target' | 'award'
const INTRO_TE_INVESTMENT_ROWS = [
    {icon: 'trend', title: '성장투자평점', description: '공통지표로 고성장 여부를 평가합니다'},
    {icon: 'target', title: '밸류업투자평점', description: '특성화지표로 EXIT 여부를 평가합니다'},
    {icon: 'award', title: '투자용 평가등급', description: '두 개의 평점을 결합해 등급을 산출합니다'},
] as const satisfies readonly {icon: IntroTeInvestmentRowIcon; title: string; description: string}[]

// ── 기술평가 신청부터 결과 확인까지 — 왼쪽 단계 목록 + 오른쪽 화면 슬라이드(약 4.5초마다 다음 단계) ──
// shot = public/images/service-intro/technology-evaluation/ 의 화면 캡처 이름(라이트 · 다크 한 쌍).
type IntroTeProcessShot = 'model' | 'info' | 'complete' | 'results'
const INTRO_TE_PROCESS = {
    titleId: 'intro-te-process-title',
    title: '기술평가 신청부터 결과 확인까지',
    steps: [
        {
            label: '1단계',
            title: '평가모형 선택',
            chips: ['KTRS-FM', 'Tech-Index', '투자모형'],
            shot: 'model',
            shotAlt: '평가모형 선택 화면',
        },
        {
            label: '2단계',
            title: '이용 동의 및 기업·기술정보 입력',
            text: '고객정보활용 동의 후 기업정보와 기술정보를 입력합니다.',
            shot: 'info',
            shotAlt: '기업·기술정보 입력 화면',
        },
        {
            label: '3단계',
            title: '평가모형별 필수 입력 및 제출',
            text: '체크리스트를 입력하고 제출합니다.',
            shot: 'complete',
            shotAlt: '제출 후 평가 완료 화면',
        },
        {
            label: '4단계',
            title: '평가 결과 확인',
            text: '평가결과 조회에서 결과와 보고서를 확인합니다.',
            shot: 'results',
            shotAlt: '마이페이지 평가결과 조회 화면',
        },
    ],
} as const satisfies {
    titleId: string
    title: string
    steps: readonly {
        label: string
        title: string
        text?: string
        chips?: readonly string[]
        shot: IntroTeProcessShot
        shotAlt: string
    }[]
}

// ── 평가가 끝나면 보고서로 바로 확인합니다 — 모형 탭(약 4.5초마다 다음 모형) + 노트북 · 휴대폰 ──
// 노트북 왼쪽 = 모형별 결과, 오른쪽 = 평가결과 조회 목록(회색 막대), 휴대폰 = 같은 모형의 모바일 요약. 수치는 예시다.
const INTRO_TE_REPORT = {
    titleId: 'intro-te-report-title',
    titleLines: ['평가가 끝나면 보고서로 바로 확인합니다'],
    // 문장 끝(PC 에서만 줄바꿈) — [앞 줄, 뒤 줄].
    textLines: [
        'KTRS-FM은 기술사업 평가 · 성장 · 위험등급과 (소액)보증 가능 여부를, Tech-Index는 4대 혁신역량 부문 점수를,',
        '투자모형은 최종등급과 기술사업성장 · 밸류업등급을 보여 줍니다.',
    ],
    tabsLabel: '평가모형',
    listTitle: '평가결과 조회',
    listCardCount: 7,
    models: [
        {
            key: 'ktrs',
            tab: 'KTRS-FM',
            srText: 'KTRS-FM 평가결과 예시: 기술사업평가등급 AA, 성장등급 G3, 위험등급 R2, 소액보증 가능',
        },
        {
            key: 'ti',
            tab: 'Tech-Index',
            srText: 'Tech-Index 평가결과 예시: 지수 72.4점 양호(61~80점), 4대 혁신역량 인프라 58.1 · 투입 71.9 · 활동 49.5 · 성과 42.3',
        },
        {key: 'inv', tab: '투자모형', srText: '투자모형 평가결과 예시: 최종등급 TI5, 성장등급 G4, 밸류업등급 V6'},
    ],
    ktrs: {
        title: 'KTRS-FM 평가결과',
        chips: ['평가등급', '성장등급', '위험등급'],
        caption: '기술사업평가등급',
        // 막대 — 낮은 등급부터. height = 막대 높이(%). 강조는 B+ 부터 targetIndex(AA)까지 옮겨 간다.
        bars: [
            {grade: 'B+', height: 20},
            {grade: 'BB', height: 32},
            {grade: 'BBB', height: 44},
            {grade: 'A', height: 58},
            {grade: 'AA', height: 74},
            {grade: 'AAA', height: 90},
        ],
        targetIndex: 4,
        sub: [
            {term: '성장등급', value: 'G3'},
            {term: '위험등급', value: 'R2'},
            {term: '(소액)보증', value: '가능', isOk: true},
        ],
    },
    ti: {
        title: 'Tech-Index 평가결과',
        chips: ['지수정보', '4대 혁신역량', '세부지표'],
        donutLabel: 'Tech-Index Score',
        score: 72.4,
        grade: '양호',
        bands: [
            {range: '0-20', label: '취약'},
            {range: '21-40', label: '미흡'},
            {range: '41-60', label: '보통'},
            {range: '61-80', label: '양호', isOn: true},
            {range: '81-100', label: '우수'},
        ],
        parts: [
            {name: '인프라', score: 58.1},
            {name: '투입', score: 71.9},
            {name: '활동', score: 49.5},
            {name: '성과', score: 42.3},
        ],
    },
    inv: {
        title: '투자모형 평가결과',
        chips: ['최종등급', '성장등급', '밸류업등급'],
        // 반원 그래프 — fill = 찬 비율(1등급에 가까울수록 많이). 가운데(최종)가 가장 크다.
        gauges: [
            {label: '성장', grade: 'G4', fill: 0.78},
            {label: '최종', grade: 'TI5', fill: 0.7, isMain: true},
            {label: '밸류업', grade: 'V6', fill: 0.64},
        ],
        // 등급 띠 — 14칸 중 onIndex(0부터) 칸을 켠다.
        scales: [
            {label: '최종', prefix: 'TI', onIndex: 4},
            {label: '성장', prefix: 'G', onIndex: 3},
            {label: '밸류업', prefix: 'V', onIndex: 5},
        ],
        scaleCount: 14,
    },
    phone: {
        ktrs: {
            title: 'KTRS-FM',
            value: 'AA',
            caption: '기술사업평가등급',
            rows: [
                {term: '성장등급', value: 'G3'},
                {term: '위험등급', value: 'R2'},
                {term: '(소액)보증', value: '가능', isOk: true},
            ],
        },
        ti: {
            title: 'Tech-Index',
            value: '72.4',
            unit: '점',
            caption: '양호 · 61~80점',
            bars: [
                {name: '인프라', value: '58.1', ratio: 0.581},
                {name: '투입', value: '71.9', ratio: 0.719},
                {name: '활동', value: '49.5', ratio: 0.495},
                {name: '성과', value: '42.3', ratio: 0.423},
            ],
        },
        inv: {
            title: '투자모형',
            value: 'TI5',
            caption: '최종등급 · 투자용 평가등급',
            bars: [
                {name: '성장투자평점', value: 'G4', ratio: 0.78},
                {name: '밸류업투자평점', value: 'V6', ratio: 0.64},
            ],
        },
    },
} as const

// ── 02 신속표준모형으로 빠르게 평가합니다(KTRS-FM) — 고정 제목 2단, 오른쪽 항목 2개 ──
const INTRO_TE_KTRS_FM = {
    titleId: 'intro-te-ktrs-fm-title',
    titleLines: ['신속표준모형으로', '빠르게 평가합니다'],
    text: '신속보증 지원평가와 창업초기기업(3년 이내)에 최적화된 AI 기반 평가모형입니다.',
    note: '*그림의 등급은 이해를 돕기 위한 예시 값입니다.',
    count: {
        title: '꼭 필요한 10개 핵심 평가항목',
        description: '기보 17년간의 평가 데이터를 활용해 최소의 평가항목으로 최적의 평가 시스템을 만들었습니다.',
    },
    time: {
        title: '30분 걸리던 평가를 5분으로',
        description:
            '기업이 기업정보와 체크리스트를 직접 입력하면 AI가 실시간으로 등급을 산출합니다. 등급과 보증 가능 여부를 간편하게 확인할 수 있어 평가 · 보증 절차가 간소화됩니다.',
    },
} as const

// 평가 항목수 막대 — 막대 길이 = count ÷ 가장 큰 count. isOn = 강조(KTRS-FM).
const INTRO_TE_KTRS_FM_COUNT = {
    title: '평가 항목수',
    unit: '개',
    ariaLabel:
        '평가 항목수 비교: KTRS 31개(모든 기업), KTRS-SM 21개(창업기업 7년 이내), KTRS-FM 10개(창업초기기업 3년 이내 · 신속지원 필요기업)',
    items: [
        {name: 'KTRS', target: '모든 기업', count: 31},
        {name: 'KTRS-SM', target: '창업기업(7년)', count: 21},
        {name: 'KTRS-FM', target: '창업초기기업(3년) · 신속지원 필요기업', count: 10, isOn: true},
    ],
} as const

// 예상 평가 시간 원 — 두 원이 0 에서 함께 채워지기 시작해 fillMs 에 끝난다(5분 원이 먼저 끝나 '단축'이 보인다).
// fill = 원이 찬 비율(1시간 = 한 바퀴 기준으로 30분 0.5 · 5분 약 0.084).
const INTRO_TE_KTRS_FM_TIME = {
    title: '예상 평가 시간',
    unit: '분',
    ariaLabel: '예상 평가 시간 약 30분에서 약 5분으로 단축',
    dials: [
        {label: '기존 평가', minutes: 30, fill: 0.5, fillMs: 2800},
        {label: 'KTRS-FM', minutes: 5, fill: 0.084, fillMs: 900, isOn: true},
    ],
} as const

// ── 03 혁신성장역량을 점수로 확인합니다 ──
const INTRO_TE_TECH_INDEX = {
    titleId: 'intro-te-tech-index-title',
    titleLines: ['혁신성장역량을', '점수로 확인합니다'],
    note: '*그림의 점수와 분포는 이해를 돕기 위한 예시 값입니다.',
    score: {
        title: '혁신성장역량지수(0~100점)',
        description: '객관적 빅데이터에 기반한 방식으로 기술혁신역량과 미래성장 가능성을 지수로 산출합니다.',
    },
    parts: {
        title: '4대 부문별 점수',
        description: '인프라 · 투입 · 활동 · 성과 네 부문의 점수를 확인하여 강점과 취약점을 알 수 있습니다.',
    },
} as const

// 점 분포 그림 — 25칸(0 ~ 100점을 4점씩) 칸별 기업 수. 점은 아래(118)부터 12 간격으로 쌓인다.
// 강조 칸(양호 61 ~ 80점)과 '우리 기업' 점(강조 칸 중 넷째 칸 맨 위)도 여기서 정한다.
const INTRO_TE_DISTRIBUTION = {
    title: '혁신성장역량지수',
    score: 72.4,
    unit: '점',
    meLabel: '우리 기업',
    ariaLabel: '혁신성장역량지수 72.4점 예시. 기업 점수 분포에서 우리 기업은 양호(61~80점) 구간에 있음',
    columnCounts: [1, 1, 1, 1, 1, 2, 2, 3, 5, 6, 7, 8, 9, 9, 9, 8, 7, 6, 5, 3, 2, 2, 1, 1, 1],
    highlightFrom: 15,
    highlightTo: 19,
    meColumn: 18,
    bands: [
        {label: '취약', isOn: false},
        {label: '미흡', isOn: false},
        {label: '보통', isOn: false},
        {label: '양호', isOn: true},
        {label: '우수', isOn: false},
    ],
} as const

// 4대 부문 점수 — 바깥 원부터 차례로. isOn = 강조(가장 높은 부문).
const INTRO_TE_PARTS = {
    ariaLabel: '4대 부문별 점수 예시: 인프라 58.1점, 투입 71.9점, 활동 49.5점, 성과 42.3점',
    items: [
        {name: '인프라', score: 58.1, average: 49},
        {name: '투입', score: 71.9, average: 62, isOn: true},
        {name: '활동', score: 49.5, average: 54},
        {name: '성과', score: 42.3, average: 47},
    ],
} as const

// ── 04 전문가와 AI가 함께 분석한 투자용 평가등급 ──
type IntroTeInvestmentIcon = 'pencil' | 'sparkles' | 'award'

const INTRO_TE_INVESTMENT = {
    titleId: 'intro-te-investment-title',
    titleLines: ['전문가와 AI가 함께 분석한', '투자용 평가등급을 제공합니다'],
    figure: {
        ariaLabel: '성장투자평점과 밸류업투자평점이 하나로 모여 투자용 평가등급이 됩니다. 세 가지 등급으로 확인합니다.',
        growthLabel: '성장투자평점',
        valueUpLabel: '밸류업투자평점',
        title: '투자용 평가등급',
        subStrong: '세 가지',
        sub: '등급으로 확인합니다',
    },
    // descriptionLines — PC(xl)에서만 줄을 나눈다.
    features: [
        {
            icon: 'pencil',
            title: '간편한 입력',
            descriptionLines: ['기술평가표와 기업특성 · 기업규모 지표만 있으면 됩니다.'],
        },
        {
            icon: 'sparkles',
            title: '전문가 + AI 모형',
            descriptionLines: [
                '전문가모형과 인공신경망모형을 융합한 알고리즘으로',
                '성장 가능성과 회수 가능성을 함께 봅니다.',
            ],
        },
        {
            icon: 'award',
            title: '세 가지 등급',
            descriptionLines: ['최종등급과 기술사업성장 · 밸류업등급을 확인할 수 있습니다.'],
        },
    ],
} as const satisfies {
    titleId: string
    titleLines: readonly string[]
    figure: Record<string, string>
    features: readonly {icon: IntroTeInvestmentIcon; title: string; descriptionLines: readonly string[]}[]
}

// ── 기술평가 결과 안내(펼쳐 둠) ──
const INTRO_TE_GUIDE = {
    title: '기술평가 결과 안내',
    items: [
        {
            title: 'KTRS-FM 결과',
            text: '기술사업 평가 · 성장 · 위험등급과 (소액)보증 가능 여부, 피어그룹 비교자료까지 확인할 수 있습니다.',
        },
        {
            title: 'Tech-Index 결과',
            text: '4대 혁신역량 부문 점수와 14개 세부지표의 중소기업 평균 대비 수준, 기업집단 비교정보를 제공합니다. 일반 · 창업 2종이 있습니다.',
        },
        {title: '투자모형 결과', text: '최종등급과 기술사업성장 · 밸류업등급을 확인할 수 있습니다.'},
    ],
    usageTitle: '기술평가 결과를 활용하는 곳',
    usage: ['은행', '벤처캐피탈(VC)', '공공기관', '중소벤처기업부', 'R&D 지원기관', '창업초기기업', '영세·소기업'],
} as const

// ── 기업과 기관이 K-TechON에서 할 수 있는 일 — [기업][기관] 탭 + 큰 카드(사진 · 글) ──
// 처음 고른 탭 = 지금 머리글의 기업 · 기관(userType). 링크는 /corp 로 적고 기관 화면에서는 lib/user-type-href 가 바꾼다.
type IntroTeUsagePhoto = 'company' | 'institution'
const INTRO_TE_USAGE = {
    titleId: 'intro-te-usage-title',
    titleLines: ['기업과 기관이', 'K-TechON에서 할 수\u00A0있는\u00A0일'],
    tabsLabel: '대상',
    panels: [
        {
            key: 'corp',
            tab: '기업',
            photo: 'company',
            photoAlt: '도시 전망이 보이는 모던한 컨퍼런스룸',
            eyebrow: '자가진단·기업혁신',
            title: '중소벤처기업',
            description: '기업은 자가진단과 전문가 평가를 통해 기술역량을 확인할 수 있습니다.',
            items: [
                {
                    title: '기술평가',
                    text: '기술사업화 역량과 혁신성장 가능성 평가',
                    href: '/corp/home/technology-evaluation-model-selection',
                },
                {
                    title: '특허평가',
                    text: '특허의 가치 실현 가능성 분석',
                    href: '/corp/patent-evaluation/patent-grade-list',
                },
                {
                    title: 'K-BIGx 보고서',
                    text: '기술·재무·혁신정보 맞춤형 보고서',
                    href: '/corp/k-bigx-report/innovation-growth-report',
                },
                {title: '탄소중립', text: '탄소감축 진단과 K-택소노미 판단', href: '/corp/platform/carbon-neutrality'},
            ],
        },
        {
            key: 'org',
            tab: '기관',
            photo: 'institution',
            photoAlt: '석재 외벽과 유리 커튼월로 된 기관 건물과 출입구',
            eyebrow: '기업선별·지원',
            title: '금융·기관',
            description: '조건에 맞는 기업 검색부터 지원 대상 선정까지, 데이터 기반 의사결정을 지원합니다.',
            items: [
                {title: '금융·투자기관', text: '기술금융 신속지원 · 지원·투자 대상 발굴 · 우대지원 기준 선정'},
                {title: '혁신(R&D) 지원기관', text: 'R&D 대상기업 선정 · 성과분석·사후관리 · 수준별 기업 지원'},
            ],
        },
    ],
} as const satisfies {
    titleId: string
    titleLines: readonly string[]
    tabsLabel: string
    panels: readonly {
        key: string
        tab: string
        photo: IntroTeUsagePhoto
        photoAlt: string
        eyebrow: string
        title: string
        description: string
        items: readonly {title: string; text: string; href?: string}[]
    }[]
}

export {
    INTRO_TE_CHECKLIST,
    INTRO_TE_DISTRIBUTION,
    INTRO_TE_GUIDE,
    INTRO_TE_HERO,
    INTRO_TE_INVESTMENT,
    INTRO_TE_INVESTMENT_ROWS,
    INTRO_TE_KTRS_FM,
    INTRO_TE_KTRS_FM_COUNT,
    INTRO_TE_KTRS_FM_TIME,
    INTRO_TE_MODELS,
    INTRO_TE_PARTS,
    INTRO_TE_PROCESS,
    INTRO_TE_REPORT,
    INTRO_TE_SCORE_CARD,
    INTRO_TE_TECH_INDEX,
    INTRO_TE_USAGE,
}
export type {
    IntroTeCheckIcon,
    IntroTeCheckTone,
    IntroTeInvestmentIcon,
    IntroTeInvestmentRowIcon,
    IntroTeProcessShot,
    IntroTeUsagePhoto,
}
