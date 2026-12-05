import type {Metadata} from 'next'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '간격 (Spacing)'}

// 간격 — base(4px) × N 무한 스케일. 자주 쓰는 4px~80px 구간을 base 배수(N=1~20)로 빠짐없이 보여 준다.
// padding·margin·gap 어디에나 같은 N 이 적용되므로, 축약형(p-*/m-*/gap-*)뿐 아니라 방향별
// 클래스(px-*·py-*·pt-*·pr-*·pb-*·pl-* 등)도 개발자가 바로 찾아 복사할 수 있게 그룹으로 나눠 노출한다.
const MAX_MULTIPLE = 20
const multiples = Array.from({length: MAX_MULTIPLE}, (_, i) => i + 1)
const SPACING_GROUPS = [
    {label: 'Padding', prefixes: ['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl']},
    {label: 'Margin', prefixes: ['m', 'mx', 'my', 'mt', 'mr', 'mb', 'ml']},
    {label: 'Gap', prefixes: ['gap', 'gap-x', 'gap-y']},
]

// 메인 홈 안쪽 여백 단계 — 모서리 단계(/component-guide/radius '메인 홈 모서리 단계')와 짝. 정의는 globals.css § 2(@theme) · § 3(:root 화면 폭별 값).
const MAIN_PADDING_ROWS = [
    {
        className: 'p-main-control',
        values: '12',
        usage: '말풍선 · 값 덩어리 · 그림 속 작은 판',
        radius: 'rounded-main-control 12',
    },
    {
        className: 'p-main-inset',
        values: '16 · md 20 · xl 24',
        usage: '카드 안 판(점수 카드) · PC 평가 카드 줄',
        radius: 'rounded-main-inset',
    },
    {
        className: 'p-main-card',
        values: '24 · md 28',
        usage: '낱장 카드 · 타일(태블릿 · 모바일 평가 카드)',
        radius: 'rounded-main-card',
    },
    {className: 'p-main-panel', values: '28 · md 32 · xl 40', usage: '큰 판 · 상자', radius: 'rounded-main-panel'},
    {className: 'py-main-section', values: '96 · md 128 · xl 180', usage: '구획 위아래 여백', radius: '—'},
] as const
const MAIN_PADDING_COLUMNS = [
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'value', header: '여백(모바일 · 태블릿 · PC)', align: 'start'},
    {key: 'usage', header: '쓰임', align: 'start'},
    {key: 'radius', header: '짝 모서리', align: 'start'},
] as const

const SPACING_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', wrap: true, rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
] as const

// 명명 크기(size) — base 배수가 아니라 이름으로 부르는 고정 크기다. 생성기가 --spacing-<이름> 으로
// 등록하므로 간격과 같은 유틸리티 문법을 쓴다(h-control-h-md · size-icon-md · w-sidebar-w).
// tokens.json 에서 직접 그리므로 토큰을 추가하면 이 표에 자동으로 나온다.
// 변수명은 토큰명에서 그대로 유도되므로(--ds-spacing-<이름>) 컬럼으로 두지 않고 설명에 적는다.
const SIZE_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'token', header: '토큰 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
] as const

// 값이 숫자면 px, 문자열이면 둘 중 하나다 — 단위가 붙었으면 px 로 환산할 수 없는 CSS 리터럴(예: 80dvh),
// 아니면 다른 size 키 참조(예: header-top → header-h). 참조는 따라가 실제 px 로 보여준다.
const SIZE_VALUES: Record<string, number | string> = tokens.size
const isCssLiteral = (value: string) => /^-?(\d+\.?\d*|\.\d+)[a-z%]+$/i.test(value)
const resolveSizePx = (value: number | string, depth = 0): number | undefined => {
    if (typeof value === 'number') return value
    if (depth > 4 || isCssLiteral(value)) return undefined
    const referenced = SIZE_VALUES[value]
    return referenced === undefined ? undefined : resolveSizePx(referenced, depth + 1)
}

// 유리 재질 크기 — 유리 배지 안에서만 쓴다. 공용 표와 나눠 보여 준다.
const GLASS_SIZE_USAGE: Readonly<Record<string, string>> = {
    'glass-item-x': '유리 배지 좌우 여백',
    'glass-badge-h': '유리 배지 높이',
    'glass-badge-h-mobile': '유리 배지 높이(모바일)',
}
const isGlassSize = (name: string) => name.startsWith('glass-')
const COMMON_SIZE_ENTRIES = Object.entries(SIZE_VALUES).filter(([name]) => !isGlassSize(name))
const GLASS_SIZE_ENTRIES = Object.entries(SIZE_VALUES).filter(([name]) => isGlassSize(name))

// 메인 홈 · 소개 화면 전용 간격 · 크기 — globals.css 의 @theme inline · @utility. 화면 높이 · 폭에 맞춘 계산식이라
// 값 대신 이름과 쓰는 곳만 적는다(값은 globals.css 의 주석). 클래스 앞 접두사(p- · mt- · h- 등)는 이름에 붙어 있다.
const SCREEN_SPACING_GROUPS = [
    {
        screen: '메인 홈',
        where: 'theme/main-home*.variants',
        names: [
            'h-main-stage · w-main-stage-window',
            'pr-main-feature-marquee',
            'mt-main-services-list · py-main-service-item',
            'pt-main-stats-gap · pt-main-stats-center',
            'pb-main-stats-row · pb-main-stat-char',
            'h-main-gallery',
        ],
    },
    {
        screen: '서비스 소개 4화면',
        where: 'theme/intro-layout.variants · theme/intro-<화면>.variants',
        names: [
            '*-intro-split · *-bullet-dot(공용 배치)',
            '*-intro-bx-deck · -deck-gap · -deck-wide · -head · -shot · mt-intro-bx-shot-scroll(K-BIGx 보고서)',
        ],
    },
    {
        screen: '메인 홈 · 서비스 소개 공용',
        where: 'theme/scroll-text.variants',
        names: ['*-split-rise(글자가 줄 단위로 떠오르는 거리)'],
    },
] as const
const SCREEN_SPACING_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true, wrap: true},
    {key: 'where', header: '쓰는 곳', align: 'start'},
] as const

// 컨트롤 높이 한 줄 요약 — 큰 것부터. 문장에 숫자를 직접 적지 않고 토큰에서 뽑는다(2xs 처럼 단계가 늘어도 따라온다).
const CONTROL_HEIGHT_PREFIX = 'control-h-'
const CONTROL_HEIGHTS = Object.entries(SIZE_VALUES)
    .filter(([name, value]) => name.startsWith(CONTROL_HEIGHT_PREFIX) && typeof value === 'number')
    .map(([name, value]) => ({step: name.slice(CONTROL_HEIGHT_PREFIX.length), px: Number(value)}))
    .sort((a, b) => b.px - a.px)

// 이름만으로 쓰임을 알기 어려운 토큰 — 표에서 찾기 전에 먼저 읽도록 따로 풀어 둔다.
const SPECIAL_SIZE_TOKENS = [
    {name: 'action-check', description: 'ActionCheck와 ViewportFitLayout 장식의 최대 크기'},
    {name: 'viewport-fit-decorative-min', description: '낮은 화면에서 그 장식이 줄어드는 최소 크기'},
    {name: 'modal-max-h', description: '다이얼로그 최대 높이. 넘치는 내용은 안에서 스크롤됩니다'},
    {
        name: 'header-top · sidebar-pl',
        description:
            'SidebarLayout 헤더 높이 · 사이드바 폭의 참조 값. 서비스 화면의 사이트 헤더 높이는 top-site-header(--spacing-site-header — 모바일 56 · md 이상 64)를 씁니다',
    },
] as const

// 간격과 크기 구분 — 무엇을 쓰는지 한 표로 나란히 둔다.
const KIND_COLUMNS = [
    {key: 'kind', header: '구분', align: 'start', rowHeader: true},
    {key: 'class', header: '쓰는 법', align: 'start'},
    {key: 'note', header: '설명', align: 'start', wrap: true},
] as const

const KIND_ROWS = [
    {
        key: 'spacing',
        cells: [
            '여백 · 요소 간격',
            <code key="class">p-4 · mx-6 · gap-8</code>,
            `숫자 유틸리티. 1 = ${tokens.spacingBase}px`,
        ],
    },
    {
        key: 'size',
        cells: [
            '컴포넌트 고정 크기',
            <code key="class">h-control-h-md · size-icon-md</code>,
            '이름이 있는 크기 토큰. 접두사(size- · h- · w- · min-w- · max-h-) + 토큰명',
        ],
    },
    {
        key: 'css',
        cells: [
            '직접 쓰는 CSS',
            <code key="class">--spacing(4) · var(--ds-spacing-토큰명)</code>,
            '간격은 --spacing(n), 크기 토큰은 var(--ds-spacing-토큰명). px · rem 을 직접 적지 않습니다',
        ],
    },
] as const

const RULE_ITEMS = [
    <>간격은 {tokens.spacingBase}px 배수 유틸리티를 씁니다. 대괄호로 px 을 직접 적는 임의 값은 쓰지 않습니다.</>,
    <>
        요소 사이 간격은 margin 보다 Flex · Grid 의 <code>gap-*</code> 을 먼저 씁니다. [NA-010]
    </>,
    <>아이콘 · 컨트롤 높이처럼 의미가 있는 크기는 숫자 대신 크기 토큰을 씁니다. [PB-10]</>,
    <>
        손으로 쓰는 CSS 는 <code>--spacing(n)</code> 으로 적고 <code>{'/* 16px */'}</code> 처럼 px 주석을 함께 적습니다.
        [PB-19]
    </>,
    <>유리 재질 · 메인 홈 · 소개 화면 전용 값은 그 화면 밖에서 쓰지 않습니다.</>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                간격 단위는 <code>spacingBase</code>, 크기 토큰은 <code>size</code> 를 고칩니다. 크기는 px 숫자로
                적습니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>CSS 를 다시 만듭니다.</>},
    {
        command: 'globals.css',
        description: (
            <>
                메인 홈 여백 단계(<code>--spacing-main-*</code>)와 화면 배치 값만 여기서 바꿉니다.
            </>
        ),
    },
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 갱신됩니다.</>},
] as const

const SpacingGuidePage = () => (
    <GuidePageShell
        title="간격 (Spacing)"
        description={<>{tokens.spacingBase}px 배수 간격과 이름으로 부르는 고정 크기입니다.</>}
        related={['/component-guide/grid', '/component-guide/radius']}
    >
        <GuideSection name="적용 방식" description="여백은 숫자 유틸리티, 컴포넌트 크기는 이름이 있는 토큰을 씁니다.">
            <Table size="md" caption="간격과 크기를 쓰는 법" columns={KIND_COLUMNS} rows={KIND_ROWS} />
        </GuideSection>

        <GuideSection name="단계 (서비스 화면 공용)">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`간격 · 1 ~ ${MAX_MULTIPLE}`}
                    description={
                        <>
                            숫자 1이 {tokens.spacingBase}px입니다. padding · margin · gap · width · height 모두
                            같습니다.
                            <br />
                            표에 없는 큰 숫자도 그대로 씁니다. 예: <code>w-96</code> = {96 * tokens.spacingBase}px
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="Spacing 1~20의 미리보기, 유틸리티와 px 값"
                        columns={SPACING_COLUMNS}
                        rows={multiples.map((n) => ({
                            key: String(n),
                            cells: [
                                // 간격 값 크기의 정사각형(N × N) — 디자인 시스템 간격 토큰 표의 일반적인 표기다.
                                <span
                                    key="preview"
                                    aria-hidden="true"
                                    className="bg-destructive/15 border-destructive/40 block border"
                                    style={{
                                        width: `calc(var(--spacing) * ${n})`,
                                        height: `calc(var(--spacing) * ${n})`,
                                    }}
                                />,
                                <div key="class" className="flex flex-col gap-2">
                                    {SPACING_GROUPS.map((group) => (
                                        <div key={group.label} className="flex flex-wrap items-center gap-2">
                                            <span className="text-muted-foreground w-14 shrink-0">{group.label}</span>
                                            {group.prefixes.map((prefix) => (
                                                <CopyChip key={prefix} value={`${prefix}-${n}`} />
                                            ))}
                                        </div>
                                    ))}
                                </div>,
                                <span key="value" className="text-foreground-subtle font-mono">
                                    {n * tokens.spacingBase}px
                                </span>,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`고정 크기 · ${COMMON_SIZE_ENTRIES.length}개`}
                    description="아이콘 · 컨트롤 · 레이아웃처럼 이름으로 부르는 크기입니다. 토큰명 앞에 접두사를 붙여 씁니다."
                >
                    <p className="border-primary/30 bg-primary-subtle text-foreground overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        size- · h- · w- · min-w- · max-h- + 토큰명 → h-control-h-md
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5">
                            <h4 className="typo-body-xl-bold text-foreground">컨트롤 높이</h4>
                            <dl className="border-subtle-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border-t pt-3">
                                {CONTROL_HEIGHTS.map(({step, px}) => (
                                    <div key={step} className="contents">
                                        <dt className="text-foreground font-mono text-sm font-semibold">
                                            {CONTROL_HEIGHT_PREFIX}
                                            {step}
                                        </dt>
                                        <dd className="text-label-foreground font-mono text-sm">{px}px</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5">
                            <h4 className="typo-body-xl-bold text-foreground">쓰임이 정해진 토큰</h4>
                            <dl className="border-subtle-3 flex flex-col gap-3 border-t pt-3">
                                {SPECIAL_SIZE_TOKENS.map((token) => (
                                    <div key={token.name} className="flex flex-col gap-0.5">
                                        <dt className="text-foreground font-mono text-sm font-semibold">
                                            {token.name}
                                        </dt>
                                        <dd className="text-label-foreground">{token.description}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                    <Table
                        size="md"
                        caption="고정 크기 토큰의 미리보기와 값"
                        columns={SIZE_COLUMNS}
                        rows={COMMON_SIZE_ENTRIES.map(([name, value]) => {
                            const px = resolveSizePx(value)

                            return {
                                key: name,
                                cells: [
                                    // 미리보기 막대는 px 로 환산되는 값에만 그린다 — 화면 기준 값(80dvh 등)은
                                    // 표 안에서 길이를 비교할 기준이 없어 막대가 의미를 갖지 못한다.
                                    px === undefined ? (
                                        <span key="preview" className="text-muted-foreground font-mono">
                                            —
                                        </span>
                                    ) : (
                                        <span
                                            key="preview"
                                            aria-hidden="true"
                                            className="bg-destructive/15 border-destructive/40 block h-3 max-w-full rounded-xs border"
                                            style={{width: `var(--ds-spacing-${name})`}}
                                        />
                                    ),
                                    <CopyChip key="token" value={name} />,
                                    <span key="value" className="text-foreground-subtle font-mono">
                                        {px === undefined ? '' : `${px}px`}
                                        {typeof value === 'string' ? (
                                            <span className={px === undefined ? undefined : 'text-muted-foreground'}>
                                                {isCssLiteral(value) ? value : ` · ${value} 참조`}
                                            </span>
                                        ) : null}
                                    </span>,
                                ],
                            }
                        })}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="전용 값" description="적힌 곳에서만 씁니다. 서비스 화면에는 공용 단계 · 토큰을 씁니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="유리 재질 (glass-*)"
                    description={
                        <>
                            메인 홈 ③ 데이터 유리 배지 안에서만 씁니다. 값은 <code>tokens.json</code> 의{' '}
                            <code>size</code> 에서 바꿉니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="유리 재질 크기 토큰과 쓰는 곳"
                        columns={[...SIZE_COLUMNS, {key: 'usage', header: '쓰는 곳', align: 'start'}]}
                        rows={GLASS_SIZE_ENTRIES.map(([name, value]) => ({
                            key: name,
                            cells: [
                                <span
                                    key="preview"
                                    aria-hidden="true"
                                    className="bg-destructive/15 border-destructive/40 block h-3 max-w-full rounded-xs border"
                                    style={{width: `var(--ds-spacing-${name})`}}
                                />,
                                <CopyChip key="token" value={name} />,
                                <span key="value" className="text-foreground-subtle font-mono">
                                    {resolveSizePx(value)}px
                                </span>,
                                <span key="usage" className="text-label-foreground">
                                    {GLASS_SIZE_USAGE[name] ?? ''}
                                </span>,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`메인 홈 안쪽 여백 (p-main-*) · ${MAIN_PADDING_ROWS.length}개`}
                    description={
                        <>
                            모서리 단계(<code>rounded-main-*</code>)와 짝입니다. 요소가 클수록 모서리도 여백도 큽니다.
                            <br />
                            <code>px-</code> · <code>pt-</code> 등 방향형도 생성됩니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="메인 홈 안쪽 여백 단계 — 클래스, 화면 폭별 여백, 쓰임과 짝 모서리"
                        columns={MAIN_PADDING_COLUMNS}
                        rows={MAIN_PADDING_ROWS.map((row) => ({
                            key: row.className,
                            cells: [
                                <CopyChip key="class" value={row.className} />,
                                <span key="value" className="text-muted-foreground font-mono">
                                    {row.values}
                                </span>,
                                <span key="usage">{row.usage}</span>,
                                <span key="radius" className="text-muted-foreground font-mono">
                                    {row.radius}
                                </span>,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="화면 배치 값"
                    description={
                        <>
                            화면 높이 · 폭에 맞춘 계산식이라 이름만 적습니다. <code>*</code> 자리에는 p · m · h · w ·
                            top 같은 접두사가 붙습니다.
                            <br />
                            값과 설명은 <code>globals.css</code> 에 있습니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="메인 홈 · 소개 화면 전용 간격 · 크기 이름과 쓰는 곳"
                        columns={SCREEN_SPACING_COLUMNS}
                        rows={SCREEN_SPACING_GROUPS.flatMap((group) =>
                            group.names.map((name, index) => ({
                                key: `${group.screen}-${name}`,
                                cells: [
                                    <code key="name" className="text-foreground font-mono break-all">
                                        {name}
                                    </code>,
                                    <span key="where" className="text-label-foreground">
                                        {index ? '' : `${group.screen} — ${group.where}`}
                                    </span>,
                                ],
                            })),
                        )}
                    />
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

export default SpacingGuidePage
