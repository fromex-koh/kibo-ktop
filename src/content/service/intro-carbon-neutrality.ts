import {CARBON_REDUCTION_GUIDE_URL} from '@/constants/header-navigation'

// 서비스 소개 > 탄소중립(기업 · 기관 공용) 원고 — components/custom/intro-carbon-neutrality(.tsx · -visuals.tsx)가 쓴다. 문구를 고칠 때는 이 파일만 바꾼다.
// 화면 구성(위에서 아래로): 히어로 → 01 탄소감축부터 K-택소노미까지(기능 알약 · 키워드 검색 | 자가진단 · 이용 대상 카드 흐름)
//   → 02 쉽게 시작하는 이유 3가지 → 03 배출량 진단부터 감축계획까지(Scope 반원 · 5단계 띠 카드 2장)
//   → 04 녹색경제활동 확인(기여 여부 고르기) → 이용 안내(펼침) → 다른 서비스 소개 보기(content/service/intro-more).
// 제목처럼 줄을 나눠 보여 주는 문구는 배열 한 칸 = 한 줄이다(모든 화면 폭에서 같은 자리에서 나뉜다).
// 서비스는 모두 바깥 탄소중립 플랫폼에서 이용한다 — 03 · 04 의 시작 버튼은 새 창으로 열린다.

// 바깥 탄소중립 플랫폼의 진단 안내 화면 주소(탄소감축 진단은 constants/header-navigation 의 CARBON_REDUCTION_GUIDE_URL).
const K_TAXONOMY_GUIDE_URL = 'https://www.kibo.or.kr/carbon/k-taxonomy/guide'

type IntroCnLink = {label: string; href: string}

const CARBON_REDUCTION_START: IntroCnLink = {label: '탄소중립 진단 시작하기', href: CARBON_REDUCTION_GUIDE_URL}
const K_TAXONOMY_START: IntroCnLink = {label: 'K-택소노미 진단 시작하기', href: K_TAXONOMY_GUIDE_URL}

// 반복 재생 그림(키워드 검색 | 자가진단 · 이용 대상 · 03 진단 · 04 기여 여부)의 정지 · 재생 버튼 이름[6.2.2].
const INTRO_CN_MOTION = {
    pauseLabel: '그림 움직임 멈추기',
    playLabel: '그림 움직임 다시 재생',
} as const

// ── 히어로 ──
const INTRO_CN_HERO = {
    titleId: 'intro-cn-title',
    eyebrow: '탄소중립',
    // 줄이 좁아 나뉠 때 끝 두 단어가 떨어지지 않게 붙이는 공백(\u00A0) — '탄소중립 플랫폼' 은 한 덩어리로 넘어간다.
    titleLines: ['탄소감축에서부터 K-택소노미까지,', '한 번으로 끝내는 탄소중립\u00A0플랫폼'],
    // 설명 = 앞 문장 + 굵은 끝 문장.
    description: '기업의 탄소중립 경영혁신과 녹색경제활동을 지원하며 ',
    descriptionStrong: '지속가능한 성장을 뒷받침합니다.',
    imageAlt: '농경지 위에 서 있는 네 대의 풍력 터빈',
} as const

// ── 01 탄소감축부터 K-택소노미까지, 한 곳에서 ──
// 왼쪽 고정 제목 | 오른쪽 항목 3개 — 선도중소기업확인(기능 알약) · 개방형 K-택소노미(키워드 검색 | 자가진단) · 이용 대상(카드 흐름).
// 그림 속 아이콘 · 색은 custom/intro-carbon-neutrality-visuals 가 항목 순서대로 붙인다.
const INTRO_CN_INTRO = {
    id: 'intro',
    titleId: 'intro-cn-intro-title',
    titleLines: ['탄소감축부터 K-택소노미까지,', '한 곳에서'],
    text: 'K-TechON 탄소중립 플랫폼은 기업의 탄소배출 현황을 진단하여 감축계획 수립에 도움을 주고, 한국형 녹색분류체계 적합성 판단을 지원합니다. 정부의 탄소중립 정책에 대응하고 녹색경영 역량을 강화하세요.',
    leader: {
        title: '탄소중립 선도중소기업확인',
        description:
            '중소기업의 탄소감축계획 수립과 탄소중립 경영혁신수준 진단을 통해 탄소중립 선도기업으로의 도약을 지원합니다.',
        ariaLabel:
            '탄소중립 선도중소기업확인 주요 기능: 배출량 진단, 감축계획 수립, 수준 진단, 에너지사용량, 감축 방법론',
        pills: ['배출량 진단', '감축계획 수립', '수준 진단', '에너지사용량', '감축 방법론'],
    },
    taxonomy: {
        title: '개방형 K-택소노미',
        description:
            '기업의 경제활동이 K-택소노미 가이드라인에 부합하는지 쉽고 빠르게 확인하고, 녹색금융에 대한 접근성을 높입니다.',
        ariaLabel:
            '개방형 K-택소노미 예시: 키워드 검색 — 생산 제품 키워드 태양광으로 녹색경제활동 태양광발전 추천 / 자가진단 — 질의응답 8문항으로 녹색경제활동인지 진단',
        keyword: {
            title: '키워드 검색',
            description: '생산 제품 키워드로 녹색경제활동을 추천합니다',
            query: '태양광',
            result: '태양광발전',
            resultCaption: '추천 녹색경제활동',
        },
        selfCheck: {
            title: '자가진단',
            description: '질의응답으로 녹색경제활동인지 진단합니다',
            progressLabel: '질문',
            // 동작 줄이기 · 멈춘 화면에서 보이는 문항 번호.
            current: 6,
            total: 8,
            yes: '예',
            no: '아니요',
        },
    },
    audience: {
        title: '이런 기업에 적합합니다',
        description:
            'K-TechON 탄소중립 플랫폼은 대한민국 탄소중립과 녹색경제활동 확산을 위해 설계되었습니다. 녹색금융 수혜기업, 녹색여신‧녹색채권 취급 금융기관, CBAM 대응 기업, 공급망(Scope3) 소속 제조기업, ESG 공시기업, 택소노미 평가 외부검토기관에 맞습니다.',
        ariaLabel:
            '이런 기업에 적합합니다: 녹색금융 수혜기업, 녹색여신‧녹색채권 취급 금융기관, CBAM 대응 기업, 공급망(Scope3) 소속 제조기업, ESG 공시기업, 택소노미 평가 외부검토기관',
        items: [
            '녹색금융 수혜기업',
            '녹색여신‧녹색채권 취급 금융기관',
            'CBAM 대응 기업',
            '공급망(Scope3) 소속 제조기업',
            'ESG 공시기업',
            '택소노미 평가 외부검토기관',
        ],
    },
} as const

// ── 02 복잡한 계산 없이 쉽게 시작합니다 ──
type IntroCnDiffIcon = 'energy' | 'reduction' | 'checklist'

const INTRO_CN_DIFF = {
    id: 'diff',
    titleId: 'intro-cn-diff-title',
    titleLines: ['복잡한 계산 없이', '쉽게 시작합니다'],
    items: [
        {
            icon: 'energy',
            title: '에너지사용량만으로 배출량 산출',
            description: '복잡하고 어려운 탄소배출량 산출을 에너지사용량 자료만으로 쉽게 산출해 드립니다.',
        },
        {
            icon: 'reduction',
            title: '감축 방법론으로 예상 감축량 확인',
            description: '감축 방법론을 제공하여 기업의 탄소감축활동에 따른 예상 감축량을 확인할 수 있습니다.',
        },
        {
            icon: 'checklist',
            title: '진단표 작성으로 경영혁신 수준 파악',
            description: '간단한 진단표 작성을 통해 기업의 탄소중립 경영혁신 수준을 파악할 수 있습니다.',
        },
    ],
} as const satisfies {items: readonly {icon: IntroCnDiffIcon; title: string; description: string}[]} & Record<
    string,
    unknown
>

// ── 03 배출량 진단부터 감축계획까지 한 번에 ──
// 넓은 그림 한 장에 떠 있는 카드 2장 — 배출량(Scope 1 · 2 · 3 비중 반원, 차례로 강조) · 5단계 진단(한 단계씩 진행). 비중(share)은 예시 값이다.
const INTRO_CN_LEADING = {
    id: 'leading-sme',
    titleId: 'intro-cn-leading-title',
    titleLines: ['배출량 진단부터 감축계획까지 한 번에'],
    texts: [
        '중소기업의 탄소중립 실현에 필요한 분석 기능을 제공합니다.',
        '사업장 온실가스 배출 관리를 통해 탄소중립 계획수립이 필요한 중소기업에서 활용 가능합니다.',
    ],
    action: CARBON_REDUCTION_START,
    note: '*기업의 탄소중립 역량 진단이 5단계로 완료됩니다.',
    ariaLabel:
        '온실가스 배출량을 Scope 1·2·3으로 산정합니다(예시 Scope 1 28%, Scope 2 18%, Scope 3 54%) · 탄소중립 역량 진단이 5단계로 끝납니다: 기업정보 입력, 배출량 산정, 감축잠재량 산정, 감축목표 설정, 평가지표 작성',
    // 제목 = 앞 줄 + [강조 + 뒤 글자].
    scope: {
        titleLines: ['온실가스 배출량을', 'Scope 1·2·3으로 산정합니다'],
        highlight: 'Scope 1·2·3',
        items: [
            {label: 'Scope 1', share: 28},
            {label: 'Scope 2', share: 18},
            {label: 'Scope 3', share: 54},
        ],
    },
    steps: {
        titleLines: ['탄소중립 역량 진단이', '5단계로 끝납니다'],
        highlight: '5단계',
        items: ['기업정보 입력', '배출량 산정', '감축잠재량 산정', '감축목표 설정', '평가지표 작성'],
    },
} as const

// ── 04 녹색경제활동인지 직접 확인합니다 ──
const INTRO_CN_TAXONOMY = {
    id: 'taxonomy',
    titleId: 'intro-cn-taxonomy-title',
    titleLines: ['녹색경제활동인지', '직접 확인합니다'],
    texts: [
        '택소노미 적합성 판단을 위한 모든 과정을 하나의 플랫폼에서 지원합니다.',
        'K-택소노미에서 정하는 녹색경제활동 판단이 필요한 국민 누구나 활용 가능합니다.',
    ],
    action: K_TAXONOMY_START,
    // 결과 그림 — 둘째 줄 = 강조 + 이음말 + 끝말(고르기 전 askEnd → [예]를 고른 뒤 doneEnd).
    result: {
        firstLine: '기업의 경제활동이',
        highlight: '녹색경제활동',
        joiner: '에 ',
        askEnd: '기여하나요?',
        doneEnd: '적합합니다',
        question: '녹색경제활동 기여 여부',
        yes: '예',
        no: '아니요',
        ariaLabel:
            "자가진단 예시: 녹색경제활동 기여 여부에 [예]를 선택하면 '기업의 경제활동이 녹색경제활동에 적합합니다'",
    },
} as const

// ── 탄소중립 플랫폼 이용 안내(접이식, 펼쳐 둠) ── 한 줄 = term + ' — ' + text.
const INTRO_CN_GUIDE = {
    id: 'guide',
    title: '탄소중립 플랫폼 이용 안내',
    sections: [
        {
            title: '기업의 탄소중립 역량 진단이 5단계로 완료됩니다.',
            items: [
                {term: '기업정보 입력', text: '기업 정보 및 현황 자료를 입력합니다.'},
                {term: '배출량 산정', text: '탄소배출 관련 활동자료를 입력합니다.'},
                {term: '감축잠재량 산정', text: '감축방법론에 따른 상세 자료를 입력합니다.'},
                {term: '감축목표 설정', text: '목표 감축율 자가 설정합니다.'},
                {term: '평가지표 작성', text: '감축역량 및 수준 진단을 위한 평가지표를 작성합니다.'},
            ],
        },
        {
            title: '탄소중립 선도중소기업확인 플랫폼 분석 기능',
            items: [
                {
                    term: '배출량 진단',
                    text: '기업의 에너지사용량 등 활동자료 입력을 통해 Scope 1‧2‧3 온실가스 배출량을 산정해 드립니다.',
                },
                {
                    term: '감축계획 수립',
                    text: '기업의 탄소감축 활동에 따른 예상 감축량 산정을 통해 감축계획 수립에 도움을 줍니다.',
                },
                {
                    term: '탄소중립 수준 진단',
                    text: '기업의 현재 상황과 감축 목표 등을 통해 기업의 탄소감축 역량과 수준을 파악할 수 있습니다.',
                },
            ],
        },
        {
            title: '개방형 K-택소노미 플랫폼 기능',
            lead: '이용 목적에 따라 각각의 기능을 활용할 수 있습니다.',
            items: [
                {
                    term: '키워드 검색',
                    text: '제품, 업종코드 등 관련 키워드를 입력하시면, 적합한 녹색경제활동을 추천해 드립니다.',
                },
                {term: '자가진단', text: '간단한 질의응답 과정을 통해 보다 정확한 녹색경제활동을 진단해 드립니다.'},
                {
                    term: '전문평가',
                    text: '택소노미 적합성 평가를 전문적으로 수행하는 외부검토기관을 위한 전문가용 기능을 제공합니다.',
                },
            ],
        },
    ],
} as const satisfies {
    sections: readonly {title: string; lead?: string; items: readonly {term: string; text: string}[]}[]
} & Record<string, unknown>

export {
    INTRO_CN_DIFF,
    INTRO_CN_GUIDE,
    INTRO_CN_HERO,
    INTRO_CN_INTRO,
    INTRO_CN_LEADING,
    INTRO_CN_MOTION,
    INTRO_CN_TAXONOMY,
}
export type {IntroCnDiffIcon, IntroCnLink}
