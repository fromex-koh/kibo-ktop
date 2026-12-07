// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {PaginationBasicDemo, PaginationCompactEdgeDemo, PaginationEllipsisDemo} from './pagination-demo'

export const metadata: Metadata = {title: 'Pagination'}

const USAGE_CODE = `'use client'
import {useState} from 'react'
import {Pagination} from '@/components/composite/pagination'

const [page, setPage] = useState(1)

<Pagination page={page} total={9} onPageChange={setPage} siblingCount={2} />`

const USAGE_ELLIPSIS = `{/* siblingCount · boundaryCount · maxVisibleItems 는 기본값(1 · 1 · 10) */}
<Pagination page={page} total={24} onPageChange={setPage} />`

const USAGE_COMPACT = `{/* 아이콘만 남기려면 prevLabel · nextLabel 을 빈 글자로 넘긴다 */}
<Pagination page={page} total={9} onPageChange={setPage} compact prevLabel="" nextLabel="" />

{/* 모바일 조회 목록 — 번호 · … 를 합쳐 5개까지 */}
<Pagination
  page={page}
  total={total}
  onPageChange={setPage}
  compact
  siblingCount={0}
  maxVisibleItems={5}
  prevLabel=""
  nextLabel=""
/>`

const COMPOSITION_COLUMNS = [
    {key: 'name', header: '요소', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const COMPOSITION_ROWS = [
    {
        key: 'prev',
        cells: ['이전', '아이콘과 "이전" 글자가 있는 높이 40 버튼입니다. 첫 페이지에서는 비활성입니다.'],
    },
    {
        key: 'page',
        cells: ['페이지 번호', '40×40 버튼입니다. 현재 페이지는 채운 면과 굵은 글자로 표시됩니다.'],
    },
    {
        key: 'ellipsis',
        cells: ['생략 (…)', '보이지 않는 페이지 구간을 대신합니다. 누를 수 없고 스크린리더가 읽지 않습니다.'],
    },
    {
        key: 'next',
        cells: ['다음', '"다음" 글자와 아이콘이 있는 높이 40 버튼입니다. 마지막 페이지에서는 비활성입니다.'],
    },
] as const

const PROPS_ITEMS = [
    ['Pagination', 'page', '현재 페이지입니다(1부터, 필수).', '필수', 'number'],
    ['Pagination', 'total', '전체 페이지 수입니다(필수). 0 이하면 번호 없이 이전 · 다음만 남습니다.', '필수', 'number'],
    [
        'Pagination',
        'onPageChange',
        '이동할 페이지 번호를 받습니다(필수). 1~total 범위로 보정되며 현재 페이지와 같으면 호출되지 않습니다.',
        '필수',
        '(page: number) => void',
    ],
    ['Pagination', 'siblingCount', '현재 페이지 양옆에 보일 페이지 수입니다.', '1', 'number'],
    ['Pagination', 'boundaryCount', '처음 · 끝에 항상 보일 페이지 수입니다.', '1', 'number'],
    [
        'Pagination',
        'maxVisibleItems',
        '페이지 번호와 말줄임표를 합친 최대 개수입니다. 이전 · 다음 버튼은 세지 않습니다.',
        '10',
        'number',
    ],
    ['Pagination', 'prevLabel · nextLabel', '이전 · 다음 버튼의 글자입니다.', "'이전' · '다음'", 'string'],
    [
        'Pagination',
        'compact',
        '번호와 이전 · 다음 버튼을 32×32 로, 간격을 8 에서 4 로 줄입니다. 번호가 길면(1000쪽 이상) 번호 칸이 늘어납니다.',
        'false',
        'boolean',
    ],
    ['Pagination', 'aria-label', '내비게이션의 이름입니다.', "'페이지 이동'", 'string'],
    ['Pagination', 'className', '바깥 nav 에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        <code>nav</code> 로 렌더링되고 이름은 <code>aria-label</code>(기본 &quot;페이지 이동&quot;)입니다.
        <br />한 화면에 둘 이상 두면 서로 다른 이름을 줍니다[6.4.2].
    </>,
    <>
        현재 페이지에 <code>aria-current=&quot;page&quot;</code> 가 붙고 채운 면 + 굵은 글자로도 구분합니다[5.3.1].
        <br />
        번호 버튼은 &quot;N 페이지&quot;, 이전 · 다음은 &quot;이전 페이지&quot; · &quot;다음 페이지&quot;로
        읽힙니다[5.1.1].
    </>,
    <>
        모든 컨트롤이 <code>button</code> 이라 <kbd>Tab</kbd> · <kbd>Enter</kbd> · <kbd>Space</kbd> 로 조작하고,
        포커스는 외곽선으로 표시됩니다[6.1.1][6.1.2].
    </>,
    <>
        생략(…)은 <code>aria-hidden</code> 이라 읽히지 않습니다. 첫 · 마지막 페이지에서 이전 · 다음은{' '}
        <code>disabled</code> 입니다.
    </>,
]

const PaginationGuidePage = () => (
    <GuidePageShell
        title="Pagination"
        description="목록의 페이지를 이동하는 내비게이션입니다. 현재 페이지는 상태로 관리하고 onPageChange 로 바꿉니다."
        related={['/component-guide/table', '/component-guide/list-patterns', '/component-guide/empty-state']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>page</code> · <code>total</code> · <code>onPageChange</code> 를 넘깁니다.
                    <br />
                    페이지 이동은 URL 이 아니라 상태로 처리하므로 컨트롤은 <code>button</code> 입니다.
                </>
            }
        >
            <div className="border-border overflow-x-auto rounded-md border p-6">
                <PaginationBasicDemo />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="구성 요소" description="왼쪽부터 이전 · 페이지 번호 · 다음 순서로 놓입니다.">
                    <Table
                        caption="페이지네이션 구성 요소 목록"
                        columns={COMPOSITION_COLUMNS}
                        rows={COMPOSITION_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    페이지 수와 <code>compact</code> 에 따라 구성이 달라집니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="많은 페이지 (생략)"
                    description={
                        <>
                            전체 페이지 수가 <code>maxVisibleItems</code> 를 넘으면 처음 · 끝(
                            <code>boundaryCount</code>)과 현재 페이지 주변만 남기고 나머지는 …로 생략합니다.
                            <br />
                            번호와 …는 최대 10개, 이전 · 다음을 포함하면 최대 12개가 보입니다.
                        </>
                    }
                >
                    <div className="border-border overflow-x-auto rounded-md border p-6">
                        <PaginationEllipsisDemo />
                    </div>
                    <CodeBlock code={USAGE_ELLIPSIS} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="compact"
                    description={
                        <>
                            좁은 영역에서 번호와 이전 · 다음 버튼을 32×32 로, 간격을 8 에서 4 로 줄입니다.
                            <br />
                            이전 · 다음 글자는 그대로라 아이콘만 남기려면 <code>prevLabel</code> ·{' '}
                            <code>nextLabel</code> 을 빈 글자로 넘깁니다. 버튼의 <code>aria-label</code> 은 유지됩니다.
                        </>
                    }
                >
                    <CodeBlock code={USAGE_COMPACT} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="페이지가 아주 많을 때 (모바일)"
                    description={
                        <>
                            <code>compact</code> 에 <code>siblingCount={'{0}'}</code> ·{' '}
                            <code>maxVisibleItems={'{5}'}</code> 를 주면 번호 · … 가 최대 5개라 한 줄을 지킵니다.
                            <br />
                            번호 칸은 최소 32 이고, 1000쪽이 넘으면 칸이 함께 늘어납니다. 아래는 모바일 칸
                            폭(288)입니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap gap-4">
                        <PaginationCompactEdgeDemo total={3} initialPage={1} />
                        <PaginationCompactEdgeDemo total={129} initialPage={1} />
                        <PaginationCompactEdgeDemo total={129} initialPage={65} />
                        <PaginationCompactEdgeDemo total={1281} initialPage={1277} />
                        <PaginationCompactEdgeDemo total={1281} initialPage={1281} />
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성" description="이름과 상태 속성은 컴포넌트가 처리합니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>page</code> · <code>total</code> · <code>onPageChange</code> 가 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Pagination Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PaginationGuidePage
