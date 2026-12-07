// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {DualBarTableSkeleton} from '@/components/composite/dual-bar-table-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {DualBarTable, type DualBarTableItem} from '@/components/custom/dual-bar-table'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'DualBarTable'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 예시 표는 서비스 화면(K-BIGx 보고서 PDF 템플릿)과 같은 색으로 그린다 — 머리 줄 연보라 면 · 남색 글자 · 남색 위 선.
// 글자 크기만 가이드 폭에 맞춰 웹 크기(typo-body-l)로 둔다. kbx 색은 .kbigx-print 안에서만 값이 있어 Example 이 감싼다.
const LEFT = {title: '기업수', color: 'var(--kbx-color-chart-series-1)'}
const RIGHT = {title: '특허수', color: 'var(--kbx-color-chart-series-2)'}
const SERVICE_TABLE_STYLE = {
    tableClassName: 'typo-body-l-regular text-kbx-foreground border-kbx-primary border-t-2',
    headClassName: 'bg-kbx-surface text-kbx-primary py-2.5 font-bold',
    rowClassName: 'border-kbx-border border-b py-2',
} as const

// 이름 · 기업수 · 특허수 → 표 데이터.
const toData = (rows: readonly (readonly [string, number, number])[]): DualBarTableItem[] =>
    rows.map(([label, left, right], index) => ({id: `${label}-${index}`, label, left, right}))

// 템플릿 데이터(매출 규모 5구간).
const STANDARD_DATA = toData([
    ['10억원 이하', 13547, 3547],
    ['30억원 이하', 5678, 8536],
    ['100억원 이하', 1532, 2987],
    ['300억원 이하', 2657, 6578],
    ['300억원 초과', 800, 3957],
])
// 3. 엣지 케이스.
const SINGLE_DATA = toData([['10억원 이하', 13547, 3547]])
const ZERO_DATA = toData([
    ['10억원 이하', 13547, 0],
    ['30억원 이하', 0, 8536],
    ['100억원 이하', 1532, 2987],
])
const ALL_ZERO_DATA = toData([
    ['10억원 이하', 0, 3547],
    ['30억원 이하', 0, 8536],
])
const SAME_DATA = toData([
    ['10억원 이하', 5000, 5000],
    ['30억원 이하', 5000, 5000],
])
const LARGE_DATA = toData([
    ['10억원 이하', 123456789, 3547],
    ['30억원 이하', 98765432, 8536],
    ['100억원 이하', 1, 2987],
])
const LONG_DATA = toData([
    ['매출 규모 10억원 이하 소기업', 13547, 3547],
    ['매출 규모 300억원 초과 중견기업', 800, 3957],
])

const EDGE_CASES = [
    {
        key: 'single',
        title: '항목 하나',
        description: '하나뿐이면 그 값이 가장 큰 값이라 두 막대 모두 78% 길이입니다.',
        data: SINGLE_DATA,
    },
    {
        key: 'zero',
        title: '0 값',
        description: '0 은 막대를 그리지 않고 숫자 0 만 적습니다.',
        data: ZERO_DATA,
    },
    {
        key: 'all-zero',
        title: '한 열이 모두 0',
        description: '그 열은 막대 없이 숫자만 적고, 다른 열은 그대로 그립니다.',
        data: ALL_ZERO_DATA,
    },
    {key: 'same', title: '값이 모두 같음', description: '모든 막대가 같은 78% 길이입니다.', data: SAME_DATA},
    {
        key: 'large',
        title: '값 차이가 클 때',
        description: '숫자는 천 단위 쉼표로 적고, 아주 작은 값의 막대는 거의 보이지 않습니다(숫자로 읽음).',
        data: LARGE_DATA,
    },
    {
        key: 'long',
        title: '이름이 길 때',
        description: '이름은 띄어쓰기 기준으로 줄을 바꾸고, 줄 높이만큼 행이 높아집니다.',
        data: LONG_DATA,
    },
] as const

const USAGE_CODE = `import {DualBarTable} from '@/components/custom/dual-bar-table'

<DualBarTable
  caption="매출 규모별 기업수(개) · 특허수(건)"
  categoryTitle="매출 규모"
  left={{title: '기업수', color: 'var(--ds-report-series-3)'}}
  right={{title: '특허수', color: 'var(--ds-report-series-2)'}}
  data={marketScale.rows.map((row) => ({
    id: row.id,
    label: row.label,
    left: row.companies,
    right: row.patents,
  }))}
/>`

const LOADING_CODE = `import {DualBarTableSkeleton} from '@/components/composite/dual-bar-table-skeleton'

// 줄 수 · 클래스를 실제 표와 같게 넘기면 자리가 흔들리지 않습니다.
{isLoading ? (
  <DualBarTableSkeleton rowCount={5} label="매출 규모별 현황을 불러오는 중입니다." />
) : (
  <DualBarTable {...tableProps} />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — kbx 클래스로 글자 · 선 · 칸 크기를 바꿉니다(kbigx-print-innovation.tsx).
<DualBarTable
  caption="매출 규모별 기업수(개) · 특허수(건)"
  categoryTitle="매출 규모"
  // 기업수 진남 · 특허수 파랑(범례 칩도 같은 토큰)
  left={{title: '기업수', color: 'var(--kbx-color-chart-series-1)'}}
  right={{title: '특허수', color: 'var(--kbx-color-chart-series-2)'}}
  data={rows}
  tableClassName="kbx-text-21 text-kbx-foreground border-kbx-primary kbx-border-t-strong"
  headClassName="bg-kbx-surface text-kbx-primary font-kbx-bold py-2.5"
  rowClassName="border-kbx-border kbx-border-b-hairline py-kbx-7"
  labelWidthClassName="w-42.5"
  labelClassName="pl-3.5 font-kbx-bold"
  barClassName="h-4.5"
  valueClassName="w-22.5"
/>`

const STRUCTURE_ITEMS = [
    <>표 위에 굵은 선, 머리 줄은 옅은 면, 값 줄마다 아래 옅은 선을 둡니다.</>,
    <>첫 칸은 항목 이름(굵게), 다음 두 칸은 막대 + 숫자(오른쪽 정렬)이고 열 사이는 32 입니다.</>,
    <>
        막대는 열마다 따로 견줍니다.
        <br />그 열의 가장 큰 값이 막대 칸의 78%, 나머지는 값에 비례합니다. 숫자와 막대 끝 사이에 여백이 남습니다.
    </>,
    <>
        크기 · 글자 · 선 모양은 <code>*ClassName</code> 으로 바꿉니다. 주면 기본값을 대신합니다(섞지 않음).
    </>,
]

const DATA_ITEMS = [
    <>
        <code>data</code> 는 화면에 그릴 순서(예: 매출 규모 작은 순)로 넘깁니다. 정렬하지 않습니다.
    </>,
    <>
        음수는 막대 없이 받은 숫자 그대로 적습니다. 숫자가 아닌 값(<code>NaN</code>)은 막대 없이 <code>-</code> 로
        적습니다.
    </>,
    <>
        막대 색은 열의 <code>color</code>(CSS 색 값)로 넘깁니다.
        <br />
        K-BIGx 웹 보고서는 <code>var(--ds-report-series-N)</code>, PDF 템플릿은{' '}
        <code>var(--kbx-color-chart-series-N)</code> 을 씁니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
] as const

const CHOICE_ROWS = [
    {
        key: 'dual',
        cells: ['항목마다 두 값을 막대 + 숫자 표로 (인쇄 · 서버 렌더)', <code key="c">DualBarTable</code>],
    },
    {
        key: 'butterfly',
        cells: [
            '두 값을 가운데 축에서 좌우로 뻗는 막대로 (웹 화면)',
            <Link key="c" href="/component-guide/butterfly-bar-chart" className={LINK_CLASS}>
                ButterflyBarChart
            </Link>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        실제 표(<code>table</code>)라 <code>caption</code> · 열 머리(<code>scope=&quot;col&quot;</code>) · 행 머리(
        <code>scope=&quot;row&quot;</code>)로 값을 읽어 줍니다[7.3.2].
    </>,
    <>
        값을 숫자로 함께 적어 막대 길이 · 색만으로 정보를 전하지 않습니다[5.3.1].
        <br />
        막대는 꾸밈이라 <code>aria-hidden</code> 으로 숨깁니다.
    </>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    <>마우스 반응과 움직임이 없습니다.</>,
]

const PROPS_ITEMS = [
    ['DualBarTable', 'caption', '표 이름입니다(화면에 보이지 않는 caption).', '필수', 'string'],
    ['DualBarTable', 'categoryTitle', '첫 열 머리 이름입니다(예: 매출 규모).', '필수', 'string'],
    ['DualBarTable', 'left · right', '두 값 열의 머리 이름 · 막대 색입니다.', '필수', '{title: string; color: string}'],
    ['DualBarTable', 'data', '항목 목록입니다. 화면에 그릴 순서로 넘깁니다.', '필수', 'readonly DualBarTableItem[]'],
    ['DualBarTable', 'emptyText', '항목이 없을 때 문구입니다.', "'표시할 데이터가 없습니다.'", 'string'],
    ['DualBarTable', 'className', 'table 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'DualBarTable',
        'tableClassName',
        '표 글자 · 위 선입니다. 주면 기본값을 대신합니다.',
        "'typo-body-l-regular text-foreground border-primary border-t-2'",
        'string',
    ],
    [
        'DualBarTable',
        'headClassName',
        '머리 칸 바탕 · 글자 · 여백입니다. 주면 기본값을 대신합니다.',
        "'bg-muted text-primary py-2.5 font-bold'",
        'string',
    ],
    [
        'DualBarTable',
        'rowClassName',
        '값 줄 여백 · 아래 선입니다. 주면 기본값을 대신합니다.',
        "'border-subtle-3 border-b py-2'",
        'string',
    ],
    ['DualBarTable · DualBarTableSkeleton', 'labelWidthClassName', '이름 열 폭(w-*)입니다.', "'w-40'", 'string'],
    ['DualBarTable', 'labelClassName', '이름 칸 왼쪽 여백 · 굵기입니다.', "'pl-3.5 font-bold'", 'string'],
    ['DualBarTable · DualBarTableSkeleton', 'barClassName', '막대 높이(h-*)입니다.', "'h-4'", 'string'],
    ['DualBarTable · DualBarTableSkeleton', 'valueClassName', '숫자 칸 폭(w-*)입니다.', "'w-20'", 'string'],
    ['DualBarTableItem', 'id', '항목 식별자입니다.', '필수', 'string'],
    ['DualBarTableItem', 'label', '항목 이름(행 머리)입니다.', '필수', 'ReactNode'],
    [
        'DualBarTableItem',
        'left · right',
        "두 열의 값입니다. 0 이하는 막대를 그리지 않고, 숫자가 아니면 막대 없이 '-' 를 적습니다.",
        '필수',
        'number',
    ],
    ['DualBarTableSkeleton', 'rowCount', '값 줄 수입니다.', '5', 'number'],
    ['DualBarTableSkeleton', 'label', '불러오는 중 문구(화면 낭독기용)입니다.', "'표를 불러오는 중입니다.'", 'string'],
    [
        'DualBarTableSkeleton',
        'tableClassName · headClassName · rowClassName',
        '실제 표에 넘긴 것과 같게 넘기면 높이가 같습니다. 선 색은 투명으로 두께만 남깁니다.',
        "'typo-body-l-regular border-t-2' · 'py-2.5' · 'border-b py-2'",
        'string',
    ],
    [
        'DualBarTableSkeleton',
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

const DualBarTableGuidePage = () => (
    <GuidePageShell
        title="DualBarTable"
        description="항목마다 두 값(예: 기업수 · 특허수)을 가로 막대와 숫자로 나란히 적는 표입니다. K-BIGx 보고서 PDF 템플릿 기술혁신정보의 매출 규모별 기업 및 특허 현황에 씁니다."
        related={['/component-guide/butterfly-bar-chart', '/component-guide/peer-item-bar-table']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    서버에서 바로 그리는 표입니다.
                    <br />
                    아래 예시는 PDF 템플릿과 같은 색(kbx)으로 그리고 글자 크기만 웹 크기로 둡니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="템플릿 데이터"
                    description="매출 규모 5구간입니다. 열마다 가장 큰 값이 막대 칸의 78% 입니다."
                >
                    <Example title="매출 규모별 기업수 · 특허수" description="기업수는 진남, 특허수는 파랑입니다.">
                        <DualBarTable
                            caption="매출 규모별 기업수 · 특허수 예시"
                            categoryTitle="매출 규모"
                            left={LEFT}
                            right={RIGHT}
                            {...SERVICE_TABLE_STYLE}
                            data={STANDARD_DATA}
                        />
                    </Example>
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태" description="항목 수 · 0 값 · 값 차이 · 이름 길이에 따라 모양을 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="특이 값">
                    <div className="grid gap-6 xl:grid-cols-2">
                        {EDGE_CASES.map((item) => (
                            <Example key={item.key} title={item.title} description={item.description}>
                                <DualBarTable
                                    caption={`${item.title} 예시`}
                                    categoryTitle="매출 규모"
                                    left={LEFT}
                                    right={RIGHT}
                                    {...SERVICE_TABLE_STYLE}
                                    data={item.data}
                                />
                            </Example>
                        ))}
                        <Example title="항목 없음" description="항목이 없으면 머리 줄 아래 emptyText 한 줄만 보입니다.">
                            <DualBarTable
                                caption="항목 없음 예시"
                                categoryTitle="매출 규모"
                                left={LEFT}
                                right={RIGHT}
                                {...SERVICE_TABLE_STYLE}
                                data={[]}
                            />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (DualBarTableSkeleton)"
                    description={
                        <>
                            같은 표 짜임에 이름 · 막대 · 숫자 자리를 회색으로 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 바로 그려 스켈레톤 없이 나옵니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <DualBarTableSkeleton label="매출 규모별 현황을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 표가 그려집니다.">
                            <DualBarTable
                                caption="불러온 뒤 예시"
                                categoryTitle="매출 규모"
                                left={LEFT}
                                right={RIGHT}
                                {...SERVICE_TABLE_STYLE}
                                data={STANDARD_DATA}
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
                    K-BIGx PDF 템플릿 기술혁신정보 3쪽 매출 규모별 기업 및 특허 현황에 씁니다.
                    <br />
                    행은 5구간 고정이라 값이 없어도 5행 모두 &apos;-&apos; 로 그립니다.
                </>
            }
        >
            <GuideBulletList
                items={[
                    <>
                        기업수는 진남(<code>chart-series-1</code>), 특허수는 파랑(<code>chart-series-2</code>)입니다.
                        <br />
                        명도 차이가 있어 흑백 인쇄에서도 두 계열이 갈리며, 범례 칩도 같은 토큰을 씁니다.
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

        <GuideSection name="컴포넌트 선택" description="표현할 값의 짜임과 쓰는 곳으로 고릅니다.">
            <Table caption="두 값 막대 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>caption</code> · <code>categoryTitle</code> · <code>left</code> · <code>right</code> ·{' '}
                    <code>data</code> 가 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="DualBarTable · DualBarTableSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default DualBarTableGuidePage
