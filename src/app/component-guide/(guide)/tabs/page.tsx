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
import {Tabs, TabsList, TabsTrigger, TabsContent} from '@/components/ui/tabs'
import {TabsScrollArea} from '@/components/composite/tabs-scroll-area'

export const metadata: Metadata = {title: 'Tabs'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const MYPAGE_TABS = [
    ['info', '내 정보 확인'],
    ['status', '진행현황 결과조회'],
    ['report', 'K-BIGx 보고서 이력'],
    ['paid', '이용권 관리'],
    ['qna', '1:1 문의'],
    ['alarm', '알림 설정'],
    ['payment', '결제 내역'],
    ['terms', '이용약관'],
] as const

// 기본 예시는 다섯 개, 스크롤 예시는 여덟 개를 모두 쓴다.
const BASIC_TAB_COUNT = 5

const POLICY_SECTIONS = [
    ['collection', '개인정보 수집'],
    ['usage', '개인정보 이용'],
    ['provision', '개인정보 제공'],
] as const

const BASIC_CODE = `import {Tabs, TabsTrigger, TabsContent} from '@/components/ui/tabs'
import {TabsScrollArea} from '@/components/composite/tabs-scroll-area'

<Tabs defaultValue="info">
  <TabsScrollArea aria-label="마이페이지 메뉴">
    <TabsTrigger value="info">내 정보 확인</TabsTrigger>
    <TabsTrigger value="status">진행현황 결과조회</TabsTrigger>
    <TabsTrigger value="report">K-BIGx 보고서 이력</TabsTrigger>
  </TabsScrollArea>
  <TabsContent value="info" className="pt-6">내 정보 확인 내용</TabsContent>
  <TabsContent value="status" className="pt-6">진행현황 결과조회 내용</TabsContent>
  <TabsContent value="report" className="pt-6">K-BIGx 보고서 이력 내용</TabsContent>
</Tabs>`

const TEXT_CODE = `<Tabs defaultValue="full" className="gap-0">
  <TabsScrollArea variant="underline" aria-label="보기 방식">
    <TabsTrigger value="full">개인정보 처리방침</TabsTrigger>
    <TabsTrigger value="easy">알기 쉬운 개인정보 처리방침</TabsTrigger>
  </TabsScrollArea>
  {/* 탭 아래 간격은 패널마다 달라서 Tabs 의 gap 대신 각 TabsContent 가 갖는다 */}
  <TabsContent value="full" className="mt-10">개인정보 처리방침 전문</TabsContent>
  <TabsContent value="easy" className="mt-6">알기 쉬운 개인정보 처리방침</TabsContent>
</Tabs>`

const PILL_CODE = `<Tabs defaultValue="collection" className="gap-10">
  <TabsList variant="pill-outline" aria-label="처리방침 항목">
    <TabsTrigger value="collection">개인정보 수집</TabsTrigger>
    <TabsTrigger value="usage">개인정보 이용</TabsTrigger>
    <TabsTrigger value="provision">개인정보 제공</TabsTrigger>
  </TabsList>
  <TabsContent value="collection">개인정보 수집 내용</TabsContent>
  <TabsContent value="usage">개인정보 이용 내용</TabsContent>
  <TabsContent value="provision">개인정보 제공 내용</TabsContent>
</Tabs>`

// 탭마다 주소가 있을 때 — 기관 K-BIGx 보고서(org/…/k-bigx-report/org-kbigx-report-tabs.tsx)와 같은 방식.
const ROUTE_TABS_CODE = `'use client'
import {usePathname} from 'next/navigation'

const TABS = [
  {value: 'innovation-growth', label: '기업혁신성장', path: '/org/k-bigx-report/innovation-growth-report'},
  {value: 'bulk-data-search', label: '대량정보조회', path: '/org/k-bigx-report/bulk-data-search'},
] as const

const pathname = usePathname()
// 켜진 탭 = 지금 주소(하위 주소도 그 탭)
const activeTab = TABS.find((tab) => pathname.startsWith(tab.path))?.value ?? TABS[0].value

<Tabs
  value={activeTab}
  // 주소만 바꾼다 — 화면을 다시 불러오지 않아 포커스가 탭에 남는다
  onValueChange={(value) => {
    const next = TABS.find((tab) => tab.value === value)
    if (next) window.history.pushState(null, '', next.path)
  }}
  // 화살표는 포커스만 옮기고 Enter · Space 로 고른다 — 포커스만으로 주소가 바뀌지 않게[7.2.1]
  activationMode="manual"
>
  …
</Tabs>`

const SCROLL_CODE = `<Tabs defaultValue="info">
  <TabsScrollArea aria-label="마이페이지 메뉴">
    <TabsTrigger value="info">내 정보 확인</TabsTrigger>
    {/* … 탭이 폭을 넘치면 좌우 화살표가 자동으로 나타난다 */}
    <TabsTrigger value="terms">이용약관</TabsTrigger>
  </TabsScrollArea>
  <TabsContent value="info" className="pt-6">내 정보 확인 내용</TabsContent>
  {/* … */}
</Tabs>`

const VARIANT_COLUMNS = [
    {key: 'variant', header: 'variant', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양', align: 'start', wrap: true},
    {key: 'usage', header: '쓰는 자리', align: 'start', wrap: true},
] as const

const VARIANT_ROWS = [
    {
        key: 'line',
        cells: [
            <code key="v">line</code>,
            '1뎁스. 밑줄 트랙 위에 활성 탭만 굵은 글자와 진한 밑줄로 표시합니다.',
            '화면 상단의 큰 구분. TabsScrollArea 로 감싸 긴 목록과 좁은 화면에 대응합니다.',
        ],
    },
    {
        key: 'underline',
        cells: [
            <code key="v">underline</code>,
            '1뎁스. 바닥 트랙 없이 선택한 탭 글자 아래에만 밑줄(2px)이 붙습니다. 글자는 항상 굵어 탭을 옮겨도 폭이 변하지 않습니다.',
            '이용약관 · 개인정보 처리방침 · 가격정책 · 평가결과 조회. TabsScrollArea 로 감쌉니다.',
        ],
    },
    {
        key: 'text',
        cells: [
            <code key="v">text</code>,
            '1뎁스. underline 과 같은 크기 · 간격이지만 밑줄 없이 글자색만으로 활성 탭을 구분합니다.',
            '서비스 화면에서는 쓰지 않습니다. 값만 고르는 글자 탭은 TextTabs 를 씁니다.',
        ],
    },
    {
        key: 'pill-outline',
        cells: [
            <code key="v">pill-outline</code>,
            '2뎁스. 알약 버튼이 늘어서고 폭을 넘으면 다음 줄로 넘어갑니다. 비선택은 흰 면에 옅은 테두리입니다.',
            '흰 본문 · 카드 목록 · 회색 화면 바탕 위. 자주 묻는 질문 · 알기 쉬운 개인정보 처리방침 · K-BIGx 보고서 구성 항목 · 기관 K-BIGx 보고서(기업혁신성장 · 대량정보조회).',
        ],
    },
    {
        key: 'pill',
        cells: [
            <code key="v">pill</code>,
            'pill-outline 과 같은 알약이지만 비선택이 페이지 배경(회색) 면입니다. 간격은 12로 더 넓습니다.',
            '흰 본문 위. 비선택이 회색 면이라 테두리 없이 구분됩니다. 서비스 화면에서는 쓰지 않습니다.',
        ],
    },
    {
        key: 'default',
        cells: [
            <code key="v">default</code>,
            'shadcn 기본 세그먼트. 회색 면 안에서 활성 탭만 흰 면으로 떠 보입니다.',
            '서비스 화면에서는 쓰지 않습니다. 같은 모양의 회원유형 탭(가격정책)은 SegmentedTabs 를 씁니다.',
        ],
    },
    {
        key: 'plain',
        cells: [
            <code key="v">plain</code>,
            '표면 스타일이 없는 구조만 남깁니다.',
            '탭 모양이 전혀 다른 composite 가 자기 디자인을 얹을 때(FormTabs · 로그인 회원 유형 · SegmentedTabs).',
        ],
    },
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'how', header: '표시', align: 'start', wrap: true},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'active',
        cells: [
            '선택',
            'variant 마다 다릅니다(위 표). 색과 함께 굵기 · 밑줄 · 면으로도 구분됩니다.',
            <span key="prop">
                <code>value</code> · <code>defaultValue</code>
            </span>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '누를 수 없고 화살표 이동에서도 건너뜁니다.',
            <span key="prop">
                <code>TabsTrigger disabled</code>
            </span>,
        ],
    },
    {
        key: 'focus',
        cells: [
            '키보드 포커스',
            <span key="how">
                탭 안쪽 2px <code>outline-ring</code>. 패널(<code>TabsContent</code>)은 바깥 2px.
            </span>,
            '자동',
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
        key: 'tabs',
        cells: [
            '화면 안의 큰 구분 · 그 아래 2뎁스 구분',
            <code key="component">Tabs</code>,
            '탭마다 본문 패널(TabsContent)이 따로 있을 때. 1뎁스는 line · underline, 2뎁스는 pill-outline · pill.',
        ],
    },
    {
        key: 'text-tabs',
        cells: [
            '밑줄 없는 글자 탭으로 영역 하나의 내용을 바꿈',
            <Link key="component" href="/component-guide/text-tabs" className={LINK_CLASS}>
                TextTabs
            </Link>,
            '패널 하나에 값만 바뀔 때.',
        ],
    },
    {
        key: 'segmented-tabs',
        cells: [
            '회색 트랙 안에서 대상별로 나눠 봄',
            <Link key="component" href="/component-guide/segmented-tabs" className={LINK_CLASS}>
                SegmentedTabs
            </Link>,
            '가격정책의 회원유형 탭.',
        ],
    },
    {
        key: 'form-tabs',
        cells: [
            '긴 입력 폼을 섹션으로 나눔',
            <Link key="component" href="/component-guide/form-tabs" className={LINK_CLASS}>
                FormTabs
            </Link>,
            '섹션별 작성 상태를 보여 주고 화면 폭에 따라 모양이 바뀝니다.',
        ],
    },
    {
        key: 'segmented-control',
        cells: [
            '패널 없이 값만 고름(필터 · 폼 값)',
            <Link key="component" href="/component-guide/segmented-control" className={LINK_CLASS}>
                SegmentedControl
            </Link>,
            '역할이 radio 입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        탭 역할과 키보드 조작은 Radix 가 제공하므로 사용처에서 다시 만들지 않습니다[8.2.1].
        <br />
        <code>role=&quot;tab&quot;</code> · <code>tabpanel</code> 연결, <kbd>←</kbd> <kbd>→</kbd> 이동, 선택 탭만 Tab
        순서에 드는 roving tabindex 가 붙습니다.
    </>,
    <>
        <code>TabsList</code> 와 <code>TabsScrollArea</code> 에는 항상 <code>aria-label</code> 로 탭 묶음의 이름을
        넘깁니다.
    </>,
    <>
        본문 패널(<code>TabsContent</code>)도 Tab 순서에 들어가며 포커스 외곽선이 표시됩니다[6.1.2].
    </>,
    <>
        탭을 고르면 주소가 바뀌는 탭은 <code>activationMode=&quot;manual&quot;</code> 로 둡니다.
        <br />
        화살표로 포커스만 옮겨도 주소가 바뀌지 않습니다[7.2.1].
    </>,
    <>
        스크롤 화살표는 더 갈 수 없을 때 <code>disabled</code> 대신 <code>aria-disabled</code> 로 두어 포커스가 사라지지
        않습니다.
        <br />
        스크롤 이동은 <code>prefers-reduced-motion</code> 을 존중합니다[6.3.1].
    </>,
]

// [컴포넌트, 이름, 설명, 기본값, 타입]
const PROPS_ITEMS = [
    ['Tabs', 'defaultValue', '비제어 방식의 처음 선택 탭 값입니다.', 'undefined', 'string'],
    [
        'Tabs',
        'value · onValueChange',
        '선택 탭과 변경 콜백입니다. 밖에서 탭을 바꿔야 할 때만 제어합니다.',
        'undefined',
        'string · (value: string) => void',
    ],
    [
        'Tabs',
        'activationMode',
        'automatic 은 화살표로 포커스가 옮겨지면 바로 고르고, manual 은 Enter · Space 로 고릅니다.',
        "'automatic'",
        "'automatic' | 'manual'",
    ],
    ['Tabs', 'orientation', '탭 이동 방향과 배치 방향입니다.', "'horizontal'", "'horizontal' | 'vertical'"],
    [
        'TabsList',
        'variant',
        '탭 모양입니다(변형 표).',
        "'default'",
        "'default' | 'line' | 'underline' | 'text' | 'pill' | 'pill-outline' | 'plain'",
    ],
    ['TabsList', 'aria-label', '탭 묶음의 이름입니다. 스크린리더가 읽으므로 항상 넘깁니다.', 'undefined', 'string'],
    ['TabsTrigger', 'value', '같은 값의 TabsContent 와 연결되는 고유 값입니다(필수).', '-', 'string'],
    ['TabsTrigger', 'disabled', '탭 하나를 비활성화합니다.', 'undefined', 'boolean'],
    ['TabsContent', 'value', '연결할 TabsTrigger 의 값입니다(필수).', '-', 'string'],
    [
        'TabsContent',
        'forceMount',
        '고르지 않은 패널도 마운트해 둡니다. 감추기는 사용처가 맡습니다.',
        'undefined',
        'true',
    ],
    [
        'TabsScrollArea',
        'variant',
        '감쌀 1뎁스 탭의 모양입니다. TabsList 에 그대로 넘어갑니다. line · underline · text 에 씁니다.',
        "'line'",
        'TabsList variant',
    ],
    [
        'TabsScrollArea',
        'aria-label · className · …TabsList props',
        'TabsList 의 나머지 속성을 그대로 받습니다.',
        'undefined',
        'ComponentPropsWithoutRef<typeof TabsList>',
    ],
] as const

const TabsGuidePage = () => (
    <GuidePageShell
        title="Tabs"
        description="한 화면 안에서 본문 영역을 바꿔 보여 주는 탭입니다."
        related={[
            '/component-guide/text-tabs',
            '/component-guide/segmented-tabs',
            '/component-guide/form-tabs',
            '/component-guide/horizontal-scroll-area',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    1뎁스 탭은 <code>TabsList</code> 대신 <code>TabsScrollArea</code> 로 감쌉니다(기본{' '}
                    <code>variant=&quot;line&quot;</code>).
                    <br />
                    탭이 폭을 넘치면 좌우 화살표와 가장자리 페이드가 자동으로 붙습니다. 스크롤 동작은{' '}
                    <Link href="/component-guide/horizontal-scroll-area" className={LINK_CLASS}>
                        HorizontalScrollArea
                    </Link>{' '}
                    가 맡습니다.
                    <br />
                    탭과 본문 사이 간격은 각 <code>TabsContent</code> 에 줍니다.
                </>
            }
        >
            <Tabs defaultValue={MYPAGE_TABS[0][0]}>
                <TabsScrollArea aria-label="마이페이지 메뉴">
                    {MYPAGE_TABS.slice(0, BASIC_TAB_COUNT).map(([value, label]) => (
                        <TabsTrigger key={value} value={value}>
                            {label}
                        </TabsTrigger>
                    ))}
                </TabsScrollArea>
                {MYPAGE_TABS.slice(0, BASIC_TAB_COUNT).map(([value, label]) => (
                    <TabsContent key={value} value={value} className="typo-body-l-regular text-label-foreground pt-6">
                        {label} 내용
                    </TabsContent>
                ))}
            </Tabs>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>TabsList</code> · <code>TabsScrollArea</code> 의 <code>variant</code> 로 고릅니다.
                    <br />
                    화면의 큰 구분은 1뎁스(line · underline), 그 안에서 한 번 더 나누면 2뎁스(pill-outline · pill)
                    입니다.
                </>
            }
        >
            <Table
                caption="TabsList variant 종류와 쓰는 자리"
                columns={VARIANT_COLUMNS}
                rows={VARIANT_ROWS}
                size="md"
            />
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="밑줄 (underline)"
                    description={
                        <>
                            바닥 트랙 없이 선택한 탭 글자 아래에만 2px 밑줄이 붙습니다.
                            <br />
                            항목 간격 24, 좌우 여백 0이라 첫 항목이 콘텐츠 왼쪽 끝에 맞고 밑줄 폭은 글자 폭과 같습니다.
                        </>
                    }
                >
                    <Tabs defaultValue="full" className="gap-0">
                        <TabsScrollArea variant="underline" aria-label="보기 방식">
                            <TabsTrigger value="full">개인정보 처리방침</TabsTrigger>
                            <TabsTrigger value="easy">알기 쉬운 개인정보 처리방침</TabsTrigger>
                        </TabsScrollArea>
                        <TabsContent value="full" className="typo-body-l-regular text-label-foreground mt-10">
                            개인정보 처리방침 전문
                        </TabsContent>
                        <TabsContent value="easy" className="typo-body-l-regular text-label-foreground mt-6">
                            알기 쉬운 개인정보 처리방침
                        </TabsContent>
                    </Tabs>
                    <CodeBlock code={TEXT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="알약 (pill-outline · pill)"
                    description={
                        <>
                            1뎁스 탭 안에서 한 단계 더 나누는 2뎁스 탭입니다. 항목이 폭을 넘으면 다음 줄로 넘어갑니다.
                            <br />
                            선택 항목은 두 모양 모두 navy 면(<code>bg-tab-pill-active</code>)에 흰 굵은 글자이고, 비선택
                            항목의 면만 다릅니다.
                        </>
                    }
                >
                    <Tabs defaultValue="easy" className="gap-0">
                        <TabsScrollArea variant="underline" aria-label="보기 방식 (알약 예시)">
                            <TabsTrigger value="full">개인정보 처리방침</TabsTrigger>
                            <TabsTrigger value="easy">알기 쉬운 개인정보 처리방침</TabsTrigger>
                        </TabsScrollArea>
                        <TabsContent value="full" className="typo-body-l-regular text-label-foreground mt-10">
                            전문을 그대로 싣는 화면이라 2뎁스 탭이 없습니다.
                        </TabsContent>
                        <TabsContent value="easy" className="mt-6">
                            <Tabs defaultValue="collection" className="gap-10">
                                <TabsList variant="pill-outline" aria-label="알기 쉬운 처리방침 항목">
                                    {POLICY_SECTIONS.map(([section, sectionLabel]) => (
                                        <TabsTrigger key={section} value={section}>
                                            {sectionLabel}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                {POLICY_SECTIONS.map(([section, sectionLabel]) => (
                                    <TabsContent
                                        key={section}
                                        value={section}
                                        className="typo-body-l-regular text-label-foreground"
                                    >
                                        {sectionLabel} 내용
                                    </TabsContent>
                                ))}
                            </Tabs>
                        </TabsContent>
                    </Tabs>
                    <CodeBlock code={PILL_CODE} language="tsx" copyLabel="복사" />
                    <p className="typo-body-l-regular text-label-foreground">
                        같은 탭을 <code>variant=&quot;pill&quot;</code> 로 두면 비선택 항목이 페이지 배경 면이 됩니다.
                    </p>
                    <Tabs defaultValue="collection" className="gap-10">
                        <TabsList variant="pill" aria-label="처리방침 항목 (회색 면)">
                            {POLICY_SECTIONS.map(([section, sectionLabel]) => (
                                <TabsTrigger key={section} value={section}>
                                    {sectionLabel}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        {POLICY_SECTIONS.map(([section, sectionLabel]) => (
                            <TabsContent
                                key={section}
                                value={section}
                                className="typo-body-l-regular text-label-foreground"
                            >
                                {sectionLabel} 내용
                            </TabsContent>
                        ))}
                    </Tabs>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <Table caption="Tabs 탭 상태" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="많은 탭 (좌우 스크롤)"
                    description={
                        <>
                            400px 영역에 탭 여덟 개를 넣은 예시입니다.
                            <br />
                            화살표는 탭을 고르지 않고 목록만 탭 하나만큼 옮깁니다. 더 갈 수 없는 쪽 화살표는 흐려집니다.
                            <br />
                            키보드로 탭을 옮기면 포커스된 탭이 가운데로 옵니다.
                        </>
                    }
                >
                    <div className="bg-surface border-border max-w-100 rounded-md border p-4">
                        <Tabs defaultValue={MYPAGE_TABS[0][0]}>
                            <TabsScrollArea aria-label="마이페이지 메뉴 (스크롤 예시)">
                                {MYPAGE_TABS.map(([value, label]) => (
                                    <TabsTrigger key={value} value={value}>
                                        {label}
                                    </TabsTrigger>
                                ))}
                            </TabsScrollArea>
                            {MYPAGE_TABS.map(([value, label]) => (
                                <TabsContent
                                    key={value}
                                    value={value}
                                    className="typo-body-l-regular text-label-foreground pt-6"
                                >
                                    {label} 내용
                                </TabsContent>
                            ))}
                        </Tabs>
                    </div>
                    <CodeBlock code={SCROLL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="탭마다 주소가 있을 때"
                    description={
                        <>
                            기관 K-BIGx 보고서처럼 탭마다 주소가 있으면 선택 탭을 주소로 정합니다.
                            <br />
                            주소가 바뀌면(직접 진입 · 뒤로 가기 · 헤더 메뉴) 탭이 따라 켜지고, 탭을 누르면 주소가
                            바뀝니다.
                        </>
                    }
                >
                    <CodeBlock code={ROUTE_TABS_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="본문 패널이 있는지, 무엇을 나누는지로 고릅니다.">
            <Table caption="탭 계열 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 Radix Tabs 속성도 그대로 넘길 수 있습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Tabs 조합 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default TabsGuidePage
