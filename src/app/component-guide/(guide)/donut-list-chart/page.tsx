// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {DonutListChartSkeleton} from '@/components/composite/donut-list-chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {DonutListChart, type DonutListItem} from '@/components/custom/donut-list-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'DonutListChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 큰 분류부터 진한 남색 → 옅은 파랑, '기타'는 회색(단계 변수 — 다크에서 반사된다).
const COLORS = [
    'var(--ds-navy-800)',
    'var(--ds-navy-500)',
    'var(--ds-blue-700)',
    'var(--ds-blue-500)',
    'var(--ds-blue-400)',
    'var(--ds-blue-300)',
    'var(--ds-blue-200)',
] as const
const OTHERS_COLOR = 'var(--ds-gray-200)'

// 이름 · 비중 · 건수 → 차트 데이터('기타'는 회색).
const toData = (rows: readonly (readonly [string, number, number?])[]): DonutListItem[] =>
    rows.map(([label, percentage, count], index) => ({
        id: `${label}-${index}`,
        label,
        percentage,
        count,
        color: label === '기타' ? OTHERS_COLOR : COLORS[index % COLORS.length],
    }))

const STANDARD_DATA = toData([
    ['무선 통신·네트워크', 55, 24],
    ['정보 보호', 12, 5],
    ['컴퓨팅 시스템', 9, 4],
    ['소프트웨어', 7, 3],
    ['반도체 소자', 6, 3],
    ['전자 부품', 5, 2],
    ['광 · 전파', 4, 2],
    ['기타', 2, 1],
])
const SINGLE_DATA = toData([['무선 통신·네트워크', 100, 24]])
const TWO_DATA = toData([
    ['무선 통신·네트워크', 70, 21],
    ['정보 보호', 30, 9],
])
const ZERO_DATA = toData([
    ['무선 통신·네트워크', 60, 18],
    ['정보 보호', 25, 8],
    ['컴퓨팅 시스템', 15, 4],
    ['소프트웨어', 0, 0],
])
const ROUNDED_DATA = toData([
    ['무선 통신·네트워크', 33, 10],
    ['정보 보호', 33, 10],
    ['컴퓨팅 시스템', 33, 10],
])
const LONG_DATA = toData([
    ['차세대 이동통신 기반 초고속 전송 및 접속 기술(무선 · 이동통신 서비스 세부분야)', 48, 22],
    ['사물인터넷 응용서비스 플랫폼 운영 기술', 22, 10],
    ['정보보호 및 네트워크 보안 관제 기술', 18, 8],
    ['기타', 12, 5],
])
const LARGE_DATA = toData([
    ['무선 통신·네트워크', 48.6, 12345],
    ['정보 보호', 21.35, 5432],
    ['컴퓨팅 시스템', 17.05, 4321],
    ['기타', 13, 3210],
])
const NO_COUNT_DATA = toData([
    ['무선 통신·네트워크', 55],
    ['정보 보호', 30],
    ['기타', 15],
])
const SHARE_DATA = toData([
    ['10억원 이하', 56, 13547],
    ['30억원 이하', 24, 5678],
    ['100억원 이하', 6, 1532],
    ['300억원 이하', 11, 2657],
    ['300억원 초과', 3, 800],
]).map((item, index) => ({...item, color: COLORS[index + 1] ?? OTHERS_COLOR}))

const EDGE_CASES = [
    {
        key: 'single',
        title: '항목 하나',
        description: '원 전체가 한 조각이고 조각 사이 선을 그리지 않습니다.',
        data: SINGLE_DATA,
    },
    {key: 'two', title: '항목 둘', description: '목록이 짧아도 도넛 옆 세로 가운데에 놓입니다.', data: TWO_DATA},
    {
        key: 'zero',
        title: '0% 항목',
        description: '도넛에 그리지 않고 목록에만 남깁니다(0% · 0개).',
        data: ZERO_DATA,
    },
    {
        key: 'rounded',
        title: '비중 합이 99',
        description: '합 기준으로 원을 채웁니다. 글자는 받은 비중(33%) 그대로입니다.',
        data: ROUNDED_DATA,
    },
    {
        key: 'long',
        title: '이름이 길 때',
        description: '이름은 띄어쓰기 기준으로 줄을 바꾸고, 값은 오른쪽 한 줄로 둡니다.',
        data: LONG_DATA,
    },
    {
        key: 'large',
        title: '값이 클 때',
        description: '건수는 천 단위 쉼표, 비중은 받은 소수 자리 그대로 적습니다.',
        data: LARGE_DATA,
    },
    {key: 'no-count', title: '건수 없음', description: 'count 를 넘기지 않으면 비중만 적습니다.', data: NO_COUNT_DATA},
] as const

const USAGE_CODE = `import {DonutListChart} from '@/components/custom/donut-list-chart'

<DonutListChart
  ariaLabel="중분류 기준 보유기술 비중"
  data={[
    {id: 'm1', label: '무선 통신·네트워크', percentage: 55, count: 24, color: 'var(--ds-navy-800)'},
    {id: 'm2', label: '정보 보호', percentage: 12, count: 5, color: 'var(--ds-navy-500)'},
    // … 비중 내림차순, '기타'는 마지막
  ]}
/>`

const CAPTION_CODE = `<DonutListChart data={data} ariaLabel="담보 종류별 비중" donutCaption="최근 3년 기준" />`

const SHARE_CODE = `// 가는 고리 · 구분선 없는 목록 · 비중 굵게 + 건수 옅게
<DonutListChart
  data={data}
  ariaLabel="매출 규모별 기업수 비중"
  className="gap-7"
  donutClassName="w-43"
  listClassName="typo-body-m-regular text-foreground gap-4"
  rowClassName=""           // 구분선 · 줄 여백 없음
  lastRowClassName=""
  highlightClassName=""     // 첫 줄도 굵게 하지 않음
  valueClassName="font-bold"
  countClassName="font-medium text-foreground-subtle"
  swatchClassName="size-4"
  ring={{outer: 146.5, inner: 76.2, gap: 4.36}}   // 작은 도넛이라 조각 사이 선을 키움
/>`

const LOADING_CODE = `import {DonutListChartSkeleton} from '@/components/composite/donut-list-chart-skeleton'

// 도넛 크기 · 목록 클래스를 실제 차트와 같게 넘기면 불러온 뒤 자리가 흔들리지 않습니다.
{isLoading ? (
  <DonutListChartSkeleton rowCount={8} label="보유기술 비중을 불러오는 중입니다." />
) : (
  <DonutListChart data={middleCategory} ariaLabel="중분류 기준 보유기술 비중" />
)}`

const DATA_CODE = `// 비중 내림차순 · '기타'는 마지막. 색은 단계 변수(var(--ds-<색>-<단계>))로 넘긴다.
const CATEGORY_COLORS = ['var(--ds-navy-800)', 'var(--ds-navy-500)', 'var(--ds-blue-700)'] as const

const data: DonutListItem[] = response.items.map((item, index) => ({
  id: item.code,
  label: item.name,
  percentage: item.ratio,
  count: item.count,
  color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
}))`

const PRINT_CODE = `// K-BIGx PDF 템플릿 기술보유 현황 — kbigx-print-innovation.tsx 의 DONUT_LIST_CLASSES
<DonutListChart
  className="gap-16"
  donutClassName="w-75"
  listClassName="kbx-text-20 text-kbx-foreground max-w-171"
  rowClassName="border-kbx-border-subtle kbx-border-b-thin py-2.5"
  lastRowClassName="py-kbx-5"
  highlightClassName="font-kbx-bold"
  labelClassName="truncate"   // 분류 이름은 한 줄 — 넘치면 말줄임
  gapColor="var(--kbx-color-paper)"
  emptyText={KBX_CHART_EMPTY_TEXT}
  emptyClassName={cn(KBX_CHART_EMPTY_CLASS, 'h-75')}
  ariaLabel="중분류 기준 보유기술 비중"
  data={items.map((item, index) => ({...item, color: kbxCategoryColor(item.label, index)}))}
/>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '특징', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'donut-list',
        cells: [
            '분류별 비중 + 건수를 줄 목록으로 함께 보일 때',
            <code key="component">DonutListChart</code>,
            '서버에서 그리는 고정 배치입니다. 마우스 반응 · 움직임이 없습니다.',
        ],
    },
    {
        key: 'percentage-donut',
        cells: [
            '웹 화면에서 폭에 따라 범례가 아래로 내려가야 할 때',
            <Link key="component" href="/component-guide/percentage-donut-chart" className={LINK_CLASS}>
                PercentageDonutChart
            </Link>,
            '툴팁 · 반응형 범례가 있습니다.',
        ],
    },
    {
        key: 'callout-pie',
        cells: [
            '조각 바깥에 지시선 라벨을 달 때',
            <Link key="component" href="/component-guide/callout-pie-chart" className={LINK_CLASS}>
                CalloutPieChart
            </Link>,
            '목록 없이 원 둘레에 이름 · 값을 적습니다.',
        ],
    },
    {
        key: 'inside-label-pie',
        cells: [
            '분류가 2 ~ 4개이고 조각 안에 이름 · 비중을 적을 때',
            <Link key="component" href="/component-guide/inside-label-pie-chart" className={LINK_CLASS}>
                InsideLabelPieChart
            </Link>,
            '범례 · 지시선이 없습니다. 12% 미만 조각은 라벨을 생략합니다.',
        ],
    },
] as const

const DATA_ITEMS = [
    <>
        <code>data</code> 는 비중 내림차순으로 넘깁니다. 첫 줄 이름이 굵게 보이고, 마지막 줄은 구분선이 없습니다.
        <br />
        &apos;기타&apos; 처럼 맨 뒤에 둘 항목은 마지막에 넣습니다.
    </>,
    <>
        <code>color</code> 는 CSS 색 값입니다. 웹 화면은 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 단계 변수를
        넘깁니다.
        <br />
        <code>--raw-*</code> 는 다크에서 반사되지 않아 다크 카드 위에서 묻힐 수 있습니다[PB-20].
    </>,
    <>
        조각 사이 선 <code>gapColor</code> 는 놓인 바탕과 같게 맞춥니다. 기본은 <code>var(--ds-card)</code> 입니다.
    </>,
    <>
        값이 없는 고정 항목은 <code>valueText</code> 에 <code>&apos;-&apos;</code> 를 넘깁니다(실제 0 과 구분).
    </>,
]

const A11Y_ITEMS = [
    <>
        도넛은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        값은 옆 목록(<code>ul</code>)이 글자로 읽어 줍니다. 숨김 목록을 따로 두지 않습니다.
    </>,
    <>
        비중 · 건수를 글자로 적어 색만으로 정보를 전하지 않습니다[5.3.1].
        <br />색 칸은 꾸밈이라 <code>aria-hidden</code> 입니다.
    </>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구(<code>label</code>)로 불러오는 중임을 알립니다.
    </>,
    '마우스 반응과 움직임이 없습니다.',
]

const PROPS_ITEMS = [
    ['DonutListChart', 'data', '분류 목록입니다. 비중 내림차순으로 넘깁니다.', '-', 'readonly DonutListItem[]'],
    ['DonutListChart', 'ariaLabel', '도넛 그림의 이름입니다(목록은 그대로 읽힘).', '-', 'string'],
    ['DonutListChart', 'countUnit', '건수 단위입니다.', "'개'", 'string'],
    ['DonutListChart', 'gapColor', '조각 사이 선 색입니다. 바탕색과 같게 맞춥니다.', "'var(--ds-card)'", 'string'],
    ['DonutListChart', 'emptyText', '항목이 없을 때 문구입니다.', "'표시할 데이터가 없습니다.'", 'string'],
    [
        'DonutListChart',
        'emptyClassName',
        '빈 상태 모양(여백 · 바탕 · 글자)입니다. 주면 기본값을 대신합니다.',
        "'text-foreground-subtle py-10 text-center'",
        'string',
    ],
    ['DonutListChart', 'donutClassName', '도넛 크기(w-*)입니다. 기본 w-60 에 덧붙습니다.', 'undefined', 'string'],
    [
        'DonutListChart',
        'listClassName',
        '목록 상자 글자 크기 · 색 · 폭입니다. 주면 기본값을 대신합니다(섞지 않음).',
        "'typo-body-l-regular text-foreground'",
        'string',
    ],
    [
        'DonutListChart',
        'rowClassName',
        '마지막을 뺀 줄의 여백 · 구분선입니다. 주면 기본값을 대신합니다.',
        "'border-subtle-3 border-b py-2.5'",
        'string',
    ],
    ['DonutListChart', 'lastRowClassName', '마지막 줄 여백입니다. 주면 기본값을 대신합니다.', "'py-1.5'", 'string'],
    [
        'DonutListChart',
        'highlightClassName',
        '첫 줄 이름 굵기입니다. 빈 문자열이면 굵게 하지 않습니다.',
        "'font-bold'",
        'string',
    ],
    ['DonutListChart', 'labelClassName', '이름 글자입니다. 없으면 목록 글자를 따릅니다.', 'undefined', 'string'],
    [
        'DonutListChart',
        'valueClassName',
        "값('비중% · 건수') 글자입니다. 없으면 목록 글자를 따릅니다.",
        'undefined',
        'string',
    ],
    ['DonutListChart', 'countClassName', "건수(' · 건수개') 부분만의 글자입니다.", 'undefined', 'string'],
    ['DonutListChart', 'swatchClassName', '색 칸 크기(size-*)입니다. 주면 기본값을 대신합니다.', "'size-3'", 'string'],
    [
        'DonutListChart',
        'swatchStroke',
        '색 칸 테두리 색(CSS 색 값)입니다. 옅은 색 칸이 바탕과 섞일 때 씁니다.',
        'undefined',
        'string',
    ],
    [
        'DonutListChart',
        'ring',
        '고리 치수(viewBox 300 기준) — 바깥 · 안쪽 반지름, 조각 사이 선 두께입니다.',
        '{outer: 150, inner: 83.3, gap: 3}',
        '{outer: number; inner: number; gap: number}',
    ],
    ['DonutListChart', 'donutCaption', '도넛 바로 아래 가운데 짧은 글입니다.', 'undefined', 'ReactNode'],
    [
        'DonutListChart',
        'donutBoxClassName',
        '도넛 · 아래 글 묶음의 폭 · 정렬입니다. 글 없이 주면 도넛이 그 폭의 가운데에 놓입니다.',
        'undefined',
        'string',
    ],
    [
        'DonutListChart',
        'captionClassName',
        '도넛 아래 글 크기 · 색입니다.',
        "'typo-body-m-regular text-foreground-subtle'",
        'string',
    ],
    [
        'DonutListChart',
        'listHeader',
        '목록 바로 위 글(예: 단위)입니다. 목록과 한 묶음으로 세로 정렬됩니다.',
        'undefined',
        'ReactNode',
    ],
    ['DonutListChart', 'className', '바깥 상자에 덧붙일 클래스입니다(간격 gap-* 등).', 'undefined', 'string'],
    ['DonutListItem', 'id · label · color', '분류 식별자 · 이름 · 조각 색(CSS 색 값)입니다.', '-', 'string'],
    ['DonutListItem', 'percentage', '비중(%)입니다. 적힌 그대로 보입니다.', '-', 'number'],
    ['DonutListItem', 'count', '건수입니다. 없으면 비중만 적습니다.', 'undefined', 'number'],
    ['DonutListItem', 'valueText', "값 칸 글자입니다. 주면 '비중% · 건수' 대신 적습니다.", 'undefined', 'string'],
    ['DonutListChartSkeleton', 'label', '불러오는 중 숨김 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
    ['DonutListChartSkeleton', 'rowCount', '목록 줄 수입니다.', '8', 'number'],
    [
        'DonutListChartSkeleton',
        'donutClassName · listClassName · rowClassName · lastRowClassName',
        '실제 차트에 넘긴 것과 같게 넘기면 높이가 같습니다.',
        'undefined',
        'string',
    ],
    [
        'DonutListChartSkeleton',
        'hasDonutCaption',
        '도넛 아래 글 자리를 잡습니다. 실제 차트에 donutCaption 을 줄 때 켭니다.',
        'false',
        'boolean',
    ],
    ['DonutListChartSkeleton', 'donutBoxClassName', '도넛 묶음 폭입니다.', 'undefined', 'string'],
] as const

// 예시 카드 — GuideSubBlock(h3) 안에 놓이므로 제목은 h4.
const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const DonutListChartGuidePage = () => (
    <GuidePageShell
        title="DonutListChart"
        description="분류별 비중을 도넛으로 그리고, 옆에 색 칸 · 이름 · 비중 · 건수 줄 목록을 두는 차트입니다."
        related={[
            '/component-guide/percentage-donut-chart',
            '/component-guide/callout-pie-chart',
            '/component-guide/inside-label-pie-chart',
            '/component-guide/dual-bar-table',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 SVG 도넛과 줄 목록입니다.
                    <br />
                    도넛은 12시에서 시계 방향으로 그립니다. 첫 줄 이름은 굵게, 마지막 줄은 구분선 없이 둡니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card rounded-sm border p-6">
                <DonutListChart data={STANDARD_DATA} ariaLabel="중분류 기준 보유기술 비중 예시" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    크기 · 글자 · 선 모양은 className 들로 바꿉니다.
                    <br />
                    목록 관련 className 은 주면 기본값을 대신합니다(섞지 않음).
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="도넛 아래 글 (donutCaption)"
                    description="도넛 바로 아래 가운데에 기준 기간 같은 짧은 글을 둡니다."
                >
                    <div className="border-subtle-3 bg-card rounded-sm border p-6">
                        <DonutListChart
                            data={STANDARD_DATA.slice(0, 3)}
                            ariaLabel="도넛 아래 글 예시"
                            donutCaption="최근 3년 기준"
                        />
                    </div>
                    <CodeBlock code={CAPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="가는 고리 · 값 나눠 꾸미기"
                    description={
                        <>
                            고리 두께 · 조각 사이 선은 <code>ring</code> 으로 바꿉니다. 작은 도넛은 선을 키웁니다.
                            <br />
                            비중은 굵게 · 건수는 옅게처럼 나눌 때는 <code>valueClassName</code> ·{' '}
                            <code>countClassName</code> 을 씁니다.
                        </>
                    }
                >
                    <div className="border-subtle-3 bg-card max-w-xl rounded-sm border p-6">
                        <DonutListChart
                            data={SHARE_DATA}
                            ariaLabel="매출 규모별 기업수 비중 예시"
                            className="gap-7"
                            donutClassName="w-43"
                            listClassName="typo-body-m-regular text-foreground gap-4"
                            rowClassName=""
                            lastRowClassName=""
                            highlightClassName=""
                            valueClassName="font-bold"
                            countClassName="font-medium text-foreground-subtle"
                            swatchClassName="size-4"
                            ring={{outer: 146.5, inner: 76.2, gap: 4.36}}
                        />
                    </div>
                    <CodeBlock code={SHARE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="항목 수 · 0% · 비중 합 · 이름 길이 · 값 크기에 따라 모양을 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="데이터에 따라">
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <DonutListChart data={item.data} ariaLabel={`${item.title} 예시`} />
                            </Example>
                        ))}
                        <Example title="항목 없음" description="그릴 항목이 없으면 emptyText 만 보입니다.">
                            <DonutListChart data={[]} ariaLabel="항목 없음 예시" />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (DonutListChartSkeleton)"
                    description={
                        <>
                            도넛 고리와 목록 줄 자리를 같은 배치로 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <DonutListChartSkeleton label="보유기술 비중을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <DonutListChart data={STANDARD_DATA} ariaLabel="불러온 뒤 예시" />
                        </Example>
                        <Example
                            title="불러오는 중 · 아래 글"
                            description="hasDonutCaption 을 켜면 아래 글 자리도 함께 잡습니다."
                        >
                            <DonutListChartSkeleton
                                rowCount={3}
                                hasDonutCaption
                                label="담보 현황을 불러오는 중입니다."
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
                    <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="K-BIGx PDF 템플릿에서"
                    description={
                        <>
                            기술혁신정보의 기술보유 현황 · 매출 규모별 기업수 · 특허수 비중과
                            <br />
                            신용정보의 기관별 차입금 비중 · 담보 비중에 씁니다. 글자 · 선 · 색은 kbx 클래스로 넘깁니다.
                            <br />
                            확인 화면:{' '}
                            <Link
                                href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=innovation"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={LINK_CLASS}
                            >
                                K-BIGx 보고서 PDF 템플릿 기술혁신정보
                                <span className="sr-only"> (새 창)</span>
                            </Link>
                        </>
                    }
                >
                    <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="비중을 어디에 어떻게 적는지로 나눕니다.">
            <Table caption="비중 차트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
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
            <PropsTable items={PROPS_ITEMS} caption="DonutListChart · DonutListChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default DonutListChartGuidePage
