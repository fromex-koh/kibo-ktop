// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GradeDistributionChart, type GradeDistributionPoint} from '@/components/custom/grade-distribution-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'GradeDistributionChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

const REPORT_CASE: GradeDistributionPoint[] = [
    {grade: 'AAA', percent: 4, cumulative: 4},
    {grade: 'AA', percent: 7, cumulative: 11},
    {grade: 'A', percent: 12, cumulative: 23},
    {grade: 'BBB', percent: 17, cumulative: 40},
    {grade: 'BB', percent: 20, cumulative: 60},
    {grade: 'B', percent: 17, cumulative: 77},
    {grade: 'CCC', percent: 12, cumulative: 89},
    {grade: 'CC', percent: 7, cumulative: 96},
    {grade: 'C', percent: 4, cumulative: 100},
]

const SPECIAL_CASES: readonly {title: string; description: string; data: GradeDistributionPoint[]; grade?: string}[] = [
    {
        title: '가장 높은 등급',
        description: '강조 칸이 왼쪽 끝에 놓입니다.',
        data: REPORT_CASE,
        grade: 'AAA',
    },
    {
        title: '가장 낮은 등급',
        description: '강조 칸이 오른쪽 끝에 놓입니다.',
        data: REPORT_CASE,
        grade: 'C',
    },
    {
        title: '등급이 없을 때',
        description: 'activeGrade 가 없거나 목록에 없으면 아무 칸도 강조하지 않습니다.',
        data: REPORT_CASE,
    },
    {
        title: '한쪽으로 치우친 분포',
        description: '곡선은 넣은 값을 그대로 잇고 종 모양으로 보정하지 않습니다.',
        data: [
            {grade: 'AAA', percent: 28, cumulative: 28},
            {grade: 'AA', percent: 22, cumulative: 50},
            {grade: 'A', percent: 16, cumulative: 66},
            {grade: 'BBB', percent: 12, cumulative: 78},
            {grade: 'BB', percent: 9, cumulative: 87},
            {grade: 'B', percent: 6, cumulative: 93},
            {grade: 'CCC', percent: 4, cumulative: 97},
            {grade: 'CC', percent: 2, cumulative: 99},
            {grade: 'C', percent: 1, cumulative: 100},
        ],
        grade: 'AA',
    },
    {
        title: '등급 수가 다를 때',
        description: '칸 수는 data 의 길이를 따르므로 곡선과 표가 함께 맞춰집니다.',
        data: [
            {grade: 'A', percent: 20, cumulative: 20},
            {grade: 'B', percent: 35, cumulative: 55},
            {grade: 'C', percent: 30, cumulative: 85},
            {grade: 'D', percent: 15, cumulative: 100},
        ],
        grade: 'B',
    },
] as const

const USAGE_CODE = `import {GradeDistributionChart} from '@/components/custom/grade-distribution-chart'

<GradeDistributionChart
  ariaLabel="기술다양성 등급 분포 — 평가대상 등급 AA"
  data={distribution}
  activeGrade="AA"
/>`

const DATA_CODE = `// 등급 순서(높은 등급 → 낮은 등급) 그대로 넣는다.
// percent 는 곡선의 높이이고 cumulative 는 표의 마지막 줄 값이다. 누적 계산은 화면이 하지 않는다.
const distribution = [
  {grade: 'AAA', percent: 4, cumulative: 4},
  {grade: 'AA', percent: 7, cumulative: 11},
  // …
]

<GradeDistributionChart
  ariaLabel={\`\${metricLabel} 등급 분포 — 평가대상 등급 \${detail.grade}\`}
  data={detail.distribution}
  activeGrade={detail.grade}
/>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const STRUCTURE_ITEMS = [
    <>
        곡선과 표가 같은 격자(왼쪽 이름 칸 + 등급 수만큼의 같은 폭 칸)를 씁니다.
        <br />
        그래서 곡선의 등급 위치와 표의 열이 어긋나지 않습니다.
    </>,
    <>곡선에는 축 · 눈금 · 툴팁이 없습니다. 값은 아래 표가 보여 줍니다.</>,
    <>
        곡선 칸 높이는 144px(<code>h-36</code>)이고, 맨 위에 진한 선 · 등급 칸 사이에 세로 점선이 있습니다.
    </>,
    <>
        평가대상 등급 칸은 곡선부터 표 끝까지 옅은 파랑 면(<code>bg-blue-50</code>)으로 강조하고, 글자를 굵게 ·{' '}
        <code>text-primary-strong</code> 으로 바꿉니다.
    </>,
    <>
        곡선 색은 <code>--ds-primary</code> 로 고정입니다. 색을 바꾸는 prop 은 없습니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'grade',
        cells: [
            '등급별 비율과 누적비율, 평가대상 등급 강조',
            <code key="component">GradeDistributionChart</code>,
            '곡선과 표를 같은 격자에 맞춰 그립니다. 곡선만 따로 쓸 수 없습니다.',
        ],
    },
    {
        key: 'curve',
        cells: [
            '평균 · 표준편차 기반 점수 분포',
            <Link key="component" href="/component-guide/distribution-curve-chart" className={LINK_CLASS}>
                DistributionCurveChart
            </Link>,
            '점수 축 위에 조회 대상 점과 순위 글자를 찍습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        곡선은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다. 평가대상 등급이 드러나게
        씁니다[5.1.1].
    </>,
    <>
        아래 표는 <code>table</code> 요소가 아니라 CSS 격자로 그린 글자 칸입니다.
        <br />
        <code>th scope</code> · 숨김 표가 없어 스크린리더는 줄 이름 · 칸 값을 순서대로 읽습니다[7.3.2].
    </>,
    <>강조 칸은 색과 함께 글자 굵기를 바꿔 색에만 의존하지 않습니다[5.3.1].</>,
    <>곡선은 움직임 없이 그려집니다[6.3.1].</>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 아래 표 글자가 전합니다[8.1.1].
    </>,
]

const G = 'GradeDistributionChart'
const P = 'GradeDistributionPoint'

const PROPS_ITEMS = [
    [G, 'data', '등급 · 비율 · 누적비율 목록입니다. 넣은 순서대로 칸이 생깁니다.', '필수', 'GradeDistributionPoint[]'],
    [G, 'ariaLabel', '곡선 그림의 이름입니다.', '필수', 'string'],
    [
        G,
        'activeGrade',
        '평가대상 등급입니다. 그 칸을 곡선부터 표까지 강조합니다. 목록에 없으면 강조하지 않습니다.',
        'undefined',
        'string',
    ],
    [G, 'gradeRowLabel', '표 첫 줄 이름입니다.', "'등급'", 'string'],
    [G, 'percentRowLabel', '표 둘째 줄 이름입니다.', "'백분율(%)'", 'string'],
    [G, 'cumulativeRowLabel', '표 셋째 줄 이름입니다.', "'누적비율(%)'", 'string'],
    [G, 'className', '루트 요소 클래스입니다. 나머지 div 속성도 루트에 전달됩니다.', 'undefined', 'string'],
    [P, 'grade', '등급 이름입니다. 표 첫 줄에 적힙니다.', '필수', 'string'],
    [P, 'percent', "등급 비율(%)입니다. 곡선 높이이며 표 둘째 줄에 '%' 를 붙여 적힙니다.", '필수', 'number'],
    [P, 'cumulative', '누적비율(%)입니다. 표 셋째 줄에 적힙니다.', '필수', 'number'],
] as const

const GradeDistributionChartGuidePage = () => (
    <GuidePageShell
        title="GradeDistributionChart"
        description="등급별 비율을 곡선으로 그리고 같은 칸에 맞춘 표(등급 · 백분율 · 누적비율)를 붙입니다. 평가대상 등급 칸은 곡선부터 표까지 이어 강조합니다."
        related={['/component-guide/distribution-curve-chart', '/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    등급 목록과 평가대상 등급을 넘깁니다.
                    <br />
                    특허평가 결과 보고서의 항목별 쪽에서 씁니다.
                </>
            }
        >
            <GradeDistributionChart
                ariaLabel="기술다양성 등급 분포 — 평가대상 등급 AA"
                data={REPORT_CASE}
                activeGrade="AA"
            />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="강조 칸의 자리와 값의 모양에 따른 표시입니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            <code>isLoading</code> prop 은 없습니다. 곡선은 하이드레이션 뒤에 그려집니다.
                            <br />그 전에는 <code>ChartSkeleton type=&quot;grade-distribution&quot;</code> 이 곡선
                            자리를 채우고, 표는 글자라 그대로 보입니다.
                        </>
                    }
                >
                    <ChartSkeleton type="grade-distribution" label="등급 분포를 불러오는 중입니다." />
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <ul className="flex list-none flex-col gap-8">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex min-w-0 flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <GradeDistributionChart
                                    ariaLabel={item.title}
                                    data={item.data}
                                    activeGrade={item.grade}
                                />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결" description="등급 · 비율 · 누적비율을 받은 그대로 넘깁니다.">
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="등급별 비율 표가 필요한지, 점수 분포인지로 고릅니다.">
            <Table
                caption="GradeDistributionChart · DistributionCurveChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성" description="곡선은 그림이고, 값은 아래 표 글자로 전달됩니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="GradeDistributionChart · GradeDistributionPoint Props 목록" />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default GradeDistributionChartGuidePage
