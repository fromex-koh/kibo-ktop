// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import type {LucideIcon} from 'lucide-react'
import {BriefcaseBusiness, CreditCard, FileSearch, MessageCircleMore, NotepadText, User} from 'lucide-react'
import Link from 'next/link'
import {UserTypeBadge} from '@/components/composite/header'
import {
    StickySidebar,
    StickySidebarNav,
    StickySidebarNavItem,
    StickySidebarProfile,
    type StickySidebarHeadingLevel,
} from '@/components/composite/sticky-sidebar'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {cn} from '@/lib/utils'

export const metadata: Metadata = {title: 'StickySidebar'}

const USAGE_CODE = `import {User, BriefcaseBusiness, FileSearch} from 'lucide-react'
import {UserTypeBadge} from '@/components/composite/header'
import {
  StickySidebar,
  StickySidebarProfile,
  StickySidebarNav,
  StickySidebarNavItem,
} from '@/components/composite/sticky-sidebar'

<StickySidebar className="w-86">
  <StickySidebarProfile
    name="(주)케이탑테크놀로지"
    badge={<UserTypeBadge userType="corp" />}
  />
  <StickySidebarNav aria-label="마이페이지 메뉴">
    <StickySidebarNavItem icon={User} href="/corp/mypage/profile" active>
      내 정보
    </StickySidebarNavItem>
    <StickySidebarNavItem icon={BriefcaseBusiness} href="/corp/mypage/representative-history">
      대표자 이력
    </StickySidebarNavItem>
    <StickySidebarNavItem icon={FileSearch} href="/corp/mypage/evaluation-results">
      평가결과 조회
    </StickySidebarNavItem>
  </StickySidebarNav>
</StickySidebar>`

const LAYOUT_CODE = `import {StickySidebar} from '@/components/composite/sticky-sidebar'

{/* 사이드바 344 + 간격 64 + 본문 792 = 1200. 두 열은 xl 부터 */}
<div className="flex flex-col gap-10 xl:flex-row xl:gap-16">
  <StickySidebar className="top-[calc(var(--spacing-site-header)+--spacing(6))] w-86 self-start max-xl:static">
    {/* Profile + Nav */}
  </StickySidebar>
  <div className="flex min-w-0 flex-1 flex-col gap-10">{/* 본문 */}</div>
</div>`

const OPTIONAL_CODE = `import {StickySidebarContact, StickySidebarDivider} from '@/components/composite/sticky-sidebar'

{/* 선택 — StickySidebarNav 아래에 둔다(지금 쓰는 화면 없음). */}
<StickySidebarDivider />
<StickySidebarContact
  phone="1577-0000"
  hours="상담시간 평일 9시~18시"
/>`

const MENU_ITEMS: readonly {icon: LucideIcon; label: string; active?: boolean}[] = [
    {icon: User, label: '내 정보', active: true},
    {icon: BriefcaseBusiness, label: '대표자 이력'},
    {icon: FileSearch, label: '평가결과 조회'},
    {icon: NotepadText, label: 'K-BIGx 보고서 이력'},
    {icon: CreditCard, label: '이용권 관리'},
    {icon: MessageCircleMore, label: '1:1 문의'},
]

// headingLevel — 데모가 놓이는 자리의 앞 제목보다 한 단계 낮춘다(섹션 h2 바로 아래면 3, 소제목 h3 아래면 4).
const DemoSidebar = ({
    name,
    navLabel,
    headingLevel,
    className,
}: {
    name: string
    navLabel: string
    headingLevel: StickySidebarHeadingLevel
    className?: string
}) => (
    <StickySidebar className={cn('w-86 max-w-full', className)}>
        <StickySidebarProfile name={name} headingLevel={headingLevel} badge={<UserTypeBadge userType="corp" />} />
        <StickySidebarNav aria-label={navLabel}>
            {MENU_ITEMS.map(({icon, label, active}) => (
                <StickySidebarNavItem key={label} icon={icon} href="#" active={active}>
                    {label}
                </StickySidebarNavItem>
            ))}
        </StickySidebarNav>
    </StickySidebar>
)

// 스크롤 확인용 본문 — 사이드바보다 길어야 고정이 보인다.
const STICKY_FILLER = [
    '본문 예시입니다. 스크롤하면 왼쪽 사이드바가 위에 붙어 따라옵니다.',
    '본문이 사이드바보다 길어야 고정이 보입니다.',
    '긴 기업명은 말줄임 없이 여러 줄로 표시됩니다.',
    '본문 예시입니다.',
    '본문 예시입니다. 끝까지 스크롤해 고정 위치를 확인합니다.',
    '본문 끝입니다.',
] as const

const COMPOSITION_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const COMPOSITION = [
    {name: 'StickySidebar', desc: '카드 + sticky 컨테이너(aside)입니다. 기본 w-full · top-6(24).'},
    {name: 'StickySidebarProfile', desc: '배지(위) + 이름(헤딩, 아래)입니다. 배지는 UserTypeBadge 를 넣습니다.'},
    {name: 'StickySidebarNav', desc: '메뉴 nav 입니다. aria-label 이 필요합니다.'},
    {
        name: 'StickySidebarNavItem',
        desc: '아이콘 + 라벨 메뉴 링크입니다. 높이 56 이상(라벨이 길면 줄바꿈), 항목 사이 8.',
    },
    {name: 'StickySidebarDivider', desc: '(선택) 구분선입니다.'},
    {name: 'StickySidebarContact', desc: '(선택) 고객센터 전화(tel 링크) · 상담시간입니다.'},
] as const

const PROPS_ITEMS = [
    [
        'StickySidebar',
        'className · aside 속성',
        '너비 · sticky 위치 · 반응형 동작을 페이지에 맞게 조정합니다. 기본은 w-full · top-6(24) 입니다.',
        'undefined',
        "ComponentPropsWithoutRef<'aside'>",
    ],
    ['StickySidebarProfile', 'name', '기업 또는 사용자 이름입니다(필수).', '-', 'ReactNode'],
    [
        'StickySidebarProfile',
        'headingLevel',
        '이름의 헤딩 단계입니다. 화면의 앞 제목보다 한 단계 낮게 줍니다.',
        '2',
        '2 | 3 | 4',
    ],
    [
        'StickySidebarProfile',
        'badge',
        '이름 위에 둘 회원 배지입니다. 마이페이지는 헤더와 같은 UserTypeBadge 를 넣습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'StickySidebarProfile',
        'className · div 속성',
        'div 에 그대로 전달합니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
    [
        'StickySidebarNav',
        'aria-label · nav 속성',
        '메뉴의 이름(aria-label 필수)과 nav 속성입니다.',
        'undefined',
        "ComponentPropsWithoutRef<'nav'>",
    ],
    ['StickySidebarNavItem', 'icon', '항목 앞 아이콘입니다(필수). 20px 로 그립니다.', '-', 'LucideIcon'],
    ['StickySidebarNavItem', 'href', '이동 경로입니다(필수).', '-', 'string'],
    [
        'StickySidebarNavItem',
        'active',
        '현재 페이지 항목입니다. 강조 표시하고 aria-current="page" 를 줍니다.',
        'false',
        'boolean',
    ],
    ['StickySidebarNavItem', 'children', '메뉴 라벨입니다(필수).', '-', 'ReactNode'],
    [
        'StickySidebarNavItem',
        'className · Link 속성',
        'next/link 의 Link 에 그대로 전달합니다(href 제외).',
        'undefined',
        "Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>",
    ],
    [
        'StickySidebarDivider',
        'className · Separator 속성',
        'Separator 에 그대로 전달합니다.',
        'undefined',
        'ComponentPropsWithoutRef<typeof Separator>',
    ],
    ['StickySidebarContact', 'label', '고객센터 영역의 라벨입니다.', "'고객센터'", 'ReactNode'],
    ['StickySidebarContact', 'phone', '전화번호입니다(필수). tel 링크로 그립니다.', '-', 'string'],
    ['StickySidebarContact', 'hours', '상담시간 같은 보조 안내입니다.', 'undefined', 'ReactNode'],
    [
        'StickySidebarContact',
        'className · div 속성',
        'div 에 그대로 전달합니다.',
        'undefined',
        "ComponentPropsWithoutRef<'div'>",
    ],
] as const

const BASIC_ITEMS = [
    <>
        <code>StickySidebar</code> 안에 Profile → Nav 순서로 넣습니다.
    </>,
    <>
        <code>active</code> 는 현재 화면 항목 하나에만 줍니다.
    </>,
    <>
        배지는 헤더와 같은 <code>UserTypeBadge</code> 를 넣습니다.
    </>,
]

const LAYOUT_ITEMS = [
    <>
        너비: <code>w-86</code>(344). 컴포넌트 기본은 <code>w-full</code> 입니다.
    </>,
    <>
        위치: 헤더 아래 24 — <code>top-[calc(var(--spacing-site-header)+--spacing(6))]</code>.
        <br />
        헤더 높이를 숫자로 적지 않습니다.
    </>,
    <>
        <code>self-start</code> 를 빼면 카드가 본문 높이만큼 늘어나 고정되지 않습니다.
    </>,
    <>
        2단은 <code>xl</code>(1280) 이상, 간격 64 입니다. xl 미만 1단에서는 <code>max-xl:static</code> 으로 고정을
        풉니다.
    </>,
    <>
        고정이 안 되면 조상에 <code>overflow</code> 가 있거나 본문이 사이드바보다 짧은 경우입니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        <code>StickySidebarNav</code> 에 <code>aria-label</code> 을 줍니다. 한 페이지에 메뉴가 둘 이상이면 이름을 다르게
        합니다[6.4.2].
    </>,
    <>
        <code>active</code> 항목에 <code>aria-current=&quot;page&quot;</code> 가 붙습니다.
        <br />
        강조 면 + chevron 으로 표시돼 색에만 의존하지 않습니다[5.3.1].
    </>,
    <>
        이름은 헤딩입니다. <code>headingLevel</code>(기본 2)을 앞 제목보다 한 단계 아래로 줍니다[6.4.2].
    </>,
    '아이콘은 장식이라 aria-hidden 으로 숨기고, 키보드 포커스는 링으로 표시합니다[6.1.2].',
    'DOM 에서 사이드바를 본문 앞에 둡니다. 1단에서도 메뉴가 먼저 읽힙니다[7.3.1].',
]

const StickySidebarGuidePage = () => (
    <GuidePageShell
        title="StickySidebar"
        description="본문이 긴 화면에서 프로필과 메뉴를 왼쪽에 고정하는 사이드바 조각입니다. 마이페이지는 이 조각을 묶은 MypageSidebar 를 씁니다."
        related={['/component-guide/mypage-shell', '/component-guide/header', '/component-guide/badge']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    마이페이지 화면은 이 조각 대신{' '}
                    <Link
                        href="/component-guide/mypage-shell"
                        className="text-primary-strong underline underline-offset-4"
                    >
                        MypageSidebar
                    </Link>
                    를 씁니다.
                    <br />
                    모든 조각은 <code>@/components/composite/sticky-sidebar</code> 에서 가져옵니다.
                </>
            }
        >
            <GuideBulletList items={BASIC_ITEMS} />
            <div className="border-border overflow-x-auto rounded-md border p-6">
                <DemoSidebar
                    name="(주)케이탑테크놀로지"
                    navLabel="마이페이지 메뉴"
                    headingLevel={3}
                    className="static"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table
                caption="스티키 사이드바 구성 요소 목록"
                columns={COMPOSITION_COLUMNS}
                rows={COMPOSITION.map((row) => ({
                    key: row.name,
                    cells: [<code key="name">{row.name}</code>, row.desc],
                }))}
                size="md"
            />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="페이지 배치"
                    description="너비 · 고정 위치는 className 으로 줍니다(MypageSidebar 에는 이미 들어 있습니다)."
                >
                    <GuideBulletList items={LAYOUT_ITEMS} />
                    <CodeBlock code={LAYOUT_CODE} language="tsx" copyLabel="복사" />
                    <p className="typo-body-l-regular text-label-foreground">
                        xl 이상에서 아래 상자 안을 스크롤하면 사이드바가 붙어 따라옵니다.
                        <br />
                        미리보기는 상자가 스크롤 영역이라 <code>top-0</code> 으로 붙였습니다.
                    </p>
                    <div className="border-border max-h-120 overflow-y-auto rounded-md border p-6">
                        <div className="flex flex-col gap-10 xl:flex-row xl:gap-16">
                            <DemoSidebar
                                name="(주)케이탑테크놀로지벤처투자기술평가연구소"
                                navLabel="마이페이지 메뉴 (스티키 예시)"
                                headingLevel={4}
                                className="max-xl:static xl:top-0 xl:self-start"
                            />
                            <div className="flex min-w-0 flex-1 flex-col gap-4">
                                {STICKY_FILLER.map((text, index) => (
                                    <div key={text} className="border-border flex flex-col gap-2 rounded-md border p-6">
                                        <h4 className="typo-title-m-bold text-foreground">본문 섹션 {index + 1}</h4>
                                        <p className="typo-body-l-regular text-label-foreground">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="고객센터 (선택)"
                    description="StickySidebarNav 아래에 Divider · Contact 를 더합니다. 지금 쓰는 화면은 없습니다."
                >
                    <CodeBlock code={OPTIONAL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="StickySidebar 컴포넌트 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default StickySidebarGuidePage
