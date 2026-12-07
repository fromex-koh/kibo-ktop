// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {TriangleAlert} from 'lucide-react'
import {MainPageLayout} from '@/components/composite/page-layout'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable, {type PropsTableItem} from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import LayoutChoiceTable from '../sub-page-layout/layout-choice-table'
import {Alert, AlertDescription, AlertTitle} from '@/components/ui/alert'

export const metadata: Metadata = {title: 'MainPageLayout'}

const USAGE_CODE = `import {DEFAULT_HEADER_NAVIGATION} from '@/components/composite/header'
import {MainPageLayout} from '@/components/composite/page-layout'

// 섹션마다 바로가기 대상(id + tabIndex={-1})을 둔다.
const SKIP_LINKS = [
  {href: '#hero', label: '본문 바로가기'},
  {href: '#services', label: '서비스 바로가기'},
  {href: '#site-info', label: '사이트 정보 바로가기'},
]

const MainHomeScreen = ({logoHref, userType}) => (
  <MainPageLayout
    skipLinks={SKIP_LINKS}
    logoHref={logoHref}
    navigationByUserType={DEFAULT_HEADER_NAVIGATION}
  >
    <main id="main" tabIndex={-1}>
      {/* 히어로 · 서비스 · 데이터 · 갤러리 · 시작하기 구획 */}
    </main>
    <div id="site-info" tabIndex={-1}>
      <MainHomeFooter userType={userType} />
    </div>
  </MainPageLayout>
)`

const FOOTER_USAGE_CODE = `// 레이아웃은 Footer 를 그리지 않는다 — 본문(<main>) 뒤에 바로가기 대상으로 감싸 직접 둔다.
<div id="site-info" tabIndex={-1}>
  <MainHomeFooter userType={userType} />
</div>`

// 미리보기 테마 — 다크(기본) · 라이트
const PREVIEW_THEMES = ['dark', 'light'] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const PROPS_ITEMS = [
    [
        'MainPageLayout',
        'userType',
        '로그인 후 확정된 사용자 유형입니다. 넘기면 Header 메뉴가 그 유형으로 고정됩니다.',
        'undefined',
        "'corp' | 'org'",
    ],
    [
        'MainPageLayout',
        'showUserTypeToggle',
        'Header 의 기업 · 기관 토글을 보일지 정합니다.',
        'userType === undefined',
        'boolean',
    ],
    [
        'MainPageLayout',
        'user',
        '로그인 사용자 정보입니다. 필드는 SubPageLayout 의 HeaderUser 와 같습니다.',
        'undefined',
        'HeaderUser',
    ],
    [
        'MainPageLayout',
        'navigationByUserType',
        '기업(corp) · 기관(org)별 메뉴입니다.',
        'DEFAULT_HEADER_NAVIGATION',
        'HeaderNavigationByUserType',
    ],
    ['MainPageLayout', 'logoHref', 'Header 로고의 이동 경로입니다.', "'/'", 'string'],
    [
        'MainPageLayout',
        'skipLinks',
        '바로가기 링크 목록입니다. 메인 구획별 링크를 넘깁니다.',
        "[{href: '#main', label: '본문 바로가기'}]",
        'readonly SkipLinkItem[]',
    ],
    ['MainPageLayout', 'children', 'Header 뒤에 그대로 그릴 본문과 Footer 입니다.', '필수', 'ReactNode'],
] satisfies readonly PropsTableItem[]

const PARTS_COLUMNS = [
    {key: 'name', header: '영역', align: 'start', rowHeader: true},
    {key: 'desc', header: '설명', align: 'start', wrap: true},
] as const

const PARTS = [
    {
        name: 'RouteScrollReset',
        desc: '링크로 이동하면 맨 위에서 시작하고, 브라우저 뒤로 · 앞으로 가기는 떠날 때 위치로 돌아갑니다. 해시(#) 이동은 그대로 둡니다.',
    },
    {name: 'SkipNav', desc: 'skipLinks 의 바로가기 링크를 Header 앞에 둡니다.'},
    {
        name: 'Header',
        desc: '본문 위에 겹쳐 고정되는(fixed · overlay) Header 입니다. 테마 버튼이 함께 보입니다. 안쪽 폭은 layout="fluid" 로, 데스크톱에서 최대 1200px(2xl 이상 1600px) 컨테이너에 왼쪽 로고 · 가운데 메뉴 · 오른쪽 유틸을 둡니다. 태블릿 · 모바일은 서비스 화면과 같습니다.',
    },
    {name: 'children', desc: 'main 으로 감싸지 않고 그대로 그립니다.'},
    {name: 'Footer', desc: '그리지 않습니다. 본문 뒤에 직접 넣습니다.'},
] as const

const A11Y_ITEMS = [
    <>
        본문은 <code>main id=&quot;main&quot; tabIndex=&#123;-1&#125;</code> 로 작성합니다[6.4.1].
    </>,
    <>
        <code>skipLinks</code> 로 넘긴 각 <code>href</code> 대상(예: 사이트 정보)에 <code>id</code> 와{' '}
        <code>tabIndex=&#123;-1&#125;</code> 을 줍니다[6.4.1].
    </>,
    <>
        페이지에 <code>metadata.title</code> 과 <code>h1</code> 을 하나 둡니다[6.4.2].
    </>,
]

const MainPageLayoutGuidePage = () => (
    <GuidePageShell
        title="MainPageLayout"
        description="메인 랜딩페이지(메인 홈)의 overlay Header 와 바로가기 링크를 그리는 전용 레이아웃입니다."
        related={[
            '/component-guide/sub-page-layout',
            '/component-guide/main-home',
            '/component-guide/header',
            '/component-guide/skip-nav',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    메인 홈 화면을 한 번 감싸고 메뉴와 바로가기 링크를 넘깁니다.
                    <br />
                    Footer 는 레이아웃이 그리지 않으므로 본문 뒤에 직접 넣습니다.
                    <br />
                    실제 화면은 <code>components/custom/main-home-screen.tsx</code>(기업 홈 · 기관 홈 공용)이고, 구획 ·
                    동작 부품은{' '}
                    <Link href="/component-guide/main-home" className={LINK_CLASS}>
                        MainHome
                    </Link>{' '}
                    가이드에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="미리보기"
                    description={
                        <>
                            실제 화면에서는 Header 가 본문 위에 겹쳐 고정됩니다.
                            <br />
                            미리보기에서만 Header 를 문서 흐름에 둡니다.
                        </>
                    }
                >
                    <Alert color="warning">
                        <TriangleAlert aria-hidden="true" />
                        <AlertTitle>아래 테마 래퍼는 가이드 화면 확인용입니다.</AlertTitle>
                        <AlertDescription>
                            미리보기마다 <code className="font-mono">.dark</code> ·{' '}
                            <code className="font-mono">.light</code> 클래스를 고정했습니다.
                            <br />
                            실제 화면에는 이 래퍼를 넣지 않습니다. 메인 홈도 사용자가 고른 테마(기본 다크)를 따릅니다.
                        </AlertDescription>
                    </Alert>
                    {PREVIEW_THEMES.map((theme) => (
                        <div key={theme} className={theme}>
                            <div className="border-border bg-menu-overlay overflow-hidden rounded-lg border [&>header]:!static [&>header]:!inset-auto [&>header]:!z-auto">
                                <MainPageLayout
                                    skipLinks={[
                                        {
                                            href: `#main-page-layout-preview-${theme}`,
                                            label: '본문 바로가기',
                                        },
                                    ]}
                                >
                                    <section
                                        id={`main-page-layout-preview-${theme}`}
                                        tabIndex={-1}
                                        className="text-menu-overlay-foreground flex min-h-80 items-center justify-center px-6 py-16"
                                    >
                                        <p className="typo-title-l-bold">메인페이지 콘텐츠 영역</p>
                                    </section>
                                </MainPageLayout>
                            </div>
                        </div>
                    ))}
                </GuideSubBlock>
                <GuideSubBlock title="레이아웃">
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="MainPageLayout 사용 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock title="Footer 배치">
                    <CodeBlock code={FOOTER_USAGE_CODE} language="tsx" copyLabel="메인페이지 Footer 배치 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="레이아웃이 그리는 영역"
                    description={
                        <>
                            Header 면은 서비스 화면과 같은 메뉴 면(<code>menu-overlay</code>)입니다.
                            <br />
                            SubPageLayout 과 다른 점은 Header 가 본문 위에 겹치고(<code>overlay</code>), 안쪽 폭이{' '}
                            <code>layout=&quot;fluid&quot;</code> 이며, Footer 가 없다는 것입니다.
                        </>
                    }
                >
                    <Table
                        caption="MainPageLayout 구성 요소 목록"
                        columns={PARTS_COLUMNS}
                        rows={PARTS.map((row) => ({
                            key: row.name,
                            cells: [<code key="name">{row.name}</code>, row.desc],
                        }))}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description="메인 랜딩페이지에서만 씁니다. 일반 서비스 화면은 SubPageLayout 을 씁니다."
        >
            <LayoutChoiceTable />
        </GuideSection>

        <GuideSection
            name="접근성"
            description="바로가기 링크는 레이아웃이 Header 앞에 둡니다. 도착 대상은 사용처가 만듭니다."
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="MainPageLayout Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default MainPageLayoutGuidePage
