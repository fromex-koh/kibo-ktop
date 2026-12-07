// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import {PlanComparisonTable} from '@/components/custom/plan-comparison-table'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'PlanComparisonTable'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const DEMO_COLUMNS = [
    {id: 'self', name: '자사조회', description: '무료'},
    {id: 'minimum', name: '1회권', description: '유료', iconSrc: '/images/ticket-grade/ticket-grade-minimum.webp'},
    {id: 'basic', name: '베이직', description: '유료', iconSrc: '/images/ticket-grade/ticket-grade-basic.webp'},
] as const

const DEMO_ROWS = [
    {label: '이용 요금', isHighlighted: true, cells: ['무료', '₩22,000', '₩330,000']},
    {label: '조회 대상', cells: ['본인 기업', '다른 기업', '다른 기업']},
    {label: '이용 기간', cells: [{status: 'none'}, '1개월', '1개월']},
    {label: '이용권 복수 보유', cells: [{status: 'none'}, {status: 'included'}, {status: 'included'}]},
] as const

const USAGE_CODE = `import {PlanComparisonTable} from '@/components/custom/plan-comparison-table'

<PlanComparisonTable
  caption="플랜별 비교"
  rowHeader="비교 항목"
  columns={[
    {id: 'self', name: '자사조회', description: '무료'},
    {id: 'basic', name: '베이직', description: '유료', iconSrc: '/images/ticket-grade/ticket-grade-basic.webp'},
  ]}
  rows={[
    {label: '이용 요금', isHighlighted: true, cells: ['무료', '₩330,000']},
    {label: '이용 기간', cells: [{status: 'none'}, '1개월']},          // 해당 없음
    {label: '이용권 복수 보유', cells: [{status: 'none'}, {status: 'included'}]}, // 제공(체크)
  ]}
/>`

const DATA_CODE = `import {buildPlanComparison} from '@/content/service/pricing'

const comparison = buildPlanComparison(plans) // 이용권 목록 → {columns, rows}

<PlanComparisonTable
  caption="플랜별 비교"
  rowHeader="비교 항목"
  columns={comparison.columns}
  rows={comparison.rows}
/>`

const CELL_COLUMNS = [
    {key: 'value', header: '칸 값', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
] as const

const CELL_ROWS = [
    {key: 'text', cells: [<code key="value">string</code>, '글자를 그대로 씁니다.']},
    {
        key: 'included',
        cells: [
            <code key="value">{"{status: 'included'}"}</code>,
            '파란 체크 아이콘(제공)입니다. "제공" 을 sr-only 로 읽힙니다.',
        ],
    },
    {
        key: 'none',
        cells: [<code key="value">{"{status: 'none'}"}</code>, '줄표 아이콘 + "해당 없음" 글자입니다.'],
    },
    {
        key: 'highlight',
        cells: [
            <code key="value">isHighlighted</code>,
            <>
                행 전체가 <code>bg-primary-subtle</code> 면이고 항목 이름이 <code>text-primary-strong</code> 입니다.
            </>,
        ],
    },
] as const

const SPEC_ITEMS = [
    <>
        <code>bg-card</code> · <code>border-subtle-3</code> 테두리 · <code>rounded-lg</code> 입니다.
        <br />
        머리 행 높이 80px(<code>h-20</code>), 본문 행 높이 48px(<code>h-12</code>), 행 사이 1px 선입니다.
    </>,
    <>
        항목 이름 열은 폭의 1/5 · 왼쪽 정렬, 값은 오른쪽 정렬입니다.
        <br />열 그림(<code>iconSrc</code>)은 <code>size-icon-md</code>(20px)이고 꾸밈입니다.
    </>,
    <>칸 좌우 여백은 1280 이상 20px · 그 아래 12px 입니다.</>,
    <>
        그래도 폭을 넘으면 표만 가로로 스크롤되고 항목 이름 열은 왼쪽에 붙어 남습니다.
        <br />
        스크롤 상자의 <code>contain-inline-size</code> · <code>relative</code> 는 지우지 않습니다. 없으면 페이지 전체에
        가로 스크롤이 생깁니다.
    </>,
]

const PROPS_ITEMS = [
    [
        'PlanComparisonTable',
        'caption',
        '표 이름입니다. 화면에는 숨기고 스크린리더 · 스크롤 상자 이름으로 씁니다. 필수입니다.',
        'undefined',
        'string',
    ],
    [
        'PlanComparisonTable',
        'rowHeader',
        '항목 이름 열의 제목입니다(예: 비교 항목). 필수입니다.',
        'undefined',
        'string',
    ],
    [
        'PlanComparisonTable',
        'columns',
        '열(플랜) 목록입니다. 필수입니다.',
        'undefined',
        'readonly PlanComparisonColumn[]',
    ],
    [
        'PlanComparisonTable',
        'rows',
        '행(비교 항목) 목록입니다. 필수입니다.',
        'undefined',
        'readonly PlanComparisonRow[]',
    ],
    ['PlanComparisonTable', 'className', '스크롤 상자에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['PlanComparisonColumn', 'id', '열 식별 키입니다. 필수입니다.', 'undefined', 'string'],
    ['PlanComparisonColumn', 'name', '플랜 이름입니다. 필수입니다.', 'undefined', 'string'],
    ['PlanComparisonColumn', 'description', '이름 아래 작은 글자입니다(예: 무료 · 유료).', 'undefined', 'string'],
    ['PlanComparisonColumn', 'iconSrc', '이름 앞 그림(20px, 꾸밈) 경로입니다.', 'undefined', 'string'],
    [
        'PlanComparisonRow',
        'label',
        '항목 이름입니다. 행 key 로도 쓰여 표 안에서 겹치지 않아야 합니다. 필수입니다.',
        'undefined',
        'string',
    ],
    ['PlanComparisonRow', 'isHighlighted', '옅은 파란 면으로 강조합니다.', 'undefined', 'boolean'],
    [
        'PlanComparisonRow',
        'cells',
        'columns 와 같은 순서의 칸 값입니다. 필수입니다.',
        'undefined',
        'readonly PlanComparisonCell[]',
    ],
    [
        'PlanComparisonCell',
        '-',
        '글자 · 제공(체크) · 해당 없음(줄표) 중 하나입니다(변형 표 참고).',
        '-',
        "string | {status: 'included' | 'none'}",
    ],
] as const

const A11Y_ITEMS = [
    <>
        <code>caption</code>(sr-only) · 열 제목 <code>th scope=&quot;col&quot;</code> · 항목 이름{' '}
        <code>th scope=&quot;row&quot;</code> 로 짭니다[7.3.2].
    </>,
    <>
        체크 아이콘은 꾸밈이고 &ldquo;제공&rdquo; 을 sr-only 로 읽힙니다.
        <br />
        해당 없음은 글자로 보입니다. 색 · 모양만으로 뜻을 전하지 않습니다[5.3.1].
    </>,
    <>
        스크롤 상자는 <code>role=&quot;region&quot;</code> + 표 이름이고 탭 순서에 들어갑니다.
        <br />
        포커스한 뒤 방향키로 가로 스크롤합니다[6.1.1][6.1.2].
    </>,
]

const PlanComparisonTableGuidePage = () => (
    <GuidePageShell
        title="PlanComparisonTable"
        description="이용권(플랜)을 열로, 비교 항목을 행으로 놓고 조건을 한눈에 견주는 표입니다."
        related={['/component-guide/pricing-card']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    실제 화면은{' '}
                    <Link href="/corp/pricing?tab=kbigx" className={LINK_CLASS}>
                        가격정책 &gt; K-BIGx 보고서
                    </Link>
                    (기업회원)의 플랜별 비교입니다.
                </>
            }
        >
            <PlanComparisonTable
                caption="플랜별 비교 예시"
                rowHeader="비교 항목"
                columns={DEMO_COLUMNS}
                rows={DEMO_ROWS}
            />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={SPEC_ITEMS} />
        </GuideSection>

        <GuideSection name="변형" description="칸 값 세 가지와 강조 행입니다.">
            <Table caption="PlanComparisonTable 칸 값 · 강조 행" columns={CELL_COLUMNS} rows={CELL_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    가격정책 화면은 <code>src/content/service/pricing.ts</code> 의{' '}
                    <code>buildPlanComparison(이용권 목록)</code> 이 열 · 행을 만들어 그대로 넘깁니다.
                    <br />행 순서와 칸 값은 같은 파일의 <code>PLAN_COMPARISON_ROWS</code> 에서 바꿉니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PlanComparisonTable Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PlanComparisonTableGuidePage
