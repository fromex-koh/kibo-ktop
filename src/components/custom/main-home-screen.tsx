import {DEFAULT_HEADER_NAVIGATION} from '@/components/composite/header'
import {MainPageLayout} from '@/components/composite/page-layout'
import {ScrollToTopButton} from '@/components/composite/scroll-to-top-button'
import type {SkipLinkItem} from '@/components/composite/skip-nav'
import type {UserType} from '@/constants/header-navigation'
import MainHomeDarkHeader from '@/components/custom/main-home-dark-header'
import MainHomeFeatures from '@/components/custom/main-home-features'
import MainHomeFooter from '@/components/custom/main-home-footer'
import MainHomeFutureLine from '@/components/custom/main-home-future-line'
import MainHomeGallery from '@/components/custom/main-home-gallery'
import MainHomeHero from '@/components/custom/main-home-hero'
import MainHomeStart from '@/components/custom/main-home-start'
import MainHomeStats from '@/components/custom/main-home-stats'
import MainHomeScrollCue from '@/components/custom/main-home-scroll-cue'
import MainHomeScrollNav from '@/components/custom/main-home-scroll-nav'
import MainHomeScrollReveal from '@/components/custom/main-home-scroll-reveal'
import MainHomeSmoothScroll from '@/components/custom/main-home-smooth-scroll'
import SectionKeyboardNav from '@/components/custom/section-keyboard-nav'
import {mainLowerSectionsClassName} from '@/components/theme/main-home-screen.variants'
import {wideGridClassName} from '@/components/theme/page-layout.variants'
import {cn} from '@/lib/utils'
// 메인 홈 전용 CSS(노트북 속 '서비스 선택' 화면 사본 · 평가 카드 그림 · 그 밖의 메인 홈 규칙) — 메인 홈을 그리는 화면(기업 · 기관 홈 · 공지 팝업 · 전체 메뉴 등)이 모두 이 화면 루트를 거치므로
// 화면마다 page.tsx 에 적지 않고 여기서 한 번 import 한다(다른 화면 번들에는 실리지 않는다).
import '@/styles/main-home-service-select.css'
import '@/styles/main-home-features.css'
import '@/styles/main-home.css'

// 메인 홈 화면 한 벌 — 기업 홈 · 기관 홈이 같은 화면을 쓴다. userType 으로 링크(/corp · /org)와 푸터 정책 링크만 달라진다.
// 구획 순서: 히어로(영상 → 노트북 → 서비스 3종) → 평가 · 분석 → 데이터 → 플랫폼(카드 격자) → 시작하기 → 푸터.
const SKIP_LINKS: readonly SkipLinkItem[] = [
    {href: '#hero', label: '본문 바로가기'},
    {href: '#services', label: '서비스 바로가기'},
    {href: '#site-info', label: '사이트 정보 바로가기'},
]

// 바닥 — 머리글과 같은 면(menu-overlay: 라이트 흰색 · 다크 gray.900). 메인 홈에만 적용한다(서비스 화면은 bg-background).
// 화면 전체 노이즈(page-grain) — 고운 잡음을 화면에 고정으로 얇게 덮는다(꾸밈 · 클릭 통과).
//   휴대폰(md 미만)은 화면 전체 · 카드 노이즈(main-grain)를 끈다(PC · 태블릿은 그대로) — 혼합 모드(mix-blend)라 구형 아이폰에서 메모리 · 끊김이 는다.
// 넓은 그리드(wideGridClassName) — 데스크톱에서 본문 · 푸터의 grid-layout 이 머리글(layout="fluid")과 같은 폭이 된다.
const MainHomeScreen = ({logoHref, userType}: {logoHref: string; userType: UserType}) => (
    <div
        className={cn(
            'bg-menu-overlay page-grain min-h-dvh max-md:after:hidden max-md:[&_.main-grain]:after:hidden',
            wideGridClassName,
        )}
    >
        <MainPageLayout skipLinks={SKIP_LINKS} logoHref={logoHref} navigationByUserType={DEFAULT_HEADER_NAVIGATION}>
            <main id="main" tabIndex={-1}>
                <MainHomeHero userType={userType} />
                <MainHomeFeatures userType={userType} />
                {/* 데이터부터 아래 구획 묶음 — 데이터 상자가 줄어들 때 바깥에 보이는 면을 깐다. */}
                <div className={mainLowerSectionsClassName}>
                    <MainHomeStats />
                    <MainHomeGallery />
                    <MainHomeStart userType={userType} />
                </div>
            </main>
            <div id="site-info" tabIndex={-1}>
                <MainHomeFooter userType={userType} />
            </div>
            {/* 플랫폼 마지막 문구 → 시작하기 제목을 잇는 세로 선 — 본문 · 푸터 뒤에 두어 z-index 없이 그 위에 그린다. */}
            <MainHomeFutureLine />
            {/* 왼쪽 스크롤 위치 표시 — 본문 · 푸터 뒤에 두어 쌓임 순서상 위에 그려진다(z-index 없이). */}
            <MainHomeScrollNav />
            {/* 아래 가운데 스크롤 안내 — 누르면 다음 멈출 곳(서비스 화면 · 각 구획 맨 위)으로. */}
            <MainHomeScrollCue />
            {/* 어두운 구간(플랫폼 후반 ~ 시작하기) 동안 머리글을 다크 토큰으로 */}
            <MainHomeDarkHeader />
            {/* 부드러운 휠 스크롤 — 스크롤에 맞춘 연출이 휠 한 칸씩 끊기지 않게. */}
            <MainHomeSmoothScroll />
            <SectionKeyboardNav />
            {/* 태블릿 · 모바일 — 세로로 쌓이는 박스를 하나씩 화면에 들어올 때 차례로 떠오르게(styles/main-home.css main-reveal-children). */}
            <MainHomeScrollReveal />
            {/* 맨 위로 — 일정 높이 이상 내리면 오른쪽 아래에 나타난다(푸터가 보이면 숨김). 서비스 화면과 같은 공용 버튼. */}
            <ScrollToTopButton />
        </MainPageLayout>
    </div>
)

export default MainHomeScreen
