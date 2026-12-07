// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {ValueLineChartSkeleton} from '@/components/composite/value-line-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {ValueLineChart, type ValueLineItem} from '@/components/custom/value-line-chart'

export const metadata: Metadata = {title: 'ValueLineChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const LINE_COLOR = 'var(--ds-purple-600)'

// 기간 이름 + 값 → 차트 데이터.
const toData = (rows: readonly (readonly [string, number | undefined])[]): ValueLineItem[] =>
    rows.map(([label, value]) => ({id: label, label, value}))

const QUARTERS = [
    '23.03월',
    '23.06월',
    '23.09월',
    '23.12월',
    '24.03월',
    '24.06월',
    '24.09월',
    '24.12월',
    '25.03월',
    '25.06월',
    '25.09월',
] as const
const withQuarters = (values: readonly (number | undefined)[]) =>
    toData(values.map((value, index) => [QUARTERS[index % QUARTERS.length], value] as const))

// 템플릿 데이터(단위: 명).
const STANDARD_DATA = withQuarters([39, 37, 37, 35, 34, 34, 31, 33, 27, 28, 25])
// 엣지 케이스.
const RISING_DATA = withQuarters([12, 14, 15, 18, 21, 24, 26, 31, 35, 41, 48])
const FLAT_DATA = withQuarters([30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30])
const LARGE_DATA = withQuarters([1250, 1320, 1410, 1380, 1520, 1610, 1580, 1720, 1810, 1790, 1930])
const MISSING_DATA = withQuarters([39, 37, undefined, 35, 34, 34, 31, undefined, 27, 28, 25])
const FEW_DATA = toData([
    ['24.12월', 33],
    ['25.06월', 28],
])
const SINGLE_DATA = toData([['25.09월', 25]])
// compact — 월별 차입금 변동률(단위: %).
const COMPACT_DATA = toData(
    [39, 37, 37, 35, 34, 34, 31, 33, 27, 28, 25, 25].map(
        (value, index) =>
            [`${index < 2 ? 24 : 25}.${String(((index + 10) % 12) + 1).padStart(2, '0')}월`, value] as const,
    ),
)
const MANY_DATA = toData(
    Array.from({length: 20}, (_, index) => {
        const year = 21 + Math.floor(index / 4)
        const month = ['03', '06', '09', '12'][index % 4]
        return [`${year}.${month}월`, 40 - Math.round(index * 0.8 + (index % 3))] as const
    }),
)

const EDGE_CASES = [
    {
        key: 'rising',
        title: '늘어날 때',
        description: '값 범위는 가장 작은 · 큰 값을 윗자리 단위로 내리고 올립니다(12 ~ 48 → 10 ~ 50).',
        data: RISING_DATA,
    },
    {
        key: 'flat',
        title: '값이 모두 같을 때',
        description: '범위를 한 단위 넓혀(20 ~ 40) 선을 가운데에 둡니다.',
        data: FLAT_DATA,
    },
    {
        key: 'large',
        title: '값이 클 때(천 단위)',
        description: '천 단위 쉼표로 적고, 범위도 윗자리(천) 단위로 잡습니다(1,250 ~ 1,930 → 1,000 ~ 2,000).',
        data: LARGE_DATA,
    },
    {
        key: 'missing',
        title: '값 없음',
        description:
            "값이 없는 분기에서 선 · 면을 끊고 점을 그리지 않으며, 값 글자 자리(바닥선 위)에 '-' 를 적습니다. 기간 이름 · 점선은 그대로입니다.",
        data: MISSING_DATA,
    },
    {
        key: 'few',
        title: '점이 둘',
        description: '처음 · 마지막 점이 양 끝(x 60 · 1144)에 옵니다.',
        data: FEW_DATA,
    },
    {key: 'single', title: '점이 하나', description: '점을 가운데에 둡니다.', data: SINGLE_DATA},
    {
        key: 'many',
        title: '점이 많을 때(20개)',
        description:
            '기간 이름이 겹치면 몇 칸씩 건너뛰어 적습니다(처음 · 마지막은 늘 적음). 값 글자는 겹치면 줄입니다.',
        data: MANY_DATA,
    },
] as const

const USAGE_CODE = `import {ValueLineChart} from '@/components/custom/value-line-chart'

<ValueLineChart
  ariaLabel="분기별 종업원수 추이"
  color="var(--ds-purple-600)"
  data={[
    {id: '23.03', label: '23.03월', value: 39},
    {id: '23.06', label: '23.06월', value: 37},
    // … 시간 순서대로
  ]}
/>`

const LOADING_CODE = `import {ValueLineChartSkeleton} from '@/components/composite/value-line-chart-skeleton'

// 점 수를 실제 차트와 같게 두면 점 자리가 맞습니다.
{isLoading ? (
  <ValueLineChartSkeleton pointCount={11} label="분기별 종업원수를 불러오는 중입니다." />
) : (
  <ValueLineChart data={employees} ariaLabel="분기별 종업원수 추이" />
)}`

const COMPACT_CODE = `// 높이 290 — 신용/재무정보 차입금 변동률(kbigx-print-credit.tsx).
<ValueLineChart variant="compact" data={borrowingTrend} ariaLabel="월별 차입금 변동률" />

// 불러오는 중에도 같은 변형을 넘깁니다.
<ValueLineChartSkeleton variant="compact" pointCount={12} />`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 선 색 · 선 · 글자 색을 kbx 토큰으로 넘깁니다(kbigx-print-briefing.tsx).
<ValueLineChart
  variant="narrow"
  data={employees.map((item) => ({id: item.label, label: item.label, value: item.value}))}
  color="var(--kbx-color-purple-strong)"
  colors={{
    grid: 'var(--kbx-color-border)',
    baseline: 'var(--kbx-color-border-muted)',
    value: 'var(--kbx-color-foreground)',
    label: 'var(--kbx-color-foreground-subtle)',
    dotFill: 'var(--kbx-color-paper)',
  }}
  ariaLabel="분기별 종업원수 추이"
/>`

const PROPS_ITEMS = [
    ['ValueLineChart', 'data', '점 목록입니다. 시간 순서대로 넘깁니다.', '필수', 'readonly ValueLineItem[]'],
    ['ValueLineChart', 'ariaLabel', '차트 전체의 이름입니다.', '필수', 'string'],
    ['ValueLineChart', 'color', '선 · 면 · 점 테두리 색(CSS 색 값)입니다.', "'var(--ds-chart-1)'", 'string'],
    [
        'ValueLineChart',
        'colors',
        '선 · 글자 색입니다. 넘긴 항목만 바뀝니다. 기본 grid subtle-3 · baseline border · value foreground · label foreground-subtle · dotFill card(모두 var(--ds-*)).',
        'undefined',
        'Partial<ValueLineColors>',
    ],
    ['ValueLineChart', 'formatValue', '값 글자 형식입니다.', '천 단위 쉼표', '(value: number) => string'],
    [
        'ValueLineChart · ValueLineChartSkeleton',
        'variant',
        '크기입니다. medium 1168 × 340 · compact 1168 × 290 · narrow 752 × 440.',
        "'default'",
        "'default' | 'medium' | 'compact' | 'narrow'",
    ],
    [
        'ValueLineChart · ValueLineChartSkeleton',
        'className',
        '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.',
        'undefined',
        'string',
    ],
    ['ValueLineItem', 'id', '점 식별자입니다.', '필수', 'string'],
    ['ValueLineItem', 'label', '기간 이름(아래 글자)입니다.', '필수', 'string'],
    [
        'ValueLineItem',
        'value',
        "값입니다. undefined · 숫자가 아니면 선을 끊고 바닥선 위에 '-' 를 적습니다.",
        '필수',
        'number | undefined',
    ],
    [
        'ValueLineChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'그래프를 불러오는 중입니다.'",
        'string',
    ],
    ['ValueLineChartSkeleton', 'pointCount', '점 수입니다. 실제 차트와 같게 두면 점 자리가 맞습니다.', '11', 'number'],
] as const

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'size', header: '그림 크기', align: 'start'},
    {key: 'note', header: '다른 점', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'default',
        cells: [<code key="variant">default</code>, '1168 × 440', '점 반지름 7 · 값 21px · 기간 이름 19px'],
    },
    {
        key: 'medium',
        cells: [
            <code key="variant">medium</code>,
            '1168 × 340',
            '바닥선 y 290 · 기간 이름 y 320. 점 반지름 6 · 값 20px · 기간 이름 18px',
        ],
    },
    {
        key: 'compact',
        cells: [
            <code key="variant">compact</code>,
            '1168 × 290',
            '세로 점선 y 14 ~ 250 · 바닥선 y 250 · 기간 이름 y 278. 점 · 글자는 medium 과 같음',
        ],
    },
    {
        key: 'narrow',
        cells: [
            <code key="variant">narrow</code>,
            '752 × 440',
            '점 x 40 ~ 712 · 바닥선 x 0 ~ 752 · 기간 이름 17px. 높이 · 점 · 값 글자는 default 와 같음',
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'value-line',
        cells: [
            '한 계열의 추이 + 점마다 값',
            <code key="component">ValueLineChart</code>,
            '세로축 없이 값 글자로 읽습니다. 선 아래를 옅은 면으로 채웁니다.',
        ],
    },
    {
        key: 'dual-line',
        cells: [
            '두 계열의 추이 + 점마다 값',
            <Link key="component" href="/component-guide/dual-line-chart" className={LINK_CLASS}>
                DualLineChart
            </Link>,
            '선 모양 · 점 모양으로 두 계열을 나눕니다.',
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
    {
        key: 'line',
        cells: [
            '웹 화면의 선 그래프',
            <Link key="component" href="/component-guide/line-chart" className={LINK_CLASS}>
                LineChart
            </Link>,
            '세로축 · 툴팁 · 여러 계열이 있습니다.',
        ],
    },
] as const

const STRUCTURE_ITEMS = [
    '그림 1168 × 440 을 칸 폭에 맞춰 같은 비율로 줄입니다.',
    '점은 x 60 ~ 1144 사이에 같은 간격으로 놓고, 점마다 세로 점선(y 20 ~ 370)을 긋습니다.',
    <>
        값 범위는 가장 작은 · 큰 값을 윗자리 단위로 내리고 올린 값입니다(25 ~ 39 → 20 ~ 40).
        <br />큰 끝이 y 40, 작은 끝이 바닥선(y 370)입니다.
    </>,
    '면은 선 아래를 바닥선까지 8% 로 채웁니다. 값 글자는 점 18.5 위, 기간 이름은 y 408 입니다.',
    '기간 이름이 그림 끝을 넘으면 안쪽으로 당깁니다.',
    <>
        값 글자 뒤에 점 안쪽 색(<code>colors.dotFill</code>) 테두리를 깔아, 선이 글자를 지나가도 읽힙니다.
    </>,
]

const COLOR_ITEMS = [
    <>
        <code>color</code> · <code>colors</code> 는 클래스가 아니라 CSS 색 값입니다.
        <br />웹 화면은 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code>(예: <code>var(--ds-purple-600)</code>) 또는
        시맨틱 변수를 넘깁니다. <code>var(--raw-*)</code> 는 다크에서 바뀌지 않아 쓰지 않습니다[PB-20].
    </>,
    <>
        K-BIGx PDF 템플릿은 <code>var(--kbx-color-*)</code> 를 넘깁니다(아래 조합 예시).
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        기간마다 값을 화면에 보이지 않는 목록으로도 읽어 줍니다(값 없음 · 건너뛴 기간 이름 포함).
    </>,
    '값을 글자로 적어 색만으로 정보를 전하지 않습니다[5.3.1].',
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

const ValueLineChartGuidePage = () => (
    <GuidePageShell
        title="ValueLineChart"
        description={
            <>
                한 계열의 추이를 면 + 꺾은선 + 점으로 그리고, 점마다 값을 바로 적는 차트입니다.
                <br />
                세로축 없이 값 글자로 읽습니다. K-BIGx 보고서 PDF 템플릿의 분기별 종업원수 · 차입금 변동률 그래프입니다.
            </>
        }
        related={[
            '/component-guide/dual-line-chart',
            '/component-guide/marker-line-chart',
            '/component-guide/line-chart',
            '/component-guide/value-column-chart',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>data</code> 를 시간 순서대로 넘기고 <code>ariaLabel</code> 로 이름을 붙입니다.
                    <br />
                    서버에서 바로 그려지며 툴팁 · 움직임이 없습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="템플릿 데이터">
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <ValueLineChart data={STANDARD_DATA} color={LINE_COLOR} ariaLabel="분기별 종업원수 예시" />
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

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code> 로 그림 크기를 고릅니다.
                    <br />폭 · 점 간격 · 값 범위 규칙은 모두 같습니다.
                </>
            }
        >
            <Table caption="ValueLineChart variant 별 크기" columns={VARIANT_COLUMNS} rows={VARIANT_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="compact" description="신용/재무정보 차입금 변동률입니다.">
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <ValueLineChart
                            variant="compact"
                            data={COMPACT_DATA}
                            color={LINE_COLOR}
                            ariaLabel="월별 차입금 변동률 예시"
                        />
                    </div>
                    <CodeBlock code={COMPACT_CODE} language="tsx" copyLabel="compact 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock title="medium" description="활동성정보 분기별 종업원수입니다.">
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <ValueLineChart
                            variant="medium"
                            data={STANDARD_DATA}
                            color={LINE_COLOR}
                            ariaLabel="분기별 종업원수(medium) 예시"
                        />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="narrow"
                    description="진단브리핑 분기별 종업원수입니다. 오른쪽 칸에 인당 매출액과 나란히 둡니다."
                >
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <div className="max-w-188">
                            <ValueLineChart
                                variant="narrow"
                                data={STANDARD_DATA}
                                color={LINE_COLOR}
                                ariaLabel="분기별 종업원수(narrow) 예시"
                            />
                        </div>
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>ValueLineChartSkeleton</code> 을 같은 자리에 둡니다. 그림 범위 · <code>variant</code>{' '}
                            가 같아 불러온 뒤 자리가 흔들리지 않습니다.
                            <br />
                            PDF 템플릿은 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 보입니다.">
                            <ValueLineChartSkeleton label="분기별 종업원수를 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <ValueLineChart data={STANDARD_DATA} color={LINE_COLOR} ariaLabel="불러온 뒤 예시" />
                        </Example>
                    </div>
                    <Example
                        title="불러오는 중 · compact"
                        description="variant 를 같게 넘기면 높이 290 자리를 잡습니다."
                    >
                        <ValueLineChartSkeleton
                            variant="compact"
                            pointCount={12}
                            label="차입금 변동률을 불러오는 중입니다."
                        />
                    </Example>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="값에 따른 표시"
                    description="선 · 글자가 그림 밖으로 나가거나 겹치지 않도록 컴포넌트가 맞춥니다. 받은 값을 그대로 넘기면 됩니다."
                >
                    <div className="flex flex-col gap-8">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <ValueLineChart data={item.data} color={LINE_COLOR} ariaLabel={`${item.title} 예시`} />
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
                        진단브리핑은 narrow 로 두고 오른쪽 360 칸에 인당 매출액(ValueColumnChart)을 나란히 둡니다.
                        <br />
                        활동성정보는 medium, 신용/재무정보 차입금 변동률은 compact 입니다. 색은 kbx 토큰으로 넘깁니다.
                        <br />
                        확인 화면:{' '}
                        <Link
                            href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=briefing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK_CLASS}
                        >
                            K-BIGx 보고서 PDF 템플릿 진단브리핑
                            <span className="sr-only"> (새 창)</span>
                        </Link>
                    </>
                }
            >
                <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="계열 수와 세로축 · 값 글자가 필요한지로 고릅니다.">
            <Table
                caption="ValueLineChart · DualLineChart · MarkerLineChart · LineChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ValueLineChart · ValueLineChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ValueLineChartGuidePage
