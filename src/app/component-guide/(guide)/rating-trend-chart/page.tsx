// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {RatingTrendChartSkeleton} from '@/components/composite/rating-trend-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {RatingTrendChart, type RatingTrendItem} from '@/components/custom/rating-trend-chart'
import {criGradePercentage, findCriGrade} from '@/content/service/cri-grades'

export const metadata: Metadata = {title: 'RatingTrendChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 등급 높낮이 — CRI 등급표 순서(표에 없는 코드는 0).
const toRank = (grade: string) => {
    const item = findCriGrade(grade)
    return item ? criGradePercentage(item) : 0
}
// 시점 + 등급 → 차트 데이터.
const toData = (rows: readonly (readonly [string, string])[]): RatingTrendItem[] =>
    rows.map(([label, grade]) => ({id: label, label, grade, rank: toRank(grade)}))

// 템플릿 데이터.
const STANDARD_DATA = toData([
    ['23.09월', 'A-'],
    ['24.11월', 'BBB+'],
    ['25.10월', 'BBB0'],
])
// 엣지 케이스.
const RISING_DATA = toData([
    ['23.09월', 'BB0'],
    ['24.11월', 'BBB-'],
    ['25.10월', 'A0'],
])
const SAME_DATA = toData([
    ['23.09월', 'BBB0'],
    ['24.11월', 'BBB0'],
    ['25.10월', 'BBB0'],
])
const SINGLE_DATA = toData([['25.10월', 'BBB0']])
const MANY_DATA = toData([
    ['21.09월', 'A+'],
    ['22.03월', 'A0'],
    ['22.09월', 'A-'],
    ['23.09월', 'A-'],
    ['24.11월', 'BBB+'],
    ['25.10월', 'BBB0'],
])

const EDGE_CASES = [
    {
        key: 'rising',
        title: '등급이 오를 때',
        description: '높은 등급이 위 줄입니다 — 선이 오른쪽 위로 올라갑니다.',
        data: RISING_DATA,
    },
    {
        key: 'same',
        title: '등급이 모두 같을 때',
        description: '서로 다른 등급이 하나라 줄 하나(가운데 y 130)에 놓습니다.',
        data: SAME_DATA,
    },
    {
        key: 'single',
        title: '평가가 한 번',
        description: '점 하나를 가운데에 두고 선은 긋지 않습니다.',
        data: SINGLE_DATA,
    },
    {
        key: 'many',
        title: '평가가 많을 때(6번)',
        description: '점은 x 150 ~ 610 사이에 같은 간격으로 놓고, 같은 등급은 같은 줄입니다.',
        data: MANY_DATA,
    },
] as const

const USAGE_CODE = `import {RatingTrendChart} from '@/components/custom/rating-trend-chart'
import {criGradePercentage, findCriGrade} from '@/content/service/cri-grades'

// 시간순(오래된 것부터)으로 넘깁니다. rank 는 등급표 순서(클수록 위)입니다.
<RatingTrendChart
  ariaLabel="기업신용등급 평가이력"
  data={ratingHistory.map((item) => {
    const grade = findCriGrade(item.grade)
    return {
      id: item.date,
      label: item.chartLabel,
      grade: item.grade,
      rank: grade ? criGradePercentage(grade) : 0, // 표에 없는 코드는 맨 아래
    }
  })}
/>`

const LOADING_CODE = `import {RatingTrendChartSkeleton} from '@/components/composite/rating-trend-chart-skeleton'

{isLoading ? (
  <RatingTrendChartSkeleton pointCount={3} label="평가이력을 불러오는 중입니다." />
) : (
  <RatingTrendChart data={history} ariaLabel="기업신용등급 평가이력" />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 선 · 글자 색을 kbx 토큰으로 넘깁니다(kbigx-print-credit.tsx).
<RatingTrendChart
  data={history}
  ariaLabel="기업신용등급 평가이력"
  colors={{
    line: 'var(--kbx-color-blue)',
    grid: 'var(--kbx-color-border)',
    grade: 'var(--kbx-color-foreground)',
    current: 'var(--kbx-color-blue)',
    label: 'var(--kbx-color-foreground-subtle)',
    dotFill: 'var(--kbx-color-paper)',
  }}
/>`

const PROPS_ITEMS = [
    [
        'RatingTrendChart',
        'data',
        '평가 목록입니다. 시간순(오래된 것부터)으로 넘깁니다. 마지막이 현재 등급입니다.',
        '필수',
        'readonly RatingTrendItem[]',
    ],
    ['RatingTrendChart', 'ariaLabel', '차트 전체의 이름입니다.', '필수', 'string'],
    [
        'RatingTrendChart',
        'colors',
        '선 · 글자 색입니다. 넘긴 항목만 바뀝니다. 기본 line · current blue-500 · grid border · grade foreground · label foreground-subtle · dotFill card(모두 var(--ds-*)).',
        'undefined',
        'Partial<RatingTrendColors>',
    ],
    [
        'RatingTrendChart · RatingTrendChartSkeleton',
        'className',
        '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.',
        'undefined',
        'string',
    ],
    ['RatingTrendItem', 'id', '점 식별자입니다.', '필수', 'string'],
    ['RatingTrendItem', 'label', '시점(아래 글자)입니다.', '필수', 'string'],
    ['RatingTrendItem', 'grade', '등급 글자(점 위)입니다.', '필수', 'string'],
    ['RatingTrendItem', 'rank', '등급 높낮이입니다. 클수록 위 줄, 같으면 같은 줄입니다.', '필수', 'number'],
    [
        'RatingTrendChartSkeleton',
        'label',
        '불러오는 중 문구(스크린리더용)입니다.',
        "'등급 이력을 불러오는 중입니다.'",
        'string',
    ],
    ['RatingTrendChartSkeleton', 'pointCount', '점 수입니다. 실제 차트와 같게 두면 점 자리가 맞습니다.', '3', 'number'],
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'rating',
        cells: [
            'PDF 템플릿의 평가 시점별 등급 이력',
            <code key="component">RatingTrendChart</code>,
            '세로축 없이 서로 다른 등급마다 줄을 긋고 점 위에 등급을 적습니다. 서버에서 바로 그립니다.',
        ],
    },
    {
        key: 'history',
        cells: [
            '웹 화면의 평가 시점별 등급 이력',
            <Link key="component" href="/component-guide/grade-history-chart" className={LINK_CLASS}>
                GradeHistoryChart
            </Link>,
            '등급 글자가 든 큰 원과 아래 면으로 그립니다. 그리는 움직임이 있습니다.',
        ],
    },
    {
        key: 'trend',
        cells: [
            '등급 눈금 위의 추이와 평가대상',
            <Link key="component" href="/component-guide/grade-trend-chart" className={LINK_CLASS}>
                GradeTrendChart
            </Link>,
            '세로축에 등급 눈금 격자가 있고 비교 기준선과 평가대상 점을 함께 둡니다.',
        ],
    },
] as const

const STRUCTURE_ITEMS = [
    '그림 680 × 280 을 칸 폭에 맞춰 같은 비율로 줄입니다.',
    <>
        받은 등급 가운데 서로 다른 등급마다 가로줄(x 90 ~ 680)을 긋습니다.
        <br />
        높은 등급이 위(y 50), 낮은 등급이 아래(y 210), 그 사이는 같은 간격입니다.
    </>,
    '점은 x 150 ~ 610 사이에 같은 간격으로 놓습니다(하나면 가운데).',
    '점 = 흰 면 + 테두리 4 · 반지름 10(마지막은 채운 점 · 반지름 12), 등급 글자 = 점 20 위(22px), 시점 = y 266(20px).',
]

const COLOR_ITEMS = [
    <>
        <code>colors</code> 는 클래스가 아니라 CSS 색 값입니다.
        <br />웹 화면은 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 또는 시맨틱 변수를 넘깁니다.{' '}
        <code>var(--raw-*)</code> 는 다크에서 바뀌지 않아 쓰지 않습니다[PB-20].
    </>,
    <>
        K-BIGx PDF 템플릿은 <code>var(--kbx-color-*)</code> 를 넘깁니다(아래 조합 예시).
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        시점마다 등급을 화면에 보이지 않는 목록으로도 읽어 줍니다.
    </>,
    '등급을 글자로 적어 색 · 점 모양만으로 정보를 전하지 않습니다[5.3.1].',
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

const RatingTrendChartGuidePage = () => (
    <GuidePageShell
        title="RatingTrendChart"
        description={
            <>
                시점마다 받은 등급을 등급 높낮이 줄 위에 점으로 찍고 선으로 잇는 차트입니다.
                <br />
                세로축 없이 점 위 등급 글자로 읽고, 가장 최근 점은 채운 점 · 강조 색입니다. K-BIGx 보고서 PDF 템플릿의
                기업신용등급 · 현금흐름등급 평가이력 그래프입니다.
            </>
        }
        related={[
            '/component-guide/grade-history-chart',
            '/component-guide/grade-trend-chart',
            '/component-guide/value-line-chart',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>data</code> 를 시간순으로 넘기고, <code>rank</code> 로 등급 높낮이를 정합니다.
                    <br />
                    서버에서 바로 그려지며 툴팁 · 움직임이 없습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="템플릿 데이터"
                    description="A- → BBB+ → BBB0. 마지막(현재) 점은 채운 점 · 강조 색 글자입니다."
                >
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <RatingTrendChart data={STANDARD_DATA} ariaLabel="평가이력 예시" className="max-w-170" />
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
                            <code>RatingTrendChartSkeleton</code> 을 같은 자리에 둡니다. 그림 범위(680 × 280)가 같아
                            불러온 뒤 자리가 흔들리지 않습니다.
                            <br />
                            PDF 템플릿은 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 보입니다.">
                            <RatingTrendChartSkeleton label="평가이력을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <RatingTrendChart data={STANDARD_DATA} ariaLabel="불러온 뒤 예시" />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock title="값에 따른 표시">
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <RatingTrendChart data={item.data} ariaLabel={`${item.title} 예시`} />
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
                        기업신용등급 · 현금흐름등급 평가이력에서 그래프(680)와 표(448)를 40 간격으로 나란히 둡니다.
                        <br />
                        그래프는 오래된 것부터, 표는 최근 것부터 같은 이력을 적습니다.
                        <br />
                        현금흐름등급 높낮이(<code>rank</code>)는 CF1 이 위가 되도록 7 − <code>cashFlowLevel</code>{' '}
                        입니다.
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

        <GuideSection
            name="컴포넌트 선택"
            description="쓰는 곳(PDF 템플릿 · 웹 화면)과 등급 눈금이 필요한지로 고릅니다."
        >
            <Table
                caption="RatingTrendChart · GradeHistoryChart · GradeTrendChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="RatingTrendChart · RatingTrendChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RatingTrendChartGuidePage
