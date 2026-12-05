// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {InsideLabelPieChartSkeleton} from '@/components/composite/inside-label-pie-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {InsideLabelPieChart, type InsideLabelPieItem} from '@/components/custom/inside-label-pie-chart'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'InsideLabelPieChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const PIE_CLASS = 'max-w-82.5'

// 신용 · 담보 비중(단위: %). 조각 색은 다크 값이 정해진 계열 색 시맨틱 토큰(--ds-report-series-*).
const STANDARD_DATA: InsideLabelPieItem[] = [
    {id: 'credit', label: '신용', percentage: 43.8, color: 'var(--ds-report-series-1)'},
    {id: 'collateral', label: '담보', percentage: 56.2, color: 'var(--ds-report-series-4)'},
]

const EDGE_CASES = [
    {
        key: 'three',
        title: '분류가 셋',
        description: '받은 순서대로 12시에서 시계 방향으로 이어집니다.',
        data: [
            {id: 'a', label: '신용', percentage: 40, color: 'var(--ds-report-series-1)'},
            {id: 'b', label: '담보', percentage: 35, color: 'var(--ds-report-series-4)'},
            {id: 'c', label: '보증', percentage: 25, color: 'var(--ds-report-series-2)'},
        ],
    },
    {
        key: 'small',
        title: '아주 작은 조각(8%)',
        description: '12% 보다 작은 조각은 글자가 넘치므로 조각 안 라벨을 생략합니다. 값은 숨김 목록이 읽습니다.',
        data: [
            {id: 'a', label: '신용', percentage: 92, color: 'var(--ds-report-series-1)'},
            {id: 'b', label: '담보', percentage: 8, color: 'var(--ds-report-series-4)'},
        ],
    },
    {
        key: 'single',
        title: '한 분류가 100%',
        description: '원 전체가 한 조각이고 라벨은 원 가운데에 둡니다.',
        data: [{id: 'a', label: '신용', percentage: 100, color: 'var(--ds-report-series-1)'}],
    },
    {
        key: 'empty',
        title: '모두 0',
        description: '그릴 조각이 없으면 emptyText 만 보입니다.',
        data: [
            {id: 'a', label: '신용', percentage: 0, color: 'var(--ds-report-series-1)'},
            {id: 'b', label: '담보', percentage: 0, color: 'var(--ds-report-series-4)'},
        ],
    },
] as const

const USAGE_CODE = `import {InsideLabelPieChart} from '@/components/custom/inside-label-pie-chart'

<InsideLabelPieChart
  ariaLabel="최근 신용/담보 비중"
  data={[
    {id: 'credit', label: '신용', percentage: 43.8, color: 'var(--ds-report-series-1)'},
    {id: 'collateral', label: '담보', percentage: 56.2, color: 'var(--ds-report-series-4)'},
  ]}
  className="max-w-82.5"
/>`

const LOADING_CODE = `import {InsideLabelPieChartSkeleton} from '@/components/composite/inside-label-pie-chart-skeleton'

// 실제 차트와 같은 크기 클래스를 넘기면 자리가 흔들리지 않습니다.
{isLoading ? (
  <InsideLabelPieChartSkeleton className="max-w-82.5" label="신용/담보 비중을 불러오는 중입니다." />
) : (
  <InsideLabelPieChart data={shares} ariaLabel="최근 신용/담보 비중" className="max-w-82.5" />
)}`

const PRINT_CODE = `// 인쇄본(.kbigx-print 안) — 조각 · 글자 · 사이 선을 kbx 색으로 넘깁니다.
<InsideLabelPieChart
  ariaLabel="최근 신용/담보 비중"
  data={[
    {id: 'credit', label: '신용', percentage: 43.8, color: 'var(--kbx-color-navy)'},
    {id: 'collateral', label: '담보', percentage: 56.2, color: 'var(--kbx-color-mint)'},
  ]}
  gapColor="var(--kbx-color-paper)"
  labelColor="var(--kbx-color-paper)"
  className="w-82.5 justify-self-center"
/>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '특징', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'inside-label-pie',
        cells: [
            '분류가 2 ~ 4개이고 조각 안에 이름 · 비중을 적을 때',
            <code key="component">InsideLabelPieChart</code>,
            '범례 · 지시선이 없습니다. 12% 미만 조각은 라벨을 생략합니다.',
        ],
    },
    {
        key: 'callout-pie',
        cells: [
            '라벨을 원 밖에 적거나 분류가 많을 때',
            <Link key="component" href="/component-guide/callout-pie-chart" className={LINK_CLASS}>
                CalloutPieChart
            </Link>,
            '지시선 라벨입니다. K-BIGx 보고서 PDF 템플릿 원형 그래프는 이 컴포넌트를 씁니다.',
        ],
    },
    {
        key: 'donut-list',
        cells: [
            '도넛 옆에 줄 목록으로 비중 · 건수를 적을 때',
            <Link key="component" href="/component-guide/donut-list-chart" className={LINK_CLASS}>
                DonutListChart
            </Link>,
            '가운데가 빈 도넛 + 목록입니다.',
        ],
    },
] as const

const STRUCTURE_ITEMS = [
    <>
        원 = 반지름 100 · 조각 사이 선 2.5(<code>gapColor</code>). 12시에서 시계 방향으로 받은 순서대로 이어집니다.
    </>,
    '라벨 = 조각 가운데 각도의 반지름 55 지점 — 이름(위) · 비중(아래), 두 줄 사이 26.',
    <>
        그림은 230 × 230 기준이고, 크기는 사용처 className(<code>w-*</code> · <code>max-w-*</code>)으로 정합니다.
    </>,
]

const DATA_ITEMS = [
    <>
        <code>data</code> 는 그릴 순서대로 2 ~ 4개를 넘깁니다. <code>percentage</code> 는 적힌 그대로 보입니다.
        <br />
        비중 합이 100 이 아니어도 합 기준으로 원을 채웁니다.
    </>,
    <>
        조각 <code>color</code> 는 다크에서도 보이는 값을 넘깁니다 — 계열 색 시맨틱 토큰(
        <code>var(--ds-report-series-*)</code>)이나 단계 변수(<code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code>)[PB-20].
    </>,
    <>
        조각 색은 <code>labelColor</code> 와 4.5:1 이상이어야 합니다.
        <br />
        기본 <code>labelColor</code> 는 <code>var(--ds-primary-foreground)</code> 라 라이트는 흰 글자, 다크는 짙은
        글자입니다.
    </>,
    <>
        조각 사이 선 <code>gapColor</code> 는 놓인 바탕과 같게 맞춥니다(기본 <code>var(--ds-card)</code>).
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        분류마다 이름 · 비중을 화면에 보이지 않는 목록으로도 읽어 줍니다(라벨을 생략한 작은 조각 · 0% 포함).
    </>,
    <>조각마다 이름 · 비중을 글자로 적어 색만으로 정보를 전하지 않습니다[5.3.1].</>,
    <>조각 색과 글자 색은 4.5:1 이상으로 맞춥니다[5.3.3].</>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구(<code>label</code>)로 불러오는 중임을 알립니다.
    </>,
    '마우스 반응과 움직임이 없습니다.',
]

const PROPS_ITEMS = [
    [
        'InsideLabelPieChart',
        'data',
        '조각 목록입니다. 그릴 순서대로 넘깁니다(2 ~ 4개).',
        '-',
        'readonly InsideLabelPieItem[]',
    ],
    ['InsideLabelPieChart', 'ariaLabel', '차트 전체의 이름입니다.', '-', 'string'],
    ['InsideLabelPieChart', 'gapColor', '조각 사이 선 색입니다. 바탕색과 같게 둡니다.', "'var(--ds-card)'", 'string'],
    ['InsideLabelPieChart', 'labelColor', '조각 안 글자 색입니다.', "'var(--ds-primary-foreground)'", 'string'],
    [
        'InsideLabelPieChart',
        'formatPercentage',
        '비중 글자 형식입니다.',
        '소수 첫째 자리까지(43.8 · 50)',
        '(value: number) => string',
    ],
    ['InsideLabelPieChart', 'emptyText', '그릴 조각이 없을 때 문구입니다.', "'표시할 데이터가 없습니다.'", 'string'],
    [
        'InsideLabelPieChart',
        'emptyClassName',
        '빈 상태 모양(여백 · 바탕 · 글자)입니다. 주면 기본값을 대신합니다.',
        "'text-foreground-subtle py-10 text-center'",
        'string',
    ],
    ['InsideLabelPieChart', 'className', '바깥 상자 크기(w-* · max-w-*) 등입니다.', 'undefined', 'string'],
    ['InsideLabelPieItem', 'id · label', '조각 식별자와 이름(조각 안 윗줄)입니다.', '-', 'string'],
    ['InsideLabelPieItem', 'percentage', '비중(%)입니다. 0 이하는 그리지 않습니다.', '-', 'number'],
    ['InsideLabelPieItem', 'color', '조각 색(CSS 색 값)입니다.', '-', 'string'],
    ['InsideLabelPieChartSkeleton', 'label', '불러오는 중 숨김 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
    ['InsideLabelPieChartSkeleton', 'className', '실제 차트와 같은 크기 클래스를 넘깁니다.', 'undefined', 'string'],
] as const

// 예시 카드 — GuideSubBlock(h3) 안에 놓이므로 제목은 h4.
const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const InsideLabelPieChartGuidePage = () => (
    <GuidePageShell
        title="InsideLabelPieChart"
        description="몇 안 되는 분류(2 ~ 4개)의 비중을 꽉 찬 원으로 그리고, 조각 안에 이름 · 비중을 바로 적는 차트입니다."
        related={['/component-guide/callout-pie-chart', '/component-guide/donut-list-chart']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 SVG 원형입니다. 범례 · 지시선이 없습니다.
                    <br />
                    조각 안 윗줄은 이름(19px), 아랫줄은 비중(22px)입니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card rounded-sm border p-6">
                <InsideLabelPieChart data={STANDARD_DATA} ariaLabel="신용/담보 비중 예시" className={PIE_CLASS} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={STRUCTURE_ITEMS} />
        </GuideSection>

        <GuideSection name="상태" description="조각 수 · 크기에 따라 라벨 자리를 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="데이터에 따라">
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <InsideLabelPieChart
                                    data={item.data}
                                    ariaLabel={`${item.title} 예시`}
                                    className={PIE_CLASS}
                                />
                            </Example>
                        ))}
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (InsideLabelPieChartSkeleton)"
                    description="같은 그림 범위(230 × 230)에 원 자리를 그립니다."
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <InsideLabelPieChartSkeleton
                                className={PIE_CLASS}
                                label="신용/담보 비중을 불러오는 중입니다."
                            />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <InsideLabelPieChart
                                data={STANDARD_DATA}
                                ariaLabel="불러온 뒤 예시"
                                className={PIE_CLASS}
                            />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideSubBlockGroup>
                <GuideSubBlock title="데이터 · 색">
                    <GuideBulletList items={DATA_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="인쇄본 색으로 넘길 때"
                    description="인쇄본(.kbigx-print 안)은 조각 · 글자 · 사이 선에 kbx 색을 넘깁니다."
                >
                    <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="라벨을 원 안에 적는지, 밖에 적는지로 나눕니다.">
            <Table caption="원형 비중 차트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>data</code> · <code>ariaLabel</code> 이 필수입니다. 나머지 div 속성은 바깥 상자로 넘어갑니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="InsideLabelPieChart · InsideLabelPieChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default InsideLabelPieChartGuidePage
