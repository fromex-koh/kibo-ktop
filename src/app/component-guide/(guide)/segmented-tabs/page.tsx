// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {SegmentedTabsList, SegmentedTabsTrigger} from '@/components/composite/segmented-tabs'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Tabs, TabsContent} from '@/components/ui/tabs'

export const metadata: Metadata = {title: 'SegmentedTabs'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {SegmentedTabsList, SegmentedTabsTrigger} from '@/components/composite/segmented-tabs'
import {Tabs, TabsContent} from '@/components/ui/tabs'

<Tabs defaultValue="corp" className="gap-10">
  <SegmentedTabsList aria-label="회원유형" className="self-center">
    <SegmentedTabsTrigger value="corp">기업회원</SegmentedTabsTrigger>
    <SegmentedTabsTrigger value="org">기관회원</SegmentedTabsTrigger>
  </SegmentedTabsList>
  <TabsContent value="corp">…</TabsContent>
  <TabsContent value="org">…</TabsContent>
</Tabs>`

const SPEC_ITEMS = [
    <>
        트랙: <code>bg-segmented-track</code> · 반경 8(<code>rounded-sm</code>) · 안쪽 여백 4 · 칸 사이 4.
        <br />
        내용 폭만큼만 차지합니다(<code>w-fit max-w-full</code>). 가운데 놓으려면 목록에 <code>self-center</code> 를
        줍니다.
    </>,
    <>
        칸: 높이 40(<code>h-control-h-sm</code>) · 최소 폭 120(<code>min-w-30</code>) · 반경 8 · 좌우 여백 16.
        <br />
        글자는 <code>typo-body-xl-medium</code> 로 칸 가운데에 놓입니다.
    </>,
]

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'surface', header: '면', align: 'start'},
    {key: 'text', header: '글자', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'idle',
        cells: [
            '고르지 않음',
            '없음(트랙 색)',
            <span key="text">
                <code>text-foreground-subtle</code> · Medium. 마우스를 올리면 <code>text-foreground</code>
            </span>,
        ],
    },
    {
        key: 'active',
        cells: [
            '고름',
            <code key="surface">bg-segmented-active</code>,
            <span key="text">
                <code>text-primary-strong</code> · Bold
            </span>,
        ],
    },
    {
        key: 'focus',
        cells: [
            '키보드 포커스',
            '-',
            <span key="text">
                칸 둘레 2px <code>outline-ring</code>
            </span>,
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
        key: 'segmented-tabs',
        cells: [
            '고른 칸에 따라 아래 패널이 바뀜',
            <code key="component">SegmentedTabs</code>,
            '같은 내용을 대상별로 나눠 볼 때. 역할은 tab 입니다.',
        ],
    },
    {
        key: 'segmented-control',
        cells: [
            '패널 없이 값만 고름(필터 · 폼 값)',
            <Link key="component" href="/component-guide/segmented-control" className={LINK_CLASS}>
                SegmentedControl
            </Link>,
            '모양은 비슷해도 역할이 radio 입니다.',
        ],
    },
    {
        key: 'tabs',
        cells: [
            '페이지의 1뎁스 구분',
            <Link key="component" href="/component-guide/tabs" className={LINK_CLASS}>
                Tabs
            </Link>,
            <span key="note">
                <code>variant=&quot;underline&quot;</code> · <code>line</code> 을 씁니다.
            </span>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        Radix Tabs 가 <code>role</code>(tablist · tab · tabpanel) · <code>aria-selected</code> · 방향키 이동을
        맡습니다[8.2.1].
    </>,
    <>
        목록에 <code>aria-label</code> 로 탭 묶음의 이름을 넘깁니다. 보이는 제목이 있으면 <code>aria-labelledby</code>{' '}
        로 잇습니다.
    </>,
    <>고른 칸은 면 색과 굵기를 함께 바꿔 색만으로 구분하지 않습니다[5.3.1].</>,
    <>키보드 포커스는 칸 둘레의 외곽선으로 보입니다[6.1.2].</>,
]

const PROPS_ITEMS = [
    ['SegmentedTabsList', 'aria-label', '탭 묶음의 이름입니다. 스크린리더가 읽습니다.', 'undefined', 'string'],
    [
        'SegmentedTabsList',
        'className · …TabsList props',
        '목록에 그대로 넘어갑니다. variant 는 받지 않습니다(plain 고정).',
        'undefined',
        "Omit<ComponentProps<typeof TabsList>, 'variant'>",
    ],
    ['SegmentedTabsTrigger', 'value', '연결할 TabsContent 의 value 입니다(필수).', '-', 'string'],
    ['SegmentedTabsTrigger', 'disabled', '칸을 비활성화합니다.', 'undefined', 'boolean'],
    [
        'SegmentedTabsTrigger',
        'className · …TabsTrigger props',
        '칸에 그대로 넘어갑니다.',
        'undefined',
        'ComponentProps<typeof TabsTrigger>',
    ],
] as const

const DemoPanel = ({children}: {children: string}) => (
    <p className="typo-body-l-regular text-label-foreground bg-background rounded-sm p-4 text-center">{children}</p>
)

const SegmentedTabsGuidePage = () => (
    <GuidePageShell
        title="SegmentedTabs"
        description="회색 트랙 안에서 칸 하나를 고르면 아래 내용이 바뀌는 탭입니다."
        related={['/component-guide/tabs', '/component-guide/segmented-control']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>ui/tabs</code> 의 <code>Tabs</code> · <code>TabsContent</code> 를 그대로 쓰고 목록과 칸만
                    바꿉니다.
                    <br />
                    실제 화면:{' '}
                    <Link href="/corp/pricing" className={LINK_CLASS}>
                        가격정책
                    </Link>
                    의 회원유형 탭.
                </>
            }
        >
            <Tabs defaultValue="corp" className="gap-6">
                <SegmentedTabsList aria-label="회원유형 예시" className="self-center">
                    <SegmentedTabsTrigger value="corp">기업회원</SegmentedTabsTrigger>
                    <SegmentedTabsTrigger value="org">기관회원</SegmentedTabsTrigger>
                </SegmentedTabsList>
                <TabsContent value="corp">
                    <DemoPanel>기업회원 내용</DemoPanel>
                </TabsContent>
                <TabsContent value="org">
                    <DemoPanel>기관회원 내용</DemoPanel>
                </TabsContent>
            </Tabs>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList items={SPEC_ITEMS} />
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="SegmentedTabs 칸 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="아래 패널이 바뀌는지, 값만 고르는지로 나눕니다.">
            <Table
                caption="SegmentedTabs · SegmentedControl · Tabs 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 Radix Tabs List · Trigger 속성도 그대로 넘길 수 있습니다.">
            <PropsTable items={PROPS_ITEMS} caption="SegmentedTabs Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SegmentedTabsGuidePage
