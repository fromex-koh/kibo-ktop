import type {ReactNode} from 'react'
import Footer from '@/components/composite/footer'
import Header, {type HeaderNavigationByUserType, type HeaderUser, type UserType} from '@/components/composite/header'
import type {HeaderLayout} from '@/components/theme/header.variants'
import RouteScrollReset from '@/components/composite/route-scroll-reset'
import SkipNav, {type SkipLinkItem} from '@/components/composite/skip-nav'

type PageLayoutProps = {
    userType?: UserType
    // 퍼블리싱 인덱스에서 비로그인 Header와 userType별 Footer를 함께 확인하기 위한 화면 전용 prop이다.
    // 실제 서비스에서는 사용하지 않으며, 공지사항·개인정보처리방침을 실제 링크로 연결한다.
    footerUserType?: UserType
    user?: HeaderUser
    showUserTypeToggle?: boolean
    navigationByUserType?: HeaderNavigationByUserType
    logoHref?: string
    skipLinks?: readonly SkipLinkItem[]
    children: ReactNode
}

const PAGE_LAYOUT_SKIP_LINKS: readonly SkipLinkItem[] = [{href: '#main', label: '본문 바로가기'}]
const MAIN_PAGE_SKIP_LINKS: readonly SkipLinkItem[] = [{href: '#main', label: '본문 바로가기'}]

type PageLayoutBaseProps = Omit<PageLayoutProps, 'children' | 'skipLinks' | 'footerUserType'> & {
    overlay: boolean
    headerLayout: HeaderLayout
    showThemeToggle: boolean
    skipLinks: readonly SkipLinkItem[]
    children: ReactNode
}

// Header·Skip Navigation·라우트 스크롤 초기화처럼 모든 서비스 레이아웃이 공유하는 영역.
const PageLayoutBase = ({
    userType,
    user,
    showUserTypeToggle,
    navigationByUserType,
    logoHref,
    overlay,
    headerLayout,
    showThemeToggle,
    skipLinks,
    children,
}: PageLayoutBaseProps) => {
    const resolvedShowUserTypeToggle = showUserTypeToggle ?? userType === undefined

    return (
        <>
            <RouteScrollReset />
            <SkipNav links={skipLinks} />
            <Header
                overlay={overlay}
                layout={headerLayout}
                showThemeToggle={showThemeToggle}
                userType={userType}
                user={user}
                showUserTypeToggle={resolvedShowUserTypeToggle}
                navigationByUserType={navigationByUserType}
                logoHref={logoHref}
            />
            {children}
        </>
    )
}

// 일반 서비스 서브페이지가 공유하는 Header·Footer 조합.
// userType·user를 전달하면 Header의 유형별 메뉴와 로그인 상태를 고정한다.
const SubPageLayout = ({skipLinks = PAGE_LAYOUT_SKIP_LINKS, footerUserType, children, ...props}: PageLayoutProps) => (
    <div className="flex min-h-dvh flex-col">
        <PageLayoutBase {...props} overlay={false} headerLayout="grid" showThemeToggle skipLinks={skipLinks}>
            {children}
        </PageLayoutBase>
        <Footer userType={footerUserType ?? props.userType} />
    </div>
)

// 메인 랜딩페이지(메인 홈)의 오버레이 Header 레이아웃.
// Footer 는 그리지 않는다 — 메인 홈 전용 푸터를 children 에서 직접 둔다.
// 메인페이지도 다른 화면과 같은 라이트 · 다크 테마를 따르므로(기본 다크) 테마 버튼을 둔다.
// 헤더는 fluid — 데스크톱 기준 컨테이너(최대 1200 · 2xl 1600) + 왼쪽 로고 · 가운데 GNB · 오른쪽 유틸(태블릿 · 모바일은 서비스 화면과 같다).
const MainPageLayout = ({skipLinks = MAIN_PAGE_SKIP_LINKS, children, ...props}: PageLayoutProps) => (
    <PageLayoutBase {...props} overlay headerLayout="fluid" showThemeToggle skipLinks={skipLinks}>
        {children}
    </PageLayoutBase>
)

export {MainPageLayout, SubPageLayout}
