// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice} from '@/components/custom/license-notice'
import {PercentageDonutChart, type PercentageDonutItem} from '@/components/custom/percentage-donut-chart'
import {DONUT_COLOR_RAMPS, donutColorsFor} from '@/components/custom/percentage-donut-colors'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {DonutDistributionDemo} from './percentage-donut-chart-demo'

export const metadata: Metadata = {title: 'PercentageDonutChart'}

// 비중이 큰 분류부터 진한 색에서 옅은 색 순으로 칠한 8분류 예시.
const REPORT_DATA: PercentageDonutItem[] = [
    {id: 't1', label: '무선 통신·네트워크', percentage: 50, count: 24},
    {id: 't2', label: '이동통신 서비스', percentage: 14, count: 7},
    {id: 't3', label: 'IoT 플랫폼', percentage: 10, count: 5},
    {id: 't4', label: '네트워크 보안', percentage: 8, count: 4},
    {id: 't5', label: '위성 통신', percentage: 6, count: 3},
    {id: 't6', label: '광통신 부품', percentage: 5, count: 2},
    {id: 't7', label: '전파 계측', percentage: 4, count: 2},
    {id: 't8', label: '기타', percentage: 3, count: 1},
].map((item, index, items) => ({...item, color: donutColorsFor(items.length)[index]}))

// 건수 없이 금액을 범례에 적는 예(비중은 금액 합계 대비).
const COLLATERAL_DATA: PercentageDonutItem[] = [
    {id: 'real-estate', label: '부동산', percentage: 23, valueLabel: '2,000', color: 'var(--ds-donut-2)'},
    {id: 'special-mortgage', label: '특수저당', percentage: 44.3, valueLabel: '3,862', color: 'var(--ds-donut-4)'},
    {id: 'guarantee', label: '보증', percentage: 32.7, valueLabel: '2,850', color: 'var(--ds-donut-6)'},
]
// 툴팁 예 — 범례에는 비중만 적는다(툴팁은 분류명만).
const COLLATERAL_PERCENT_DATA: PercentageDonutItem[] = COLLATERAL_DATA.map((item) => ({
    ...item,
    valueLabel: `${item.percentage}%`,
}))

const LONG_LABEL_DATA: PercentageDonutItem[] = REPORT_DATA.map((item, index) =>
    index === 0
        ? {...item, label: '무선 통신·네트워크 및 차세대 이동통신 기반 초고속 전송 기술'}
        : index === 1
          ? {...item, label: '이동통신서비스플랫폼운영기술고도화'}
          : item,
)

const USAGE_CODE = `import {PercentageDonutChart} from '@/components/custom/percentage-donut-chart'
import {donutColorsFor} from '@/components/custom/percentage-donut-colors'

// 비중이 큰 분류부터 넘기면 12시에서 시계 방향으로 이어집니다.
<PercentageDonutChart
  ariaLabel="기업 보유기술 소분류별 비중과 건수"
  data={[
    {id: 't1', label: '무선 통신·네트워크', percentage: 50, count: 24, color: donutColorsFor(8)[0]},
    {id: 't2', label: '이동통신 서비스', percentage: 14, count: 7, color: donutColorsFor(8)[1]},
    // …
  ]}
/>`

const DATA_CODE = `import {
  PercentageDonutChart,
  type PercentageDonutItem,
} from '@/components/custom/percentage-donut-chart'
import {donutColorsFor} from '@/components/custom/percentage-donut-colors'

// API 의 분류별 비중 · 건수를 비중 내림차순으로 정렬한 뒤 항목 수에 맞는 색 단계를 차례로 입힙니다.
// percentage 는 범례에 그대로 적히므로 표시할 자릿수로 넘깁니다. 항목은 8개까지입니다.
const toChartData = (apiData: ApiTechnologyHolding[]): PercentageDonutItem[] =>
  [...apiData]
    .sort((a, b) => b.ratio - a.ratio)
    .map((item, index, items) => ({
      id: item.categoryCode,
      label: item.categoryName,
      percentage: item.ratio,
      count: item.patentCount,
      color: donutColorsFor(items.length)[index],
    }))

<PercentageDonutChart
  data={toChartData(technologyHoldingsFromApi)}
  ariaLabel="소분류 기준 기업 보유기술 비중과 건수"
/>`

const OPTION_CODE = `// 범례 값을 바꿉니다 — 항목의 valueLabel 이 '비중%·건수개' 를 대신합니다.
<PercentageDonutChart data={[{id: 'real-estate', label: '부동산', percentage: 23, valueLabel: '2,000', color: '…'}]} ariaLabel="…" />

// 도넛 아래 이름 · 그리는 움직임 끄기
<PercentageDonutChart data={data} caption="중분류 기준 · 기업수 비중" animate={false} ariaLabel="…" />`

// 항목 수별 색 단계 — 비중 내림차순 데이터에 donutColorsFor(항목 수) 를 차례로 입힌다(2 ~ 8개).
const RAMP_CASES = Object.keys(DONUT_COLOR_RAMPS)
    .map(Number)
    .map((count) => ({
        count,
        colors: DONUT_COLOR_RAMPS[count],
        data: Array.from({length: count}, (_, index) => ({
            id: `item-${index + 1}`,
            label: `분류 ${index + 1}`,
            percentage: Math.round(100 / count),
            count: count - index,
            color: DONUT_COLOR_RAMPS[count][index],
        })),
    }))

const RAMP_CODE = `import {donutColorsFor} from '@/components/custom/percentage-donut-colors'

// 비중 내림차순으로 정렬한 뒤 항목 수에 맞는 색 단계를 차례로 입힙니다 — 첫 항목이 가장 진한 색.
const data = sorted.map((item, index, items) => ({...item, color: donutColorsFor(items.length)[index]}))`

const EMPTY_CODE = `// 데이터가 없어도 그대로 넘깁니다 — 조각이 없으면(빈 배열 · 비중이 모두 0) 도넛 자리에 같은 높이의 빈 상태가 보입니다.
<PercentageDonutChart data={[]} caption="중분류 기준" ariaLabel="중분류 기준 보유기술 비중과 건수" />

// 안내 글자를 바꿀 때
<PercentageDonutChart data={[]} emptyText="보유기술 정보가 없습니다." ariaLabel="…" />`

const LOADING_CODE = `import {ChartSkeleton} from '@/components/composite/chart-skeleton'

<ChartSkeleton type="donut" label="기업 보유기술을 불러오는 중입니다." />`

const PROPS_ITEMS = [
    ['PercentageDonutChart', 'data', '분류 목록입니다. 비중이 큰 분류부터 넘깁니다.', '필수', 'PercentageDonutItem[]'],
    ['PercentageDonutChart', 'ariaLabel', '도넛이 비교하는 분류 기준과 데이터 범위를 설명합니다.', '필수', 'string'],
    [
        'PercentageDonutChart',
        'showTooltip',
        '조각에 올렸을 때 분류명만 보이는 툴팁입니다. 비중 · 값은 범례로 읽습니다.',
        'true',
        'boolean',
    ],
    [
        'PercentageDonutChart',
        'animate',
        '그리는 움직임입니다. 안 주면 ChartReveal 설정(useChartAnimation)을 따릅니다. 인쇄용 문서처럼 바로 그려야 하면 끕니다.',
        'undefined',
        'boolean',
    ],
    [
        'PercentageDonutChart',
        'caption',
        '도넛 아래 이름입니다. 도넛이 둘 이상 나란히 놓여 무엇의 비중인지 밝혀야 할 때 씁니다.',
        'undefined',
        'string',
    ],
    [
        'PercentageDonutChart',
        'emptyText',
        '그릴 조각이 없을 때(빈 배열 · 비중이 모두 0 이하) 도넛 자리의 빈 상태 안내입니다.',
        "'조회된 데이터가 없습니다.'",
        'string',
    ],
    ['PercentageDonutChart', 'className', '바깥 div 에 붙습니다. 나머지 div 속성도 전달됩니다.', 'undefined', 'string'],
    ['PercentageDonutItem', 'id', '분류의 고유 값입니다. 조각 색 변수 이름에도 쓰입니다.', '필수', 'string'],
    ['PercentageDonutItem', 'label', '범례와 툴팁에 보이는 분류명입니다.', '필수', 'string'],
    [
        'PercentageDonutItem',
        'percentage',
        '비중(%)입니다. 조각 크기를 정하고 범례에 그대로 적힙니다.',
        '필수',
        'number',
    ],
    [
        'PercentageDonutItem',
        'color',
        '조각과 범례 칩의 색(CSS 색 값)입니다. donutColorsFor 로 정합니다.',
        '필수',
        'string',
    ],
    ['PercentageDonutItem', 'count', '건수입니다. 범례에 ‘비중%·건수개’로 보입니다.', 'undefined', 'number'],
    [
        'PercentageDonutItem',
        'valueLabel',
        '범례 이름 옆 굵은 값입니다. 없으면 ‘비중%·건수개’(건수가 없으면 ‘비중%’)입니다.',
        'undefined',
        'string',
    ],
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '쓰는 곳', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'percentage-donut',
        cells: [
            '웹 화면의 분류별 비중',
            <code key="component">PercentageDonutChart</code>,
            '도넛 옆에 칩 범례를 두고 비중 · 건수를 범례로 읽습니다.',
        ],
    },
    {
        key: 'donut-list',
        cells: [
            'PDF 템플릿의 분류별 비중',
            <Link key="component" href="/component-guide/donut-list-chart" className={LINK_CLASS}>
                DonutListChart
            </Link>,
            '도넛 옆에 구분선이 있는 줄 목록을 둡니다.',
        ],
    },
    {
        key: 'callout-pie',
        cells: [
            'PDF 템플릿의 원형 비중(범례 없음)',
            <Link key="component" href="/component-guide/callout-pie-chart" className={LINK_CLASS}>
                CalloutPieChart
            </Link>,
            '꽉 찬 원형에 지시선 라벨을 답니다.',
        ],
    },
] as const

const COLOR_ITEMS = [
    '색은 항목 수(2 ~ 8개)에 따라 정해진 단계를 쓰고, 비중이 큰 항목부터 진한 색을 받습니다. 첫 항목은 12시 오른쪽 조각입니다.',
    <>
        9번째 항목부터는 색이 없으므로(<code>undefined</code>) 항목은 8개까지만 넘깁니다.
    </>,
    <>
        색은 시맨틱 토큰 <code>donut-1</code> ~ <code>donut-8</code>(진한 순)입니다. 다크 모드에서는 navy · blue 의 밝은
        단계로 바뀌어 어두운 카드 위에서도 조각이 구분됩니다.
    </>,
    <>
        색을 직접 적어야 하면 <code>var(--ds-donut-&lt;n&gt;)</code> 를 씁니다. <code>var(--raw-*)</code> 는 다크에서
        바뀌지 않아 쓰지 않습니다[PB-20].
    </>,
]

const A11Y_ITEMS = [
    <>
        도넛은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 읽히므로 비교 기준과 범위를
        적습니다[5.1.1].
    </>,
    '분류별 비중 · 값은 화면에 보이지 않는 목록으로도 읽어 줍니다[5.1.1].',
    '범례에 분류명과 값이 글자로 있어 색만으로 분류를 구분하지 않습니다[5.3.1].',
    <>
        말줄임된 분류명은 마우스 올리기 · 탭 · <kbd>Tab</kbd> 초점으로 전체 이름을 툴팁으로
        봅니다(TruncatedText)[6.1.1].
    </>,
    <>
        빈 상태는 <code>role=&quot;status&quot;</code> 로 안내 글자를 읽어 줍니다(EmptyState)[8.2.1].
    </>,
    <>
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 숨김 목록이 읽어 줍니다[8.1.1].
    </>,
]

const DEMO_TITLE_CLASS = 'typo-body-xl-bold text-foreground'
const DEMO_BOX_CLASS = 'border-subtle-3 bg-card rounded-sm border p-6'

const PercentageDonutChartGuidePage = () => (
    <GuidePageShell
        title="PercentageDonutChart"
        description="분류별 비중을 도넛과 범례로 함께 보여 주는 차트입니다. 기업 보유기술 카드 등에서 씁니다."
        related={[
            '/component-guide/donut-list-chart',
            '/component-guide/callout-pie-chart',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    도넛은 12시에서 시계 방향으로 <code>data</code> 순서대로 이어집니다.
                    <br />
                    도넛 위에는 라벨이 없고 비중은 범례로 읽습니다. 색은 항목마다 <code>color</code> 로 넘깁니다.
                </>
            }
        >
            <div className={`${DEMO_BOX_CLASS} max-w-147`}>
                <PercentageDonutChart data={REPORT_DATA} ariaLabel="기업 보유기술 소분류별 비중과 건수" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="범례 값 · 툴팁"
                    description={
                        <>
                            <code>valueLabel</code> 로 범례에 금액 같은 값을 적습니다.
                            <br />
                            조각에 마우스를 올리면 툴팁(기본 켬)이 분류명만 보입니다. 비중 · 값은 범례에 있어 다시 적지
                            않습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>범례 값 바꾸기 (valueLabel)</p>
                            <div className={DEMO_BOX_CLASS}>
                                <PercentageDonutChart data={COLLATERAL_DATA} ariaLabel="담보 종류별 금액" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>툴팁 (조각에 올렸을 때)</p>
                            <div className={DEMO_BOX_CLASS}>
                                <PercentageDonutChart data={COLLATERAL_PERCENT_DATA} ariaLabel="담보 종류별 비중" />
                            </div>
                        </div>
                    </div>
                    <CodeBlock code={OPTION_CODE} language="tsx" copyLabel="옵션 코드 복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="배치와 폭"
                    description={
                        <>
                            도넛과 범례는 나란히 가운데 정렬됩니다. 분류명은 한 줄이고, 넘치면 말줄임(…)합니다.
                            <br />
                            남은 폭이 160 아래로 줄면 범례가 도넛 아래로 내려갑니다.
                            <br />
                            컨테이너 폭이 384~511 이면 도넛을 208 로 줄여 범례를 옆에 둡니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>분류명이 긴 경우</p>
                            <div className={DEMO_BOX_CLASS}>
                                <PercentageDonutChart data={LONG_LABEL_DATA} ariaLabel="분류명이 긴 기업 보유기술" />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>좁은 폭 (범례가 아래로)</p>
                            <div className={`${DEMO_BOX_CLASS} max-w-80`}>
                                <PercentageDonutChart data={REPORT_DATA} ariaLabel="좁은 폭의 기업 보유기술" />
                            </div>
                        </div>
                    </div>
                </GuideSubBlock>

                <GuideSubBlock title="항목 수별 색 단계">
                    <GuideBulletList items={COLOR_ITEMS} />
                    <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {RAMP_CASES.map((item) => (
                            <li key={item.count} className="flex flex-col gap-2">
                                <p className={DEMO_TITLE_CLASS}>{item.count}개</p>
                                <ul className="flex list-none gap-1" aria-label={`${item.count}개 색 단계`}>
                                    {item.colors.map((color) => (
                                        <li
                                            key={color}
                                            className="border-subtle-3 size-4 rounded-xs border"
                                            style={{backgroundColor: color}}
                                            title={color}
                                        />
                                    ))}
                                </ul>
                                <div className={DEMO_BOX_CLASS}>
                                    <PercentageDonutChart data={item.data} ariaLabel={`${item.count}개 항목 색 단계`} />
                                </div>
                            </li>
                        ))}
                    </ul>
                    <CodeBlock code={RAMP_CODE} language="tsx" copyLabel="색 단계 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            로딩 prop 이 없어 같은 자리에 <code>ChartSkeleton type=&quot;donut&quot;</code> 을 둡니다.
                            <br />
                            도넛 · 범례 8줄의 짜임이 같아 불러온 뒤 자리가 흔들리지 않습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>불러오는 중</p>
                            <div className={DEMO_BOX_CLASS}>
                                <ChartSkeleton type="donut" label="기업 보유기술을 불러오는 중입니다." />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>불러온 뒤</p>
                            <div className={DEMO_BOX_CLASS}>
                                <PercentageDonutChart data={REPORT_DATA} ariaLabel="불러온 뒤 기업 보유기술" />
                            </div>
                        </div>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="데이터가 없을 때"
                    description={
                        <>
                            그릴 조각이 없으면(빈 배열 · 비중이 모두 0 이하) 도넛 자리에 같은 높이의 빈
                            상태(EmptyState)를 두고 <code>caption</code> 은 남깁니다.
                            <br />
                            카드 높이가 그대로라 사용처에서 따로 분기하지 않습니다.
                        </>
                    }
                >
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>한쪽만 빈 경우</p>
                            <div className={`${DEMO_BOX_CLASS} grid gap-12 md:grid-cols-2`}>
                                <PercentageDonutChart
                                    data={REPORT_DATA}
                                    caption="중분류 기준"
                                    ariaLabel="중분류 기준 보유기술 예시"
                                />
                                <PercentageDonutChart
                                    data={[]}
                                    caption="세부분야 기준"
                                    ariaLabel="세부분야 기준 보유기술 예시"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className={DEMO_TITLE_CLASS}>caption 없이</p>
                            <div className={`${DEMO_BOX_CLASS} md:max-w-1/2`}>
                                <PercentageDonutChart data={[]} ariaLabel="기업 보유기술 빈 예시" />
                            </div>
                        </div>
                    </div>
                    <CodeBlock code={EMPTY_CODE} language="tsx" copyLabel="빈 상태 코드 복사" />
                </GuideSubBlock>

                <GuideSubBlock title="비중 분포" description="비중 분포가 달라도 같은 틀에서 조각 크기만 바뀝니다.">
                    <div className="bg-surface border-border overflow-hidden rounded-xl border p-4 sm:p-6">
                        <DonutDistributionDemo />
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결" description="API 값을 PercentageDonutItem 모양으로 바꿔 넘깁니다.">
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="데이터 연결 코드 복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="쓰는 곳과 범례 모양으로 고릅니다.">
            <Table
                caption="PercentageDonutChart · DonutListChart · CalloutPieChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PercentageDonutChart · PercentageDonutItem Props 목록" />
            <LicenseNotice
                libraries={[{name: 'Recharts', href: 'https://github.com/recharts/recharts/blob/main/LICENSE'}]}
            />
        </GuideSection>
    </GuidePageShell>
)

export default PercentageDonutChartGuidePage
