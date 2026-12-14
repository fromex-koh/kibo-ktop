// 서비스 소개 4화면 맨 아래 '다른 서비스 소개 보기' 카드 원고 — custom/intro-layout 의 IntroMore 가 쓴다.
// 순서 = 메인 홈과 같은 서비스 순서. 각 화면은 자기 자신(current)을 뺀 나머지 3장을 보여 준다. 사진은 IntroMore 가 key 로 붙인다.

type IntroServiceKey = 'technology-evaluation' | 'patent-evaluation' | 'k-bigx-report' | 'carbon-neutrality'

const INTRO_MORE_TITLE = '다른 서비스 소개 보기'

const INTRO_SERVICES: readonly {
    key: IntroServiceKey
    href: string
    eyebrow: string
    titleLines: readonly string[]
    chips: readonly string[]
}[] = [
    {
        key: 'technology-evaluation',
        href: '/corp/platform/technology-evaluation',
        eyebrow: '기술평가',
        titleLines: ['기업의 기술력과 성장 가능성을', '확인하는 기술평가'],
        chips: ['KTRS-FM', 'Tech-Index', '투자모형'],
    },
    {
        key: 'patent-evaluation',
        href: '/corp/platform/patent-evaluation',
        eyebrow: '특허평가',
        titleLines: ['특허의 가치 실현 가능성을', '확인하는 KPAS'],
        chips: ['KPAS', '특허 등급조회', '결과보고서'],
    },
    {
        key: 'k-bigx-report',
        href: '/corp/platform/k-bigx-report',
        eyebrow: 'K-BIGx 보고서',
        titleLines: ['기술에 대한 혁신 인사이트', 'AI 기반 기업혁신성장 보고서 K-BIGx'],
        chips: ['기업혁신성장 보고서', '기술혁신정보', '혁신성장역량지수'],
    },
    {
        key: 'carbon-neutrality',
        href: '/corp/platform/carbon-neutrality',
        eyebrow: '탄소중립',
        // \u00A0: 좁은 화면에서 줄이 나뉠 때 앞뒤 단어가 떨어지지 않게 붙이는 공백(모션 가이드의 ScrubText 줄바꿈 규칙).
        titleLines: ['탄소감축에서부터 K-택소노미까지,', '한\u00A0번으로 끝내는 탄소중립 플랫폼'],
        chips: ['탄소중립 선도중소기업확인', '개방형 K-택소노미'],
    },
]

export {INTRO_MORE_TITLE, INTRO_SERVICES}
export type {IntroServiceKey}
