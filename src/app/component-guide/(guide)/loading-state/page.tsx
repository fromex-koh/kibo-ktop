// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {LoadingState} from '@/components/composite/loading-state'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'LoadingState'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {LoadingState} from '@/components/composite/loading-state'
import {EmptyState} from '@/components/composite/empty-state'

{isLoading ? (
  <LoadingState className="bg-card rounded-lg" />
) : items.length ? (
  <ul>…</ul>
) : (
  <EmptyState className="bg-card rounded-lg" />
)}`

const NARROW_CODE = `{/* 제목만 바꾸고 높이를 줄임 — 모달처럼 좁은 자리 */}
<LoadingState title="검색 결과를 불러오는 중입니다." className="min-h-0 py-10" />`

const DESCRIPTION_CODE = `{/* 제목 + 설명 — 오래 걸리는 처리 */}
<LoadingState title="대량 조회 처리 중입니다." description="파일을 분석하여 평가 데이터를 조회하고 있습니다." />`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'loading-state',
        cells: [
            '불러오는 동안 자리를 대신함',
            <code key="component">LoadingState</code>,
            '도는 아이콘과 안내 문구를 보입니다.',
        ],
    },
    {
        key: 'empty-state',
        cells: [
            '결과가 없음',
            <Link key="component" href="/component-guide/empty-state" className={LINK_CLASS}>
                EmptyState
            </Link>,
            '같은 자리 · 모양이라 로딩이 끝난 뒤 바꿔 끼워도 레이아웃이 흔들리지 않습니다.',
        ],
    },
    {
        key: 'skeleton',
        cells: [
            '들어올 내용의 모양을 미리 보임',
            <Link key="component" href="/component-guide/skeleton" className={LINK_CLASS}>
                Skeleton
            </Link>,
            '내용 구조를 흉내 낸 자리 표시입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>role=&quot;status&quot;</code> · <code>aria-live=&quot;polite&quot;</code> 로 불러오는 중임을
        알립니다[8.2.1].
    </>,
    <>
        도는 아이콘은 장식이라 <code>aria-hidden</code> 입니다.
        <br />
        동작 줄이기 설정에서는 돌지 않습니다(<code>motion-reduce:animate-none</code>)[6.3.1].
    </>,
]

const PROPS_ITEMS = [
    ['LoadingState', 'title', '안내 문구입니다.', "'불러오는 중입니다.'", 'ReactNode'],
    [
        'LoadingState',
        'description',
        '제목 아래 보조 설명입니다. 주면 제목이 굵은 글(typo-body-xl-bold · text-label-foreground)로 바뀝니다.',
        'undefined',
        'ReactNode',
    ],
    ['LoadingState', 'className', '카드 면 · 모서리 · 높이처럼 자리에서 정할 클래스입니다.', 'undefined', 'string'],
    [
        'LoadingState',
        '...props',
        '나머지 div 속성을 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'title'>",
    ],
] as const

const LoadingStateGuidePage = () => (
    <GuidePageShell
        title="LoadingState"
        description="목록이나 검색 결과를 불러오는 동안 그 자리를 대신하는 안내 영역입니다."
        related={['/component-guide/empty-state', '/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    최소 높이는 <code>min-h-90</code>(360px)이고 카드 면 · 모서리는 사용처가 <code>className</code> 으로
                    줍니다.
                    <br />
                    로딩이 끝나면 이 영역을 결과나 <code>EmptyState</code> 로 바꿉니다.
                </>
            }
        >
            <LoadingState className="bg-card min-h-52 rounded-lg" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="제목 바꾸기 · 좁은 자리"
                    description={
                        <>
                            모달처럼 좁은 자리는 <code>min-h-0 py-10</code> 으로 높이를 줄입니다.
                        </>
                    }
                >
                    <LoadingState title="검색 결과를 불러오는 중입니다." className="bg-card min-h-0 rounded-lg py-10" />
                    <CodeBlock code={NARROW_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="제목 + 설명"
                    description={
                        <>
                            오래 걸리는 처리를 안내할 때 <code>description</code> 을 줍니다.
                            <br />
                            제목은 굵게, 설명은 보조 색 한 단계 작은 글로 나옵니다.
                        </>
                    }
                >
                    <LoadingState
                        title="대량 조회 처리 중입니다."
                        description="파일을 분석하여 평가 데이터를 조회하고 있습니다."
                        className="bg-card rounded-lg"
                    />
                    <CodeBlock code={DESCRIPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="LoadingState · EmptyState · Skeleton 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="모든 속성이 선택입니다.">
            <PropsTable items={PROPS_ITEMS} caption="LoadingState Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default LoadingStateGuidePage
