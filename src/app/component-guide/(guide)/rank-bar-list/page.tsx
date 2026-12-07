// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {RankBarListSkeleton} from '@/components/composite/rank-bar-list-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {RankBarList, rankBarScaleMax, type RankBarItem} from '@/components/custom/rank-bar-list'

export const metadata: Metadata = {title: 'RankBarList'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 이름 · 값(· tone · 강조) → 목록 데이터.
type Row = readonly [string, number, RankBarItem['tone']?, boolean?]
const toItems = (rows: readonly Row[]): RankBarItem[] =>
    rows.map(([name, value, tone, isHighlighted], index) => ({
        id: `${name}-${index}`,
        name,
        value,
        tone,
        isHighlighted,
    }))

// 템플릿 데이터(매출 100억원 이하 · 초과).
const SMALL = toItems([
    ['(주)이음', 23.5, 'default', true],
    ['(주)새론', 21.5, 'default', true],
    ['(주)아라', 17.2],
    ['(주)누리', 16.8],
    ['(주)가나다', 15.2],
    ['(주)파랑', 14.2],
    ['(주)다솜', 9.8],
    ['(주)푸름', 7.9],
    ['(주)온누리', 7.5],
    ['(주)해오름', 6.8],
    ['평균', 4.5, 'average'],
    ['프롬엑스테크', 8.2, 'subject'],
])
const LARGE = toItems([
    ['(주)비상', 18.8],
    ['(주)하늘', 17.6],
    ['(주)드림', 15.1],
    ['(주)온새미로', 12.8],
    ['(주)가나다', 10.9],
    ['(주)솔빛', 9.5],
    ['(주)바른', 8.2],
    ['(주)초롱', 6.1],
    ['(주)미래', 5.4],
    ['(주)별빛', 4.8],
    ['평균', 2.5, 'average'],
])
const SHARED_MAX = rankBarScaleMax(SMALL, LARGE)
// PDF 템플릿 색 — kbigx-print-innovation.tsx 의 rankColors 와 같다(.kbigx-print 안에서만 kbx 값이 있다).
const printColors = (bar: string) => ({
    bar,
    averageBar: 'var(--kbx-color-chart-average-base)',
    averageLine: 'var(--kbx-color-chart-average-line)',
    subjectBar: 'var(--kbx-color-chart-subject)',
})
// 예시 목록은 서비스 화면(K-BIGx 보고서 PDF 템플릿)과 같은 색으로 그린다 — 제목 줄 연보라 면 · 남색 글자 · 남색 위 선,
// 100억원 이하 보라 · 초과 파랑 막대. 글자 크기만 가이드 폭에 맞춰 웹 크기로 둔다. Example 이 .kbigx-print 로 감싼다.
const SMALL_COLORS = printColors('var(--kbx-color-purple)')
const LARGE_COLORS = printColors('var(--kbx-color-blue)')
const SERVICE_LIST_STYLE = {
    listClassName: 'typo-body-l-regular text-kbx-foreground border-kbx-primary border-t-2',
    titleClassName: 'bg-kbx-surface text-kbx-primary typo-body-xl-bold px-3.5 py-2.5',
    rowClassName: 'border-kbx-border-subtle border-b py-2',
    averageRowClassName: 'border-t-kbx-foreground text-kbx-foreground-subtle border-t-2 font-bold',
    subjectRowClassName: 'bg-kbx-surface text-kbx-primary font-extrabold',
    highlightIconClassName: 'text-kbx-star size-5 fill-current',
} as const

// 3. 엣지 케이스.
const EDGE_CASES = [
    {
        key: 'negative',
        title: '0 · 음수 값',
        description: '0 이하 값은 막대 없이 값만 적습니다(역성장 기업). max 를 넘는 값은 막대를 끝까지 채웁니다.',
        items: toItems([
            ['(주)이음', 12.4],
            ['(주)새론', 0],
            ['(주)아라', -3.5],
            ['평균', 2.1, 'average'],
        ]),
    },
    {
        key: 'long',
        title: '이름이 길 때',
        description:
            '이름 칸 안에서 줄을 바꾸고 그만큼 행이 높아집니다. 강조 별은 이름 뒤에 붙습니다. PDF 템플릿은 renderName 으로 한 줄 말줄임(…)만 하고 툴팁은 없습니다.',
        items: toItems([
            ['(주)글로벌테크놀로지솔루션즈코리아', 19.2, 'default', true],
            ['스마트 모빌리티 시스템즈', 12.1],
            ['평균', 6.3, 'average'],
        ]),
    },
    {
        key: 'few',
        title: '항목이 적을 때',
        description: '받은 줄만 그립니다. 조회기업이 없으면 그 줄도 없습니다.',
        items: toItems([
            ['(주)이음', 8.4],
            ['평균', 4.5, 'average'],
        ]),
    },
    {
        key: 'large',
        title: '값이 클 때',
        description: '막대 끝 값은 가장 큰 값을 1 · 2 · 2.5 · 5 · 10 × 자릿수로 올립니다(318.5 → 500).',
        items: toItems([
            ['(주)이음', 318.5, 'default', true],
            ['(주)새론', 152.2],
            ['평균', 48.1, 'average'],
            ['프롬엑스테크', 96.4, 'subject'],
        ]),
    },
] as const

const USAGE_CODE = `import {RankBarList, rankBarScaleMax} from '@/components/custom/rank-bar-list'

// 나란히 놓는 두 목록은 막대 끝 값을 같게 — 길이를 견줄 수 있다(23.5 → 25).
const max = rankBarScaleMax(small, large)

<div className="grid grid-cols-2 items-start gap-12">
  <RankBarList title="매출 100억원 이하" items={small} max={max} highlightLabel="고성장" />
  <RankBarList title="매출 100억원 초과" items={large} max={max} highlightLabel="고성장" colors={{bar: 'var(--ds-blue-500)'}} />
</div>`

const LOADING_CODE = `import {RankBarListSkeleton} from '@/components/composite/rank-bar-list-skeleton'

// 줄 수 · 클래스를 실제 목록과 같게 넘기면 자리가 흔들리지 않습니다.
{isLoading ? (
  <RankBarListSkeleton rowCount={12} label="성장률 우수기업을 불러오는 중입니다." />
) : (
  <RankBarList {...listProps} />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 20px · 줄 여백 8 · 이름 칸 170 · 막대 16 · 값 칸 72(kbigx-print-innovation.tsx).
<RankBarList
  title="매출 100억원 이하"
  items={small}
  max={rankBarScaleMax(small, large)}
  colors={{
    bar: 'var(--kbx-color-purple)',
    averageBar: 'var(--kbx-color-chart-average-base)',
    averageLine: 'var(--kbx-color-chart-average-line)', // 평균 = 옅은 바탕 + 사선 · 테두리
    subjectBar: 'var(--kbx-color-chart-subject)',
  }}
  listClassName="kbx-text-20 text-kbx-foreground border-kbx-primary kbx-border-t-strong"
  titleClassName="bg-kbx-surface text-kbx-primary kbx-text-21 font-kbx-extrabold px-3.5 py-2.5"
  rowClassName="border-kbx-border-subtle kbx-border-b-hairline py-2"
  averageRowClassName="border-t-kbx-foreground kbx-border-t-regular text-kbx-foreground-subtle font-kbx-bold"
  subjectRowClassName="bg-kbx-surface text-kbx-primary font-kbx-extrabold"
  nameClassName="w-42.5 pl-3.5"
  barClassName="h-4"
  valueClassName="w-18"
  highlightValueClassName="font-kbx-bold"
  highlightIconClassName="size-kbx-22 text-kbx-star fill-current"
  highlightLabel="고성장"
  renderName={(name) => <span className="block truncate">{name}</span>} // 이름 한 줄 · 말줄임
/>`

const STRUCTURE_ITEMS = [
    <>위 굵은 선 → 제목 줄(옅은 면) → 값 줄(이름 · 막대 · 값), 줄마다 아래 옅은 선입니다.</>,
    <>
        막대 길이 = 값 ÷ <code>max</code> 입니다.
        <br />
        나란히 놓는 목록은 <code>rankBarScaleMax</code> 로 같은 <code>max</code> 를 넘겨 길이를 견줄 수 있게 합니다.
    </>,
    <>
        평균 줄은 위 짙은 선 · 옅은 굵은 글자 · 평균 막대 색입니다. <code>averageLine</code> 을 주면 사선 · 테두리가
        붙습니다.
        <br />
        조회기업 줄은 옅은 면 · 남색 가장 굵은 글자입니다.
    </>,
    <>받은 순서대로 그립니다. 정렬하지 않습니다.</>,
]

const DATA_ITEMS = [
    <>
        <code>items</code> 는 순위 순 → 평균(<code>tone: &apos;average&apos;</code>) → 조회기업(
        <code>tone: &apos;subject&apos;</code>) 순으로 넘깁니다.
    </>,
    <>
        막대 색은 <code>colors</code>(CSS 색 값)로 넘깁니다. 넘기지 않은 항목은 웹 기본색을 씁니다.
        <br />웹 화면은 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code>, PDF 템플릿은 <code>var(--kbx-color-*)</code> 를
        씁니다.
    </>,
    <>
        글자 · 선 모양은 <code>*ClassName</code> 으로 넘깁니다. 주면 기본값을 대신합니다(섞지 않음).
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
] as const

const CHOICE_ROWS = [
    {key: 'rank', cells: ['순위 목록을 이름 · 막대 · 값 줄로 (인쇄 · 서버 렌더)', <code key="c">RankBarList</code>]},
    {
        key: 'diverging',
        cells: [
            '두 순위 목록을 가운데 축에서 좌우로 펼쳐서 (웹 화면 · 툴팁)',
            <Link key="c" href="/component-guide/diverging-rank-chart" className={LINK_CLASS}>
                DivergingRankChart
            </Link>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        순위 목록(<code>ol</code>)이라 항목 순서 · 이름 · 값을 글자로 읽습니다. 막대는 꾸밈이라 <code>aria-hidden</code>{' '}
        으로 숨깁니다.
    </>,
    <>
        강조 별은 숨기고 <code>highlightLabel</code> 을 숨김 글자로 읽어 색 · 모양만으로 정보를 전하지 않습니다[5.3.1].
    </>,
    <>
        제목 태그는 <code>titleAs</code> 로 문서의 제목 단계에 맞춥니다[6.4.2].
    </>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    <>마우스 반응과 움직임이 없습니다.</>,
]

const PROPS_ITEMS = [
    ['RankBarList', 'title', '제목 줄 글자입니다.', '필수', 'string'],
    ['RankBarList', 'titleAs', '제목 태그입니다. 문서의 제목 단계에 맞춥니다.', "'h5'", "'h3' | 'h4' | 'h5' | 'h6'"],
    [
        'RankBarList',
        'items',
        '항목 목록입니다. 순위 순 → 평균 · 조회기업 순으로 넘깁니다.',
        '필수',
        'readonly RankBarItem[]',
    ],
    ['RankBarList', 'max', '막대 끝 값입니다. 나란히 놓는 목록과 같게 넘깁니다.', 'rankBarScaleMax(items)', 'number'],
    [
        'RankBarList',
        'colors',
        '막대 색입니다. 넘기지 않은 항목은 기본색을 씁니다.',
        "{bar: 'var(--ds-navy-500)', averageBar: 'var(--ds-purple-600)', subjectBar: 'var(--ds-success-500)'}",
        'Partial<RankBarColors>',
    ],
    [
        'RankBarColors',
        'bar · averageBar · subjectBar',
        '기본 · 평균 · 조회기업 막대 색(CSS 색 값)입니다.',
        '위 colors 기본값',
        'string',
    ],
    ['RankBarColors', 'track', '막대 바탕 색입니다. 주면 막대 칸 전체에 옅은 면을 깝니다.', 'undefined', 'string'],
    [
        'RankBarColors',
        'averageLine',
        '평균 막대 사선 · 테두리 색입니다. 주면 평균 막대가 averageBar 바탕 + 45° 사선이 됩니다.',
        'undefined',
        'string',
    ],
    ['RankBarList', 'formatValue', '값 글자 형식입니다.', '(value) => `${value}%`', '(value: number) => string'],
    ['RankBarList', 'highlightLabel', '강조 별의 이름(스크린리더용)입니다.', "'강조'", 'string'],
    ['RankBarList', 'emptyText', '항목이 없을 때 문구입니다.', "'표시할 데이터가 없습니다.'", 'string'],
    [
        'RankBarList',
        'emptyClassName',
        '빈 상태 모양(여백 · 바탕 · 글자)입니다. K-BIGx PDF 템플릿은 차트 빈 상태(KbxChartEmpty)와 같게 넘깁니다.',
        "'text-foreground-subtle py-10 text-center'",
        'string',
    ],
    ['RankBarList', 'className', '바깥 div 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'RankBarList',
        'listClassName',
        '위 선 · 글자 크기 · 색입니다. 주면 기본값을 대신합니다.',
        "'typo-body-l-regular text-foreground border-primary border-t-2'",
        'string',
    ],
    [
        'RankBarList',
        'titleClassName',
        '제목 줄입니다. 주면 기본값을 대신합니다.',
        "'bg-muted text-primary typo-body-xl-bold px-3.5 py-2.5'",
        'string',
    ],
    ['RankBarList', 'rowClassName', '값 줄 여백 · 아래 선입니다.', "'border-subtle-3 border-b py-2'", 'string'],
    [
        'RankBarList',
        'averageRowClassName',
        '평균 줄(값 줄 클래스에 더함)입니다.',
        "'border-t-foreground text-foreground-subtle border-t-2 font-bold'",
        'string',
    ],
    [
        'RankBarList',
        'subjectRowClassName',
        '조회기업 줄(값 줄 클래스에 더함)입니다.',
        "'bg-muted text-primary font-extrabold'",
        'string',
    ],
    ['RankBarList', 'nameClassName', '이름 칸 폭 · 왼쪽 여백입니다.', "'w-40 pl-3.5'", 'string'],
    ['RankBarList', 'barClassName', '막대 높이입니다.', "'h-4'", 'string'],
    ['RankBarList', 'valueClassName', '값 칸 폭입니다.', "'w-18'", 'string'],
    ['RankBarList', 'highlightValueClassName', '강조 값 굵기입니다.', "'font-bold'", 'string'],
    [
        'RankBarList',
        'highlightIconClassName',
        '강조 별 크기 · 색입니다.',
        "'text-warning size-5 fill-current'",
        'string',
    ],
    [
        'RankBarList',
        'renderName',
        '이름 글자 그리기입니다. 없으면 띄어쓰기 없는 긴 이름도 이름 칸 안에서 줄을 바꿉니다.',
        'undefined',
        '(name: string) => ReactNode',
    ],
    ['RankBarItem', 'id · name', '항목 식별자 · 이름입니다.', '필수', 'string'],
    ['RankBarItem', 'value', '값입니다. 0 이하는 막대 없이 값만 적습니다.', '필수', 'number'],
    [
        'RankBarItem',
        'tone',
        "'average' 평균 줄 · 'subject' 조회기업 줄입니다. 없으면 'default' 로 그립니다.",
        'undefined',
        "'default' | 'average' | 'subject'",
    ],
    ['RankBarItem', 'isHighlighted', '강조 항목(이름 뒤 별 · 값 굵게)입니다. 예: 고성장 기업.', 'undefined', 'boolean'],
    [
        'rankBarScaleMax',
        '...lists',
        '여러 목록의 가장 큰 값을 1 · 2 · 2.5 · 5 · 10 × 자릿수로 올린 막대 끝 값입니다. 0 이하뿐이면 1.',
        '-',
        '(...lists: readonly RankBarItem[][]) => number',
    ],
    ['RankBarListSkeleton', 'rowCount', '값 줄 수입니다.', '12', 'number'],
    [
        'RankBarListSkeleton',
        'averageRowIndex',
        '평균 줄 자리(0 부터)입니다. 위 선만큼 높아 높이를 맞춥니다. 조회기업이 없으면 rowCount − 1 을 넘깁니다.',
        'rowCount − 2',
        'number',
    ],
    ['RankBarListSkeleton', 'label', '불러오는 중 문구(화면 낭독기용)입니다.', "'목록을 불러오는 중입니다.'", 'string'],
    [
        'RankBarListSkeleton',
        'listClassName · titleClassName · rowClassName · averageRowClassName · nameClassName · barClassName · valueClassName',
        '실제 목록에 넘긴 것과 같은 클래스입니다. 같게 넘기면 높이가 같습니다. 선 색은 투명으로 두께만 남깁니다.',
        'RankBarList 와 같은 크기 기본값',
        'string',
    ],
    [
        'RankBarListSkeleton',
        'className',
        '바깥 div 에 덧붙일 클래스입니다. 그 밖의 div 속성도 받습니다.',
        'undefined',
        'string',
    ],
] as const

const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <p className="typo-body-xl-bold text-foreground">{title}</p>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="kbigx-print bg-kbx-paper border-subtle-3 rounded-sm border p-6">{children}</div>
    </div>
)

const RankBarListGuidePage = () => (
    <GuidePageShell
        title="RankBarList"
        description="제목 아래 항목마다 이름 · 가로 막대 · 값을 한 줄씩 적고, 끝에 평균 · 조회기업 줄을 두는 목록입니다. K-BIGx 보고서 PDF 템플릿 기술혁신정보의 성장률 우수기업에 씁니다."
        related={['/component-guide/diverging-rank-chart', '/component-guide/dual-bar-table']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 목록입니다.
                    <br />
                    아래 예시는 PDF 템플릿과 같은 색(kbx)으로 그리고 글자 크기만 웹 크기로 둡니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="템플릿 데이터"
                    description="두 목록이 같은 막대 끝 값(25)을 씁니다. 고성장 기업은 별 · 굵은 값, 평균은 위 짙은 선, 조회기업은 옅은 면입니다."
                >
                    <Example title="성장률 우수기업" description="100억원 이하는 보라, 초과는 파랑 막대입니다.">
                        <div className="grid items-start gap-12 xl:grid-cols-2">
                            <RankBarList
                                titleAs="h4"
                                title="매출 100억원 이하"
                                items={SMALL}
                                max={SHARED_MAX}
                                colors={SMALL_COLORS}
                                {...SERVICE_LIST_STYLE}
                                highlightLabel="고성장"
                            />
                            <RankBarList
                                titleAs="h4"
                                title="매출 100억원 초과"
                                items={LARGE}
                                max={SHARED_MAX}
                                colors={LARGE_COLORS}
                                {...SERVICE_LIST_STYLE}
                                highlightLabel="고성장"
                            />
                        </div>
                    </Example>
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="값 범위 · 이름 길이 · 항목 수에 따라 모양을 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="특이 값">
                    <div className="grid items-start gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <RankBarList
                                    titleAs="h4"
                                    title="매출 100억원 이하"
                                    items={item.items}
                                    colors={SMALL_COLORS}
                                    {...SERVICE_LIST_STYLE}
                                    highlightLabel="고성장"
                                />
                            </Example>
                        ))}
                        <Example title="항목 없음" description="제목 아래 emptyText 한 줄만 보입니다.">
                            <RankBarList titleAs="h4" title="매출 100억원 초과" items={[]} {...SERVICE_LIST_STYLE} />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (RankBarListSkeleton)"
                    description={
                        <>
                            제목 줄과 값 줄(이름 · 막대 · 값 자리)을 같은 배치로 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid items-start gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <RankBarListSkeleton label="성장률 우수기업을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 목록이 그려집니다.">
                            <RankBarList
                                titleAs="h4"
                                title="매출 100억원 이하"
                                items={SMALL}
                                max={SHARED_MAX}
                                colors={SMALL_COLORS}
                                {...SERVICE_LIST_STYLE}
                                highlightLabel="고성장"
                            />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    K-BIGx PDF 템플릿 기술혁신정보 4쪽입니다.
                    <br />
                    소제목 오른쪽에 &apos;★ 고성장 기업&apos; 범례, 그 아래 두 목록을 48 간격으로 나란히 둡니다.
                </>
            }
        >
            <GuideBulletList
                items={[
                    <>
                        평균 막대는 옅은 바탕 + 파랑 사선 · 테두리(<code>averageLine</code>)입니다.
                        <br />
                        같은 쪽 경쟁기업 사업실적 그래프의 평균과 같은 표현이고, 흑백 인쇄에서도 사선 막대 = 평균으로
                        읽힙니다.
                    </>,
                    <>
                        100억원 이하 막대는 보라 · 초과는 파랑, 조회기업 막대는 진남입니다.
                        <br />
                        이하 막대가 보라라 진남 조회기업과 헷갈리지 않습니다.
                    </>,
                    <>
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
                    </>,
                ]}
            />
            <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideBulletList items={DATA_ITEMS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="쓰는 곳과 배치로 고릅니다.">
            <Table caption="순위 막대 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>title</code> · <code>items</code> 가 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="RankBarList · RankBarListSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RankBarListGuidePage
