// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {ValueColumnChartSkeleton} from '@/components/composite/value-column-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {ValueColumnChart, type ValueColumnItem} from '@/components/custom/value-column-chart'

export const metadata: Metadata = {title: 'ValueColumnChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 이름 · 값(· 강조 · 색) → 차트 데이터.
type Row = readonly [string, number, boolean?, string?]
const toData = (rows: readonly Row[]): ValueColumnItem[] =>
    rows.map(([label, value, isHighlighted, color], index) => ({
        id: `${label}-${index}`,
        label,
        value,
        isHighlighted,
        color,
    }))

// 템플릿 데이터.
const TYPE_DATA = toData([
    ['신청기업', 73.7, true],
    ['전체기업', 50.5],
    ['창업', 46],
    ['비창업', 55.1],
    ['벤처', 52.2],
    ['이노비즈', 58.7],
])
const PAIR_COLORS = ['var(--ds-mint-700)', 'var(--ds-blue-500)', 'var(--ds-orange-500)', 'var(--ds-error-500)'] as const
const CAPABILITIES = [
    ['인프라', 63.7, 37.5],
    ['투입', 88.2, 55.6],
    ['활동', 53.4, 11.3],
    ['성과', 37.1, 13.5],
] as const
const pairData = (score: number, average: number, color: string) =>
    toData([
        ['신청기업', score, true, color],
        ['전체기업', average, false, 'var(--ds-gray-200)'],
    ])

// 엣지 케이스.
const EDGE_CASES = [
    {
        key: 'zero',
        title: '0 값',
        description: '막대 없이 값 글자만 바닥선 위에 적습니다.',
        data: toData([
            ['신청기업', 0, true],
            ['전체기업', 50.5],
            ['창업', 46],
        ]),
    },
    {
        key: 'same',
        title: '값이 모두 같음',
        description: '모든 막대가 가장 큰 높이(260)로 섭니다.',
        data: toData([
            ['신청기업', 60, true],
            ['전체기업', 60],
            ['창업', 60],
        ]),
    },
    {
        key: 'few',
        title: '항목이 적을 때',
        description: '칸이 넓어지고 막대도 칸 폭을 다 씁니다(모든 막대 같은 폭).',
        data: toData([
            ['신청기업', 73.7, true],
            ['전체기업', 50.5],
        ]),
    },
    {
        key: 'long',
        title: '이름이 길 때',
        description: '띄어쓰기 자리에서 줄을 바꾸고, 그만큼 그림 높이가 늘어납니다.',
        data: toData([
            ['신청기업', 73.7, true],
            ['전체 기업 평균', 50.5],
            ['창업 3년 이내 기업', 46],
            ['비창업', 55.1],
        ]),
    },
] as const

const USAGE_CODE = `import {ValueColumnChart} from '@/components/custom/value-column-chart'

<ValueColumnChart
  ariaLabel="기업 유형별 Tech-Index 비교"
  data={companyTypes.map((item) => ({
    id: item.id,
    label: item.label,
    value: item.value,
    isHighlighted: item.isSubject, // 신청기업 — 강조 색 · 굵은 글자
  }))}
/>`

const COMPACT_CODE = `// 카드 안 작은 막대(compact) — 0~100 눈금, 칸 사이 점선, 막대마다 색.
<ValueColumnChart
  variant="compact"
  max={100}
  ariaLabel="인프라 — 신청기업과 전체기업 점수"
  data={[
    {id: 'subject', label: '신청기업', value: 63.7, color: 'var(--kbx-color-mint)', isHighlighted: true},
    {id: 'average', label: '전체기업', value: 37.5, color: 'var(--kbx-color-gray)'},
  ]}
/>`

const NARROW_CODE = `// 두 칸 중 좁은 칸(narrow, 360 × 440) — 진단브리핑 인당 매출액(kbigx-print-briefing.tsx).
<ValueColumnChart
  variant="narrow"
  ariaLabel="인당 매출액 연도별 비교"
  data={salesPerEmployee.map((item) => ({id: item.label, label: item.label, value: item.value}))}
  colors={{
    bar: 'var(--kbx-color-blue)',
    baseline: 'var(--kbx-color-border-muted)',
    divider: 'var(--kbx-color-border)',
    mutedValue: 'var(--kbx-color-label)',
    category: 'var(--kbx-color-foreground-subtle)',
  }}
/>`

// 값이 칸보다 긴 경우(narrow) — 값 글자를 같은 비율로 줄인다.
const NARROW_LARGE_DATA = [
    {id: '2022', label: '2022년', value: 123456.7},
    {id: '2023', label: '2023년', value: 98765.4},
    {id: '2024', label: '2024년', value: 1234567.8},
]

const NARROW_DATA = [
    {id: '2022', label: '2022년', value: 456.1},
    {id: '2023', label: '2023년', value: 452.9},
    {id: '2024', label: '2024년', value: 466.5},
]

const LOADING_CODE = `import {ValueColumnChartSkeleton} from '@/components/composite/value-column-chart-skeleton'

// 모양 · 항목 수를 실제 차트와 같게 넘기면 자리가 흔들리지 않습니다.
{isLoading ? (
  <ValueColumnChartSkeleton variant="wide" itemCount={6} label="기업 유형별 비교를 불러오는 중입니다." />
) : (
  <ValueColumnChart {...chartProps} />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 색만 kbx 변수로 넘깁니다(kbigx-print-tech-index.tsx).
<ValueColumnChart
  {...chartProps}
  colors={{
    bar: 'var(--kbx-color-chart-general)',
    highlight: 'var(--kbx-color-chart-subject)',            // 신청기업 막대 — 진남
    highlightLabel: 'var(--kbx-color-chart-subject-label)', // 신청기업 값 · 이름 — 남색
    baseline: 'var(--kbx-color-foreground)',
    value: 'var(--kbx-color-foreground)',
    category: 'var(--kbx-color-foreground)',
  }}
/>`

// PDF 템플릿 색 — kbigx-print-tech-index.tsx 와 같다(.kbigx-print 안에서만 kbx 값이 있다).
const PRINT_COLORS = {
    bar: 'var(--kbx-color-chart-general)',
    highlight: 'var(--kbx-color-chart-subject)',
    highlightLabel: 'var(--kbx-color-chart-subject-label)',
    baseline: 'var(--kbx-color-foreground)',
    value: 'var(--kbx-color-foreground)',
    category: 'var(--kbx-color-foreground)',
} as const

const PROPS_ITEMS = [
    [
        'ValueColumnChart',
        'data',
        '항목 목록입니다. 화면에 그릴 순서로 넘깁니다(정렬하지 않음).',
        '-',
        'readonly ValueColumnItem[]',
    ],
    ['ValueColumnChart', 'ariaLabel', '그림의 이름입니다.', '-', 'string'],
    ['ValueColumnChart', 'variant', '모양입니다(변형 표 참고).', "'wide'", "'wide' | 'compact' | 'narrow'"],
    [
        'ValueColumnChart',
        'max',
        '높이 끝 값입니다. 넘는 값은 이 높이로 맞춥니다.',
        'wide · narrow 가장 큰 값 · compact 100',
        'number',
    ],
    [
        'ValueColumnChart',
        'colors',
        '선 · 글자 · 막대 색입니다. 넘기지 않은 키는 아래 ValueColumnColors 기본값을 씁니다.',
        'undefined',
        'Partial<ValueColumnColors>',
    ],
    ['ValueColumnChart', 'formatValue', '값 글자 형식입니다.', '소수 첫째 자리(46.0)', '(value: number) => string'],
    [
        'ValueColumnChart',
        'className',
        '바깥 div 에 덧붙일 클래스입니다. 그 밖의 div 속성도 받습니다.',
        'undefined',
        'string',
    ],
    ['ValueColumnItem', 'id · label · value', '항목 식별자 · 이름 · 값입니다.', '-', 'string · string · number'],
    [
        'ValueColumnItem',
        'color',
        '막대 색입니다. 없으면 colors.bar(강조 항목은 colors.highlight)입니다.',
        'undefined',
        'string',
    ],
    ['ValueColumnItem', 'isHighlighted', '강조 항목입니다(예: 신청기업).', 'undefined', 'boolean'],
    [
        'ValueColumnItem',
        'valueText',
        "값 글자입니다. 주면 formatValue(value) 대신 적습니다(값이 없는 항목의 '-' 등).",
        'undefined',
        'string',
    ],
    ['ValueColumnColors', 'bar', '기본 막대 색입니다.', "'var(--ds-blue-500)'", 'string'],
    [
        'ValueColumnColors',
        'highlight',
        '강조 막대 색입니다. wide 는 강조 글자 색도 됩니다.',
        "'var(--ds-purple-500)'",
        'string',
    ],
    [
        'ValueColumnColors',
        'highlightLabel',
        'wide 강조 글자(값 · 이름) 색입니다. 없으면 highlight.',
        'undefined',
        'string',
    ],
    ['ValueColumnColors', 'baseline', '바닥선 색입니다.', "'var(--ds-foreground)'", 'string'],
    ['ValueColumnColors', 'divider', '칸 사이 점선 색입니다(compact · narrow).', "'var(--ds-subtle-3)'", 'string'],
    [
        'ValueColumnColors',
        'value',
        '값 글자 색입니다(wide 기본 항목 · compact · narrow 강조 항목).',
        "'var(--ds-foreground)'",
        'string',
    ],
    [
        'ValueColumnColors',
        'mutedValue',
        'compact · narrow 의 강조 아닌 값 글자 색입니다.',
        "'var(--ds-foreground-subtle)'",
        'string',
    ],
    ['ValueColumnColors', 'category', '항목 이름 색입니다.', "'var(--ds-foreground)'", 'string'],
    [
        'ValueColumnChartSkeleton',
        'variant · itemCount',
        '실제 차트와 같은 모양 · 항목 수입니다.',
        "'wide' · 6(narrow 3 · compact 2)",
        "'wide' | 'compact' | 'narrow' · number",
    ],
    [
        'ValueColumnChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'그래프를 불러오는 중입니다.'",
        'string',
    ],
] as const

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양 (SVG 좌표)', align: 'start', wrap: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'wide',
        cells: [
            <code key="v">wide</code>,
            '1168 × 338. 같은 폭(64) 막대, 가장 큰 값이 높이 260. 강조 항목은 값 · 이름도 강조 색.',
            'Tech-Index 기업 유형별 비교',
        ],
    },
    {
        key: 'compact',
        cells: [
            <code key="v">compact</code>,
            '230 × 290. 0~100 눈금(높이 220) · 칸 사이 점선. 강조 항목 값은 진하게, 나머지는 옅게.',
            '4대 혁신역량 점수 카드',
        ],
    },
    {
        key: 'narrow',
        cells: [
            <code key="v">narrow</code>,
            '360 × 440. 폭 64 막대 · 칸 사이 점선, 가장 큰 값이 높이 308. 값 19px 굵게 · 이름 17px.',
            '진단브리핑 인당 매출액',
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
] as const

const CHOICE_ROWS = [
    {
        key: 'value',
        cells: ['축 · 툴팁 없이 막대 위 값 글자로 읽는 PDF 템플릿', <code key="c">ValueColumnChart</code>],
    },
    {
        key: 'column',
        cells: [
            '세로축 · 툴팁 · 움직임이 있는 웹 화면',
            <Link key="c" href="/component-guide/column-chart" className={LINK_CLASS}>
                ColumnChart
            </Link>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다.
        <br />
        항목마다 값을 숨김 목록으로 읽어 줍니다[5.1.1].
    </>,
    <>값을 글자로 함께 적어 막대 길이 · 색만으로 정보를 전하지 않습니다[5.3.1].</>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    <>마우스 반응과 움직임이 없습니다.</>,
]

const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const ValueColumnChartGuidePage = () => (
    <GuidePageShell
        title="ValueColumnChart"
        description="항목마다 막대 하나를 세우고 막대 위에 값, 바닥선 아래에 이름을 적는 차트입니다. K-BIGx 보고서 PDF 템플릿에서 씁니다."
        related={['/component-guide/column-chart', '/component-guide/nested-column-chart']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 SVG 막대입니다. <code>data</code> · <code>ariaLabel</code> 이 필수입니다.
                    <br />
                    막대는 모두 같은 폭이고 가장 큰 값(또는 <code>max</code>)이 가장 높이 섭니다.
                    <br />웹 기본 색에서 강조 항목(<code>isHighlighted</code>)은 보라 막대 · 굵은 보라 글자입니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card rounded-sm border p-6">
                <ValueColumnChart data={TYPE_DATA} ariaLabel="기업 유형별 Tech-Index 비교 예시" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code> 로 모양을 고릅니다. 기본은 <code>wide</code> 입니다.
                </>
            }
        >
            <Table caption="ValueColumnChart variant 비교" columns={VARIANT_COLUMNS} rows={VARIANT_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="compact" description="카드 안 작은 막대입니다. 막대마다 color 를 줍니다.">
                    <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
                        {CAPABILITIES.map(([label, score, average], index) => (
                            <div
                                key={label}
                                className="border-subtle-3 bg-card flex flex-col gap-3 rounded-sm border p-5"
                            >
                                <ValueColumnChart
                                    variant="compact"
                                    max={100}
                                    data={pairData(score, average, PAIR_COLORS[index])}
                                    ariaLabel={`${label} — 신청기업과 전체기업 점수 예시`}
                                />
                                <p className="typo-body-xl-bold text-foreground text-center">{label}</p>
                            </div>
                        ))}
                    </div>
                    <CodeBlock code={COMPACT_CODE} language="tsx" copyLabel="compact 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock title="narrow" description="두 칸 중 좁은 칸에 놓는 막대입니다.">
                    <div className="border-subtle-3 bg-card w-full max-w-90 rounded-sm border p-5">
                        <ValueColumnChart variant="narrow" data={NARROW_DATA} ariaLabel="인당 매출액 narrow 예시" />
                    </div>
                    <CodeBlock code={NARROW_CODE} language="tsx" copyLabel="narrow 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="특이 값"
                    description="0 값 · 같은 값 · 항목 수 · 이름 길이 · 값 글자 길이에 따라 모양을 맞춥니다."
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <ValueColumnChart data={item.data} ariaLabel={`${item.title} 예시`} />
                            </Example>
                        ))}
                        <Example
                            title="값 글자가 칸보다 김 (narrow)"
                            description="값 글자가 칸(막대 칸 + 칸 사이 − 8)보다 길면 모든 값 글자를 같은 비율로 줄입니다(최소 12px)."
                        >
                            <div className="max-w-90">
                                <ValueColumnChart
                                    variant="narrow"
                                    data={NARROW_LARGE_DATA}
                                    ariaLabel="큰 값 narrow 예시"
                                />
                            </div>
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="로딩 — ValueColumnChartSkeleton"
                    description={
                        <>
                            같은 그림 범위에 막대 · 값 글자 · 이름 자리를 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example
                            title="불러오는 중 (wide)"
                            description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다."
                        >
                            <ValueColumnChartSkeleton label="기업 유형별 비교를 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤 (wide)" description="같은 자리에 차트가 그려집니다.">
                            <ValueColumnChart data={TYPE_DATA} ariaLabel="불러온 뒤 예시" />
                        </Example>
                        <Example title="불러오는 중 (compact)" description="카드 안 작은 막대 자리입니다.">
                            <div className="max-w-60">
                                <ValueColumnChartSkeleton variant="compact" label="역량 점수를 불러오는 중입니다." />
                            </div>
                        </Example>
                        <Example title="불러온 뒤 (compact)" description="같은 자리에 차트가 그려집니다.">
                            <div className="max-w-60">
                                <ValueColumnChart
                                    variant="compact"
                                    max={100}
                                    data={pairData(63.7, 37.5, PAIR_COLORS[0])}
                                    ariaLabel="불러온 뒤 compact 예시"
                                />
                            </div>
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="K-BIGx PDF 템플릿"
                    description={
                        <>
                            Tech-Index 2쪽의 기업 유형별 비교(wide)와 4대 혁신역량 카드 넷(compact)입니다.
                            <br />
                            색만 kbx 변수로 넘깁니다. 확인 화면:{' '}
                            <Link
                                href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=tech-index"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={LINK_CLASS}
                            >
                                K-BIGx 보고서 PDF 템플릿 Tech-Index
                                <span className="sr-only"> (새 창)</span>
                            </Link>
                        </>
                    }
                >
                    <GuideBulletList
                        items={[
                            <>
                                신청기업 막대는 진남(chart-subject), 나머지 유형은 파랑(chart-general)입니다.
                                <br />
                                명도 차가 커서 흑백 인쇄에서도 강조가 남습니다.
                            </>,
                            <>
                                신청기업 값 · 이름 글자는 막대와 다른 남색(<code>highlightLabel</code> =
                                chart-subject-label)입니다.
                            </>,
                            <>4대 혁신역량 카드(compact)는 역량마다 등급 색 · 전체기업 회색입니다.</>,
                        ]}
                    />
                    <Example
                        title="PDF 템플릿 색"
                        description="kbx 색을 넘긴 모습입니다(.kbigx-print 안 · 다크에서도 흰 바탕)."
                    >
                        <div className="kbigx-print bg-kbx-paper rounded-sm p-4">
                            <ValueColumnChart
                                data={TYPE_DATA}
                                max={100}
                                colors={PRINT_COLORS}
                                ariaLabel="기업 유형별 Tech-Index 비교 PDF 템플릿 색 예시"
                            />
                        </div>
                    </Example>
                    <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="PDF 템플릿 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="축 · 툴팁이 필요한지로 고릅니다.">
            <Table
                caption="ValueColumnChart · ColumnChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>data</code> · <code>ariaLabel</code> 이 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="ValueColumnChart · ValueColumnChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ValueColumnChartGuidePage
