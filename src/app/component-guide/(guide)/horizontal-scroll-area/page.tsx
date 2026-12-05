// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {HorizontalScrollArea} from '@/components/composite/horizontal-scroll-area'
import {SegmentedControl, SegmentedControlItem} from '@/components/composite/segmented-control'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'HorizontalScrollArea'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const DEMO_FILTERS = [
    {value: 'all', label: '전체'},
    {value: 'using', label: '사용중'},
    {value: 'waiting', label: '대기중'},
    {value: 'expired', label: '만료'},
    {value: 'refunded', label: '환불'},
] as const

const USAGE_CODE = `import {HorizontalScrollArea} from '@/components/composite/horizontal-scroll-area'

{/* 안의 목록은 자기 내용 폭을 가져야 한다(w-max) — 부모 폭에 맞춰 줄면 넘치지 않아 스크롤이 생기지 않는다. */}
<HorizontalScrollArea itemSelector='[data-slot="segmented-control-item"]' scrollLabel="이용권 상태 필터">
  <SegmentedControl type="radio" variant="solid" size="md" defaultValue="all" aria-label="이용권 상태 필터" className="w-max">
    <SegmentedControlItem value="all">전체</SegmentedControlItem>
    …
  </SegmentedControl>
</HorizontalScrollArea>`

const PROPS_ITEMS = [
    [
        'HorizontalScrollArea',
        'children',
        '한 줄로 늘어선 목록입니다. 자기 내용 폭(w-max)을 가져야 합니다.',
        '필수',
        'ReactNode',
    ],
    [
        'HorizontalScrollArea',
        'itemSelector',
        '항목 하나를 찾는 선택자입니다. 화살표가 넘기는 폭과 키보드 가운데 맞춤의 기준입니다.',
        '필수',
        'string',
    ],
    [
        'HorizontalScrollArea',
        'scrollLabel',
        '화살표 버튼 이름 앞에 붙는 목록 이름입니다. 예: "{scrollLabel} 왼쪽으로 스크롤".',
        '필수',
        'string',
    ],
    ['HorizontalScrollArea', 'className', '바깥 줄(화살표 + 스크롤 영역)에 더할 클래스입니다.', 'undefined', 'string'],
] as const

const BEHAVIOR_ITEMS = [
    <>넘칠 때만 좌우 화살표가 생깁니다. 넘치지 않으면 목록만 그립니다.</>,
    <>
        화살표는 항목 하나의 폭만큼 넘깁니다(항목을 못 찾으면 영역 폭만큼).
        <br />
        손가락 · 트랙패드 스와이프도 그대로 됩니다.
    </>,
    <>
        넘친 쪽 가장자리는 mask 로 흐려집니다. 배경색과 무관하게 경계가 자연스럽습니다.
        <br />
        네이티브 스크롤바는 <code>scrollbar-hidden</code> 으로 숨깁니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'tabs',
        cells: [
            '탭 목록(TabsList)이 넘침',
            <Link key="component" href="/component-guide/tabs" className={LINK_CLASS}>
                TabsScrollArea
            </Link>,
            '이 컴포넌트 위에 만든 탭 전용 래퍼입니다. 탭은 TabsScrollArea 를 씁니다.',
        ],
    },
    {
        key: 'segmented',
        cells: [
            '칸이 많은 세그먼트 필터가 모바일에서 넘침',
            <code key="component">HorizontalScrollArea</code>,
            'SegmentedControl 에 w-max 를 주고 직접 감쌉니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        화살표 버튼 이름은 <code>scrollLabel</code> 로 만듭니다. 예: &quot;이용권 상태 필터 왼쪽으로 스크롤&quot;
        [5.1.1].
    </>,
    <>
        더 갈 수 없는 쪽 화살표는 <code>disabled</code> 대신 <code>aria-disabled</code> 로 흐리게 둡니다.
        <br />
        포커스가 사라지지 않습니다[6.1.2].
    </>,
    <>
        키보드(방향키 · <kbd>Home</kbd> · <kbd>End</kbd>)로 항목을 옮기면 그 항목이 영역 가운데로 옵니다[6.1.1].
    </>,
    <>스크롤 애니메이션은 prefers-reduced-motion 을 따릅니다[6.3.1].</>,
]

const HorizontalScrollAreaGuidePage = () => (
    <GuidePageShell
        title="HorizontalScrollArea"
        description="한 줄 목록이 폭을 넘칠 때 페이지가 아니라 이 영역만 가로로 스크롤되게 하는 래퍼입니다."
        related={['/component-guide/tabs', '/component-guide/segmented-control']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    안의 목록에 <code>w-max</code> 를 줍니다. 부모 폭에 맞춰 줄면 넘치지 않아 스크롤이 생기지 않습니다.
                    <br />
                    아래 예시는 폭을 좁힌 상자라 화살표가 보입니다. 실제 화면은{' '}
                    <Link href="/corp/mypage/paid-services/payment-history" className={LINK_CLASS}>
                        마이페이지 &gt; 이용권 관리
                    </Link>{' '}
                    의 상태 필터(모바일)입니다.
                </>
            }
        >
            <div className="bg-muted rounded-md p-6">
                <div className="max-w-xs">
                    <HorizontalScrollArea
                        itemSelector='[data-slot="segmented-control-item"]'
                        scrollLabel="가로 스크롤 예시 필터"
                    >
                        <SegmentedControl
                            type="radio"
                            variant="solid"
                            size="md"
                            defaultValue="all"
                            aria-label="가로 스크롤 예시 필터"
                            className="w-max"
                        >
                            {DEMO_FILTERS.map((item) => (
                                <SegmentedControlItem key={item.value} value={item.value}>
                                    {item.label}
                                </SegmentedControlItem>
                            ))}
                        </SegmentedControl>
                    </HorizontalScrollArea>
                </div>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={BEHAVIOR_ITEMS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table caption="HorizontalScrollArea 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="HorizontalScrollArea Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default HorizontalScrollAreaGuidePage
