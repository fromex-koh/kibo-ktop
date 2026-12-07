// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {RankPyramidChart} from '@/components/custom/rank-pyramid-chart'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'RankPyramidChart'}

const GROUP_LABEL = '그 외 기타 전자부품 제조업'

const USAGE_CODE = `import {RankPyramidChart} from '@/components/custom/rank-pyramid-chart'

<RankPyramidChart
  percentile={25}
  groupLabel="그 외 기타 전자부품 제조업"
  ariaLabel="동일업종(그 외 기타 전자부품 제조업) 기준 상위 25%"
/>`

const DATA_CODE = `// 상위 %(0~100)와 비교 집단 이름을 그대로 넘긴다. 강조할 단은 컴포넌트가 정한다.
<RankPyramidChart
  percentile={techIndex.industryPercentile} // 예: 25 → 상위 25%
  groupLabel={techIndex.industryLabel} // 예: 그 외 기타 전자부품 제조업
  ariaLabel={\`동일업종(\${techIndex.industryLabel}) 기준 상위 \${techIndex.industryPercentile}%\`}
/>`

const LOADING_CODE = `import {ChartSkeleton} from '@/components/composite/chart-skeleton'

{isLoading ? (
  <ChartSkeleton type="rank-pyramid" label="동일업종 순위를 불러오는 중입니다." />
) : (
  <RankPyramidChart percentile={percentile} groupLabel={groupLabel} ariaLabel="…" />
)}`

// 네 구간을 모두 보인다.
const CASES = [
    {title: '0~25% 구간 (상위 10%)', percentile: 10},
    {title: '25~50% 구간 (상위 40%)', percentile: 40},
    {title: '50~75% 구간 (상위 60%)', percentile: 60},
    {title: '75~100% 구간 (상위 90%)', percentile: 90},
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const STRUCTURE_ITEMS = [
    <>
        왼쪽에 제목 · 상위 % · 집단 이름이 놓이고 오른쪽에 피라미드가 놓입니다.
        <br />
        폭이 좁으면 피라미드가 아래로 내려가며 폭에 맞춰 줄어듭니다(최대 폭 320).
    </>,
    <>집단 이름은 한 줄이고, 넘치면 말줄임(…) 후 마우스를 올리면 전체 이름을 툴팁으로 보입니다.</>,
    <>
        단마다 가운데에 구간 글자(0~25% · 25~50% · …)가 놓입니다.
        <br />맨 위 단은 삼각형이라 단 높이의 75% 지점에 둡니다.
    </>,
]

const TIER_COLUMNS = [
    {key: 'percentile', header: 'percentile', align: 'start', rowHeader: true},
    {key: 'tier', header: '강조 단', align: 'start'},
] as const

const TIER_ROWS = [
    {key: '0-25', cells: ['0 이상 25 이하', '0~25%(맨 위)']},
    {key: '25-50', cells: ['25 초과 50 이하', '25~50%']},
    {key: '50-75', cells: ['50 초과 75 이하', '50~75%']},
    {key: '75-100', cells: ['75 초과 100 이하', '75~100%(맨 아래)']},
    {key: 'range', cells: ['0 미만 · 100 초과', '0 · 100 으로 맞춰 정합니다. 글자도 맞춘 값입니다.']},
    {key: 'nan', cells: ['숫자가 아님(NaN)', "강조 없음. '상위 %' 자리에 '-'."]},
] as const

const COLOR_ITEMS = [
    <>
        현재 구간 면은 흰 글자가 올라가므로 고정 색 <code>--raw-purple-500</code> 입니다.
    </>,
    <>
        나머지 단은 <code>--ds-purple-50</code> 면 · <code>--ds-gray-700</code> 글자라 다크에서 단계가 반사됩니다.
    </>,
    <>색을 바꾸는 prop 은 없습니다.</>,
]

const A11Y_ITEMS = [
    <>
        전체가 <code>role=&quot;img&quot;</code> 이고 안의 글자와 도형은 <code>aria-hidden</code> 이라{' '}
        <code>ariaLabel</code> 만 읽힙니다[5.1.1].
    </>,
    <>현재 구간은 보라 면뿐 아니라 왼쪽 &apos;상위 N%&apos; 글자로도 전달됩니다[5.3.1].</>,
    <>
        단이 아래부터 차례로 떠오릅니다(<code>animate-chart-rise</code> · 0.6초). 움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
    <>집단 이름 툴팁은 그림 안이라 Tab 초점을 두지 않습니다. 전체 이름은 ariaLabel 로 전합니다.</>,
]

const R = 'RankPyramidChart'

const PROPS_ITEMS = [
    [
        R,
        'percentile',
        '상위 %(0~100)입니다. 이 값이 속한 단이 강조됩니다. 숫자가 아니면 순위 없음입니다.',
        '필수',
        'number',
    ],
    [R, 'groupLabel', '비교 집단 이름입니다. 빈 글자면 그 줄을 두지 않습니다.', '필수', 'string'],
    [R, 'ariaLabel', '집단과 상위 % 를 한 문장으로 읽어 줍니다.', '필수', 'string'],
    [R, 'title', '왼쪽 글자 묶음의 제목입니다.', "'동일업종 기준'", 'string'],
    [R, 'className', '루트 요소 클래스입니다. 나머지 div 속성도 루트에 전달됩니다.', 'undefined', 'string'],
] as const

const RankPyramidChartGuidePage = () => (
    <GuidePageShell
        title="RankPyramidChart"
        description="동일 집단 안에서의 상위 % 를 4단 피라미드로 보여 줍니다. 현재 구간은 보라 면으로 표시합니다."
        related={['/component-guide/chart-reveal', '/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    상위 % · 집단 이름 · 읽을 문장을 넘깁니다.
                    <br />
                    K-BIGx 보고서 혁신성장역량지수 카드에서 씁니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card max-w-147 rounded-sm border p-6">
                <RankPyramidChart
                    percentile={25}
                    groupLabel={GROUP_LABEL}
                    ariaLabel={`동일업종(${GROUP_LABEL}) 기준 상위 25%`}
                    className="pl-5"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock title="색">
                    <GuideBulletList items={COLOR_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>percentile</code> 에 따라 보라 면 단만 바뀌고, 구간 글자는 늘 같은 자리에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="구간별 강조"
                    description="경계값은 위 구간에 속합니다. 현재 구간의 글자는 흰색입니다."
                >
                    <Table caption="percentile 과 강조 단" columns={TIER_COLUMNS} rows={TIER_ROWS} size="md" />
                    <ul className="grid list-none gap-6 md:grid-cols-2">
                        {CASES.map((item) => (
                            <li key={item.title} className="flex flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <RankPyramidChart
                                    percentile={item.percentile}
                                    groupLabel={GROUP_LABEL}
                                    ariaLabel={`동일업종 기준 상위 ${item.percentile}%`}
                                />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="순위가 없을 때"
                    description={
                        <>
                            <code>percentile</code> 이 숫자가 아니면 &apos;상위 %&apos; 자리에 &apos;-&apos; 를 적고
                            어느 단도 강조하지 않습니다.
                            <br />
                            <code>groupLabel</code> 이 비면 그 줄을 두지 않습니다. <code>ariaLabel</code> 도 순위
                            없음으로 바꿔 넘깁니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <RankPyramidChart
                            percentile={Number.NaN}
                            groupLabel=""
                            ariaLabel="동일업종 기준 순위 정보가 없습니다."
                        />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            차트에는 <code>isLoading</code> 이 없습니다. 기다리는 동안{' '}
                            <code>ChartSkeleton type=&quot;rank-pyramid&quot;</code> 를 같은 자리에 둡니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <ChartSkeleton type="rank-pyramid" label="동일업종 순위를 불러오는 중입니다." />
                        <RankPyramidChart
                            percentile={25}
                            groupLabel={GROUP_LABEL}
                            ariaLabel={`불러온 뒤 — 동일업종(${GROUP_LABEL}) 기준 상위 25%`}
                            className="pl-5"
                        />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결" description="상위 %(0~100)와 비교 집단 이름을 그대로 넘깁니다.">
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    사용처는 집단과 상위 % 가 드러나는 <code>ariaLabel</code> 을 넘깁니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="RankPyramidChart Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RankPyramidChartGuidePage
