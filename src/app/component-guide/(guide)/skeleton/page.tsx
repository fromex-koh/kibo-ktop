// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Skeleton} from '@/components/ui/skeleton'

export const metadata: Metadata = {title: 'Skeleton'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `import {Skeleton} from '@/components/ui/skeleton'

<div aria-busy="true" className="flex flex-col gap-3">
  <Skeleton className="h-6 w-48" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-2/3" />
</div>`

const CHART_LOADING_CODE = `// 차트를 그리는 중 — 차트마다 둘 중 하나다. 어느 쪽인지는 각 차트 문서의 로딩 설명을 본다.
<ComparisonRadarChart data={data} isLoading={isLoading} />  // isLoading 을 받는 차트
{isLoading ? <ValueColumnChartSkeleton /> : <ValueColumnChart data={data} />}  // 전용 스켈레톤이 있는 차트

// 차트 자체를 아직 그리지 않는 자리 — 데이터가 오기 전 보고서 구획 등
import {ChartSkeleton} from '@/components/composite/chart-skeleton'

<ChartSkeleton type="overlay-column" label="재무상태를 불러오는 중입니다." />`

const TYPE_UNION = [
    'bar',
    'cells-column',
    'cells-line',
    'circle-radar',
    'columns-line',
    'donut',
    'gauge',
    'grade-arc',
    'grade-distribution',
    'grade-trend',
    'grouped-column',
    'line',
    'matrix',
    'network',
    'overlay-column',
    'pentagon-radar',
    'plain-column',
    'positioning-scatter',
    'radar',
    'rank-pyramid',
    'score-gauge',
    'score-ring',
    'triangle-radar',
    'word-cloud',
]
    .map((type) => `'${type}'`)
    .join(' | ')

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'skeleton',
        cells: [
            '텍스트 · 이미지 같은 단순한 영역',
            <code key="component">Skeleton</code>,
            '크기를 className 으로 지정하는 shadcn 원본 자리 표시입니다. 안내 문구는 없습니다.',
        ],
    },
    {
        key: 'chart',
        cells: [
            '차트를 그리는 중',
            <span key="component">
                <code>isLoading</code> 또는 <code>…ChartSkeleton</code>
            </span>,
            '차트마다 isLoading 을 받거나 전용 스켈레톤 컴포넌트를 둡니다. 어느 쪽인지와 모양은 각 차트 문서에서 봅니다.',
        ],
    },
    {
        key: 'chart-skeleton',
        cells: [
            '차트를 아직 그리지 않는 자리',
            <code key="component">ChartSkeleton</code>,
            '차트 컴포넌트 없이 자리만 잡을 때 직접 씁니다. 그 차트와 같은 type 을 고릅니다.',
        ],
    },
    {
        key: 'loading-state',
        cells: [
            '모양 대신 안내 문구로 기다림을 알림',
            <Link key="component" href="/component-guide/loading-state" className={LINK_CLASS}>
                LoadingState
            </Link>,
            '도는 아이콘과 안내 문구를 보입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>ChartSkeleton</code> 은 <code>role=&quot;status&quot;</code> · <code>aria-live=&quot;polite&quot;</code>{' '}
        영역에 <code>label</code> 문구를 <code>sr-only</code> 로 넣어 로딩을 알립니다[8.2.1].
        <br />
        도형은 <code>aria-hidden</code> 으로 숨깁니다.
    </>,
    <>
        <code>label</code> 에는 &quot;재무비율진단을 불러오는 중입니다.&quot;처럼 대상을 넣습니다.
        <br />
        생략하면 &quot;차트 데이터를 불러오는 중입니다.&quot;가 읽힙니다.
    </>,
    <>
        <code>Skeleton</code> 은 안내 문구가 없습니다. 단독으로 쓸 때는 감싼 영역에 <code>aria-busy</code> 등으로 로딩을
        알립니다.
    </>,
]

const PROPS_ITEMS = [
    ['Skeleton', 'className', '크기 · 모양을 정합니다. 기본은 bg-muted · rounded-md 입니다.', 'undefined', 'string'],
    ['Skeleton', '...props', '나머지 div 속성을 전달합니다.', 'undefined', "ComponentProps<'div'>"],
    ['ChartSkeleton', 'type', '실제 차트 구조에 맞는 스켈레톤 유형입니다.', '필수', TYPE_UNION],
    [
        'ChartSkeleton',
        'legend',
        'network 유형에서 함께 그릴 범례 구조입니다.',
        'undefined',
        "'company-relationship' | 'supply-network'",
    ],
    [
        'ChartSkeleton',
        'label',
        '로딩 상태를 스크린리더에 전하는 문구입니다.',
        "'차트 데이터를 불러오는 중입니다.'",
        'string',
    ],
    ['ChartSkeleton', 'className', '크기 · 배치 클래스입니다.', 'undefined', 'string'],
    [
        'ChartSkeleton',
        '...props',
        '나머지 div 속성을 전달합니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentProps<'div'>, 'children'>",
    ],
] as const

const SkeletonGuidePage = () => (
    <GuidePageShell
        title="Skeleton"
        description="로딩 중 자리를 잡는 자리 표시입니다. 단순 영역은 Skeleton, 차트는 각 차트의 로딩 방법이나 ChartSkeleton 을 씁니다."
        related={[
            '/component-guide/loading-state',
            '/component-guide/empty-state',
            '/component-guide/value-column-chart',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>Skeleton</code> 은 pulse 애니메이션이 붙은 빈 상자입니다.
                    <br />
                    크기와 모양은 <code>className</code> 으로 정하고, 로딩이 끝나면 같은 자리의 실제 콘텐츠로 바꿉니다.
                </>
            }
        >
            <div aria-busy="true" className="border-border bg-surface flex flex-col gap-3 rounded-xl border p-6">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    차트 스켈레톤은 축 · 범례 · 보조 정보 자리까지 실제 차트 모양대로 비워 둡니다.
                    <br />
                    차트마다 <code>isLoading</code> 을 받거나 전용 스켈레톤(<code>ValueColumnChartSkeleton</code> 등)을
                    둡니다(예:{' '}
                    <Link href="/component-guide/value-column-chart" className={LINK_CLASS}>
                        ValueColumnChart
                    </Link>
                    ).
                    <br />
                    차트 컴포넌트를 아직 그리지 않는 자리만 <code>ChartSkeleton</code> 을 직접 쓰고, 그 차트와 같은{' '}
                    <code>type</code> 을 고릅니다.
                </>
            }
        >
            <div className="bg-card border-border min-w-0 overflow-hidden rounded-xl border p-4 sm:p-6">
                <ChartSkeleton type="overlay-column" label="재무상태를 불러오는 중입니다." />
            </div>
            <CodeBlock code={CHART_LOADING_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table caption="스켈레톤 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>ChartSkeleton</code> 은 <code>type</code> 만 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Skeleton · ChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SkeletonGuidePage
