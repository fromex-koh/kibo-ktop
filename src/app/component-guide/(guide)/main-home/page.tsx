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

export const metadata: Metadata = {title: 'MainHome'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import MainHomeScreen from '@/components/custom/main-home-screen'

// 기업 홈 · 기관 홈 page.tsx — 화면 한 벌을 userType 만 바꿔 쓴다.
// 메인 홈 전용 CSS(styles/main-home*.css)는 화면 루트가 불러오므로 page.tsx 에 적지 않는다.
const CorpHomePage = () => <MainHomeScreen logoHref="/" userType="corp" />`

const OVERLAY_CODE = `// 홈 위에 다른 화면을 띄우는 경로 — 같은 화면을 그대로 두고 위에 하나만 더한다.
<>
  <MainHomeScreen logoHref="/" userType="corp" />
  <HomeNoticePopup items={notices} /> {/* 또는 <FullMenuAutoOpen /> */}
</>`

// 화면 구성 — 실제 경로. 기업 · 기관이 같은 화면이고 userType 만 다르다.
const ROUTE_COLUMNS = [
    {key: 'route', header: '경로', align: 'start', rowHeader: true},
    {key: 'screen', header: '화면', align: 'start', wrap: true},
] as const

const ROUTE_ROWS = [
    {key: 'home', cells: ['/corp/home · /org/home', '기업 홈 · 기관 홈 — MainHomeScreen 만 둔다.']},
    {
        key: 'popup',
        cells: [
            '/corp/home-notice-popup · /org/home-notice-popup',
            '홈 위에 메인 공지사항 팝업(HomeNoticePopup)을 띄운 화면.',
        ],
    },
    {key: 'menu', cells: ['/corp/full-menu · /org/full-menu', '홈 위에 전체 메뉴를 연 화면(FullMenuAutoOpen).']},
]

// 구획 — 화면 위 → 아래 순서. 문구는 content/main/main-home, 모양은 theme · styles.
const SECTION_COLUMNS = [
    {key: 'part', header: '구획 · 부품', align: 'start', rowHeader: true},
    {key: 'desc', header: '모습 · 동작', align: 'start', wrap: true},
    {key: 'files', header: '스타일', align: 'start', wrap: true},
] as const

const SECTION_ROWS = [
    {
        key: 'hero',
        cells: [
            '① MainHomeHero (#hero)',
            <span key="hero">
                고정 무대 스크롤 연출 — 서비스 영상 → 슬로건이 벌어지며 노트북이 열림 → 속 화면 서비스
                선택(MainHomeServiceSelect · 카드 3장 · 가상 커서) → 서비스 3종 목록(#services).
                <br />
                무대 높이는 h-lvh. 툴바가 가리는 띠(--main-bar-gap)만큼 슬로건 · 서비스 목록 · 첫 카드 아래 여백을
                올린다.
            </span>,
            'theme/main-home.variants · styles/main-home.css · styles/main-home-service-select.css',
        ],
    },
    {
        key: 'features',
        cells: [
            '② MainHomeFeatures',
            '평가 · 분석 — 제목(SplitText) · 키워드 줄 · 카드(그림 면 + RoundArrowLink) · 흐르는 띠 제목(ScrubText). PC 는 마우스 · 키보드 초점이 간 카드 하나가 결과 상태가 된다.',
            'theme/main-home-features.variants · styles/main-home-features.css',
        ],
    },
    {
        key: 'stats',
        cells: [
            '③ MainHomeStats',
            <span key="stats">
                데이터 — 물결 선 그림(main-home-wave, WebGL2) 위 큰 값(main-home-counter)이 빅데이터 → 업력 → AI 모델을
                번갈아 보이고, 유리 배지(useGlassRefraction)가 뜬다.
                <br />
                모바일은 배지를 유리 대신 outline neutral 모양으로 그린다.
            </span>,
            'theme/main-home-stats.variants',
        ],
    },
    {
        key: 'gallery',
        cells: [
            '④ MainHomeGallery',
            <span key="gallery">
                플랫폼 — 600vh 구획. 세로 카드 4장(main-home-gallery-art)이 격자로 모였다가 밤 무대로 어두워지고, 마지막
                문구 아래 흰 세로선(MainHomeFutureLine)이 이어진다.
                <br />
                마지막 설명 줄은 좁은 모바일에서만 줄 안에서 고르게 나뉜다(mainGalleryFutureLineClassName).
            </span>,
            'theme/main-home-gallery.variants · styles/main-home.css',
        ],
    },
    {
        key: 'start',
        cells: [
            '⑤ MainHomeStart',
            '시작하기 — 제목(ScrubText, 스크롤에 맞춰 흰색으로 차오름) + 시작 버튼 2개(MainCtaLink solid · line).',
            'theme/main-home-start.variants',
        ],
    },
    {
        key: 'footer',
        cells: [
            'MainHomeFooter (#site-info)',
            '메인 홈 전용 푸터 — 슬로건 | 사이트맵 · 대표전화 · 주소 · 정책 링크. 연락처 · 링크는 composite/footer-info 를 공용 Footer 와 함께 쓴다.',
            'theme/main-home-footer.variants',
        ],
    },
]

// 동작 부품 — 모양이 없거나 스크롤 중에만 보이는 조각. 화면 루트(main-home-screen)가 한 번씩 둔다.
const BEHAVIOR_COLUMNS = [
    {key: 'part', header: '부품', align: 'start', rowHeader: true},
    {key: 'desc', header: '하는 일', align: 'start', wrap: true},
] as const

const BEHAVIOR_ROWS = [
    {
        key: 'dark',
        cells: [
            'MainHomeDarkHeader · main-home-dark-zone',
            '어두운 구간(플랫폼 후반 ~ 문서 끝) 동안 머리글에 dark 토큰 범위와 밤색 유리 바탕을 씌운다. 전체 메뉴가 열린 동안은 씌우지 않는다.',
        ],
    },
    {
        key: 'nav',
        cells: [
            'MainHomeScrollNav',
            '왼쪽 스크롤 위치 표시(막대 + 이름표). 구획 목록은 MAIN_HOME_SCROLL_NAV. 어두운 구간에서는 흰색.',
        ],
    },
    {
        key: 'smooth',
        cells: [
            'MainHomeSmoothScroll',
            '마우스 휠만 부드럽게(프레임마다 남은 거리의 11%). 키보드 · 스크롤바 · 터치는 브라우저 기본이다.',
        ],
    },
    {
        key: 'auto',
        cells: [
            'useHeroAutoScroll · main-home-hero-auto',
            <span key="auto">
                첫 화면에서 한 번 스크롤하면 서비스 화면 시작까지 이어서 재생, 위로는 첫 화면 · 노트북 직전까지
                되감는다.
                <br />
                재생 중 휠 · 터치 · 스크롤 키는 무시하고, 무엇이든 누르면 멈춘다.
            </span>,
        ],
    },
    {
        key: 'cue',
        cells: [
            'MainHomeScrollCue',
            <span key="cue">
                화면 아래 가운데 마우스 모양 + SCROLL. 누르면 다음 구획 맨 위로, 더 갈 곳이 없으면 숨는다.
                <br />
                처음과 스크롤을 멈추고 1초 뒤마다 3번 움직인다(data-nudge). 영상 위(data-video-under-cue) · 어두운
                구간은 흰색.
            </span>,
        ],
    },
    {
        key: 'keys',
        cells: [
            'SectionKeyboardNav',
            '구획 단위 키보드 이동(화살표 · PageUp/Down · Space · Home/End, 규칙은 lib/section-keys). 서비스 소개 layout 도 쓴다.',
        ],
    },
    {
        key: 'reveal',
        cells: [
            'MainHomeScrollReveal',
            '태블릿 · 모바일에서 main-reveal-children 의 자식이 화면에 들어올 때 data-shown 을 단다(떠오름 모양은 CSS).',
        ],
    },
    {key: 'line', cells: ['MainHomeFutureLine', '플랫폼 마지막 문구 → 시작하기 제목 사이 흰 세로선(aria-hidden).']},
    {key: 'top', cells: ['ScrollToTopButton', '맨 위로 버튼 — 서비스 화면과 같은 공용 버튼.']},
    {
        key: 'screen-image',
        cells: [
            'MainHomeScreenImage',
            '노트북 · 서비스 선택 화면 그림. 1023 이하는 1440 폭 -m 판을 받는다(iOS 탭 메모리 한도 대응 — 이미지 가이드 참고).',
        ],
    },
    {
        key: 'touch',
        cells: [
            '터치 기기 메모리 절약',
            '노트북 속 화면은 흐림을 쓰지 않는다 — 서비스 선택(main-home-service-select.css) · 서비스 화면 전환(mainHeroPanelClassName) 모두 투명도 · 크기로만 바뀐다. 터치 기기(pointer: coarse)는 조각 will-change 도 끈다.',
        ],
    },
    {
        key: 'phone',
        cells: [
            '모바일 메모리 절약(767 이하)',
            <span key="phone">
                아이모바일 사파리 탭이 다시 열리는 것을 막는다. 기준은 MOBILE_MEDIA_QUERY(constants/media-query), 태블릿
                · PC 는 그대로.
                <br />· 히어로: 무대를 한 화면 넘게 지나면 영상을 내려놓고 그리기를 쉰다.
                <br />· 물결: 멀어지면 그림판을 1 × 1 로 줄인다.
                <br />· 갤러리: 확대 층 흐림을 빼고, 타일 구간에만 층을 올린다(data-tiling).
                <br />· 데이터 배지 · 머리글 바탕: 흐림을 뺀다.
            </span>,
        ],
    },
]

// 판정 훅 — 메인 홈과 서비스 소개가 함께 쓴다.
const HOOK_COLUMNS = [
    {key: 'name', header: '훅', align: 'start', rowHeader: true},
    {key: 'desc', header: '위치 · 하는 일', align: 'start', wrap: true},
] as const

const HOOK_ROWS = [
    {
        key: 'scene',
        cells: [
            'useScrollSceneEnabled · useMotionAllowed · useMotionPreferred · useScrollFrame',
            'hooks/use-scroll-scene — 고정 무대를 켤지(xl · 높이 760 이상 · 동작 줄이기 꺼짐), 동작 줄이기 여부, 스크롤 프레임마다 한 번 부르기.',
        ],
    },
    {
        key: 'metrics',
        cells: [
            'useDocMetrics',
            'hooks/use-doc-metrics — 요소의 문서 기준 위치 · 높이를 크기가 바뀔 때만 잰다(스크롤 중 강제 레이아웃 방지).',
        ],
    },
    {
        key: 'inview',
        cells: ['useInViewOnce', 'hooks/use-in-view-once — 처음 화면에 들어오면 true 로 남는다(등장 연출 한 번).'],
    },
    {
        key: 'usertype',
        cells: ['useHeaderUserType', 'hooks/use-header-user-type — 헤더의 기업|기관 토글 값을 푸터가 따라가게 한다.'],
    },
]

// 레이아웃 값 · 변형 · 표면 — globals.css 의 @theme · @custom-variant · @utility.
const VALUE_COLUMNS = [
    {key: 'name', header: '이름', align: 'start', rowHeader: true},
    {key: 'desc', header: '값 · 쓰임', align: 'start', wrap: true},
] as const

const VALUE_ROWS = [
    {
        key: 'split',
        cells: [
            'main-split: · main-stack:',
            '서비스 목록 배치 — main-split 은 lg 이상 또는 가로 태블릿(두 칸), main-stack 은 그 반대(한 칸). 서로 반대 조건이라 함께 바꾼다.',
        ],
    },
    {
        key: 'spacing',
        cells: [
            'p-main-* · gap-main-* (control · inset · card · panel · section)',
            '모바일 12 · 16 · 24 · 28 · 96 → md inset 20 · card 28 · panel 32 · section 128 → xl inset 24 · panel 40 · section 180.',
        ],
    },
    {
        key: 'radius',
        cells: [
            'rounded-main-* (control · inset · card · panel · stage)',
            '공용 radius 토큰(md · lg · xl · panel · 2xl)을 가리키고 md · xl 에서 한 단계씩 커진다.',
        ],
    },
    {
        key: 'grain',
        cells: [
            'page-grain',
            '화면 전체 고정 노이즈(180px 칸 · 라이트 5% · 다크 7%, 인쇄 제외). 서비스 소개 IntroMain 도 쓴다. 휴대모바일(md 미만)은 이 노이즈와 카드 노이즈(main-grain)를 끈다 — 구형 아이모바일 메모리 · 끊김 대응, PC · 태블릿은 그대로.',
        ],
    },
    {key: 'header', cells: ['spacing-site-header', '머리글 높이(모바일 56 · xl 64) — 고정 무대가 멈추는 자리.']},
]

const PROPS_ITEMS = [
    ['MainHomeScreen', 'logoHref', '머리글 로고 링크 주소', '-', 'string'],
    ['MainHomeScreen', 'userType', '링크 경로(/corp · /org)와 푸터 정책 링크를 정한다', '-', "'corp' | 'org'"],
    [
        'MainHomeHero · MainHomeFeatures · MainHomeStart',
        'userType',
        '구획 안 링크를 회원 유형 경로로 바꾼다',
        '-',
        "'corp' | 'org'",
    ],
    ['MainHomeFooter', 'userType', '처음 값 — 이후 헤더 토글(useHeaderUserType)을 따른다', '-', "'corp' | 'org'"],
] as const

const MainHomeGuidePage = () => (
    <GuidePageShell
        title="MainHome"
        description="기업 홈 · 기관 홈이 함께 쓰는 메인 랜딩 화면입니다. 구획 부품 · 동작 부품 · 판정 훅 · 레이아웃 값을 정리합니다."
        related={[
            '/component-guide/main-page-layout',
            '/component-guide/header',
            '/component-guide/footer',
            '/component-guide/button',
            '/component-guide/motion',
            '/component-guide/home-notice-popup',
            '/component-guide/accessibility-exceptions',
        ]}
    >
        <GuideSection name="화면 구성" description="화면 루트는 custom/main-home-screen 한 벌입니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="쓰이는 화면">
                    <Table caption="메인 홈을 쓰는 경로" columns={ROUTE_COLUMNS} rows={ROUTE_ROWS} size="md" />
                    <p className="typo-body-l-regular text-label-foreground">
                        실제 모습:{' '}
                        <Link href="/corp/home" className={LINK_CLASS}>
                            기업 홈
                        </Link>{' '}
                        ·{' '}
                        <Link href="/org/home" className={LINK_CLASS}>
                            기관 홈
                        </Link>
                    </p>
                </GuideSubBlock>
                <GuideSubBlock
                    title="구획 순서"
                    description="MainPageLayout(머리글 · 바로가기) 안에 위에서 아래 순서로 놓입니다. 각 구획은 id 를 가진 <section> 입니다."
                >
                    <Table caption="메인 홈 구획 부품" columns={SECTION_COLUMNS} rows={SECTION_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="동작 부품"
                    description="모양이 없거나 스크롤 중에만 보이는 조각입니다. 화면 루트가 본문 · 푸터 뒤에 한 번씩 둡니다."
                >
                    <Table caption="메인 홈 동작 부품" columns={BEHAVIOR_COLUMNS} rows={BEHAVIOR_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="기본 사용">
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList
                items={[
                    '문구 · 링크 · 그림 경로는 content/main/main-home, 모양은 theme/main-home*.variants · styles/main-home*.css 에 있습니다.',
                    '메인 홈 전용 CSS 는 화면 루트가 한 번 불러옵니다. 다른 화면 번들에는 실리지 않습니다[PB-18].',
                    <>
                        버튼(MainCtaLink · RoundArrowLink)은{' '}
                        <Link href="/component-guide/button" className={LINK_CLASS}>
                            Button
                        </Link>
                        , 글자 연출(ScrubText · SplitText · ScrollReveal)은{' '}
                        <Link href="/component-guide/motion" className={LINK_CLASS}>
                            모션
                        </Link>{' '}
                        문서를 봅니다.
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="변형"
            description="globals.css 의 @theme · @custom-variant · @utility 에 등록한 메인 홈 전용 이름입니다."
        >
            <Table caption="메인 홈 레이아웃 값" columns={VALUE_COLUMNS} rows={VALUE_ROWS} size="md" />
            <p className="typo-body-l-regular text-label-foreground">
                색 · 글자는 시맨틱 색상 · 타이포그래피 문서의 main-* 토큰을 봅니다.
            </p>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    고정 무대 연출은 PC(xl) · 높이 760 이상 · 동작 줄이기 꺼짐일 때만 켜집니다.
                    <br />그 밖에는 구획이 일반 흐름으로 쌓입니다.
                </>
            }
        >
            <Table caption="메인 홈 판정 훅" columns={HOOK_COLUMNS} rows={HOOK_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <CodeBlock code={OVERLAY_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideBulletList
                items={[
                    'content/main/main-home 의 MAIN_HOME_HERO · FEATURES · STATS · GALLERY · START · SCROLL_NAV 가 구획 문구 · 링크입니다.',
                    '링크는 기업 경로(/corp/…)로 적습니다. 기관 화면에서는 lib/user-type-href 가 /org/… 로 바꿔 그립니다.',
                    '구획을 추가하면 MAIN_HOME_SCROLL_NAV 에도 넣어야 왼쪽 위치 표시에 나타납니다.',
                ]}
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    '바로가기: 본문(#hero) · 서비스(#services) · 사이트 정보(#site-info)[6.4.1].',
                    '구획 이동은 키보드로도 됩니다(SectionKeyboardNav)[6.1.1].',
                    '동작 줄이기면 고정 무대 · 부드러운 스크롤 · 세로선이 꺼지고, 글자 차오름 제목은 처음부터 본문 색입니다[6.3.1].',
                    '노트북 속 화면 · 물결 · 카드 도형은 꾸밈이라 aria-hidden 이고, 같은 내용은 구획 글이 제공합니다[5.1.1].',
                    <>
                        메인 홈은 연출 우선(고객사 요청)이라 히어로 꾸밈 영상에 정지 버튼(6.2.2)을 두지 않습니다.
                        <br />
                        동작 줄이기 분기 · sr-only 대체 문장은 유지합니다 —{' '}
                        <Link href="/component-guide/accessibility-exceptions" className={LINK_CLASS}>
                            접근성 예외사항
                        </Link>
                        .
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable caption="메인 홈 Props" items={PROPS_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default MainHomeGuidePage
