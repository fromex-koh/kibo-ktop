// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {DistributionValueChartSkeleton} from '@/components/composite/distribution-value-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {DistributionValueChart} from '@/components/custom/distribution-value-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'DistributionValueChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const EDGE_CASES = [
    {
        key: 'low',
        title: '점수가 낮은 꼬리',
        description: '점이 바닥선 가까이 있으면 글자를 점 위로 올려 눈금 숫자와 겹치지 않게 합니다.',
        props: {mean: 50.5, standardDeviation: 21.5, value: 4, markerLabel: '하위 1.8%'},
    },
    {
        key: 'edge',
        title: '오른쪽 끝',
        description: '점이 끝 가까이 있으면 글자를 끝 쪽 정렬로 바꿔 그림 밖으로 나가지 않게 합니다.',
        props: {mean: 50.5, standardDeviation: 21.5, value: 99, markerLabel: '상위 0.1%'},
    },
    {
        key: 'over',
        title: '범위를 벗어난 점수',
        description: '점수가 범위 밖이면 끝으로 맞춥니다(120 → 100).',
        props: {mean: 50.5, standardDeviation: 21.5, value: 120, markerLabel: '상위 0.1%'},
    },
    {
        key: 'narrow',
        title: '표준편차가 작을 때',
        description: '좁고 높은 종 모양이 됩니다. 꼭대기 높이는 늘 같습니다.',
        props: {mean: 62, standardDeviation: 8, value: 70, markerLabel: '상위 15.9%'},
    },
    {
        key: 'zero-sd',
        title: '표준편차 0',
        description: '가로 범위의 5% 로 맞춰 곡선이 선 한 줄로 사라지지 않게 합니다.',
        props: {mean: 50, standardDeviation: 0, value: 50, markerLabel: '평균'},
    },
    {
        key: 'no-value',
        title: '점수 없음',
        description: '점수가 없으면 점 · 글자 없이 곡선만 그립니다.',
        props: {mean: 50.5, standardDeviation: 21.5},
    },
] as const

const USAGE_CODE = `import {DistributionValueChart} from '@/components/custom/distribution-value-chart'

<DistributionValueChart
  ariaLabel="표준정보 분포 — 전체 평균 50.5점, 조회기업 73.8점, 상위 2.2%"
  mean={50.5}
  standardDeviation={21.5}
  value={73.8}
  markerLabel="상위 2.2%"
/>`

const DATA_CODE = `// 순위 문구는 화면이 계산하지 않고 백엔드가 준 값을 쓴다.
<DistributionValueChart
  ariaLabel={\`Tech-Index 표준정보 분포 — 전체 평균 \${standard.mean}점, 조회기업 \${techIndex.score}점, \${standard.percentileLabel}\`}
  mean={standard.mean}
  standardDeviation={standard.standardDeviation}
  value={techIndex.score}
  markerLabel={standard.percentileLabel}
/>`

const LOADING_CODE = `import {DistributionValueChartSkeleton} from '@/components/composite/distribution-value-chart-skeleton'

// 그림 범위(1168 × 336)가 실제 차트와 같아 자리가 흔들리지 않는다.
{isLoading ? (
  <DistributionValueChartSkeleton label="표준정보 분포를 불러오는 중입니다." />
) : (
  <DistributionValueChart {...chartProps} />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 색만 템플릿 변수(--kbx-*)로 넘긴다(kbigx-print-tech-index.tsx).
<DistributionValueChart
  {...chartProps}
  colors={{
    curve: 'var(--kbx-color-blue)',
    grid: 'var(--kbx-color-border)',
    baseline: 'var(--kbx-color-chart-line-subtle)',
    tick: 'var(--kbx-color-label)',
    label: 'var(--kbx-color-chart-marker-label)',
    markerStroke: 'var(--kbx-color-paper)',
    surface: 'var(--kbx-color-paper)',
  }}
/>`

const STRUCTURE_ITEMS = [
    <>그림 1168 × 336(SVG 좌표)입니다. 폭에 맞춰 같은 비율로 줄어듭니다.</>,
    <>가로 범위는 x 20 ~ 1148, 바닥선 y 290, 아래 눈금 숫자 20px 입니다.</>,
    <>
        곡선 꼭대기(평균 자리)는 늘 바닥선 위 250 에 닿습니다.
        <br />선 3 + 위에서 아래로 옅어지는 면입니다.
    </>,
    <>점은 반지름 11(바탕색 테두리 3), 점 글자는 점 아래 44 에 22px 굵게 적습니다.</>,
    <>곡선은 실제 표본 분포가 아니라 평균 · 표준편차로 계산한 모양입니다.</>,
]

const COLOR_COLUMNS = [
    {key: 'key', header: 'colors 키', align: 'start', rowHeader: true},
    {key: 'target', header: '칠하는 곳', align: 'start', wrap: true},
    {key: 'default', header: '기본값', align: 'start'},
] as const

const COLOR_ROWS = (
    [
        ['curve', '곡선 · 점', 'var(--ds-blue-500)'],
        ['grid', '눈금 점선', 'var(--ds-subtle-3)'],
        ['baseline', '바닥선', 'var(--ds-border)'],
        ['tick', '눈금 숫자', 'var(--ds-label-foreground)'],
        ['label', '점 글자', 'var(--ds-blue-600)'],
        ['markerStroke', '점 테두리(바탕색과 같게)', 'var(--ds-card)'],
        ['surface', '차트가 놓인 면. 곡선 아래 면을 곡선 색과 이 색을 섞어 칠합니다.', 'var(--ds-card)'],
    ] as const
).map(([key, target, defaultValue]) => ({
    key,
    cells: [<code key="key">{key}</code>, target, <code key="default">{defaultValue}</code>],
}))

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'value',
        cells: [
            'PDF 템플릿 · 인쇄용 분포 곡선',
            <code key="component">DistributionValueChart</code>,
            '서버에서 바로 그리는 SVG 입니다. 마우스 반응 · 움직임이 없고 PDF 에서도 화면과 같게 찍힙니다.',
        ],
    },
    {
        key: 'curve',
        cells: [
            '웹 화면의 분포 곡선',
            <Link key="component" href="/component-guide/distribution-curve-chart" className={LINK_CLASS}>
                DistributionCurveChart
            </Link>,
            '칸 폭에 맞춰 늘어나고, 세로 눈금 · 축 이름 · 범례를 붙일 수 있습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다[5.1.1].
    </>,
    <>숨김 문단이 평균 · 조회 대상 점수 · 점 글자를 읽어 줍니다[5.1.1].</>,
    <>순위는 점 위치뿐 아니라 점 글자로도 전달됩니다[5.3.1].</>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다[8.2.1].
    </>,
    <>마우스 반응과 움직임이 없습니다[6.3.1].</>,
]

const V = 'DistributionValueChart'
const S = 'DistributionValueChartSkeleton'

const PROPS_ITEMS = [
    [V, 'ariaLabel', '그림 이름입니다. 평균 · 점수 · 순위가 드러나게 씁니다.', '필수', 'string'],
    [V, 'mean', '분포 평균입니다.', '필수', 'number'],
    [
        V,
        'standardDeviation',
        '분포 표준편차입니다. 0 이하 · 숫자가 아니면 가로 범위의 5% 로 맞춥니다.',
        '필수',
        'number',
    ],
    [
        V,
        'value',
        '조회 대상 점수입니다. 없으면 점을 찍지 않고, 범위를 벗어나면 끝으로 맞춥니다.',
        'undefined',
        'number',
    ],
    [V, 'markerLabel', '점 글자(백엔드가 준 순위 문구)입니다.', 'undefined', 'string'],
    [V, 'min', '가로 범위 시작입니다.', '0', 'number'],
    [V, 'max', '가로 범위 끝입니다.', '100', 'number'],
    [V, 'tickStep', '눈금 간격입니다.', '10', 'number'],
    [
        V,
        'colors',
        '부분 색입니다. 넘기지 않은 키는 기본값을 씁니다. 위 색 표를 봅니다.',
        'undefined',
        'Partial<DistributionValueColors>',
    ],
    [S, 'label', '불러오는 중에 스크린리더가 읽을 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
    [S, 'tickCount', '눈금 숫자 자리 수입니다.', '11', 'number'],
    [`${V} · ${S}`, 'className', '루트 요소 클래스입니다. 나머지 div 속성도 루트에 전달됩니다.', 'undefined', 'string'],
] as const

const DistributionValueChartGuidePage = () => (
    <GuidePageShell
        title="DistributionValueChart"
        description="평균 · 표준편차로 종 모양 곡선을 그리고 조회 대상 점수 자리에 점과 순위 글자를 찍습니다. K-BIGx 보고서 PDF 템플릿용입니다."
        related={['/component-guide/distribution-curve-chart', '/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 SVG 곡선입니다.
                    <br />
                    세로축 없이 아래 눈금 숫자로 읽습니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card rounded-sm border p-6">
                <DistributionValueChart
                    mean={50.5}
                    standardDeviation={21.5}
                    value={73.8}
                    markerLabel="상위 2.2%"
                    ariaLabel="표준정보 분포 — 전체 평균 50.5점, 조회기업 73.8점, 상위 2.2%"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    모양은 하나이고 <code>colors</code> 로 색만 바꿉니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="색"
                    description={
                        <>
                            웹 화면에서 바꿀 때는 단계 변수 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 나 시맨틱
                            토큰을 넘깁니다. <code>var(--raw-*)</code> 는 쓰지 않습니다.
                            <br />
                            면은 곡선 색을 <code>surface</code> 에 섞은 불투명 띠로 칠해 PDF 에서도 브라우저와 관계없이
                            같습니다.
                        </>
                    }
                >
                    <Table
                        caption="DistributionValueChart colors 키"
                        columns={COLOR_COLUMNS}
                        rows={COLOR_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="PDF 템플릿 색"
                    description={
                        <>
                            Tech-Index 표준정보 비교 그래프에 씁니다. 확인 화면:{' '}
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
                    <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="점 자리 · 범위 · 표준편차에 따라 모양을 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            차트에는 <code>isLoading</code> 이 없습니다. 기다리는 동안{' '}
                            <code>DistributionValueChartSkeleton</code> 을 같은 자리에 둡니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <DistributionValueChartSkeleton label="표준정보 분포를 불러오는 중입니다." />
                        <DistributionValueChart
                            mean={50.5}
                            standardDeviation={21.5}
                            value={73.8}
                            markerLabel="상위 2.2%"
                            ariaLabel="불러온 뒤 — 상위 2.2%"
                        />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <ul className="grid list-none gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <li key={item.key} className="flex min-w-0 flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <div className="border-subtle-3 bg-card rounded-sm border p-6">
                                    <DistributionValueChart {...item.props} ariaLabel={item.title} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>mean</code> · <code>standardDeviation</code> 은 전체 분포 값, <code>value</code> 는 조회 대상
                    점수입니다.
                    <br />
                    <code>markerLabel</code> 은 백엔드가 준 순위 문구를 그대로 넘깁니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="PDF 템플릿인지 웹 화면인지로 고릅니다.">
            <Table caption="분포 곡선 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable
                items={PROPS_ITEMS}
                caption="DistributionValueChart · DistributionValueChartSkeleton Props 목록"
            />
        </GuideSection>
    </GuidePageShell>
)

export default DistributionValueChartGuidePage
