// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {DistributionCurveChartSkeleton} from '@/components/composite/distribution-curve-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {DistributionCurveChart, type DistributionCurveChartProps} from '@/components/custom/distribution-curve-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'DistributionCurveChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

type CaseProps = Pick<
    DistributionCurveChartProps,
    'mean' | 'standardDeviation' | 'value' | 'markerLabel' | 'markerLabelBelow' | 'min' | 'max' | 'tickStep'
>

// 보고서(Tech-Index 탭)와 같은 값 — 점 글자는 늘 점 아래.
const REPORT_CASE: CaseProps = {
    mean: 50.5,
    standardDeviation: 21.5,
    value: 73.8,
    markerLabel: '상위 2.2%',
    markerLabelBelow: true,
}

const USAGE_CODE = `import {DistributionCurveChart} from '@/components/custom/distribution-curve-chart'

<DistributionCurveChart
  ariaLabel="Tech-Index 표준분포와 신청기업 위치 — 상위 2.2%"
  mean={50.5}
  standardDeviation={21.5}
  value={73.8}
  markerLabel="상위 2.2%"
  markerLabelBelow
/>`

const PLAIN_CODE = `<DistributionCurveChart
  variant="plain"
  animate={false}
  ariaLabel="전체 중소기업 Tech-Index 분포와 신청기업의 자리"
  mean={50.5}
  standardDeviation={18}
  value={73.7}
  markerLabel="상위 2.2%"
  yTicks={[4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5]}
  yAxisLabel="상대빈도수"
  xAxisLabel="Tech-Index"
  legendLabel="전체 (평균 50.5점)"
  heightClassName="h-61.5"
/>`

const COLOR_CODE = `// 곡선 · 점 색은 단계 변수(--ds-<색>-<단계>)로 넘긴다 — 다크에서 단계가 반사된다.
<DistributionCurveChart ariaLabel="…" mean={mean} standardDeviation={deviation} color="var(--ds-green-500)" />`

const LOADING_CODE = `import {DistributionCurveChartSkeleton} from '@/components/composite/distribution-curve-chart-skeleton'

// isLoading 을 넘기면 차트 자신이 스켈레톤을 보인다. 차트와 따로 자리를 잡을 때는 스켈레톤을 직접 둔다.
<DistributionCurveChart ariaLabel="…" mean={mean} standardDeviation={deviation} isLoading={isLoading} />
<DistributionCurveChartSkeleton label="Tech-Index 표준정보를 불러오는 중입니다." />`

const DATA_CODE = `// 분포(평균 · 표준편차)와 조회 기업 점수 · 순위 문구를 그대로 넘긴다.
// 순위 문구는 화면이 계산하지 않고 백엔드가 준 값(예: '상위 2.2%')을 쓴다.
<DistributionCurveChart
  ariaLabel={\`Tech-Index 표준분포와 신청기업 위치 — \${standard.percentileLabel}\`}
  mean={standard.mean}
  standardDeviation={standard.standardDeviation}
  value={techIndex.score}
  markerLabel={standard.percentileLabel}
/>`

const SPECIAL_CASES: readonly {title: string; description: string; chart: CaseProps}[] = [
    {
        title: '평균보다 낮은 점수',
        description: '글자는 점 아래에 놓입니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 38.2, markerLabel: '하위 24.6%'},
    },
    {
        title: '분포 꼬리',
        description: '점 아래에 글자 자리가 없으면 글자를 점 위로 올립니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 94.5, markerLabel: '상위 0.8%'},
    },
    {
        title: '0점',
        description: '글자를 왼쪽 끝에 붙여 칸 밖으로 나가지 않게 합니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 0, markerLabel: '하위 0.3%'},
    },
    {
        title: '100점',
        description: '글자를 오른쪽 끝에 붙입니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 100, markerLabel: '상위 0.3%'},
    },
    {
        title: '범위를 벗어난 점수',
        description: '범위 끝(0 · 100)으로 맞춰 점을 찍습니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 124, markerLabel: '상위 0.3%'},
    },
    {
        title: '긴 점 글자',
        description: '글자가 칸 끝을 넘으면 그 끝 쪽에 붙입니다.',
        chart: {mean: 50.5, standardDeviation: 18, value: 88, markerLabel: '상위 2.2% (동일업종 3위)'},
    },
    {
        title: '표준편차가 작을 때 (뾰족한 분포)',
        description: '꼭대기는 늘 칸 높이의 92% 에 닿습니다. 점 글자는 자리가 나는 쪽(아래 · 위 · 옆)으로 비킵니다.',
        chart: {mean: 50.5, standardDeviation: 5, value: 62, markerLabel: '상위 1.1%'},
    },
    {
        title: '표준편차가 클 때 (평평한 분포)',
        description: '범위 안의 가장 높은 곳을 92% 로 맞춰 곡선이 납작하게 눕지 않습니다.',
        chart: {mean: 50.5, standardDeviation: 60, value: 73.8, markerLabel: '상위 35.2%'},
    },
    {
        title: '평균이 한쪽으로 치우칠 때',
        description: '보이는 범위의 가장 높은 곳을 92% 로 맞춥니다.',
        chart: {mean: 92, standardDeviation: 12, value: 73.8, markerLabel: '하위 6.5%'},
    },
    {
        title: '점수 없음',
        description: '점수가 없으면 점 · 글자 없이 분포만 그립니다.',
        chart: {mean: 50.5, standardDeviation: 18},
    },
    {
        title: '표준편차 0',
        description: '가로 범위의 5% 로 맞춰 곡선이 선 한 줄로 사라지지 않게 합니다.',
        chart: {mean: 50.5, standardDeviation: 0, value: 50.5, markerLabel: '상위 50.0%'},
    },
    {
        title: '눈금 간격이 너무 좁을 때',
        description: '칸이 20 개를 넘지 않게 간격을 넓힙니다(tickStep 1 → 5).',
        chart: {...REPORT_CASE, tickStep: 1},
    },
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'label', header: '점 글자', align: 'start', wrap: true},
    {key: 'axis', header: '가로 눈금 자리', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'cells',
        cells: [
            <code key="variant">&apos;cells&apos; (기본)</code>,
            '점 아래가 기본입니다. 곡선이나 칸 바닥에 닿으면 점 위로, 위도 막히면 점 옆으로 비킵니다.',
            '34px',
        ],
    },
    {
        key: 'plain',
        cells: [
            <code key="variant">&apos;plain&apos;</code>,
            <>
                늘 점 아래에 붙습니다(<code>markerLabelBelow</code> 기본값 true).
            </>,
            '30px (눈금 글자 아래 여백 4px)',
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
        key: 'curve',
        cells: [
            '평균 · 표준편차로 그리는 점수 분포와 조회 대상 위치',
            <code key="component">DistributionCurveChart</code>,
            '칸 폭에 맞춰 늘어나는 웹 화면용입니다. 곡선은 두 값으로 계산해 그립니다.',
        ],
    },
    {
        key: 'print',
        cells: [
            '같은 분포 곡선을 고정 비율 · 큰 글자로',
            <Link key="component" href="/component-guide/distribution-value-chart" className={LINK_CLASS}>
                DistributionValueChart
            </Link>,
            '서버에서 바로 그리는 SVG 입니다. K-BIGx 보고서 PDF 템플릿에서 씁니다.',
        ],
    },
    {
        key: 'grade',
        cells: [
            '등급별 비율 곡선과 같은 칸의 표',
            <Link key="component" href="/component-guide/grade-distribution-chart" className={LINK_CLASS}>
                GradeDistributionChart
            </Link>,
            '곡선과 등급 · 백분율 · 누적비율 표를 한 격자에 맞춰 그리고 평가대상 등급 칸을 강조합니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다[5.1.1].
    </>,
    <>
        숨김 문단이 평균 · 점수 · 점 글자(<code>markerLabel</code>)를 읽어 줍니다[5.1.1].
    </>,
    <>순위는 점 위치뿐 아니라 점 글자로도 전달됩니다[5.3.1].</>,
    <>
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다. <code>animate=&#123;false&#125;</code> 로 끌 수
        있습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 숨김 문단이 읽어 줍니다[8.1.1].
    </>,
]

const D = 'DistributionCurveChart'
const S = 'DistributionCurveChartSkeleton'

const PROPS_ITEMS = [
    [D, 'ariaLabel', '차트 이름입니다. 순위가 드러나게 씁니다.', '필수', 'string'],
    [D, 'mean', '분포 평균입니다.', '필수', 'number'],
    [
        D,
        'standardDeviation',
        '분포 표준편차입니다. 0 이하 · 숫자가 아니면 가로 범위의 5% 로 맞춥니다.',
        '필수',
        'number',
    ],
    [
        D,
        'value',
        '조회 대상 점수입니다. 없으면 점을 찍지 않고, 범위를 벗어나면 끝으로 맞춥니다.',
        'undefined',
        'number',
    ],
    [D, 'markerLabel', "점 글자입니다(예: '상위 2.2%').", 'undefined', 'string'],
    [D, 'markerLabelBelow', '점 글자를 늘 점 아래에 둡니다(곡선과 겹쳐도).', "variant === 'plain'", 'boolean'],
    [D, 'min', '가로 범위 시작입니다.', '0', 'number'],
    [D, 'max', '가로 범위 끝입니다.', '100', 'number'],
    [D, 'tickStep', '가로 눈금 간격입니다. 칸이 20개를 넘지 않게 넓혀집니다.', '10', 'number'],
    [D, 'variant', '칸 모양입니다. 위 변형 표를 봅니다.', "'cells'", "'cells' | 'plain'"],
    [D, 'color', '곡선 · 점 색입니다. 단계 변수를 넘깁니다.', "'var(--ds-blue-500)'", 'string'],
    [D, 'heightClassName', '칸 높이 클래스입니다. 가로 눈금 글자 자리를 포함합니다.', "'h-49'", 'string'],
    [
        D,
        'yTicks',
        '세로 눈금 숫자입니다. 큰 값부터 넣으며, 주면 곡선도 이 눈금 위에서 읽히게 그립니다.',
        'undefined',
        'readonly number[]',
    ],
    [
        D,
        'peakValue',
        'yTicks 를 줄 때 곡선 꼭대기가 가리키는 값입니다.',
        'undefined (첫 눈금보다 반 칸 아래)',
        'number',
    ],
    [D, 'yAxisLabel', "세로 눈금 위 이름입니다(예: '상대빈도수').", 'undefined', 'string'],
    [D, 'xAxisLabel', "가로 눈금 아래 가운데 이름입니다(예: 'Tech-Index').", 'undefined', 'string'],
    [D, 'legendLabel', '오른쪽 위 범례입니다. 곡선과 같은 색 견본이 앞에 놓입니다.', 'undefined', 'string'],
    [
        D,
        'animate',
        '그리는 움직임입니다. 안 주면 ChartReveal 설정을 따릅니다. 인쇄용 문서처럼 즉시 찍혀야 하면 끕니다.',
        'undefined',
        'boolean',
    ],
    [D, 'isLoading', '스켈레톤을 대신 보입니다. 하이드레이션 전에도 자동으로 보입니다.', 'false', 'boolean'],
    [D, 'loadingLabel', '불러오는 중에 스크린리더가 읽을 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
    [S, 'label', '불러오는 중에 스크린리더가 읽을 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
    [`${D} · ${S}`, 'className', '루트 요소 클래스입니다. 나머지 div 속성도 루트에 전달됩니다.', 'undefined', 'string'],
] as const

const DistributionCurveChartGuidePage = () => (
    <GuidePageShell
        title="DistributionCurveChart"
        description="점수 분포를 종 모양 곡선으로 그리고, 조회 대상 점수 자리에 점과 순위 글자를 찍습니다."
        related={[
            '/component-guide/distribution-value-chart',
            '/component-guide/grade-distribution-chart',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>mean</code> · <code>standardDeviation</code> 으로 곡선을 그립니다.
                    <br />
                    <code>value</code> 자리에 점과 <code>markerLabel</code> 을 찍습니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card flex max-w-147 min-w-0 flex-col gap-6 rounded-sm border p-6">
                <DistributionCurveChart ariaLabel="Tech-Index 표준분포와 신청기업 위치 — 상위 2.2%" {...REPORT_CASE} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>variant</code> 는 점 글자 자리와 가로 눈금 자리 높이를 바꿉니다.
                    <br />칸 선(바닥 · 양 끝 실선, 눈금 사이 점선)은 두 값이 같습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="cells · plain">
                    <Table
                        caption="DistributionCurveChart variant 비교"
                        columns={VARIANT_COLUMNS}
                        rows={VARIANT_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="세로 눈금 · 축 이름 · 범례"
                    description={
                        <>
                            <code>yTicks</code> · <code>yAxisLabel</code> · <code>xAxisLabel</code> ·{' '}
                            <code>legendLabel</code> 을 주면 곡선 칸이 그만큼 안으로 들어갑니다.
                            <br />
                            심층분석 보고서처럼 <code>variant=&quot;plain&quot;</code> 과 함께 씁니다.
                        </>
                    }
                >
                    <DistributionCurveChart
                        animate={false}
                        ariaLabel="전체 중소기업 Tech-Index 분포와 신청기업의 자리 — 상위 2.2%"
                        mean={50.5}
                        standardDeviation={18}
                        value={73.7}
                        markerLabel="상위 2.2%"
                        variant="plain"
                        yTicks={[4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5]}
                        yAxisLabel="상대빈도수"
                        xAxisLabel="Tech-Index"
                        legendLabel="전체 (평균 50.5점)"
                        heightClassName="h-61.5"
                    />
                    <CodeBlock code={PLAIN_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="곡선 색"
                    description={
                        <>
                            <code>color</code> 는 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 로 넘깁니다.{' '}
                            <code>var(--raw-*)</code> 는 쓰지 않습니다.
                            <br />점 글자 색은 <code>--ds-blue-600</code> 으로 고정입니다.
                        </>
                    }
                >
                    <CodeBlock code={COLOR_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="받은 값을 그대로 넘기면 컴포넌트가 처리합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            <code>isLoading</code> 이거나 하이드레이션 전이면 스켈레톤이 보입니다.
                            <br />칸 상자 · 곡선 면 · 눈금 자리가 같아 자리가 흔들리지 않습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <DistributionCurveChartSkeleton label="Tech-Index 표준정보를 불러오는 중입니다." />
                        <DistributionCurveChart ariaLabel="불러온 뒤 — 상위 2.2%" {...REPORT_CASE} />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <ul className="grid list-none gap-6 xl:grid-cols-2">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex min-w-0 flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <DistributionCurveChart ariaLabel={item.title} {...item.chart} />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결" description="분포 값과 조회 대상 점수 · 순위 문구를 그대로 넘깁니다.">
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="웹 화면인지 PDF 템플릿인지, 점수 분포인지 등급별 비율인지로 고릅니다."
        >
            <Table caption="분포 차트 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    사용처는 순위가 드러나는 <code>ariaLabel</code> 을 넘깁니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable
                items={PROPS_ITEMS}
                caption="DistributionCurveChart · DistributionCurveChartSkeleton Props 목록"
            />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default DistributionCurveChartGuidePage
