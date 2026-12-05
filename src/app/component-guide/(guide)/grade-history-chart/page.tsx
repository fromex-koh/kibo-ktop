// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {GradeHistoryChartSkeleton} from '@/components/composite/grade-history-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GradeHistoryChart, type GradeHistoryItem} from '@/components/custom/grade-history-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {criGradePercentage, findCriGrade} from '@/content/service/cri-grades'

export const metadata: Metadata = {title: 'GradeHistoryChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

type Row = readonly [label: string, grade: string]

// 높이(value)는 CRI 등급표의 채움 비율로 정한다.
const toItems = (rows: readonly Row[]): GradeHistoryItem[] =>
    rows.map(([label, grade], index) => {
        const item = findCriGrade(grade)
        return {id: `${index}-${label}`, label, grade, value: item ? criGradePercentage(item) : 0}
    })

const REPORT_DATA = toItems([
    ['23.09월', 'A-'],
    ['24.11월', 'BBB+'],
    ['25.10월', 'AA0'],
])

const SPECIAL_CASES: readonly {title: string; description: string; data: GradeHistoryItem[]}[] = [
    {
        title: '등급이 모두 같을 때',
        description: '원이 가운데 높이에 나란히 섭니다.',
        data: toItems([
            ['23.09월', 'A0'],
            ['24.11월', 'A0'],
            ['25.10월', 'A0'],
        ]),
    },
    {
        title: '한 단계 차이',
        description: '값 차이가 작아도 원 높이가 들쭉날쭉 튀지 않습니다.',
        data: toItems([
            ['23.09월', 'A+'],
            ['24.11월', 'A0'],
            ['25.10월', 'A+'],
        ]),
    },
    {
        title: '가장 높은 · 낮은 등급',
        description: '가장 높은(AAA+) 등급과 낮은(D) 등급이 함께 있어도 원이 잘리지 않습니다.',
        data: toItems([
            ['23.09월', 'AAA+'],
            ['24.11월', 'D'],
            ['25.10월', 'BB0'],
        ]),
    },
    {
        title: '등급표에 없는 등급 (잘못된 자료)',
        description: '높이는 0(맨 아래)이고 원 안에는 받은 등급을 그대로 적습니다.',
        data: toItems([
            ['23.09월', 'A-'],
            ['24.11월', 'XX'],
            ['25.10월', 'AA0'],
        ]),
    },
    {
        title: '긴 등급 이름',
        description: '4자(BBB+ · CCC-)까지는 원 안에 들어갑니다.',
        data: toItems([
            ['23.09월', 'CCC-'],
            ['24.11월', 'NR'],
            ['25.10월', 'BBB+'],
        ]),
    },
    {
        title: '시점 하나',
        description: '가운데에 원 하나만 놓이고 선과 면은 그리지 않습니다.',
        data: toItems([['25.10월', 'AA0']]),
    },
    {
        title: '시점이 많을 때 (10개)',
        description: '원 사이가 72px 보다 좁아지면 그래프만 가로로 스크롤됩니다.',
        data: toItems(
            Array.from({length: 10}, (_, index): Row => [
                `${String(16 + index)}.12월`,
                ['A-', 'BBB+', 'A0', 'A+', 'BBB0', 'A-', 'AA-', 'A0', 'BBB+', 'AA0'][index] ?? 'A0',
            ]),
        ),
    },
    {
        title: '이력 없음',
        description: '빈 목록이면 원 없이 바닥선만 그립니다.',
        data: [],
    },
]

const USAGE_CODE = `import {GradeHistoryChart} from '@/components/custom/grade-history-chart'

<GradeHistoryChart
  ariaLabel="기업신용등급 평가이력"
  data={[
    {id: '2023-09-03', label: '23.09월', grade: 'A-', value: 66.7},
    {id: '2024-11-04', label: '24.11월', grade: 'BBB+', value: 62.5},
    {id: '2025-10-15', label: '25.10월', grade: 'AA0', value: 83.3},
  ]}
/>`

const DATA_CODE = `// 평가 이력을 시간순(오래된 것부터)으로 바꾼다. value 는 CRI 등급표의 채움 비율이다.
import {criGradePercentage, findCriGrade} from '@/content/service/cri-grades'

const data = history.map((item) => {
  const grade = findCriGrade(item.grade)
  return {
    id: item.evaluatedAt,
    label: item.monthLabel, // 예: 23.09월
    grade: item.grade,
    value: grade ? criGradePercentage(grade) : 0,
  }
})

// 현금흐름등급(CF1 ~ CF6)은 높은 등급(CF1)이 위 — 여섯 단계를 0~100 으로 고르게 나눈다.
import {CASH_FLOW_GRADES_LOW_FIRST, cashFlowLevel} from '@/content/service/cash-flow-grades'

const toCashFlowValue = (grade: string) => {
  const level = cashFlowLevel(grade) // CF1 = 1 … CF6 = 6, 표에 없으면 0
  return level ? ((CASH_FLOW_GRADES_LOW_FIRST.length - level) / (CASH_FLOW_GRADES_LOW_FIRST.length - 1)) * 100 : 0
}`

const LOADING_CODE = `import {GradeHistoryChartSkeleton} from '@/components/composite/grade-history-chart-skeleton'

{isLoading ? <GradeHistoryChartSkeleton label="평가이력을 불러오는 중입니다." /> : <GradeHistoryChart … />}`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'history',
        cells: [
            '평가 시점별 등급 이력',
            <code key="component">GradeHistoryChart</code>,
            '시점마다 등급 글자가 든 원을 찍고 선으로 잇습니다. 등급이 높을수록 원이 위에 섭니다.',
        ],
    },
    {
        key: 'trend',
        cells: [
            '분기별 등급 눈금 위의 추이와 평가대상',
            <Link key="component" href="/component-guide/grade-trend-chart" className={LINK_CLASS}>
                GradeTrendChart
            </Link>,
            '세로축에 등급 눈금이 있고 선과 다른 값의 평가대상 점을 함께 둡니다.',
        ],
    },
    {
        key: 'rating',
        cells: [
            'PDF 템플릿의 평가 시점별 등급 이력',
            <Link key="component" href="/component-guide/rating-trend-chart" className={LINK_CLASS}>
                RatingTrendChart
            </Link>,
            '세로축 없이 서로 다른 등급마다 줄을 긋고 점 위에 등급을 적습니다. 서버에서 바로 그립니다.',
        ],
    },
    {
        key: 'line',
        cells: [
            '기간별 숫자 값',
            <Link key="component" href="/component-guide/line-chart" className={LINK_CLASS}>
                LineChart
            </Link>,
            '숫자 값의 흐름은 선 그래프를 씁니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'GradeHistoryChart',
        'data',
        '시점별 id · 이름 · 등급 · 높이입니다. 시간순으로 넘깁니다.',
        '필수',
        'GradeHistoryItem[]',
    ],
    ['GradeHistoryChart', 'ariaLabel', '차트 이름입니다. 숨김 표의 캡션으로도 쓰입니다.', '필수', 'string'],
    [
        'GradeHistoryChart',
        'color',
        '원 · 선 · 아래 면 색(CSS 색 값)입니다. 원 안 글자는 흰색 고정입니다.',
        "'var(--raw-blue-500)'",
        'string',
    ],
    [
        'GradeHistoryChart',
        'animate',
        '선 · 면이 그려지는 움직임입니다. 안 주면 ChartReveal 설정(useChartAnimation)을 따릅니다. 인쇄용 문서처럼 바로 그려야 하면 끕니다.',
        'undefined',
        'boolean',
    ],
    ['GradeHistoryChart', 'className', '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.', 'undefined', 'string'],
    ['GradeHistoryItem', 'id', '고유 값입니다.', '필수', 'string'],
    ['GradeHistoryItem', 'label', '시점 이름입니다(예: 23.09월).', '필수', 'string'],
    ['GradeHistoryItem', 'grade', '원 안에 적을 등급입니다(예: BBB+).', '필수', 'string'],
    [
        'GradeHistoryItem',
        'value',
        '원 높이(0~100)입니다. 클수록 위에 놓이며 범위를 벗어나면 0 · 100 으로 맞춥니다.',
        '필수',
        'number',
    ],
    [
        'GradeHistoryChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'그래프를 불러오는 중입니다.'",
        'string',
    ],
    [
        'GradeHistoryChartSkeleton',
        'className',
        '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.',
        'undefined',
        'string',
    ],
] as const

const COLOR_ITEMS = [
    <>
        <code>color</code> 는 CSS 색 값입니다. 원 안 등급 글자가 흰색으로 고정이라, 기본값은 다크에서도 바뀌지 않는{' '}
        <code>var(--raw-blue-500)</code> 입니다[PB-20].
    </>,
    <>
        다른 색을 줄 때도 흰 글자와 대비가 맞는 진한 색을 <code>var(--raw-&lt;색&gt;-&lt;단계&gt;)</code> 로 고정합니다.
        <br />
        <code>var(--ds-*)</code> 단계 변수는 다크에서 옅은 단계로 바뀌어 흰 글자 대비가 떨어질 수 있습니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다[5.1.1].
    </>,
    <>
        시점과 등급을 담은 숨김 표(<code>caption</code> · <code>th scope</code>)가 함께 렌더링되어 스크린리더가 값을
        읽습니다[7.3.2].
    </>,
    '등급은 원 높이뿐 아니라 원 안의 글자로도 전달되어 색에만 의존하지 않습니다[5.3.1].',
    <>
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다.
        <br />
        <code>animate={'{false}'}</code> 로 끌 수도 있습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 숨김 표가 읽어 줍니다[8.1.1].
    </>,
    <>
        <code>GradeHistoryChartSkeleton</code> 은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을
        알립니다.
    </>,
]

const GradeHistoryChartGuidePage = () => (
    <GuidePageShell
        title="GradeHistoryChart"
        description="평가 시점마다 등급을 큰 원으로 찍고 선으로 이어, 등급이 오르내린 흐름을 보입니다."
        related={[
            '/component-guide/grade-trend-chart',
            '/component-guide/rating-trend-chart',
            '/component-guide/line-chart',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    데이터는 시간순(오래된 것부터)으로 넘깁니다. 등급이 높을수록 원이 위에 섭니다.
                    <br />
                    시점이 많아 원 사이가 72px 보다 좁아지면 그래프만 가로로 스크롤됩니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card flex max-w-147 min-w-0 flex-col gap-6 rounded-sm border p-6">
                <GradeHistoryChart ariaLabel="기업신용등급 평가이력" data={REPORT_DATA} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형" description="원 · 선 색은 color 로 정합니다.">
            <GuideBulletList items={COLOR_ITEMS} />
        </GuideSection>

        <GuideSection name="상태" description="모두 컴포넌트가 처리하므로 받은 값을 그대로 넘기면 됩니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            이 차트에는 <code>isLoading</code> 이 없습니다. 기다리는 동안{' '}
                            <code>GradeHistoryChartSkeleton</code> 을 같은 자리에 둡니다.
                            <br />
                            높이가 같아 자리가 흔들리지 않습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <GradeHistoryChartSkeleton label="평가이력을 불러오는 중입니다." />
                        <GradeHistoryChart ariaLabel="기업신용등급 평가이력" data={REPORT_DATA} />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <ul className="grid list-none gap-6 xl:grid-cols-2">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex min-w-0 flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <GradeHistoryChart ariaLabel={item.title} data={item.data} />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description="평가 이력을 시간순으로 바꾸고, 원 높이는 등급표 순서를 0~100 으로 바꿔 넘깁니다."
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="등급을 어떤 틀로 보여 줄지에 따라 고릅니다.">
            <Table
                caption="GradeHistoryChart · GradeTrendChart · RatingTrendChart · LineChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="GradeHistoryChart · GradeHistoryChartSkeleton Props 목록" />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default GradeHistoryChartGuidePage
