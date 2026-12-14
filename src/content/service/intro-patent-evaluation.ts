// 특허평가 소개(기업 · 기관 공용) 원고 — components/custom/intro-patent-evaluation(.tsx · -visuals.tsx)가 쓴다. 문구를 고칠 때는 이 파일만 바꾼다.
// 화면 구성(위에서 아래로): 히어로 → 01 특허번호로 가치 확인(평가등급 흐름 그림) → 02 특허 안과 밖(검색 · 지표 · 세 조각 원)
//   → 03 등급과 보고서(결과 보고서 쪽 넘김) → 특허평가 이용 안내(펼침) → 다른 서비스 소개 보기(content/service/intro-more).
// 제목처럼 줄을 나눠 보여 주는 문구는 배열 한 칸 = 한 줄이다(모든 화면 폭에서 같은 자리에서 나뉜다).

// ── 히어로 ──
const INTRO_PE_HERO = {
    titleId: 'intro-pe-title',
    eyebrow: '특허평가',
    titleLines: ['특허의 가치 실현 가능성을', '확인하는 KPAS'],
    // description = 앞 문장 + 굵은 글씨(strong) — 태블릿에서만 사이를 줄바꿈한다.
    description: 'KPAS는 매매를 통해 경제적 가치를 실현할 가능성이 높은 특허를 선별하는 ',
    descriptionStrong: '기술보증기금 고유의 특허등급 산출 시스템입니다.',
    imageAlt: '연필과 삼각자가 놓인 설계 도면',
} as const

// ── 01 특허번호로 특허의 가치를 확인합니다(제목 · 설명 가운데 정렬) ──
// 흐름 그림: 특허번호 → 세 갈래 띠 → 항목 이름 + 큰 등급 글자. isOn = 강조 항목(파랑).
type IntroPeGrade = {label: string; grade: string; isOn?: boolean}

const INTRO_PE_GRADES: readonly IntroPeGrade[] = [
    {label: '기술다양성', grade: 'BB'},
    {label: '시장확장성', grade: 'BBB'},
    {label: '가치창출가능성', grade: 'A', isOn: true},
]

const INTRO_PE_VALUE = {
    id: 'value',
    titleId: 'intro-pe-value-title',
    titleLines: ['특허번호로', '특허의 가치를 확인합니다'],
    // 두 문장 — 태블릿(md)부터 사이를 줄바꿈한다.
    texts: [
        'KPAS는 신속하고 편리하게 특허의 기술다양성, 시장확장성, 가치창출 가능성을 평가합니다.',
        // '·' 앞뒤 \u2060(줄바꿈 막는 보이지 않는 글자) — '등록·출원번호' 가운데서 줄이 끊기지 않게 한다.
        '등록\u2060·\u2060출원번호만 입력하면 AAA부터 C까지 9개 등급의 평가등급과 결과보고서를 바로 확인할 수 있습니다.',
    ],
    flow: {
        ariaLabel:
            '특허등록번호 10-1111111-0000 을 입력하면 특허 평가등급이 나옵니다. 예시: 기술다양성 BB, 시장확장성 BBB, 가치창출가능성 A',
        inputLabel: '특허등록번호',
        patentNumber: '10-1111111-0000',
        grades: INTRO_PE_GRADES,
    },
    note: '*그림의 등급은 이해를 돕기 위한 예시입니다.',
} as const

// ── 02 특허 안과 밖을 함께 들여다봅니다 ──
// 그림 속 칩 자리(x · y) = 1024 × 682 무대 기준 칩 왼쪽 위(px).
type IntroPePlacedLabel = {label: string; x: string; y: string}

// 외재적 지표 칩 — 순서 = 나타나는 순서(0.12초씩 늦게).
const INTRO_PE_ENV_CHIPS: readonly IntroPePlacedLabel[] = [
    {label: 'IPC 활동성', x: '530px', y: '165px'},
    {label: 'IPC 경쟁정도', x: '792px', y: '257px'},
    {label: 'IPC 크기', x: '586px', y: '487px'},
]
// 세 조각 원 칩 — 순서 = 강조 순서. 자리(x · y) = 1024 × 682 무대 기준 칩 왼쪽 위(px).
const INTRO_PE_REPORT_CHIPS: readonly IntroPePlacedLabel[] = [
    {label: '기술다양성', x: '150px', y: '222px'},
    {label: '시장확장성', x: '594px', y: '140px'},
    {label: '가치창출가능성', x: '560px', y: '430px'},
]

const INTRO_PE_PRINCIPLE = {
    id: 'principle',
    titleId: 'intro-pe-principle-title',
    titleLines: ['특허 안과 밖을', '함께 들여다봅니다'],
    text: '같은 기술이라도 특허가 어떻게 쓰였는지, 어떤 기술환경에 놓였는지에 따라 거래될 가능성이 달라집니다.',
    note: '*그림은 평가 개념을 설명하기 위한 것으로, 실제 산출식을 나타내지 않습니다.',
    // 항목 1 — 검색칸에 특허번호가 입력되고 조회된 특허가 뜬다(반복).
    search: {
        title: '특허번호만 있으면 됩니다',
        description: '9자리 또는 13자리 등록·출원번호로 조회할 수 있습니다.',
        ariaLabel:
            '검색칸에 특허번호 10-1111111-0000 을 입력하면 발명의 명칭 ‘IP 평가모형을 이용한 IP 평가방법 및 그 장치’, 출원인 기술보증기금 특허가 조회됩니다',
        query: '10-1111111-0000',
        hitTitle: 'IP 평가모형을 이용한 IP 평가방법 및 그 장치',
        hitApplicant: '기술보증기금',
    },
    // 항목 2 — 내재적 ↔ 외재적 지표가 번갈아 보이고, 이름 버튼을 누르면 그 지표에서 멈춘다.
    indicator: {
        title: '내재적 지표와 외재적 지표',
        description: '특허 자체의 특성이 반영된 지표와 특허가 속한 기술환경의 특성이 반영된 지표를 함께 활용합니다.',
        // 보조기기용 설명 — 그림 속 글자는 aria-hidden 이다.
        srText: '내재적 지표(특허 자체의 특성): 특허청구항지수, 도면수, 출원인수. 외재적 지표(특허가 속한 기술환경의 특성): IPC 활동성, IPC 경쟁정도, IPC 크기.',
        keysLabel: '그림에서 볼 지표',
        inner: {title: '내재적 지표', caption: '특허 자체의 특성', items: ['특허청구항지수', '도면수', '출원인수']},
        outer: {
            title: '외재적 지표',
            caption: '특허가 속한 기술환경의 특성',
            chips: INTRO_PE_ENV_CHIPS,
        },
    },
    // 항목 3 — 세 조각 원에서 한 조각씩 차례로 강조(반복). 칩 순서 = 강조 순서.
    report: {
        title: '세 가지 관점의 결과보고서',
        description: '결과보고서에는 기술다양성 · 시장확장성 · 가치창출가능성 평가와 참고자료를 담았습니다.',
        ariaLabel: '결과보고서의 세 가지 관점: 기술다양성, 시장확장성, 가치창출가능성',
        chips: INTRO_PE_REPORT_CHIPS,
    },
} as const

// ── 03 등급과 보고서를 한 번에 받습니다 ──
// 넓은 회색 판 위 흰 보고서 종이 — 2.6초마다 1쪽(평가등급) → 2쪽(평균과 비교) → 3쪽(등급 분포)으로 올라간다. 쪽 버튼으로 직접 고를 수 있다.
// 2쪽 — score · average 는 0 ~ 100 의 막대 길이(%). 3쪽 — counts 는 등급별 막대 높이(가장 높은 칸 = 100), onIndex 는 해당 특허 등급.
const INTRO_PE_RESULT = {
    id: 'result',
    titleId: 'intro-pe-result-title',
    // \u00A0: 좁은 화면에서 줄이 나뉠 때 앞뒤 단어가 떨어지지 않게 붙이는 공백(모션 가이드의 ScrubText 줄바꿈 규칙).
    titleLines: ['등급과 보고서를', '한\u00A0번에 받습니다'],
    texts: [
        '조회 결과에서 해당 특허의 등급과 함께 등급별 분포도 확인할 수 있습니다.',
        '조회된 결과보고서는 화면에서 바로 인쇄 · 출력할 수 있습니다.',
    ],
    note: '*그림의 등급은 이해를 돕기 위한 예시입니다.',
    srText: '특허평가 결과 보고서 예시. 1쪽 평가등급: 기술다양성 BB, 시장확장성 BBB, 가치창출가능성 A. 2쪽 동일 특허분야 평균과 비교. 3쪽 기술다양성 등급 분포.',
    summary: {title: '특허평가 결과 보고서', grades: INTRO_PE_GRADES},
    compare: {
        title: '동일 특허분야 평균과 비교',
        items: [
            {label: '기술다양성', score: 58, average: 72},
            {label: '시장확장성', score: 66, average: 78},
            {label: '가치창출가능성', score: 74, average: 70},
        ],
    },
    distribution: {
        title: '기술다양성 등급 분포',
        grades: ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC', 'CC', 'C'],
        counts: [20, 35, 60, 85, 100, 85, 60, 35, 20],
        onIndex: 4,
    },
} as const

// ── 특허평가 이용 안내(접이식, 펼쳐 둠) ──
const INTRO_PE_GUIDE = {
    id: 'guide',
    title: '특허평가 이용 안내',
    procedureTitle: '이용 절차',
    // term = 굵은 글씨, text = 뒤 설명(사이에 ' — ').
    procedure: [
        {term: '등급평가검색', text: '특허출원번호 또는 특허등록번호를 입력 후 찾고자 하는 특허결과를 검색합니다.'},
        {term: '결과확인', text: '조회한 특허등급의 기본정보를 확인합니다.'},
        {term: '결과보고서', text: '조회된 특허등급의 상세한 결과 보고서를 확인합니다.'},
        {term: '출력', text: '조회된 결과 보고서를 출력합니다.'},
    ],
    sections: [
        {
            title: '평가 기준',
            text: '기술보증기금 고유의 특허등급산출 시스템이 전문가 평가사례를 바탕으로 등급을 매깁니다.',
        },
        {
            title: '재산적 가치가 있는 지식재산',
            text: '특허화된 기술지식은 거래가 가능한 재산으로 화폐적 가치를 지닙니다(OECD, 2006). KPAS는 기술금융 · IP금융 목적에 맞게 ‘매매를 통한 가치 실현 가능성이 높은 지식재산’을 재산적 가치가 있는 지식재산으로 정의하고 평가합니다.',
        },
        {
            title: '조회 화면에서 확인하는 정보',
            text: '등록·출원번호, 발명의 명칭, 출원인 · 등록권리자, IPC코드까지 조회 결과 맨 위에서 확인합니다.',
        },
    ],
} as const

export {INTRO_PE_GUIDE, INTRO_PE_HERO, INTRO_PE_PRINCIPLE, INTRO_PE_RESULT, INTRO_PE_VALUE}
export type {IntroPeGrade, IntroPePlacedLabel}
