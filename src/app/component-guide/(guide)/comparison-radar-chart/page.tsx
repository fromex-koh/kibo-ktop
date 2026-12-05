// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {
    ComparisonRadarChart,
    ComparisonRadarLegend,
    type ComparisonRadarItem,
} from '@/components/custom/comparison-radar-chart'
import {SECTOR_COMPARISON_RADAR_STYLE} from '@/components/custom/comparison-radar-style'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ComparisonRadarChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

const REPORT_DATA: ComparisonRadarItem[] = [
    {id: 'sales-growth', label: '매출액증가율', primaryValue: 80, comparisonValue: 60},
    {id: 'operating-margin', label: '영업이익률', primaryValue: 65, comparisonValue: 55},
    {id: 'equity-ratio', label: '자기자본비율', primaryValue: 70, comparisonValue: 60},
    {id: 'asset-turnover', label: '총자본회전율', primaryValue: 55, comparisonValue: 50},
    {id: 'cash-flow', label: '현금흐름', primaryValue: 60, comparisonValue: 45},
]

const SIX_AXIS_DATA: ComparisonRadarItem[] = [
    {id: 'growth', label: '성장성', primaryValue: 52, comparisonValue: 60},
    {id: 'profitability', label: '수익성', primaryValue: 78, comparisonValue: 68},
    {id: 'stability', label: '안정성', primaryValue: 72, comparisonValue: 61},
    {id: 'activity', label: '활동성', primaryValue: 66, comparisonValue: 45},
    {id: 'liquidity', label: '유동성', primaryValue: 58, comparisonValue: 57},
    {id: 'cash-flow', label: '현금흐름', primaryValue: 38, comparisonValue: 55},
]

const EDGE_DATA: ComparisonRadarItem[] = [
    {id: 'max', label: '매출액증가율', primaryValue: 100, comparisonValue: 100},
    {id: 'zero', label: '영업이익률', primaryValue: 0, comparisonValue: 30},
    {id: 'over', label: '자기자본비율', primaryValue: 140, comparisonValue: 60},
    {id: 'minus', label: '총자본회전율', primaryValue: -20, comparisonValue: 50},
    {id: 'normal', label: '현금흐름', primaryValue: 60, comparisonValue: 45},
]

const USAGE_CODE = `import {ComparisonRadarChart, ComparisonRadarLegend} from '@/components/custom/comparison-radar-chart'
import {SECTOR_COMPARISON_RADAR_STYLE} from '@/components/custom/comparison-radar-style'

// 범례는 카드 머리 줄에 따로 두고(묶음이 차트의 showLegend 를 끈다), 차트는 모양 묶음을 펼쳐 쓴다.
<ComparisonRadarLegend
  primaryLabel="조회기업"
  comparisonLabel="업종평균"
  primaryColor={SECTOR_COMPARISON_RADAR_STYLE.primaryColor}
  comparisonColor={SECTOR_COMPARISON_RADAR_STYLE.comparisonColor}
  comparisonFillOpacity={SECTOR_COMPARISON_RADAR_STYLE.comparisonFillOpacity}
/>

<ComparisonRadarChart
  {...SECTOR_COMPARISON_RADAR_STYLE}
  data={data}
  primaryLabel="조회기업"
  comparisonLabel="업종평균"
  ariaLabel="부문별 비교 — 조회기업과 업종평균"
/>`

const PLAIN_CODE = `// 묶음 없이 쓰면 다각형 격자 · 점선 비교 계열 · 차트 위 범례가 기본이다.
<ComparisonRadarChart data={data} primaryLabel="조회기업" comparisonLabel="업종평균" ariaLabel="부문별 비교" />`

const COLOR_CODE = `// 계열 색은 단계 변수(--ds-<색>-<단계>)로 넘긴다 — 다크에서 단계가 반사돼 어두운 카드 위에서도 보인다.
<ComparisonRadarChart
  data={data}
  primaryLabel="조회기업"
  comparisonLabel="업종평균"
  ariaLabel="부문별 비교"
  primaryColor="var(--ds-blue-500)"
  comparisonColor="var(--ds-blue-200)"
/>`

const DATA_CODE = `// API 의 부문별 점수(0~100)를 연결한다. 첫 항목이 맨 위, 다음부터 시계 방향이다.
// 0 미만 · 100 초과 값은 0 · 100 으로 맞춰 그린다.
const data: ComparisonRadarItem[] = sectorsFromApi.map((item) => ({
  id: item.code,
  label: item.name,
  primaryValue: item.companyScore,
  comparisonValue: item.industryAverage,
}))`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'comparison',
        cells: [
            '축 수가 정해지지 않은 두 계열 비교',
            <code key="component">ComparisonRadarChart</code>,
            '항목 수만큼 축이 나뉩니다. 격자 · 색 · 크기를 props 로 바꿀 수 있습니다.',
        ],
    },
    {
        key: 'grade',
        cells: [
            '세 축 등급 점수(평가대상 · 비교 기준)',
            <Link key="component" href="/component-guide/grade-radar-chart" className={LINK_CLASS}>
                GradeRadarChart
            </Link>,
            '이 컴포넌트에 삼각형 모양 설정을 입혀 둔 것이라 점수만 넘기면 됩니다.',
        ],
    },
] as const

const STYLE_COLUMNS = [
    {key: 'name', header: '모양 묶음', align: 'start', rowHeader: true},
    {key: 'file', header: '위치', align: 'start'},
    {key: 'note', header: '용도', align: 'start', wrap: true},
] as const

const STYLE_ROWS = [
    {
        key: 'sector',
        cells: [
            <code key="name">SECTOR_COMPARISON_RADAR_STYLE</code>,
            <code key="file">comparison-radar-style.ts</code>,
            '동심원 격자 · 반지름 96 · 축 이름 14 · 면 반투명 · 속 빈 점 · 범례 끔. K-BIGx 보고서 부문별 비교 카드용입니다.',
        ],
    },
    {
        key: 'tech-index',
        cells: [
            <code key="name">TECH_INDEX_RADAR_STYLE</code>,
            <code key="file">tech-index-radar-style.ts</code>,
            '같은 구조에 반지름 70 · 축 이름 12 · 툴팁 끔. K-BIGx 보고서 Tech-Index 부문별 지표 비교 카드용입니다.',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'case', header: '값', align: 'start', rowHeader: true},
    {key: 'result', header: '표시', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'range', cells: ['0 미만 · 100 초과', '0 · 100 으로 맞춰 그립니다. 숨김 표에도 맞춘 값이 들어갑니다.']},
    {
        key: 'no-comparison',
        cells: [
            <code key="case">comparisonLabel</code>,
            '비우면 비교 계열을 그리지 않습니다. 값만 있고 이름이 없어도 그리지 않습니다.',
        ],
    },
    {
        key: 'no-comparison-value',
        cells: [<code key="case">comparisonValue</code>, '없으면 0 으로 그립니다.'],
    },
    {
        key: 'value-text',
        cells: [
            <code key="case">primaryValueText</code>,
            <>
                주면 축 이름 옆 값과 숨김 표에 숫자 대신 이 글자를 적습니다(예: &apos;-&apos;).
                <br />축 이름 옆 값은 <code>tickValueColor</code> 를 줄 때만 보입니다.
            </>,
        ],
    },
] as const

const COLOR_ITEMS = [
    <>
        계열 색(<code>primaryColor</code> · <code>comparisonColor</code> · <code>comparisonFillColor</code>)은 단계 변수{' '}
        <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 로 넘깁니다. <code>var(--raw-*)</code> 는 쓰지 않습니다.
        <br />
        다크에서 단계가 반사돼(50↔900) 어두운 카드 위에서도 보입니다.
    </>,
    <>
        격자 · 축 이름 · 점 안쪽 색은 시맨틱 토큰을 씁니다(<code>--ds-subtle-3</code> ·{' '}
        <code>--ds-label-foreground</code> · <code>--ds-surface</code>).
    </>,
    <>
        기본값 <code>--ds-chart-1</code> · <code>--ds-chart-5</code> 는 여러 화면이 함께 쓰는 공용 색입니다. 이 차트를
        위해 값을 바꾸지 않습니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다[5.1.1].
    </>,
    <>
        지표별 값을 담은 숨김 표(<code>caption</code> · <code>th scope</code>)가 함께 렌더링됩니다.
        <br />
        스크린리더가 전체 수치를 읽습니다[7.3.2].
    </>,
    <>두 계열은 색뿐 아니라 실선 · 점선과 점 유무로도 구분하고, 범례 글자를 함께 둡니다[5.3.1].</>,
    <>
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 숨김 표가 읽어 줍니다[8.1.1].
    </>,
]

const C = 'ComparisonRadarChart'
const L = 'ComparisonRadarLegend'

const PROPS_ITEMS = [
    [C, 'data', '지표 목록입니다. 첫 항목이 맨 위 축입니다.', '필수', 'ComparisonRadarItem[]'],
    [C, 'primaryLabel', '주 계열 이름입니다. 범례 · 툴팁 · 숨김 표에 쓰입니다.', '필수', 'string'],
    [C, 'comparisonLabel', '비교 계열 이름입니다. 주지 않으면 주 계열만 그립니다.', 'undefined', 'string'],
    [C, 'ariaLabel', '차트 이름입니다. 숨김 표의 캡션으로도 쓰입니다.', '필수', 'string'],
    [C, 'primaryColor', '주 계열 색입니다. 단계 변수를 넘깁니다.', "'var(--ds-chart-1)'", 'string'],
    [C, 'comparisonColor', '비교 계열 색입니다.', "'var(--ds-chart-5)'", 'string'],
    [
        C,
        'comparisonFillColor',
        "비교 계열 면 색입니다('filled' 일 때). 면은 옅게 · 테두리는 진하게 나눌 때 줍니다.",
        'undefined (comparisonColor)',
        'string',
    ],
    [C, 'primaryFillOpacity', '주 계열 면 투명도(0~1)입니다.', '0.16', 'number'],
    [C, 'comparisonFillOpacity', "비교 계열 면 투명도입니다('filled' 일 때).", '0.25', 'number'],
    [C, 'primaryStrokeWidth', '주 계열 선 굵기입니다.', '2.5', 'number'],
    [C, 'comparisonStrokeWidth', '비교 계열 선 굵기입니다.', '2', 'number'],
    [C, 'comparisonDashArray', '비교 계열 점선 간격입니다(SVG stroke-dasharray).', "'5 4'", 'string'],
    [
        C,
        'comparisonAppearance',
        "'dashed' 는 점선 테두리 + 점, 'filled' 는 점선 테두리 + 면이고 점이 없습니다.",
        "'dashed'",
        "'dashed' | 'filled'",
    ],
    [
        C,
        'dotAppearance',
        "주 계열 꼭짓점 모양입니다. 'hollow' 는 안쪽 색 + 계열 색 테두리입니다.",
        "'filled'",
        "'filled' | 'hollow'",
    ],
    [C, 'dotRadius', '주 계열 점 반지름입니다.', 'undefined (filled 5 · hollow 4)', 'number'],
    [C, 'dotStrokeWidth', "'hollow' 점 테두리 굵기입니다.", '2', 'number'],
    [C, 'dotFillColor', "'hollow' 점 안쪽 색입니다.", "'var(--ds-surface)'", 'string'],
    [C, 'showDots', '꼭짓점 점 표시 여부입니다.', 'true', 'boolean'],
    [
        C,
        'gridType',
        "격자 고리 모양입니다. 'circle' 은 동심원입니다. 스켈레톤 모양도 따라갑니다.",
        "'polygon'",
        "'polygon' | 'circle'",
    ],
    [C, 'gridColor', '격자 색입니다.', "'var(--ds-subtle-2)'", 'string'],
    [C, 'ringCount', '격자 눈금 수입니다. 5 면 고리 4개입니다.', '5', 'number'],
    [
        C,
        'direction',
        "축 방향입니다. 첫 축은 늘 맨 위이고, 'counterclockwise' 는 두 번째 축이 왼쪽에 옵니다.",
        "'clockwise'",
        "'clockwise' | 'counterclockwise'",
    ],
    [C, 'tickFontSize', '축 이름 글자 크기입니다.', '12', 'number'],
    [C, 'tickFontWeight', '축 이름 글자 굵기입니다.', '600', 'number'],
    [C, 'tickColor', '축 이름 색입니다.', "'var(--ds-foreground)'", 'string'],
    [C, 'tickGap', '축 끝 ↔ 축 이름 거리입니다. 점이 크면 늘립니다.', '8', 'number'],
    [
        C,
        'tickValueColor',
        "주면 축 이름 뒤에 주 계열 값을 이 색 · 굵게 붙입니다(예: '기술인력역량 94.3').",
        'undefined',
        'string',
    ],
    [C, 'outerRadius', '반지름입니다. 숫자는 px, 문자열은 그릴 자리 대비 비율입니다.', "'72%'", 'number | string'],
    [C, 'centerY', '중심 세로 위치입니다. 숫자는 px, 문자열은 비율입니다.', 'undefined (가운데)', 'number | string'],
    [C, 'margin', '차트 여백입니다.', '{top: 20, right: 48, bottom: 20, left: 48}', '{top?; right?; bottom?; left?}'],
    [C, 'chartClassName', '차트 칸 크기 클래스입니다. 축이 적으면 높이를 직접 정합니다.', 'undefined', 'string'],
    [
        C,
        'fixedSize',
        '칸 폭을 재지 않고 이 크기(px)로 그립니다. 축소 표시되는 PDF 템플릿에서 씁니다. 주면 툴팁이 없습니다.',
        'undefined',
        '{width: number; height: number}',
    ],
    [C, 'showLegend', '차트 위 범례 표시 여부입니다. 범례를 다른 자리에 두면 끕니다.', 'true', 'boolean'],
    [
        C,
        'legendAppearance',
        "차트 위 범례 모양입니다. 'swatch' 는 ComparisonRadarLegend 와 같은 색 견본입니다.",
        "'outline'",
        "'outline' | 'swatch'",
    ],
    [C, 'showTooltip', '값 위에 올렸을 때의 툴팁과 강조 점입니다.', 'true', 'boolean'],
    [
        C,
        'animate',
        '그리는 움직임입니다. 안 주면 ChartReveal 설정을 따릅니다. 인쇄용 문서처럼 즉시 찍혀야 하면 끕니다.',
        'undefined',
        'boolean',
    ],
    [C, 'isLoading', '스켈레톤을 대신 보입니다. 하이드레이션 전에도 자동으로 보입니다.', 'false', 'boolean'],
    [C, 'loadingLabel', '불러오는 중에 스크린리더가 읽을 문구입니다.', "'레이더 차트를 불러오는 중입니다.'", 'string'],
    [
        C,
        'skeletonType',
        '스켈레톤 모양입니다. 안 주면 gridType 과 축 수로 고릅니다.',
        'undefined',
        "'radar' | 'circle-radar' | 'triangle-radar' | 'pentagon-radar'",
    ],
    [L, 'primaryLabel', '주 계열 범례 문구입니다.', '필수', 'string'],
    [L, 'comparisonLabel', '비교 계열 범례 문구입니다. 없으면 주 계열만 보입니다.', 'undefined', 'string'],
    [L, 'primaryColor', '차트와 같은 색을 넘깁니다.', "'var(--ds-chart-1)'", 'string'],
    [L, 'comparisonColor', '차트와 같은 색을 넘깁니다.', "'var(--ds-chart-5)'", 'string'],
    [L, 'comparisonFillOpacity', '비교 견본 면 투명도입니다. 차트와 같은 값을 넘깁니다.', '0.25', 'number'],
    [`${C} · ${L}`, 'className', '루트 요소 클래스입니다. 나머지 div 속성도 루트에 전달됩니다.', 'undefined', 'string'],
] as const

const ComparisonRadarChartGuidePage = () => (
    <GuidePageShell
        title="ComparisonRadarChart"
        description="두 대상의 항목별 점수(0~100)를 같은 방사형 축 위에 겹쳐 비교하는 레이더 차트입니다."
        related={['/component-guide/grade-radar-chart', '/component-guide/chart-reveal', '/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    첫 항목이 맨 위, 이후 시계 방향으로 축이 놓입니다.
                    <br />
                    모양 묶음 <code>SECTOR_COMPARISON_RADAR_STYLE</code> 을 펼쳐 쓰고, 범례는{' '}
                    <code>ComparisonRadarLegend</code> 로 따로 둡니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card flex max-w-96 flex-col gap-6 rounded-sm border p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="typo-body-xl-bold text-foreground">부문별 비교</h3>
                    <ComparisonRadarLegend
                        primaryLabel="조회기업"
                        comparisonLabel="업종평균"
                        primaryColor={SECTOR_COMPARISON_RADAR_STYLE.primaryColor}
                        comparisonColor={SECTOR_COMPARISON_RADAR_STYLE.comparisonColor}
                        comparisonFillOpacity={SECTOR_COMPARISON_RADAR_STYLE.comparisonFillOpacity}
                        className="ms-auto justify-end"
                    />
                </div>
                <ComparisonRadarChart
                    {...SECTOR_COMPARISON_RADAR_STYLE}
                    data={REPORT_DATA}
                    primaryLabel="조회기업"
                    comparisonLabel="업종평균"
                    ariaLabel="부문별 비교 — 조회기업과 업종평균"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description="반복해서 쓰는 모양은 묶음 파일에 모아 두고 펼쳐 씁니다. 모양을 바꾸려면 묶음만 고칩니다."
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="모양 묶음">
                    <Table caption="레이더 차트 모양 묶음" columns={STYLE_COLUMNS} rows={STYLE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="묶음 없이 쓸 때"
                    description="다각형 격자, 점선 비교 계열, 차트 위 범례가 기본입니다."
                >
                    <div className="max-w-120">
                        <ComparisonRadarChart
                            data={SIX_AXIS_DATA}
                            primaryLabel="조회기업"
                            comparisonLabel="업종평균"
                            ariaLabel="기본 모양 — 조회기업과 업종평균"
                        />
                    </div>
                    <CodeBlock code={PLAIN_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="계열 색">
                    <GuideBulletList items={COLOR_ITEMS} />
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
                            <code>isLoading</code> 이거나 하이드레이션 전이면 스켈레톤을 보입니다.
                            <br />
                            <code>gridType=&quot;circle&quot;</code> 은 <code>circle-radar</code>, 축이 셋이면{' '}
                            <code>triangle-radar</code>, 그 밖에는 <code>radar</code> 입니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <ChartSkeleton type="circle-radar" label="부문별 비교를 불러오는 중입니다." />
                        <ComparisonRadarChart
                            {...SECTOR_COMPARISON_RADAR_STYLE}
                            data={REPORT_DATA}
                            primaryLabel="조회기업"
                            comparisonLabel="업종평균"
                            ariaLabel="불러온 뒤 — 조회기업과 업종평균"
                        />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <Table
                        caption="ComparisonRadarChart 특이한 값 처리"
                        columns={STATE_COLUMNS}
                        rows={STATE_ROWS}
                        size="md"
                    />
                    <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                        <li className="flex flex-col gap-2">
                            <h4 className="typo-body-l-bold text-foreground">범위 밖 값</h4>
                            <p className="typo-body-m-regular text-label-foreground">
                                140 은 바깥 고리, -20 은 가운데에 닿습니다.
                            </p>
                            <ComparisonRadarChart
                                {...SECTOR_COMPARISON_RADAR_STYLE}
                                data={EDGE_DATA}
                                primaryLabel="조회기업"
                                comparisonLabel="업종평균"
                                ariaLabel="범위 밖 값"
                            />
                        </li>
                        <li className="flex flex-col gap-2">
                            <h4 className="typo-body-l-bold text-foreground">비교 계열 없음</h4>
                            <p className="typo-body-m-regular text-label-foreground">
                                <code>comparisonLabel</code> 을 비우면 주 계열만 그립니다.
                            </p>
                            <ComparisonRadarChart
                                {...SECTOR_COMPARISON_RADAR_STYLE}
                                data={REPORT_DATA}
                                primaryLabel="조회기업"
                                ariaLabel="조회기업 부문별 점수"
                            />
                        </li>
                        <li className="flex flex-col gap-2">
                            <h4 className="typo-body-l-bold text-foreground">축 6개</h4>
                            <p className="typo-body-m-regular text-label-foreground">
                                항목 수만큼 축이 고르게 나뉩니다.
                            </p>
                            <ComparisonRadarChart
                                {...SECTOR_COMPARISON_RADAR_STYLE}
                                data={SIX_AXIS_DATA}
                                primaryLabel="조회기업"
                                comparisonLabel="업종평균"
                                ariaLabel="축 6개"
                            />
                        </li>
                        <li className="flex flex-col gap-2">
                            <h4 className="typo-body-l-bold text-foreground">좁은 폭 (280px)</h4>
                            <p className="typo-body-m-regular text-label-foreground">
                                묶음의 반지름은 고정이라 좌우 축 이름이 칸 밖 여백으로 조금 나갑니다.
                                <br />
                                이보다 좁으면 <code>outerRadius</code> 를 줄입니다.
                            </p>
                            <ComparisonRadarChart
                                {...SECTOR_COMPARISON_RADAR_STYLE}
                                data={REPORT_DATA}
                                primaryLabel="조회기업"
                                comparisonLabel="업종평균"
                                ariaLabel="좁은 폭"
                                className="max-w-70"
                            />
                        </li>
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    API 의 부문별 점수를 <code>ComparisonRadarItem</code> 으로 바꿔 넘깁니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="축 수와 모양을 직접 정해야 하는지로 고릅니다.">
            <Table
                caption="ComparisonRadarChart · GradeRadarChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    사용처는 의미 있는 <code>ariaLabel</code> 과 계열 이름만 넘기면 됩니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>ComparisonRadarItem</code>:{' '}
                    <code>
                        {
                            '{id: string; label: string; primaryValue: number; comparisonValue?: number; primaryValueText?: string}'
                        }
                    </code>
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="ComparisonRadarChart · ComparisonRadarLegend Props 목록" />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default ComparisonRadarChartGuidePage
