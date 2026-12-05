import type {Metadata} from 'next'
import Link from 'next/link'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import {formatFontSizeValue, type TierFontSize} from '@/lib/font-size-token'
import tokens from '@tokens'

export const metadata: Metadata = {title: '타이포그래피 (Typography)'}

// 미리보기 표본 — 한글 · 영문 · 숫자를 섞은 짧은 글(표 한 행 안에서 확인).
const PREVIEW_SAMPLE = '가나다 Ag 12'

// 가변폭 · 고정폭 비교 표본 — 좁은 i · 넓은 W 다섯 글자를 두 줄로 두어 줄 너비 차이를 보인다.
const WIDTH_DEMO_LINES = ['iiiii', 'WWWWW']
const FONT_DEMOS = [
    {className: 'font-sans', label: '가변폭 — 글자마다 폭이 다릅니다'},
    {className: 'font-mono', label: '고정폭 — 글자 폭이 모두 같습니다'},
] as const

// 굵기 · 행간 · 자간은 tokens.json 의 이름(bold · tight 등)이라, 표에는 그 이름의 실제 값(700 · 1.4 · 0)을 보여 준다.
type TypographySize = TierFontSize
// size 가 문자열이면 크기가 같은 다른 단계를 가리킨다('body-xl') — 표에는 가리킨 단계의 px 을 보여 준다.
type TypographyToken = {
    size: TypographySize | string
    weight: string
    lineHeight: string
    letterSpacing: string
}

// primitive 맵을 이름→값 조회용 Record 로 받는다(tokens.fontWeight 등이 그대로 대입 가능).
const FONT_WEIGHT: Record<string, number> = tokens.fontWeight
const LINE_HEIGHT: Record<string, number> = tokens.lineHeight
// 자간 — '0' 같은 문자열은 그대로, 숫자는 px 값이다(생성기가 rem 으로 바꾼다).
const LETTER_SPACING: Record<string, string | number> = tokens.letterSpacing
const formatLetterSpacing = (value: string | number | undefined) => (typeof value === 'number' ? `${value}px` : value)
type TypographyEntry = [string, TypographyToken]

// 글자 그룹 — scope 로 두 구획에 나눠 그린다. common = 서비스 화면 공용 스케일, screen = 메인 홈 · 소개 화면 전용.
// 배열 순서가 표 순서다. 토큰은 tokens.json 순서를 유지한 채 첫 매칭 그룹에 담는다.
// 마지막 '기타'는 어디에도 안 걸리는 새 토큰을 받는 자리다(공용 구획 끝에 보인다).
type TypographyGroup = {
    name: string
    description: string
    scope: 'common' | 'screen'
    match: (n: string) => boolean
}
const TYPOGRAPHY_GROUPS: TypographyGroup[] = [
    {name: 'Display', description: '화면에서 가장 큰 표제', scope: 'common', match: (n) => n.startsWith('display-')},
    {name: 'Heading', description: '화면 · 구획 제목', scope: 'common', match: (n) => /^h[1-4]-/.test(n)},
    {name: 'Title', description: '카드 · 항목 제목', scope: 'common', match: (n) => n.startsWith('title-')},
    {name: 'Body', description: '본문', scope: 'common', match: (n) => n.startsWith('body-')},
    {name: 'Caption', description: '보조 설명 · 라벨', scope: 'common', match: (n) => n.startsWith('caption-')},
    {name: 'Micro', description: '아주 작은 글자', scope: 'common', match: (n) => n.startsWith('micro-')},
    {
        name: '버튼 · 배지',
        description: '버튼 · 배지 높이에 맞춘 글자 — 컴포넌트(Button · Badge) 안에서만 씁니다',
        scope: 'common',
        match: (n) => n.startsWith('button-') || n.startsWith('badge-'),
    },
    {
        name: '메인 홈 (typo-main-*)',
        description: '메인 홈에서만 씁니다. 고객사가 준 참고 사이트의 크기 · 자간을 그대로 맞췄습니다',
        scope: 'screen',
        match: (n) => n.startsWith('main-'),
    },
    {
        name: '서비스 소개 (typo-intro-*)',
        description:
            '서비스 소개 4화면(기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립)의 머리말 · 큰 제목 · 수치에서만 씁니다',
        scope: 'screen',
        match: (n) => n.startsWith('intro-'),
    },
    {
        name: '기타',
        description: '아직 그룹이 정해지지 않은 클래스 — 쓰는 곳을 확인해 위 그룹에 넣습니다',
        scope: 'common',
        match: () => true,
    },
]
const formatFontSize = formatFontSizeValue
const groupNameOfTypo = (name: string): string => TYPOGRAPHY_GROUPS.find((group) => group.match(name))?.name ?? '기타'
const TYPOGRAPHY_ENTRIES: TypographyEntry[] = Object.entries(tokens.typography)
const WEIGHT_KEYS = Object.keys(tokens.fontWeight)
const tierOf = (name: string) => {
    const weight = WEIGHT_KEYS.find((key) => name.endsWith(`-${key}`))
    return weight ? name.slice(0, -(weight.length + 1)) : name
}
// 범용 크기 이름(tokens.json fontSize — 'fluid-m' 등). 여러 단계가 같은 크기를 나눠 쓸 때 쓴다.
const FONT_SIZE_NAMES: Record<string, TypographySize> = Object.fromEntries(
    Object.entries(tokens.fontSize).filter(([key]) => !key.startsWith('//')),
)
const sizeOf = (token: TypographyToken): TypographySize => {
    if (typeof token.size !== 'string') return token.size
    const target = token.size
    if (FONT_SIZE_NAMES[target]) return FONT_SIZE_NAMES[target]
    const found = TYPOGRAPHY_ENTRIES.find(([name, t]) => tierOf(name) === target && typeof t.size !== 'string')
    return found && typeof found[1].size !== 'string' ? found[1].size : {mobile: 0, tablet: 0, pc: 0}
}
const TYPOGRAPHY_GROUPED = TYPOGRAPHY_GROUPS.map((group) => ({
    ...group,
    tokens: TYPOGRAPHY_ENTRIES.filter(([name]) => groupNameOfTypo(name) === group.name),
})).filter((group) => group.tokens.length > 0)
const COMMON_GROUPS = TYPOGRAPHY_GROUPED.filter((group) => group.scope === 'common')
const SCREEN_GROUPS = TYPOGRAPHY_GROUPED.filter((group) => group.scope === 'screen')
const countTokens = (groups: typeof TYPOGRAPHY_GROUPED) => groups.reduce((sum, group) => sum + group.tokens.length, 0)
const COMMON_COUNT = countTokens(COMMON_GROUPS)
const SCREEN_COUNT = countTokens(SCREEN_GROUPS)

// 메인 홈 글자의 쓰는 곳 — 크기 · 굵기 · 행간 · 자간은 tokens.json 에서 읽고, 여기에는 쓰는 곳만 적는다.
const TYPO_USAGE: Readonly<Record<string, string>> = {
    'main-slogan-bold': '소개 슬로건(빠르고 간편하게 · 하나의 플랫폼에서) — 화면 폭에 따라 커지는 크기',
    'main-title-bold': '구획 제목(평가 · 보고서 · 기업 · 기관 · 데이터)',
    'main-title-compact-bold': '서비스 목록 제목(화면 카드 옆 좁은 글 칸) — 구획 제목보다 한 단계 작게',
    'main-subtitle-bold': '구획 두 번째 문장(키워드 줄 · 띠 제목 · 데이터 소개 제목)',
    'main-item-title-bold': '카드 · 항목 제목(평가 카드 · 데이터 세 칸 · 서비스 목록 이름)',
    'main-body-regular': '카드 · 항목 설명',
    'main-body-medium': '큰 값 위 이름표(한 줄)',
}

// 공용 스케일과 화면 전용 글자의 차이 — 같은 글자 토큰이 왜 두 갈래로 있는지 읽는 사람이 알 수 있게 나란히 둔다.
const SCALE_KIND_COLUMNS = [
    {key: 'item', header: '구분', align: 'start', rowHeader: true},
    {key: 'common', header: '서비스 화면 공용 스케일', align: 'start'},
    {key: 'screen', header: '메인 홈 · 소개 화면 전용', align: 'start'},
] as const
const SCALE_KIND_ROWS = [
    {
        key: 'where',
        cells: ['쓰는 화면', '모든 서비스 화면', '메인 홈 · 서비스 소개(기업 · 기관 같은 화면)'],
    },
    {
        key: 'basis',
        cells: ['값의 기준', '디자인 시스템 글자 단계', '각 화면 디자인 값(메인 홈은 고객사가 준 참고 사이트 값)'],
    },
    {
        key: 'why',
        cells: [
            '따로 둔 이유',
            '—',
            '연출 화면의 큰 표제 · 수치 · 좁은 자간은 공용 단계로 맞출 수 없어 화면별로 만들었습니다',
        ],
    },
    {
        key: 'responsive',
        cells: [
            '화면 폭에 따라',
            '대부분 같은 크기(Display 계열만 달라짐)',
            '제목 · 이끄는 글이 모바일 · 태블릿 · PC 마다 다른 크기',
        ],
    },
    {
        key: 'edit',
        cells: ['값을 바꾸는 곳', 'tokens.json 의 typography', 'tokens.json 의 typography 중 main-* · intro-*'],
    },
    {
        key: 'new',
        cells: [
            '새 화면을 만들 때',
            '이 스케일에서 먼저 고릅니다',
            '그 화면 밖에서는 쓰지 않습니다(그 화면 디자인이 바뀌면 함께 바뀝니다)',
        ],
    },
] as const

const TYPOGRAPHY_SCALE_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'mobile', header: '크기 (모바일)', align: 'start'},
    {key: 'tablet', header: '크기 (태블릿)', align: 'start'},
    {key: 'pc', header: '크기 (PC)', align: 'start'},
    {key: 'weight', header: '굵기', align: 'start'},
    {key: 'lineHeight', header: '행간', align: 'start'},
    {key: 'letterSpacing', header: '자간', align: 'start'},
] as const

// 그룹 하나 = 표 하나. 미리보기 칸에 실제 typo-* 클래스를 적용한다.
const TYPOGRAPHY_USAGE_COLUMN = {key: 'usage', header: '쓰는 곳', align: 'start'} as const
const TypographyScaleTable = ({
    title,
    description,
    entries,
    headingLevel = 'h4',
}: {
    title: string
    description: string
    entries: TypographyEntry[]
    // 섹션(h2) 바로 아래면 h3, 소제목(h3) 아래면 h4 — 헤딩 레벨을 건너뛰지 않게 한다[6.4.2].
    headingLevel?: 'h3' | 'h4'
}) => {
    const Heading = headingLevel
    // 쓰는 곳이 적힌 그룹(메인 홈)만 '쓰는 곳' 칸을 붙인다.
    const hasUsage = entries.some(([name]) => TYPO_USAGE[name])
    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
                <Heading className="typo-body-xl-bold text-foreground">{title}</Heading>
                <p className="typo-body-l-regular text-label-foreground">{description}</p>
            </div>
            <Table
                size="sm"
                caption={`${title} typo-* 클래스별 미리보기·크기·굵기·행간·자간`}
                columns={hasUsage ? [...TYPOGRAPHY_SCALE_COLUMNS, TYPOGRAPHY_USAGE_COLUMN] : TYPOGRAPHY_SCALE_COLUMNS}
                rows={entries.map(([name, t]) => ({
                    key: name,
                    cells: [
                        <span key="preview" className={`typo-${name} text-foreground whitespace-nowrap`}>
                            {PREVIEW_SAMPLE}
                        </span>,
                        <CopyChip key="class" value={`typo-${name}`} />,
                        <span key="mobile" className="text-muted-foreground font-mono">
                            {formatFontSize(sizeOf(t).mobile)}
                        </span>,
                        <span key="tablet" className="text-muted-foreground font-mono">
                            {formatFontSize(sizeOf(t).tablet)}
                        </span>,
                        <span key="pc" className="text-muted-foreground font-mono">
                            {formatFontSize(sizeOf(t).pc)}
                        </span>,
                        <span key="weight" className="text-muted-foreground font-mono">
                            {FONT_WEIGHT[t.weight]}
                        </span>,
                        <span key="lineHeight" className="text-muted-foreground font-mono">
                            {LINE_HEIGHT[t.lineHeight]}
                        </span>,
                        <span key="letterSpacing" className="text-muted-foreground font-mono">
                            {formatLetterSpacing(LETTER_SPACING[t.letterSpacing])}
                        </span>,
                        ...(hasUsage
                            ? [
                                  <span key="usage" className="text-muted-foreground">
                                      {TYPO_USAGE[name] ?? ''}
                                  </span>,
                              ]
                            : []),
                    ],
                }))}
            />
        </div>
    )
}

// 메인 홈 화면 전용 글자 클래스 — typo-* 토큰이 아니라 그 화면 CSS(src/styles/main-home*.css)에 둔 클래스다.
// 크기가 화면 폭 · 높이에 따라 달라지는 연출용 글자라 화면 CSS 에서 정한다. 그 CSS 를 고치면 이 표도 함께 고친다.
// 화면 CSS 는 메인 홈 page.tsx 에서만 import 하므로 가이드에서는 미리보기 없이 값만 보인다.
type ScreenTypeValue = {value: string; note?: string}
type ScreenTypeRow = {
    className: string
    area: string
    mobile: ScreenTypeValue
    tablet: ScreenTypeValue
    pc: ScreenTypeValue
    weight: ScreenTypeValue
    lineHeight: ScreenTypeValue
    letterSpacing: ScreenTypeValue
    usage: string
}
const MAIN_HOME_SCREEN_TYPE_ROWS: ScreenTypeRow[] = [
    {
        className: 'main-select-eye',
        area: '소개 › 노트북',
        mobile: {value: '숨김'},
        tablet: {value: '15px'},
        pc: {value: '15px'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.4', note: '--raw-line-height-tight'},
        letterSpacing: {value: '기본'},
        usage: '카드 위 작은 글(모델명)',
    },
    {
        className: 'main-select-name',
        area: '소개 › 노트북',
        mobile: {value: '64px(K-BIGx 60px)'},
        tablet: {value: '44px'},
        pc: {value: '44px'},
        weight: {value: '모바일 800', note: '--raw-font-weight-extrabold'},
        lineHeight: {value: '1.3', note: '--raw-line-height-snug'},
        letterSpacing: {value: '-0.03em', note: '44px → -1.32px'},
        usage: '서비스명',
    },
    {
        className: 'main-select-desc',
        area: '소개 › 노트북',
        mobile: {value: '숨김'},
        tablet: {value: '16px'},
        pc: {value: '16px'},
        weight: {value: '500', note: '--raw-font-weight-medium'},
        lineHeight: {value: '1.65', note: '26.4px'},
        letterSpacing: {value: '기본'},
        usage: '서비스 설명(줄바꿈 고정 — 콘텐츠 배열 한 칸 = 한 줄)',
    },
    {
        className: 'text-main-feature-marquee',
        area: '평가 · 보고서 › 흐르는 키워드 띠',
        mobile: {value: '26 ~ 44px', note: 'clamp(26px, 3vw, 44px)'},
        tablet: {value: '〃'},
        pc: {value: '〃'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.4', note: '--raw-line-height-tight'},
        letterSpacing: {value: '기본'},
        usage: '흐르는 키워드',
    },
    {
        className: 'text-main-stats-title',
        area: '데이터 › 제목 · 큰 값',
        mobile: {value: '~28px', note: 'min(28px, 7.4vw)'},
        tablet: {value: '44px'},
        pc: {value: '44 ~ 56px', note: 'clamp(44px, 3.9vw, 56px)'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.3', note: '--raw-line-height-snug'},
        letterSpacing: {value: '-1px', note: '--raw-letter-spacing-heading'},
        usage: '구획 제목',
    },
    {
        className: 'text-main-stats-label',
        area: '데이터 › 제목 · 큰 값',
        mobile: {value: '14px'},
        tablet: {value: '16px'},
        pc: {value: '17px'},
        weight: {value: '600', note: '--raw-font-weight-semibold'},
        lineHeight: {value: '1.5', note: '--raw-line-height-normal'},
        letterSpacing: {value: '-0.3px', note: '--raw-letter-spacing-text'},
        usage: '큰 값 위 이름',
    },
    {
        className: 'text-main-stat-value',
        area: '데이터 › 제목 · 큰 값',
        mobile: {value: '40 ~ 56px', note: 'clamp(40px, 11vw, 56px)'},
        tablet: {value: '56 ~ 120px', note: 'clamp(56px, 8vw, 120px)'},
        pc: {value: '48 ~ 115px', note: 'clamp(48px, min(8vw, 12.5vh), 115px)'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.15', note: '--raw-line-height-display'},
        letterSpacing: {value: '-2px', note: '--raw-letter-spacing-display'},
        usage: '가운데 큰 값',
    },
    {
        className: 'text-main-stat-unit',
        area: '데이터 › 제목 · 큰 값',
        mobile: {value: '20 ~ 28px', note: 'clamp(20px, 5.6vw, 28px)'},
        tablet: {value: '28 ~ 52px', note: 'clamp(28px, 3.4vw, 52px)'},
        pc: {value: '24 ~ 52px', note: 'clamp(24px, min(3.4vw, 5.2vh), 52px)'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '기본'},
        letterSpacing: {value: '-1px', note: '--raw-letter-spacing-heading'},
        usage: '큰 값 단위(건)',
    },
    {
        className: 'text-main-stats-intro-title',
        area: '데이터 › 소개 · 세 칸',
        mobile: {value: '19px'},
        tablet: {value: '26px'},
        pc: {value: '24 ~ 26px', note: 'clamp(24px, 1.8vw, 26px)'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.4', note: '--raw-line-height-tight'},
        letterSpacing: {value: '-0.5px', note: '--raw-letter-spacing-subheading'},
        usage: '소개 제목',
    },
    {
        className: 'text-main-stats-body',
        area: '데이터 › 소개 · 세 칸',
        mobile: {value: '14px'},
        tablet: {value: '16px'},
        pc: {value: '15px'},
        weight: {value: '400', note: '--raw-font-weight-regular'},
        lineHeight: {value: '1.6', note: '--raw-line-height-relaxed'},
        letterSpacing: {value: '-0.3px', note: '--raw-letter-spacing-text'},
        usage: '소개 설명 · 세 칸 설명',
    },
    {
        className: 'text-main-stats-point-title',
        area: '데이터 › 소개 · 세 칸',
        mobile: {value: '15px'},
        tablet: {value: '18px'},
        pc: {value: '18px'},
        weight: {value: '600', note: '--raw-font-weight-semibold'},
        lineHeight: {value: '1.5', note: '--raw-line-height-normal'},
        letterSpacing: {value: '-0.3px', note: '--raw-letter-spacing-text'},
        usage: '세 칸 제목',
    },
    {
        className: 'text-main-gallery-title',
        area: '플랫폼 › 두 문구',
        mobile: {value: '36px'},
        tablet: {value: '48px'},
        pc: {value: '48 ~ 64px', note: '--gal-title'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.28'},
        letterSpacing: {value: '-0.02em'},
        usage: '두 문구 제목',
    },
    {
        className: 'text-main-gallery-body',
        area: '플랫폼 › 두 문구',
        mobile: {value: '16px'},
        tablet: {value: '16px'},
        pc: {value: '16 ~ 18px', note: '--gal-body'},
        weight: {value: '400'},
        lineHeight: {value: '1.6', note: '--raw-line-height-relaxed'},
        letterSpacing: {value: '-0.02em'},
        usage: '두 문구 설명',
    },
    {
        className: 'text-main-gallery-name',
        area: '플랫폼 › 카드 속 글자',
        mobile: {value: '36px'},
        tablet: {value: '36px'},
        pc: {value: '36px'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.25', note: '--raw-line-height-heading'},
        letterSpacing: {value: '-2px'},
        usage: '서비스 세로 카드 이름',
    },
    {
        className: 'text-main-gallery-big',
        area: '플랫폼 › 카드 속 글자',
        mobile: {value: '28px'},
        tablet: {value: '28px'},
        pc: {value: '28px'},
        weight: {value: '600', note: '--raw-font-weight-semibold'},
        lineHeight: {value: '1.15', note: '--raw-line-height-display'},
        letterSpacing: {value: '-2px'},
        usage: '수치 타일 큰 수치 · 단어 제목',
    },
    {
        className: 'text-main-gallery-unit',
        area: '플랫폼 › 카드 속 글자',
        mobile: {value: '14px'},
        tablet: {value: '14px'},
        pc: {value: '14px'},
        weight: {value: '600', note: '--raw-font-weight-semibold'},
        lineHeight: {value: '—'},
        letterSpacing: {value: '-0.5px'},
        usage: '큰 수치 단위',
    },
    {
        className: 'text-main-start-title',
        area: '시작하기 › 제목',
        mobile: {value: '30px'},
        tablet: {value: '30 ~ 56px', note: 'clamp(30px, 3.9vw, 56px)'},
        pc: {value: '56px'},
        weight: {value: '700', note: '--raw-font-weight-bold'},
        lineHeight: {value: '1.3', note: '--raw-line-height-snug'},
        letterSpacing: {value: '-0.02em'},
        usage: '구획 제목',
    },
]
const MAIN_HOME_SCREEN_TYPE_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'area', header: '구획', align: 'start'},
    {key: 'mobile', header: '크기 (모바일)', align: 'start'},
    {key: 'tablet', header: '크기 (태블릿)', align: 'start'},
    {key: 'pc', header: '크기 (PC)', align: 'start'},
    {key: 'weight', header: '굵기', align: 'start'},
    {key: 'lineHeight', header: '행간', align: 'start'},
    {key: 'letterSpacing', header: '자간', align: 'start'},
    {key: 'usage', header: '쓰는 곳', align: 'start'},
] as const
const ScreenTypeCell = ({value, note}: ScreenTypeValue) => (
    <span className="text-muted-foreground flex flex-col font-mono whitespace-nowrap">
        <span>{value}</span>
        {note ? <span className="typo-body-m-regular text-foreground-subtle">{note}</span> : null}
    </span>
)

const RULE_ITEMS = [
    <>
        글자 크기 · 굵기 · 행간 · 자간은 <code>typo-*</code> 하나로 지정합니다.
    </>,
    <>
        <code>typo-*</code> 와 <code>text-*</code>(크기) · <code>font-*</code> · <code>leading-*</code> ·{' '}
        <code>tracking-*</code> 를 한 요소에 겹쳐 쓰지 않습니다. 예: <code>typo-h4-bold text-3xl</code> ✕
        <br />색 <code>text-foreground</code> 등은 함께 씁니다. 예: <code>typo-h4-bold text-foreground</code>
    </>,
    <>
        크기는 클래스 안에서 화면 폭에 따라 바뀝니다. <code>md:typo-h4-bold</code> 처럼 접두사를 붙이면 동작하지
        않습니다.
    </>,
    <>
        헤딩 레벨(<code>h1</code>~<code>h4</code>)은 문서 구조로 고르고, 크기는 <code>typo-*</code> 로 맞춥니다.
    </>,
    <>
        메인 홈 · 소개 전용 클래스(<code>typo-main-*</code> · <code>typo-intro-*</code>)는 그 화면 밖에서 쓰지 않습니다.
    </>,
    <>
        글자 크기에 비례하는 <code>em</code> 단위는 쓰지 않습니다. 자간 · 여백은 <code>rem</code> 토큰과{' '}
        <code>--spacing()</code> 으로 적습니다.
    </>,
    <>
        <code>text-*</code> · <code>font-*</code> 기본 유틸은 <code>ui/</code> 셸과 <code>theme/</code> 안에서만
        씁니다(그림 속 작은 글자 등).
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>typography</code> 에 크기 · 굵기 · 행간 · 자간 이름을 적습니다. 크기는 모바일 · 태블릿 · PC 를
                모두 적습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>typo-* 클래스를 다시 만듭니다. 없는 이름을 가리키면 여기서 멈춥니다.</>},
    {
        command: 'yarn verify',
        description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 자동으로 갱신됩니다.</>,
    },
] as const

const FONT_DOC_LINK = (
    <Link href="/component-guide/font" className="text-primary-strong underline underline-offset-4">
        폰트 (Font)
    </Link>
)

const TypographyGuidePage = () => (
    <GuidePageShell
        title="타이포그래피 (Typography)"
        description="제목 · 본문 · 라벨 · 캡션에 쓰는 typo-* 클래스입니다. 크기 · 굵기 · 행간 · 자간을 한 번에 적용합니다."
        related={['/component-guide/font']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    <code>typo-&lt;단계&gt;-&lt;굵기&gt;</code> 클래스 하나로 글자 모양을 정합니다.
                    <br />
                    재료가 되는 원시값 · 글꼴 파일은 {FONT_DOC_LINK} 에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="만들어지는 흐름">
                    <p className="border-primary/30 bg-primary-subtle text-foreground overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        tokens.json typography (px) → yarn tokens → typo-* (rem)
                    </p>
                </GuideSubBlock>
                <GuideSubBlock
                    title="공용 · 전용"
                    description="서비스 화면은 공용 단계를 쓰고, 메인 홈 · 소개 화면만 전용 클래스를 씁니다."
                >
                    <Table
                        size="md"
                        caption="서비스 화면 공용 단계와 메인 홈 · 소개 화면 전용 글자의 차이"
                        columns={SCALE_KIND_COLUMNS}
                        rows={SCALE_KIND_ROWS.map((row) => ({
                            key: row.key,
                            cells: row.cells.map((cell, index) => (
                                <span key={cell} className={index ? 'text-label-foreground' : 'text-foreground'}>
                                    {cell}
                                </span>
                            )),
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="글꼴"
                    description={
                        <>
                            기본 <code>font-sans</code>(Pretendard)는 따로 적지 않아도 적용됩니다. 코드 · 고정폭이
                            필요한 곳에만 <code>font-mono</code> 를 씁니다.
                        </>
                    }
                >
                    {/* font-sans(가변폭) vs font-mono(고정폭) — 같은 5글자 두 줄의 렌더 너비를 나란히 비교 */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {FONT_DEMOS.map((demo) => (
                            <div
                                key={demo.className}
                                className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5"
                            >
                                <div className="flex flex-wrap items-center gap-2">
                                    <CopyChip value={demo.className} />
                                    <span className="typo-body-l-regular text-label-foreground">{demo.label}</span>
                                </div>
                                <div className="flex flex-col items-start gap-1.5">
                                    {WIDTH_DEMO_LINES.map((line) => (
                                        <span
                                            key={line}
                                            className={`bg-primary-subtle text-foreground typo-body-l-regular inline-block w-fit rounded px-1.5 py-0.5 ${demo.className}`}
                                        >
                                            {line}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    서비스 화면이 쓰는 클래스 {COMMON_COUNT}개입니다. 미리보기에 그 클래스가 실제로 적용되어 있습니다.
                    <br />
                    크기는 px 입니다. 모바일 · 태블릿 · PC 값이 다르면 화면 폭에 따라 바뀝니다.
                </>
            }
        >
            <div className="flex flex-col gap-8">
                {COMMON_GROUPS.map((group) => (
                    <TypographyScaleTable
                        key={group.name}
                        title={group.name}
                        description={group.description}
                        entries={group.tokens}
                        headingLevel="h3"
                    />
                ))}
            </div>
        </GuideSection>

        <GuideSection name="전용 값">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`메인 홈 · 소개 화면 typo-* · ${SCREEN_COUNT}개`}
                    description="적힌 화면에서만 씁니다. 서비스 화면에는 공용 단계를 씁니다."
                >
                    <div className="flex flex-col gap-8">
                        {SCREEN_GROUPS.map((group) => (
                            <TypographyScaleTable
                                key={group.name}
                                title={group.name}
                                description={group.description}
                                entries={group.tokens}
                            />
                        ))}
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title={`메인 홈 화면 CSS 클래스 · ${MAIN_HOME_SCREEN_TYPE_ROWS.length}개`}
                    description={
                        <>
                            <code>src/styles/main-home*.css</code> 에 둔 클래스입니다. 크기가 화면 폭 · 높이에 따라
                            달라져 화면 CSS 에서 정하고, 굵기 · 행간 · 자간은 같은 토큰을 씁니다.
                            <br />그 CSS 를 고치면 이 표도 함께 고칩니다.
                        </>
                    }
                >
                    <Table
                        size="sm"
                        caption="메인 홈 화면 전용 글자 클래스별 크기·굵기·행간·자간"
                        columns={MAIN_HOME_SCREEN_TYPE_COLUMNS}
                        rows={MAIN_HOME_SCREEN_TYPE_ROWS.map((row) => ({
                            key: row.className,
                            cells: [
                                <CopyChip key="class" value={row.className} />,
                                <span key="area" className="text-muted-foreground whitespace-nowrap">
                                    {row.area}
                                </span>,
                                <ScreenTypeCell key="mobile" {...row.mobile} />,
                                <ScreenTypeCell key="tablet" {...row.tablet} />,
                                <ScreenTypeCell key="pc" {...row.pc} />,
                                <ScreenTypeCell key="weight" {...row.weight} />,
                                <ScreenTypeCell key="lineHeight" {...row.lineHeight} />,
                                <ScreenTypeCell key="letterSpacing" {...row.letterSpacing} />,
                                <span key="usage" className="text-muted-foreground whitespace-nowrap">
                                    {row.usage}
                                </span>,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="역할별 자간 (tracking-*)"
                    description={
                        <>
                            <code>typo-*</code> 로 표현할 수 없는 자간을 정해진 요소에만 덧붙입니다.
                            <br />
                            값과 쓰는 곳은 {FONT_DOC_LINK} 에 있습니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap gap-2">
                        {Object.keys(tokens.tracking).map((name) => (
                            <CopyChip key={name} value={`tracking-${name}`} />
                        ))}
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default TypographyGuidePage
