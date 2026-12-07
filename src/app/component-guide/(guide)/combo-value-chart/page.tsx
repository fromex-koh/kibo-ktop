// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {ComboValueChartSkeleton} from '@/components/composite/combo-value-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {ComboValueChart, type ComboValueItem} from '@/components/custom/combo-value-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ComboValueChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 이름 · 막대 값 · 선 값(· tone) → 차트 데이터.
type Row = readonly [string, number, number | null, ComboValueItem['tone']?]
const toData = (rows: readonly Row[]): ComboValueItem[] =>
    rows.map(([label, value, lineValue, tone], index) => ({id: `${label}-${index}`, label, value, lineValue, tone}))

// 템플릿 데이터(경쟁기업 10 · 조회기업 · 평균).
const STANDARD_DATA = toData([
    ['기업1', 32.8, 2.3],
    ['기업2', 32.7, -1.2],
    ['기업3', 32.6, 0.8],
    ['기업4', 32.5, 7.4],
    ['기업5', 32.4, 2.7],
    ['조회기업', 32.3, 5.2, 'subject'],
    ['기업6', 32.2, 0.5],
    ['기업7', 32.1, 3.6],
    ['기업8', 31.9, 3.1],
    ['기업9', 31.5, -2.3],
    ['기업10', 31.2, -0.2],
    ['평균', 32.2, 2.1, 'average'],
])
// 특이 값.
const WIDE_RANGE_DATA = toData([
    ['기업1', 12500, 4.2],
    ['기업2', 8200, 1.1],
    ['조회기업', 3100, 6.5, 'subject'],
    ['기업3', 950, -3.2],
    ['평균', 6200, 2.2, 'average'],
])
const NULL_LINE_DATA = toData([
    ['기업1', 32.8, 2.3],
    ['기업2', 32.7, null],
    ['기업3', 32.6, 0.8],
    ['기업4', 32.5, 3.4],
    ['조회기업', 32.3, null, 'subject'],
    ['평균', 32.2, 2.1, 'average'],
])
const SAME_DATA = toData([
    ['기업1', 500, 3],
    ['기업2', 500, 3],
    ['조회기업', 500, 3, 'subject'],
    ['평균', 500, 3, 'average'],
])
const FEW_DATA = toData([
    ['조회기업', 1820, 5.2, 'subject'],
    ['평균', 1640, 2.1, 'average'],
])
const LONG_DATA = toData([
    ['(주)글로벌테크놀로지솔루션즈', 32.8, 2.3],
    ['스마트 모빌리티 코리아', 32.1, 4.1],
    ['조회기업', 31.6, 5.2, 'subject'],
    ['평균', 32.2, 2.1, 'average'],
])
const MANY_DATA = toData(
    Array.from({length: 20}, (_, index): Row => [
        `기업${index + 1}`,
        1234567 - index * 25000,
        Math.round(Math.sin(index) * 50) / 10,
    ]),
)

const EDGE_CASES = [
    {
        key: 'wide',
        title: '값 차이가 클 때',
        description:
            '차이가 크면 막대를 0 부터 그립니다. 점 글자가 막대 값 글자를 가리면 막대 값 글자가 위로 올라갑니다.',
        data: WIDE_RANGE_DATA,
    },
    {
        key: 'null',
        title: '선 값 없음(null)',
        description: "그 점 대신 '-' 를 적고 선을 끊습니다. 혼자 남은 점은 선 없이 점만 찍습니다.",
        data: NULL_LINE_DATA,
    },
    {
        key: 'same',
        title: '값이 모두 같음',
        description: '막대는 0 부터 모두 가장 큰 높이로, 선은 띠 가운데에 가로로 놓입니다.',
        data: SAME_DATA,
    },
    {key: 'few', title: '항목이 적을 때', description: '칸이 넓어도 막대 폭은 60 그대로입니다.', data: FEW_DATA},
    {
        key: 'long',
        title: '이름이 길 때',
        description: '띄어쓰기 자리에서 줄을 바꾸고, 줄이 늘어난 만큼 그림 높이가 늘어납니다.',
        data: LONG_DATA,
    },
    {
        key: 'many',
        title: '항목이 많을 때(20개)',
        description: '막대 폭을 칸의 62% 로 줄이고, 값 글자가 칸보다 넓으면 글자를 줄입니다(최소 11px).',
        data: MANY_DATA,
    },
] as const

const USAGE_CODE = `import {ComboValueChart} from '@/components/custom/combo-value-chart'

<ComboValueChart
  ariaLabel="경쟁기업 매출액(막대)과 영업이익률(선) 비교"
  barLabel="매출액"
  barUnit="백만원"
  lineLabel="영업이익률"
  lineUnit="%"
  data={competitors.map((item) => ({
    id: item.id,
    label: item.label,
    value: item.sales,
    lineValue: item.growthRate, // null 이면 점 대신 '-' 를 적고 선을 끊는다
    tone: item.tone,            // 'subject'(조회기업) · 'average'(평균)
  }))}
/>`

const LOADING_CODE = `import {ComboValueChartSkeleton} from '@/components/composite/combo-value-chart-skeleton'

// 항목 수를 실제 차트와 같게 넘기면 막대 자리가 맞습니다(그림 높이는 늘 같음).
{isLoading ? (
  <ComboValueChartSkeleton itemCount={12} label="경쟁기업 사업실적을 불러오는 중입니다." />
) : (
  <ComboValueChart {...chartProps} />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — kbx 색을 넘기고 이름은 한 줄로 자릅니다(kbigx-print-innovation.tsx).
<ComboValueChart
  {...chartProps}
  isCategoryTruncated
  formatValue={formatCompetitorValue} // 값이 없으면(NaN) '-'
  colors={{
    bar: 'var(--kbx-color-chart-general)',               // 경쟁기업 파랑
    subjectBar: 'var(--kbx-color-chart-subject)',        // 조회기업 진남
    averageBar: 'var(--kbx-color-chart-average-base)',   // 평균 바탕
    averageLine: 'var(--kbx-color-chart-average-line)',  // 평균 사선 · 테두리
    line: 'var(--kbx-color-chart-trend)',                // 선 — 흰 테두리(lineHalo) 없음
    marker: 'var(--kbx-color-paper)',
    baseline: 'var(--kbx-color-foreground-subtle)',
    divider: 'var(--kbx-color-chart-grid)',
    value: 'var(--kbx-color-label)',
    lineValue: 'var(--kbx-color-paper)',
    category: 'var(--kbx-color-foreground)',
    subject: 'var(--kbx-color-chart-subject-label)',     // 조회기업 글자 남색
  }}
/>`

// PDF 템플릿 색 — kbigx-print-innovation.tsx 의 COMPETITOR_CHART_COLORS 와 같다(.kbigx-print 안에서만 kbx 값이 있다).
const PRINT_COLORS = {
    bar: 'var(--kbx-color-chart-general)',
    subjectBar: 'var(--kbx-color-chart-subject)',
    averageBar: 'var(--kbx-color-chart-average-base)',
    averageLine: 'var(--kbx-color-chart-average-line)',
    line: 'var(--kbx-color-chart-trend)',
    marker: 'var(--kbx-color-paper)',
    baseline: 'var(--kbx-color-foreground-subtle)',
    divider: 'var(--kbx-color-chart-grid)',
    value: 'var(--kbx-color-label)',
    lineValue: 'var(--kbx-color-paper)',
    category: 'var(--kbx-color-foreground)',
    subject: 'var(--kbx-color-chart-subject-label)',
} as const

const PROPS_ITEMS = [
    ['ComboValueChart', 'data', '항목 목록입니다. 화면에 그릴 순서로 넘깁니다.', '필수', 'readonly ComboValueItem[]'],
    ['ComboValueChart', 'ariaLabel', '그림의 이름입니다.', '필수', 'string'],
    ['ComboValueChart', 'barLabel · lineLabel', '숨김 목록이 읽는 막대 · 선 이름입니다.', '필수', 'string'],
    ['ComboValueChart', 'barUnit · lineUnit', '숨김 목록이 값 뒤에 붙이는 단위입니다.', "''", 'string'],
    [
        'ComboValueChart',
        'colors',
        '막대(기본 · 조회기업 · 평균) · 선 · 점 · 바닥선 · 점선 · 글자 색입니다. 넘기지 않은 항목은 웹 시맨틱 색입니다.',
        'undefined',
        'Partial<ComboValueColors>',
    ],
    [
        'ComboValueChart',
        'formatValue · formatLineValue',
        '막대 · 선 값 글자와 숨김 목록의 값 형식입니다.',
        '천 단위 쉼표',
        '(value: number) => string',
    ],
    [
        'ComboValueChart',
        'maxCategoryLines',
        '항목 이름 최대 줄 수입니다. 넘는 이름만 글자를 줄여(11px 까지) 그 줄 수에 맞춥니다. 주지 않으면 줄 수 제한 없이 그림이 늘어납니다.',
        'undefined',
        'number',
    ],
    [
        'ComboValueChart',
        'isCategoryTruncated',
        '항목 이름을 한 줄로 두고 칸보다 길면 말줄임(…)합니다. maxCategoryLines 보다 먼저 씁니다. 숨김 목록은 전체 이름을 읽어 줍니다.',
        'false',
        'boolean',
    ],
    [
        'ComboValueChart',
        'className',
        '바깥 div 에 덧붙일 클래스입니다. 그 밖의 div 속성도 받습니다.',
        'undefined',
        'string',
    ],
    [
        'ComboValueColors',
        'averageLine',
        '평균 막대 사선 · 테두리 색입니다. 주면 평균 막대가 averageBar 바탕 + 45° 사선이 됩니다. 주지 않으면 단색입니다.',
        'undefined',
        'string',
    ],
    [
        'ComboValueColors',
        'lineHalo',
        '선 아래에 까는 바깥 테두리 색입니다. 주지 않으면 그리지 않습니다.',
        'undefined',
        'string',
    ],
    ['ComboValueItem', 'id · label', '항목 식별자 · 이름입니다.', '필수', 'string'],
    [
        'ComboValueItem',
        'value · lineValue',
        "막대 값 · 선 값입니다. 선 값이 null 이면 '-' 를 적고 선을 끊습니다. 막대 값이 숫자가 아니면 막대 없이 formatValue 의 글자만 적습니다.",
        '필수',
        'number · number | null',
    ],
    [
        'ComboValueItem',
        'tone',
        "'subject' 조회기업(막대 · 글자 강조) · 'average' 평균(막대 색).",
        "undefined ('default' 로 그림)",
        "'default' | 'subject' | 'average'",
    ],
    ['ComboValueChartSkeleton', 'itemCount', '항목 수입니다.', '12', 'number'],
    [
        'ComboValueChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'그래프를 불러오는 중입니다.'",
        'string',
    ],
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '쓰는 곳', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '차이', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'combo-value',
        cells: [
            '인쇄용 문서(K-BIGx PDF 템플릿)',
            <code key="c">ComboValueChart</code>,
            '서버에서 SVG 로 바로 그립니다. 움직임이 없고 그림 폭 1168 비율로 줄어듭니다. 색은 colors 로 넘깁니다.',
        ],
    },
    {
        key: 'combo-bar-line',
        cells: [
            '웹 화면',
            <Link key="c" href="/component-guide/combo-bar-line-chart" className={LINK_CLASS}>
                ComboBarLineChart
            </Link>,
            'recharts 로 그립니다. 그리는 움직임이 있고, 항목이 많으면 가로로 넘깁니다. 색은 컴포넌트가 정합니다.',
        ],
    },
] as const

const STRUCTURE_ITEMS = [
    <>
        그림은 1168 × 480 비율로 폭에 맞춰 줄어듭니다.
        <br />
        항목 칸은 폭을 항목 수로 나누고, 칸 사이에 세로 점선 · 아래에 바닥선을 긋습니다.
    </>,
    '막대는 폭 60 · 위 모서리 둥글림 8 이고, 값 글자는 막대 끝 바로 위에 적습니다.',
    <>
        값 차이가 작으면 막대 바닥을 올립니다. 가장 작은 값에서 차이의 절반만큼 아래를 차이의 자릿수로 내린 값부터
        그립니다(31.2 − 0.8 → 30). 0 이하면 0 부터 그립니다.
        <br />
        바닥이 0 이 아니면 막대 길이는 값의 비율이 아닙니다. 값은 글자로 읽습니다.
    </>,
    <>
        선은 막대와 따로 된 눈금으로 그림 아래쪽 띠 안에서 오르내리고, 점 위에 흰 글자를 얹습니다.
        <br />점 글자가 막대 밖으로 나가면 값 글자 색으로 바꿉니다.
    </>,
    '범례 · 단위는 그리지 않습니다. 제목 줄 오른쪽에 둡니다(PDF 템플릿 ‘단위: 백만원, %’).',
]

const PRINT_ITEMS = [
    <>
        흑백 인쇄에서도 갈리게 색이 아니라 명도 3단계로 나눕니다.
        <br />
        조회기업 진남(가장 진함) · 경쟁기업 파랑 · 평균 옅은 바탕 + 파랑 사선 · 테두리(가장 밝음,{' '}
        <code>averageLine</code>).
    </>,
    <>
        선(영업이익률)은 짙은 남색(chart-trend) 한 줄이고 흰 바깥 테두리(<code>lineHalo</code>)는 두지 않습니다.
        <br />
        사선 평균 막대 위 점 글자는 흰 글자 대신 진한 글자 + 흰 테두리(marker 색)입니다.
    </>,
    '조회기업 값 · 이름 글자는 남색(chart-subject-label) 굵게 적습니다. 막대 색을 글자에 그대로 쓰지 않습니다.',
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖고, 항목마다 막대 · 선 값을 숨김
        목록으로 읽어 줍니다[5.1.1].
        <br />
        막대 값이 없을 수 있으면 <code>formatValue</code> 에서 NaN 을 &apos;-&apos; 로 바꿔 넘깁니다(숨김 목록도 같은
        형식을 씁니다).
    </>,
    '값을 글자로 함께 적어 막대 길이 · 색만으로 정보를 전하지 않습니다[5.3.1].',
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    '마우스 반응과 움직임이 없습니다.',
]

type ExampleProps = {title: string; description: string; titleAs?: 'h3' | 'h4'; children: ReactNode}

// 제목 단계는 놓인 자리에 맞춘다 — 섹션 바로 아래면 h3, 소제목(GuideSubBlock) 안이면 h4.
const Example = ({title, description, titleAs: Title = 'h4', children}: ExampleProps) => (
    <div className="flex flex-col gap-2">
        <Title className="typo-body-xl-bold text-foreground">{title}</Title>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const chartLabels = {barLabel: '매출액', barUnit: '백만원', lineLabel: '영업이익률', lineUnit: '%'} as const

const ComboValueChartGuidePage = () => (
    <GuidePageShell
        title="ComboValueChart"
        description="항목마다 막대 하나와 선 위의 점을 함께 그리고, 값을 막대 위 · 점 위에 바로 적는 인쇄용 차트입니다. K-BIGx 보고서 PDF 템플릿 기술혁신정보의 경쟁기업 사업실적(매출액, 영업이익률) 그래프입니다."
        related={['/component-guide/combo-bar-line-chart', '/component-guide/nested-column-chart']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 SVG 차트입니다.
                    <br />색 · 선 · 글자 색은 <code>colors</code> 로 넘깁니다(웹 화면은 <code>var(--ds-*)</code>,
                    인쇄본은 <code>var(--kbx-color-*)</code>).
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="예시">
                    <Example
                        title="템플릿 데이터"
                        description="웹 기본 색 — 조회기업은 민트 막대 · 굵은 primary 글자, 평균은 보라 막대입니다. 값 차이가 작아 막대는 30 부터 섭니다."
                    >
                        <ComboValueChart {...chartLabels} data={STANDARD_DATA} ariaLabel="경쟁기업 사업실적 예시" />
                    </Example>
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="짜임 · 크기" description="단위는 SVG 좌표(그림 폭 1168 기준)입니다.">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="특이 값"
                    description="값 범위 · 빈 선 값 · 항목 수 · 이름 길이에 따라 모양을 맞춥니다."
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <ComboValueChart {...chartLabels} data={item.data} ariaLabel={`${item.title} 예시`} />
                            </Example>
                        ))}
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            <code>ComboValueChartSkeleton</code> 이 같은 그림 범위(1168 × 480)에 막대 · 값 글자 · 이름
                            자리를 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <ComboValueChartSkeleton label="경쟁기업 사업실적을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <ComboValueChart {...chartLabels} data={STANDARD_DATA} ariaLabel="불러온 뒤 예시" />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    K-BIGx PDF 템플릿 기술혁신정보에서는 소제목 오른쪽에 ‘단위: 백만원, %’ 를 두고 그 아래에 차트를
                    둡니다. 확인 화면:{' '}
                    <Link
                        href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=innovation"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={LINK_CLASS}
                    >
                        K-BIGx 보고서 PDF 템플릿 기술혁신정보
                        <span className="sr-only"> (새 창)</span>
                    </Link>
                </>
            }
        >
            <GuideBulletList items={PRINT_ITEMS} />
            <Example
                titleAs="h3"
                title="PDF 템플릿 색"
                description="kbx 색을 넘긴 모습입니다(.kbigx-print 안 · 다크에서도 흰 바탕)."
            >
                <div className="kbigx-print bg-kbx-paper rounded-sm p-4">
                    <ComboValueChart
                        {...chartLabels}
                        data={STANDARD_DATA}
                        colors={PRINT_COLORS}
                        ariaLabel="경쟁기업 사업실적 PDF 템플릿 색 예시"
                    />
                </div>
            </Example>
            <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="같은 막대 + 선을 어디에 그리는지로 고릅니다.">
            <Table caption="막대 + 선 차트 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>data</code> · <code>ariaLabel</code> · <code>barLabel</code> · <code>lineLabel</code> 이
                    필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="ComboValueChart · ComboValueChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ComboValueChartGuidePage
