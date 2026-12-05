// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {DualLineChartSkeleton} from '@/components/composite/dual-line-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {DualLineChart, type DualLineItem, type DualLineSeries} from '@/components/custom/dual-line-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'DualLineChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const SERIES: readonly [DualLineSeries, DualLineSeries] = [
    {key: 'credit', label: '신용', color: 'var(--ds-report-series-1)'},
    {key: 'collateral', label: '담보', color: 'var(--ds-report-series-4)'},
]

// 시점 + 신용 · 담보 → 차트 데이터.
const toData = (rows: readonly (readonly [string, number | undefined, number | undefined])[]): DualLineItem[] =>
    rows.map(([label, credit, collateral]) => ({id: label, label, values: {credit, collateral}}))

// 템플릿 데이터(단위: %).
const STANDARD_DATA = toData([
    ['22.12월', 30, 70],
    ['23.12월', 40, 60],
    ['24.12월', 43.8, 56.2],
])
// 엣지 케이스.
const CROSS_DATA = toData([
    ['22.12월', 30, 70],
    ['23.12월', 52, 48],
    ['24.12월', 64.5, 35.5],
])
const SAME_DATA = toData([
    ['22.12월', 50, 50],
    ['23.12월', 50, 50],
    ['24.12월', 50, 50],
])
const MISSING_DATA = toData([
    ['21.12월', 25, 75],
    ['22.12월', 30, undefined],
    ['23.12월', 40, 60],
    ['24.12월', 43.8, 56.2],
])
const SINGLE_DATA = toData([['24.12월', 43.8, 56.2]])

const EDGE_CASES = [
    {
        key: 'cross',
        title: '두 선이 엇갈릴 때',
        description: '항목마다 큰 값의 글자는 점 위, 작은 값의 글자는 점 아래 — 글자가 두 선 사이로 들어가지 않습니다.',
        data: CROSS_DATA,
    },
    {
        key: 'same',
        title: '값이 모두 같을 때',
        description: '두 선을 가운데 높이에 겹쳐 두고, 첫 계열 글자는 아래 · 둘째 계열 글자는 위에 둡니다.',
        data: SAME_DATA,
    },
    {
        key: 'missing',
        title: '값 없음',
        description: '값이 없는 점에서 그 계열의 선을 끊고 점 · 글자를 그리지 않습니다.',
        data: MISSING_DATA,
    },
    {key: 'single', title: '시점이 하나', description: '점만 칸 가운데에 두고 선은 긋지 않습니다.', data: SINGLE_DATA},
] as const

const USAGE_CODE = `import {DualLineChart} from '@/components/custom/dual-line-chart'

<DualLineChart
  ariaLabel="신용/담보 비중 추이"
  series={[
    {key: 'credit', label: '신용', color: 'var(--ds-report-series-1)'},
    {key: 'collateral', label: '담보', color: 'var(--ds-report-series-4)'},
  ]}
  data={points.map((point) => ({
    id: point.label,
    label: point.label,
    values: {credit: point.credit, collateral: point.collateral},
  }))}
/>`

const LOADING_CODE = `import {DualLineChartSkeleton} from '@/components/composite/dual-line-chart-skeleton'

{isLoading ? (
  <DualLineChartSkeleton groupCount={3} label="신용/담보 비중을 불러오는 중입니다." />
) : (
  <DualLineChart data={points} series={series} ariaLabel="신용/담보 비중 추이" />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 계열 · 선 · 글자 색을 kbx 토큰으로 넘깁니다(kbigx-print-credit.tsx).
<DualLineChart
  data={points}
  series={[
    {key: 'credit', label: '신용', color: 'var(--kbx-color-navy)'},
    {key: 'collateral', label: '담보', color: 'var(--kbx-color-mint)'},
  ]}
  colors={{
    divider: 'var(--kbx-color-chart-grid)',
    baseline: 'var(--kbx-color-chart-line-subtle)',
    category: 'var(--kbx-color-foreground)',
    value: 'var(--kbx-color-label)',
    dotFill: 'var(--kbx-color-paper)',
  }}
  legendClassName="kbx-text-18 text-kbx-label"
  ariaLabel="신용/담보 비중 추이"
/>`

const PROPS_ITEMS = [
    ['DualLineChart', 'data', '시점 목록입니다. 시간 순서대로 넘깁니다.', '필수', 'readonly DualLineItem[]'],
    [
        'DualLineChart',
        'series',
        '두 계열입니다. 순서대로 실선 · 빈 원, 파선 · 마름모입니다.',
        '필수',
        'readonly [DualLineSeries, DualLineSeries]',
    ],
    ['DualLineChart', 'ariaLabel', '차트 전체의 이름입니다.', '필수', 'string'],
    [
        'DualLineChart',
        'colors',
        '선 · 글자 색입니다. 넘긴 항목만 바뀝니다. 기본 divider subtle-3 · baseline border · category foreground · value foreground-subtle · dotFill card(모두 var(--ds-*)).',
        'undefined',
        'Partial<DualLineColors>',
    ],
    [
        'DualLineChart',
        'formatValue',
        '값 글자 형식입니다.',
        '소수 첫째 자리까지(56.2 · 70)',
        '(value: number) => string',
    ],
    [
        'DualLineChart',
        'legendClassName',
        '범례 글자 크기 · 색입니다. 넘기면 기본 클래스를 대신합니다.',
        "'typo-body-m-regular text-foreground-subtle'",
        'string',
    ],
    [
        'DualLineChart · DualLineChartSkeleton',
        'className',
        '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.',
        'undefined',
        'string',
    ],
    ['DualLineSeries', 'key', 'values 에서 이 계열 값을 찾는 key 입니다.', '필수', 'string'],
    ['DualLineSeries', 'label', '범례 · 숨김 목록의 계열 이름입니다.', '필수', 'string'],
    ['DualLineSeries', 'color', '선 · 점 색(CSS 색 값)입니다. 첫 계열은 값 글자 색도 됩니다.', '필수', 'string'],
    ['DualLineItem', 'id', '시점 식별자입니다.', '필수', 'string'],
    ['DualLineItem', 'label', '가로축 이름입니다.', '필수', 'string'],
    [
        'DualLineItem',
        'values',
        '계열 key → 값입니다. 없으면 그 계열의 선을 끊습니다.',
        '필수',
        'Readonly<Record<string, number | undefined>>',
    ],
    [
        'DualLineChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'그래프를 불러오는 중입니다.'",
        'string',
    ],
    ['DualLineChartSkeleton', 'groupCount', '시점 수입니다.', '3', 'number'],
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'dual-line',
        cells: [
            '두 계열의 추이 + 점마다 값',
            <code key="component">DualLineChart</code>,
            '선 모양 · 점 모양으로 두 계열을 나눕니다.',
        ],
    },
    {
        key: 'value-line',
        cells: [
            '한 계열의 추이 + 면',
            <Link key="component" href="/component-guide/value-line-chart" className={LINK_CLASS}>
                ValueLineChart
            </Link>,
            '점마다 값을 적고 선 아래를 옅게 채웁니다.',
        ],
    },
    {
        key: 'marker-line',
        cells: [
            '셋 이상 계열의 추이(값 글자 없음)',
            <Link key="component" href="/component-guide/marker-line-chart" className={LINK_CLASS}>
                MarkerLineChart
            </Link>,
            '계열마다 점 모양이 다릅니다.',
        ],
    },
] as const

const STRUCTURE_ITEMS = [
    '그림 560 × 290 을 칸 폭에 맞춰 같은 비율로 줄이고, 범례는 그래프 아래 가운데에 둡니다.',
    '점은 항목 칸 가운데에 놓고, 칸 사이에 세로 점선 · 아래에 바닥선과 항목 이름을 둡니다.',
    <>
        세로축은 없습니다.
        <br />두 계열을 합친 값의 최댓값(y 83) · 최솟값(y 207) 사이에서 값에 비례해 놓습니다.
    </>,
    '첫 계열은 실선 · 빈 원 · 계열 색 굵은 값 글자, 둘째 계열은 파선 · 마름모 · 옅은 값 글자입니다.',
    '값 글자는 항목마다 큰 값이 점 위, 작은 값이 점 아래에 놓입니다.',
]

const COLOR_ITEMS = [
    <>
        <code>series[].color</code> · <code>colors</code> 는 CSS 색 값입니다.
        <br />웹 화면의 계열 색은 <code>var(--ds-report-series-1~6)</code> 처럼 다크 값이 정해진 토큰이나{' '}
        <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 를 넘깁니다. <code>var(--raw-*)</code> 는 쓰지 않습니다[PB-20].
    </>,
    <>
        K-BIGx PDF 템플릿은 <code>var(--kbx-color-*)</code> 를 넘깁니다(아래 조합 예시).
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        계열마다 값을 화면에 보이지 않는 목록으로도 읽어 줍니다(값 없음 포함).
    </>,
    '선 모양 · 점 모양 · 값 글자로 구분해 색만으로 정보를 전하지 않습니다[5.3.1].',
    '범례 견본은 꾸밈이라 숨기고, 이름 글자만 읽힙니다.',
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    '마우스 반응과 움직임이 없습니다.',
]

const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const DualLineChartGuidePage = () => (
    <GuidePageShell
        title="DualLineChart"
        description={
            <>
                두 값의 추이를 두 선으로 그리고, 점마다 값을 바로 적는 차트입니다.
                <br />첫 계열은 실선 + 빈 원, 둘째 계열은 파선 + 마름모입니다. K-BIGx 보고서 PDF 템플릿의 신용/담보 비중
                그래프입니다.
            </>
        }
        related={[
            '/component-guide/value-line-chart',
            '/component-guide/marker-line-chart',
            '/component-guide/callout-pie-chart',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>series</code> 두 개와 <code>data</code> 를 넘깁니다. <code>values</code> 의 key 는{' '}
                    <code>series[].key</code> 와 같아야 합니다.
                    <br />
                    서버에서 바로 그려지며 툴팁 · 움직임이 없습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="템플릿 데이터" description="신용 30 → 43.8, 담보 70 → 56.2(단위: %)입니다.">
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <DualLineChart
                            data={STANDARD_DATA}
                            series={SERIES}
                            ariaLabel="신용/담보 비중 예시"
                            className="max-w-140"
                        />
                    </div>
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock title="색 넘기기">
                    <GuideBulletList items={COLOR_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>DualLineChartSkeleton</code> 을 같은 자리에 둡니다. 그림 범위가 같아 불러온 뒤 자리가
                            흔들리지 않습니다.
                            <br />
                            PDF 템플릿은 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 보입니다.">
                            <DualLineChartSkeleton label="신용/담보 비중을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <DualLineChart data={STANDARD_DATA} series={SERIES} ariaLabel="불러온 뒤 예시" />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="값에 따른 표시"
                    description="받은 값을 그대로 넘기면 컴포넌트가 글자 자리를 맞춥니다."
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <DualLineChart data={item.data} series={SERIES} ariaLabel={`${item.title} 예시`} />
                            </Example>
                        ))}
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlock
                title="K-BIGx PDF 템플릿"
                description={
                    <>
                        차입금 현황 신용/담보 비중의 왼쪽 반에 둡니다. 오른쪽 반은 CalloutPieChart 원형입니다.
                        <br />
                        확인 화면:{' '}
                        <Link
                            href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=credit-finance"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK_CLASS}
                        >
                            K-BIGx 보고서 PDF 템플릿 신용/재무정보
                            <span className="sr-only"> (새 창)</span>
                        </Link>
                    </>
                }
            >
                <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="계열 수와 값 글자가 필요한지로 고릅니다.">
            <Table
                caption="DualLineChart · ValueLineChart · MarkerLineChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="DualLineChart · DualLineChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default DualLineChartGuidePage
