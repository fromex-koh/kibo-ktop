// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {SubPageLayout} from '@/components/composite/page-layout'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import LayoutChoiceTable from './layout-choice-table'

export const metadata: Metadata = {title: 'SubPageLayout'}

const USAGE_CODE = `import type {ReactNode} from 'react'
import {DEFAULT_HEADER_NAVIGATION} from '@/components/composite/header'
import {SubPageLayout} from '@/components/composite/page-layout'

// app/(user-type)/{corp|org}/(service)/(logged-in|logged-out)/layout.tsx
const ServiceLayout = async ({children}: {children: ReactNode}) => {
  // 실제 인증 함수로 로그인 사용자 정보를 조회한다.
  const user = await getCurrentUser()
  const userType = user?.userType
  const headerUser = user
    ? {name: user.name, loginId: user.loginId, sessionRemaining: user.sessionRemaining}
    : undefined

  return (
    <SubPageLayout
      userType={userType}
      showUserTypeToggle={userType === undefined}
      user={headerUser}
      navigationByUserType={DEFAULT_HEADER_NAVIGATION}
    >
      {children}
    </SubPageLayout>
  )
}`

const PAGE_USAGE_CODE = `import {PageTitleBar} from '@/components/composite/page-title-bar'

export const metadata = {title: '이용약관'}

const TermsPage = () => (
  <main id="main" tabIndex={-1} className="bg-page flex-1">
    <div className="content-layout">
      <PageTitleBar title="이용약관" />
      {/* 화면별 콘텐츠 */}
    </div>
  </main>
)`

const PROPS_ITEMS = [
    [
        'SubPageLayout',
        'userType',
        '로그인 후 확정된 사용자 유형입니다. 넘기면 Header 메뉴와 Footer 링크가 그 유형으로 고정됩니다.',
        'undefined',
        "'corp' | 'org'",
    ],
    [
        'SubPageLayout',
        'showUserTypeToggle',
        'Header 의 기업 · 기관 토글을 보일지 정합니다.',
        'userType === undefined',
        'boolean',
    ],
    [
        'SubPageLayout',
        'user',
        '로그인 사용자 정보입니다. 넘기면 Header 에 이름 · 유형 배지 · 남은 시간이 보입니다.',
        'undefined',
        'HeaderUser',
    ],
    [
        'SubPageLayout',
        'navigationByUserType',
        '기업(corp) · 기관(org)별 메뉴입니다.',
        'DEFAULT_HEADER_NAVIGATION',
        'HeaderNavigationByUserType',
    ],
    ['SubPageLayout', 'logoHref', 'Header 로고의 이동 경로입니다.', "'/'", 'string'],
    [
        'SubPageLayout',
        'skipLinks',
        '바로가기 링크 목록입니다.',
        "[{href: '#main', label: '본문 바로가기'}]",
        'readonly SkipLinkItem[]',
    ],
    [
        'SubPageLayout',
        'footerUserType',
        'Footer 에만 적용할 유형입니다. 퍼블리싱 인덱스 확인용이라 서비스 화면에서는 쓰지 않습니다.',
        'userType',
        "'corp' | 'org'",
    ],
    ['SubPageLayout', 'children', 'Header 와 Footer 사이의 페이지 본문입니다.', '필수', 'ReactNode'],
    ['HeaderUser', 'name', '사용자명입니다. 하위계정이면 담당자명을 넣습니다.', '필수', 'string'],
    ['HeaderUser', 'loginId', '계정 메뉴의 이름 아래에 보이는 아이디입니다.', 'undefined', 'string'],
    ['HeaderUser', 'sessionRemaining', '로그인 남은 시간 문구입니다.', '필수', 'string'],
    [
        'HeaderUser',
        'mypageHref',
        '이름을 눌렀을 때 갈 경로입니다. 없으면 유형별 마이페이지입니다.',
        'undefined',
        'string',
    ],
    ['HeaderUser', 'isSubAccount', '기관 하위계정이면 true 입니다. 배지가 하위 기관으로 바뀝니다.', 'false', 'boolean'],
] as const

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
    {name: 'Header', desc: '위쪽에 붙는(sticky) Header 입니다. 테마 버튼이 함께 보입니다.'},
    {name: 'children', desc: '페이지 본문입니다. main 에 flex-1 을 주면 Footer 가 화면 아래에 붙습니다.'},
    {name: 'Footer', desc: '공통 Footer 입니다. footerUserType ?? userType 으로 유틸 링크 경로가 정해집니다.'},
] as const

const A11Y_ITEMS = [
    <>본문 바로가기 링크를 Header 앞에 둡니다. 키보드 포커스가 갔을 때만 보입니다[6.4.1].</>,
    <>
        본문은 <code>main id=&quot;main&quot; tabIndex=&#123;-1&#125;</code> 로 작성해 바로가기 대상이 되게 합니다.
        <br />
        <code>skipLinks</code> 를 바꾸면 각 <code>href</code> 대상에도 <code>id</code> 와{' '}
        <code>tabIndex=&#123;-1&#125;</code> 을 줍니다[6.4.1].
    </>,
    <>
        페이지마다 <code>metadata.title</code> 을 지정하고 <code>h1</code> 은 <code>PageTitleBar</code> 로 하나만
        둡니다[6.4.2].
    </>,
]

const SubPageLayoutGuidePage = () => (
    <GuidePageShell
        title="SubPageLayout"
        description="Header · 본문 · Footer 를 묶은 일반 서비스 화면의 공통 레이아웃입니다."
        related={[
            '/component-guide/main-page-layout',
            '/component-guide/viewport-fit-layout',
            '/component-guide/header',
            '/component-guide/footer',
            '/component-guide/skip-nav',
            '/component-guide/page-title-bar',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>(service)</code> 아래 <code>layout.tsx</code> 에서 한 번 감싸고 <code>page.tsx</code> 에는
                    본문만 씁니다.
                    <br />
                    로그인 전에는 <code>userType</code> 을 빼고, 로그인 후에는 조회한 <code>userType</code> 과{' '}
                    <code>user</code> 를 넘깁니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="미리보기"
                    description={
                        <>
                            Header 의 기업 · 기관 토글로 유형별 메뉴를 확인합니다.
                            <br />
                            가이드 화면의 main 과 겹치지 않도록 본문을 section 으로 넣었습니다.
                        </>
                    }
                >
                    <div className="border-border h-160 overflow-auto rounded-lg border">
                        <SubPageLayout>
                            <section className="bg-surface flex-1">
                                <div className="content-layout flex min-h-80 items-center justify-center py-16">
                                    <p className="typo-title-l-bold">페이지 콘텐츠 영역</p>
                                </div>
                            </section>
                        </SubPageLayout>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock title="레이아웃">
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="SubPageLayout 사용 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="페이지 본문"
                    description={
                        <>
                            본문은 <code>main id=&quot;main&quot;</code> 으로 쓰고, 콘텐츠 폭은{' '}
                            <code>content-layout</code>(<code>max-w-content</code> 상한 + 그리드 가장자리 여백)으로
                            잡습니다.
                            <br />
                            컬럼 그리드가 필요한 영역만 <code>grid-layout</code> 을 씁니다.
                        </>
                    }
                >
                    <CodeBlock code={PAGE_USAGE_CODE} language="tsx" copyLabel="서브페이지 본문 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="레이아웃이 그리는 영역"
                    description="아래 영역은 레이아웃이 순서대로 그리므로 페이지에서 다시 넣지 않습니다."
                >
                    <Table
                        caption="SubPageLayout 구성 요소 목록"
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
            description="화면 유형에 맞는 레이아웃을 고릅니다. Header 와 Footer 가 모두 필요하면 SubPageLayout 입니다."
        >
            <LayoutChoiceTable />
        </GuideSection>

        <GuideSection name="접근성" description="바로가기 링크와 Header · Footer 랜드마크는 레이아웃이 그립니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SubPageLayout Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SubPageLayoutGuidePage
