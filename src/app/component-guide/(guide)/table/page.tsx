// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'Table'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {Table} from '@/components/custom/table'

<Table
  caption="이용권 사용 이력"
  columns={[
    {key: 'name', header: '상품명', align: 'start', rowHeader: true},
    {key: 'date', header: '사용일시'},
    {key: 'status', header: '상태'},
  ]}
  rows={[
    {
      key: 'r1',
      cells: [
        'K-BIGx 보고서 이용권',
        '2024.05.18 14:23',
        <Badge variant="solid-pastel" color="info" shape="round" size="sm">차감완료</Badge>,
      ],
    },
  ]}
/>`

const SIZE_CODE = `<Table caption="큰 크기" columns={columns} rows={rows} />          {/* lg (기본) */}
<Table size="md" caption="중간 크기" columns={columns} rows={rows} />
<Table size="sm" caption="작은 크기" columns={columns} rows={rows} />`

const TEXT_CODE = `const columns = [
  {key: 'name', header: '항목', align: 'start', rowHeader: true},
  {key: 'desc', header: '설명', align: 'start', wrap: true},
]`

const LEDGER_COLUMNS = [
    {key: 'name', header: '상품명', align: 'start', rowHeader: true},
    {key: 'date', header: '사용일시'},
    {key: 'used', header: '차감 횟수'},
    {key: 'left', header: '남은 횟수'},
    {key: 'status', header: '상태'},
    {key: 'detail', header: '상세'},
] as const

const LEDGER_DATA = [
    {key: 'r1', name: 'K-BIGx 보고서 이용권', date: '2024.05.18 14:23', used: '-1회', left: '15회', isUsedUp: false},
    {key: 'r2', name: '기술평가 이용권', date: '2024.05.10 09:12', used: '-1회', left: '3회', isUsedUp: false},
    {key: 'r3', name: '특허평가 이용권', date: '2024.04.28 16:40', used: '-2회', left: '0회', isUsedUp: true},
] as const

// 상세 버튼은 행마다 같은 글자라 상품명을 함께 읽힌다[6.4.3].
const LEDGER_ROWS = LEDGER_DATA.map((item) => ({
    key: item.key,
    cells: [
        item.name,
        item.date,
        item.used,
        item.left,
        <Badge key="status" variant="solid-pastel" color={item.isUsedUp ? 'neutral' : 'info'} shape="round" size="sm">
            {item.isUsedUp ? '소진' : '차감완료'}
        </Badge>,
        <Button key="detail" variant="tertiary" size="xs" aria-label={`${item.name} 상세`}>
            상세
        </Button>,
    ],
}))

const NOTE_COLUMNS = [
    {key: 'name', header: '항목', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const NOTE_ROWS = [
    {key: 'n1', cells: ['월 무료 제공', '기업회원에 한해 자가진단용 평가를 월 1회 무료로 제공합니다.']},
    {key: 'n2', cells: ['결과 확인', '제출한 결과는 진행현황 화면에서 확인할 수 있습니다.']},
]

const SIZE_COLUMNS = [
    {key: 'size', header: 'size', align: 'start', rowHeader: true},
    {key: 'head', header: '머리 칸', align: 'start'},
    {key: 'cell', header: '본문 칸', align: 'start'},
    {key: 'padding', header: '칸 여백', align: 'start'},
] as const

const SIZE_ROWS = [
    {
        key: 'lg',
        cells: [
            <code key="size">lg</code>,
            <code key="head">typo-body-xl-medium</code>,
            <code key="cell">typo-body-xl-regular</code>,
            <code key="padding">px-4 py-3</code>,
        ],
    },
    {
        key: 'md',
        cells: [
            <code key="size">md</code>,
            <code key="head">typo-body-l-medium</code>,
            <code key="cell">typo-body-l-regular</code>,
            <code key="padding">px-3 py-2.5</code>,
        ],
    },
    {
        key: 'sm',
        cells: [
            <code key="size">sm</code>,
            <code key="head">typo-caption-medium</code>,
            <code key="cell">typo-caption-regular</code>,
            <code key="padding">px-3 py-2</code>,
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'table',
        cells: [
            '컴포넌트 가이드 같은 문서 화면의 표',
            <code key="component">Table</code>,
            'columns · rows 데이터로 그립니다. 서비스 화면에는 쓰지 않습니다.',
        ],
    },
    {
        key: 'info-table',
        cells: [
            "서비스 화면의 '항목: 값' 표 · 열 머리 표",
            <Link key="component" href="/component-guide/info-table" className={LINK_CLASS}>
                InfoTable
            </Link>,
            'InfoTable 또는 ui/table + info-table.variants 로 그립니다.',
        ],
    },
    {
        key: 'title-detail-table',
        cells: [
            '서비스 화면에서 한 건을 제목 줄 + 상세 줄로 보임',
            <Link key="component" href="/component-guide/title-detail-table" className={LINK_CLASS}>
                TitleDetailTable
            </Link>,
            '특허 목록처럼 제목이 길고 상세 값이 여럿일 때 씁니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Table', 'caption', '표 이름입니다. 화면에는 숨기고 스크린리더가 읽습니다. 필수입니다.', 'undefined', 'string'],
    ['Table', 'columns', '열 정의 목록입니다. 필수입니다.', 'undefined', 'readonly TableColumn[]'],
    ['Table', 'rows', '행 목록입니다. 필수입니다.', 'undefined', 'readonly TableRowData[]'],
    ['Table', 'variant', '표 스타일입니다. 위 굵은 선 · 아래 옅은 선의 line 하나입니다.', '"line"', '"line"'],
    ['Table', 'size', '글자 크기와 칸 여백입니다(변형 표 참고).', '"lg"', '"sm" | "md" | "lg"'],
    ['Table', 'className', '바깥 스크롤 상자에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['TableColumn', 'key', '열 식별 키입니다. 필수입니다.', 'undefined', 'string'],
    ['TableColumn', 'header', '열 제목입니다. 필수입니다.', 'undefined', 'ReactNode'],
    ['TableColumn', 'align', '머리 칸과 본문 칸의 정렬입니다.', '"center"', '"start" | "center" | "end"'],
    [
        'TableColumn',
        'wrap',
        '줄바꿈 허용 여부입니다. 주지 않으면 한 줄로 고정되고, 넘치면 표가 가로로 스크롤됩니다.',
        'undefined',
        'boolean',
    ],
    ['TableColumn', 'rowHeader', '이 열의 본문 칸을 행 머리(th scope="row")로 그립니다.', 'undefined', 'boolean'],
    ['TableRowData', 'key', '행 식별 키입니다. 필수입니다.', 'undefined', 'string'],
    [
        'TableRowData',
        'cells',
        '열 순서대로의 칸입니다. 배지 · 버튼 같은 ReactNode 를 넣을 수 있습니다. 필수입니다.',
        'undefined',
        'readonly ReactNode[]',
    ],
    ['TableRowData', 'className', '행에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        <code>caption</code> 은 필수이고 sr-only 캡션으로 그려집니다[7.3.2].
    </>,
    <>
        열 제목은 <code>th scope=&quot;col&quot;</code> 입니다.
        <br />
        행을 대표하는 열에 <code>rowHeader</code> 를 주면 <code>th scope=&quot;row&quot;</code> 가 됩니다[7.3.2].
    </>,
    <>
        칸 안의 버튼 · 링크 글자가 행마다 같으면(예: 상세) <code>aria-label</code> 로 대상을 함께 알립니다[6.4.3].
    </>,
    <>한 줄 고정 열이 넘치면 표 상자가 가로로 스크롤됩니다.</>,
]

const TableGuidePage = () => (
    <GuidePageShell
        title="Table"
        description="columns · rows 로 데이터를 넘겨 그리는 문서 화면 전용 표입니다. 칸에는 배지 · 버튼 같은 ReactNode 를 그대로 넣습니다."
        related={['/component-guide/info-table', '/component-guide/title-detail-table']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    컴포넌트 가이드 같은 문서 화면에서 씁니다.
                    <br />
                    머리 줄은 <code>bg-background</code>, 칸 사이 선은 <code>border-subtle-3</code> 입니다.
                </>
            }
        >
            <Table caption="이용권 사용 이력" columns={LEDGER_COLUMNS} rows={LEDGER_ROWS} />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    크기는 <code>size</code>, 정렬 · 줄바꿈 · 행 머리는 열 정의에서 정합니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="크기 (size)" description="크기가 작을수록 칸 여백도 함께 줄어듭니다.">
                    <Table caption="Table size 별 스타일" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
                    <Table caption="큰 크기 표(lg, 기본)" columns={NOTE_COLUMNS} rows={NOTE_ROWS} />
                    <Table size="md" caption="중간 크기 표(md)" columns={NOTE_COLUMNS} rows={NOTE_ROWS} />
                    <Table size="sm" caption="작은 크기 표(sm)" columns={NOTE_COLUMNS} rows={NOTE_ROWS} />
                    <CodeBlock code={SIZE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="정렬 · 줄바꿈 (align · wrap)"
                    description={
                        <>
                            기본은 가운데 정렬 · 한 줄 고정입니다.
                            <br />긴 설명 열에는 <code>align: &apos;start&apos;</code> 와 <code>wrap: true</code> 를
                            줍니다.
                        </>
                    }
                >
                    <CodeBlock code={TEXT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="Table · InfoTable · TitleDetailTable 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="Table Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default TableGuidePage
