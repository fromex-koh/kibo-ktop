// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {FooterDemo} from '@/components/composite/footer'
import CodeBlock from '@/components/custom/code-block'
import GuideFramePreview from '@/components/custom/guide-frame-preview'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'Footer'}

const USAGE_CODE = `import Footer from '@/components/composite/footer'

// 서비스 화면 — SubPageLayout 이 Footer 를 넣어 준다(직접 넣지 않음).
<SubPageLayout userType={user?.userType}>{children}</SubPageLayout>

// SubPageLayout 을 쓰지 않는 화면만 직접 넣는다.
<main id="main">{/* 페이지 콘텐츠 */}</main>
<Footer userType="corp" />`

const MAIN_FOOTER_CODE = `import MainHomeFooter from '@/components/custom/main-home-footer'

// 메인 홈 — MainHomeScreen 이 넣어 준다(직접 넣지 않음).
<MainHomeFooter userType="corp" />`

// 한눈에 보는 두 푸터 — 쓰는 곳이 다르고 데이터(연락처 · 정책 링크)는 같다.
const OVERVIEW_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'common', header: 'Footer (서비스 화면)', align: 'start', wrap: true},
    {key: 'main', header: 'MainHomeFooter (메인 홈)', align: 'start', wrap: true},
] as const

const OVERVIEW_ROWS = [
    {key: 'where', cells: ['넣는 곳', 'SubPageLayout', 'MainHomeScreen']},
    {key: 'surface', cells: ['색', '페이지 테마(라이트 · 다크)를 따름', '테마와 관계없이 늘 어두움(main-footer)']},
    {
        key: 'container',
        cells: [
            '안쪽 폭',
            '헤더 · 본문과 같은 grid-layout(md 792 · xl 1200)',
            '헤더와 같은 넓은 그리드(최대 1200 · 2xl 1600)',
        ],
    },
    {key: 'sitemap', cells: ['사이트맵', '없음', '있음(헤더 메뉴와 같은 데이터)']},
    {key: 'family', cells: ['관련 사이트 셀렉트', '있음', '없음']},
    {
        key: 'usertype',
        cells: [
            '헤더 기업|기관 토글',
            '따라 바뀜 — 정책 링크 경로(userType 을 넘긴 경우)',
            '따라 바뀜 — 사이트맵 메뉴 · 정책 링크 경로',
        ],
    },
]

// 화면 폭별 안쪽 폭(여백 · 최대 폭) — 안쪽 폭 = min(화면 폭 − 좌우 여백 × 2, 최대 폭).
// 원본: Footer 는 서비스 헤더(grid) · 본문과 같은 grid-layout(composite/footer.tsx), MainHomeFooter 는 넓은 그리드(theme/page-layout.variants 의 wideGridClassName).
const CONTAINER_COLUMNS = [
    {key: 'width', header: '화면 폭', align: 'start', rowHeader: true},
    {key: 'common', header: 'Footer (여백 · 최대 폭)', align: 'start'},
    {key: 'main', header: 'MainHomeFooter (여백 · 최대 폭)', align: 'start'},
] as const

const CONTAINER_ROWS = [
    {key: 'mobile', cells: ['md(768) 미만', '16 · 100%', '16 · 100%']},
    {key: 'tablet', cells: ['md(768) ~ lg(1024) 미만', '24 · 792', '24 · 792']},
    {key: 'lg', cells: ['lg(1024) ~ xl(1280) 미만', '24 · 792', '40 · 1200']},
    {key: 'xl', cells: ['xl(1280) ~ 2xl(1536) 미만', '24 · 1200', '40 · 1200']},
    {key: '2xl', cells: ['2xl(1536) 이상', '24 · 1200', '160 · 1600']},
]

const THEMES = [
    {label: '라이트', theme: 'light'},
    {label: '다크', theme: 'dark'},
] as const

const PART_COLUMNS = [
    {key: 'name', header: '영역', align: 'start', rowHeader: true},
    {key: 'description', header: '내용', align: 'start', wrap: true},
] as const

const FOOTER_PARTS = [
    {name: '로고', description: '기술보증기금 로고. 링크가 아니며 테마에 따라 컬러 · 흰색으로 바뀝니다.'},
    {
        name: '정책 링크',
        description:
            '이용약관 · 신용정보 활용체제 · 가격정책 · 개인정보처리방침 · 공지사항. 경로가 있는 세 개만 userType 경로로 연결되고 나머지는 # 입니다.',
    },
    {name: '기관 정보', description: '대표전화(tel: 링크) · 운영 시간 · 주소 · 저작권.'},
    {name: '관련사이트', description: '셀렉트에서 고르면 새 창으로 열리고 셀렉트는 처음 상태로 돌아갑니다.'},
] as const

// 메인 홈 푸터 미리보기 — 배치가 화면 폭을 따르므로 정해진 폭의 iframe 으로 열어 상자에 맞춰 줄인다(custom/guide-frame-preview).
const MAIN_FOOTER_PREVIEW_SRC = '/component-guide/preview/main-home-footer'
// 미리보기 상자 폭 — PC 는 상자에 맞춰 줄이고, 태블릿(768) · 모바일(375)은 실제 크기(max-w-3xl 768 · max-w-sm 384 안)로 둔다.
const MAIN_FOOTER_PREVIEW_BOX_CLASS_NAME = {
    pc: 'w-full',
    tablet: 'w-full max-w-3xl',
    mobile: 'w-full max-w-sm',
} as const
const MAIN_FOOTER_PREVIEWS = [
    {
        key: 'pc',
        label: 'PC (1440)',
        desc: '왼쪽 슬로건 | 오른쪽 사이트맵(4칸 × 2줄) · 연락처 · 정책 링크, 저작권은 두 칸 전체',
        width: 1440,
    },
    {key: 'tablet', label: '태블릿 (768)', desc: '위아래로 쌓이고(xl 미만), 사이트맵은 4칸 × 2줄 그대로', width: 768},
    {
        key: 'mobile',
        label: '모바일 (375)',
        desc: '사이트맵이 2칸으로 줄고 빈 칸은 빠지며, 대표전화 · 운영 시간이 줄을 나눕니다',
        width: 375,
    },
] as const

const MAIN_FOOTER_PARTS = [
    {
        name: '슬로건',
        description: '두 줄 고정. 22(md 부터 28) 굵게 · 흰 89%(styles/main-home.css text-main-footer-slogan).',
    },
    {
        name: '사이트맵',
        description:
            '헤더 메뉴와 같은 데이터. 모든 폭에서 펼친 격자(아코디언 없음) — md 부터 4칸 × 2줄, 모바일은 2칸. 칸 순서는 사용자 유형별로 정해져 있고(기업은 아래 줄 첫 칸이 빈 칸 — 모바일에서는 빠짐 · 기관은 8칸을 모두 채움), 열 이름 14 · 항목 16(모바일 15) 굵게.',
    },
    {name: '연락처', description: '대표전화(tel: 링크) | 운영 시간 / 주소.'},
    {name: '정책 링크', description: '공용 Footer 와 같은 링크. 개인정보처리방침만 굵게 강조.'},
    {name: '저작권', description: '맨 아래 한 줄 · 위 24. PC 는 두 칸 전체 폭.'},
] as const

const toRows = (items: readonly {name: string; description: string}[]) =>
    items.map((item) => ({key: item.name, cells: [item.name, item.description]}))

const PROPS_ITEMS = [
    [
        'Footer',
        'userType',
        '정책 링크 경로의 회원 유형입니다. 넘기면 이후 헤더의 기업|기관 토글을 따르고, 생략하면 링크가 # 로 남습니다.',
        'undefined',
        "'corp' | 'org'",
    ],
    ['Footer', 'className', 'footer 요소에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'Footer',
        'footer 속성',
        'id 등 footer 속성을 그대로 넘깁니다. aria-label 은 "사이트 정보"로 고정입니다.',
        'undefined',
        "ComponentProps<'footer'>",
    ],
    [
        'MainHomeFooter',
        'userType',
        '처음 보여 줄 회원 유형입니다(필수). 이후에는 헤더의 기업|기관 토글을 따릅니다.',
        '-',
        "'corp' | 'org'",
    ],
] as const

const DATA_ITEMS = [
    <>
        연락처 · 정책 링크 · 관련 사이트 · 사이트맵 데이터는 <code>composite/footer-info.ts</code> 한 곳에서 고칩니다.
    </>,
    <>
        MainHomeFooter 사이트맵은 헤더 메뉴(<code>DEFAULT_HEADER_NAVIGATION</code>)에서 만듭니다. 메뉴를 바꾸면 함께
        바뀝니다.
    </>,
    <>
        헤더 토글을 바꾸면 정책 링크 · 사이트맵이 그 유형으로 바뀝니다.
        <br />
        <code>hooks/use-header-user-type</code> 이 연결하므로 넘길 값이 없습니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        영역 이름: <code>footer</code> &quot;사이트 정보&quot; · 정책 링크 <code>nav</code> &quot;푸터 유틸
        메뉴&quot;(메인 홈 &quot;이용 정책&quot;) · 셀렉트 &quot;관련 사이트&quot;[6.4.2][7.4.1]
    </>,
    <>
        MainHomeFooter 의 사이트맵은 <code>nav</code> &quot;사이트맵&quot; 하나이고, 열 이름은 <code>h2</code> 입니다.
        <br />빈 칸은 화면 읽기에서 뺍니다(<code>aria-hidden</code>)[6.4.2].
    </>,
    '로고 이미지는 장식이고, 기관명은 화면 읽기 전용 글자로 제공합니다[5.1.1].',
    '링크 · 전화번호에 키보드 포커스 표시가 있습니다[6.1.2].',
    '화면에 보이는 순서와 읽는 순서(DOM)가 같습니다[7.3.1].',
    <>
        관련 사이트 셀렉트는 고르는 즉시 새 창이 열립니다.
        <br />
        확인 버튼이 필요하면 서비스에서 보완합니다[7.2.1].
    </>,
]

const FooterGuidePage = () => (
    <GuidePageShell
        title="Footer"
        description="서비스 화면용 Footer 와 메인 홈 전용 MainHomeFooter 두 가지입니다. 둘 다 레이아웃이 넣어 줍니다."
        related={[
            '/component-guide/header',
            '/component-guide/sub-page-layout',
            '/component-guide/main-page-layout',
            '/component-guide/main-home',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    모든 서비스 화면이 같은 Footer 하나를 씁니다.
                    <br />
                    색은 테마를 따르므로 색 클래스나 <code>dark:</code> 를 붙이지 않습니다.
                </>
            }
        >
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <Table caption="Footer 구성 요소" columns={PART_COLUMNS} rows={toRows(FOOTER_PARTS)} size="md" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="테마"
                    description={
                        <>
                            Footer 는 사용자가 고른 테마를 따릅니다(기본 다크).
                            <br />
                            미리보기를 감싼 <code>.light</code> · <code>.dark</code> 는 가이드 전용입니다.
                        </>
                    }
                >
                    {THEMES.map((theme) => (
                        <div key={theme.label} className="flex flex-col gap-3">
                            <h4 className="typo-body-l-bold text-foreground">{theme.label}</h4>
                            {/* 가이드에서만 테마 스코프를 고정한다. 실제 화면은 ThemeProvider의 현재 테마를 따른다. */}
                            <div className={theme.theme}>
                                <FooterDemo theme={theme.theme} />
                            </div>
                        </div>
                    ))}
                </GuideSubBlock>
                <GuideSubBlock
                    title="MainHomeFooter (메인 홈 전용)"
                    description={
                        <>
                            메인 홈 맨 아래에만 씁니다. Footer 정보에 헤더 메뉴와 같은 사이트맵을 더합니다.
                            <br />
                            스타일은 <code>theme/main-home-footer.variants.ts</code> 에서 고칩니다.
                        </>
                    }
                >
                    <CodeBlock code={MAIN_FOOTER_CODE} language="tsx" copyLabel="복사" />
                    {MAIN_FOOTER_PREVIEWS.map((preview) => (
                        <div key={preview.key} className="flex flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <h4 className="typo-body-l-bold text-foreground">{preview.label}</h4>
                                <p className="typo-body-l-regular text-label-foreground">{preview.desc}</p>
                            </div>
                            <div className={MAIN_FOOTER_PREVIEW_BOX_CLASS_NAME[preview.key]}>
                                <GuideFramePreview
                                    src={MAIN_FOOTER_PREVIEW_SRC}
                                    canvasWidth={preview.width}
                                    title={`메인 홈 푸터 미리보기 — ${preview.label}`}
                                    measureSelector="footer"
                                />
                            </div>
                        </div>
                    ))}
                    <Table
                        caption="MainHomeFooter 구성 요소"
                        columns={PART_COLUMNS}
                        rows={toRows(MAIN_FOOTER_PARTS)}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideBulletList items={DATA_ITEMS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="데이터(연락처 · 정책 링크)는 같고, 쓰는 곳과 모양이 다릅니다.">
            <Table caption="Footer 와 MainHomeFooter 비교" columns={OVERVIEW_COLUMNS} rows={OVERVIEW_ROWS} size="md" />
            <GuideSubBlock
                title="화면 폭별 안쪽 폭"
                description={
                    <>
                        둘 다 같은 화면의 헤더와 좌우 끝선이 맞습니다(Footer = 헤더 <code>grid</code> · MainHomeFooter =
                        헤더 <code>fluid</code>).
                        <br />
                        안쪽 폭 = min(화면 폭 − 좌우 여백 × 2, 최대 폭).
                    </>
                }
            >
                <Table caption="화면 폭별 안쪽 폭(px)" columns={CONTAINER_COLUMNS} rows={CONTAINER_ROWS} size="md" />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection name="접근성" description="아래는 컴포넌트가 처리합니다. 사용처에서 추가할 것은 없습니다.">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="Footer · MainHomeFooter Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default FooterGuidePage
