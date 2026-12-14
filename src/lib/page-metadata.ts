import type {Metadata} from 'next'
import {
    SITE_ALLOW_INDEXING,
    SITE_DESCRIPTION,
    SITE_GOOGLE_VERIFICATION,
    SITE_NAME,
    SITE_OG_IMAGE,
    SITE_OG_IMAGE_ALT,
    SITE_NAVER_VERIFICATION,
    SITE_TITLE_SUFFIX,
    SITE_URL,
} from '@/constants/site'
import {PAGE_DESCRIPTIONS} from '@/constants/page-descriptions'

// 메타데이터를 만드는 함수. 값은 constants/site.ts · constants/page-descriptions.ts 에서 고치고, 이 파일은 고치지 않는다.
// - createSiteMetadata: 루트 레이아웃 전용(사이트 전체 기본값)
// - createPageMetadata: 화면 page.tsx 용(제목 · 설명 · 대표 주소 · 공유 카드)
// 화면에 openGraph 를 직접 적지 않는다 — Next.js 가 레이아웃 값을 통째로 바꿔 공유 이미지가 빠진다(이 함수는 다시 채운다).

// 공유 이미지 규격(1200×630) — 다른 크기의 이미지를 쓰면 함께 고친다.
const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630

const toOgImages = (url: string, alt: string) => [{url, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt}]

// 모든 공유 카드가 함께 쓰는 값.
const SITE_OPEN_GRAPH = {
    type: 'website',
    locale: 'ko_KR',
    siteName: SITE_NAME,
    ...(SITE_OG_IMAGE ? {images: toOgImages(SITE_OG_IMAGE, SITE_OG_IMAGE_ALT)} : {}),
} as const

// 사이트 전체 기본값 — 화면이 적지 않은 값은 이 값을 물려받는다.
// 대표 주소(canonical)는 넣지 않는다(넣으면 모든 화면이 홈을 가리킨다).
export const createSiteMetadata = (): Metadata => ({
    metadataBase: new URL(SITE_URL),
    title: {default: SITE_NAME, template: `%s | ${SITE_TITLE_SUFFIX}`},
    description: SITE_DESCRIPTION,
    ...(SITE_ALLOW_INDEXING ? {} : {robots: {index: false, follow: false, googleBot: {index: false, follow: false}}}),
    openGraph: {...SITE_OPEN_GRAPH, url: SITE_URL, title: SITE_NAME, description: SITE_DESCRIPTION},
    // X(트위터) 큰 이미지 카드. 제목 · 설명 · 이미지는 openGraph 값을 쓴다.
    twitter: {card: 'summary_large_image'},
    // iOS Safari 자동 링크(전화번호 · 주소) 끔 — 바뀐 DOM 이 하이드레이션 오류를 낸다. 전화 걸기는 tel: 링크로 직접 만든다.
    formatDetection: {telephone: false, email: false, address: false},
    verification: {
        ...(SITE_GOOGLE_VERIFICATION ? {google: SITE_GOOGLE_VERIFICATION} : {}),
        ...(SITE_NAVER_VERIFICATION ? {other: {'naver-site-verification': SITE_NAVER_VERIFICATION}} : {}),
    },
})

// 화면 설명 찾기 — 전체 주소('/org/home') → 공용 주소('/home') 순서.
const USER_TYPE_PATH_PREFIX = /^\/(corp|org)(?=\/)/
export const findPageDescription = (path: string) =>
    PAGE_DESCRIPTIONS[path] ?? PAGE_DESCRIPTIONS[path.replace(USER_TYPE_PATH_PREFIX, '')]

type PageMetadataOptions = {
    /** 화면 이름. 탭 · 검색 결과 · 공유 카드에는 "화면 이름 | SITE_TITLE_SUFFIX" 로 보인다. */
    title: string
    /** 이 화면의 주소(예: '/corp/notice/faq'). 대표 주소와 공유 카드 주소가 된다. 검색에 노출할 로그인 없이 보는 화면에만 적는다. */
    path?: string
    /** 검색 결과 · 공유 카드 설명(80자 이내). 없으면 constants/page-descriptions.ts → 기본 사이트 설명(SITE_DESCRIPTION) 순서로 쓴다. */
    description?: string
    /** 이 화면만의 공유 이미지(public 기준 경로, 1200×630). 없으면 사이트 공유 이미지를 쓴다. */
    image?: string
    /** image 의 대체 텍스트. 없으면 화면 이름을 쓴다. */
    imageAlt?: string
}

// 예: export const metadata = createPageMetadata({title: '자주 묻는 질문', path: '/corp/notice/faq'})
// path 가 없으면(로그인 후 화면 등) 제목만 정하고 나머지는 레이아웃 값을 따른다.
export const createPageMetadata = ({title, path, description, image, imageAlt}: PageMetadataOptions): Metadata => {
    const pageDescription = description ?? (path ? findPageDescription(path) : undefined)
    return {
        title,
        ...(pageDescription ? {description: pageDescription} : {}),
        ...(path
            ? {
                  alternates: {canonical: path},
                  openGraph: {
                      ...SITE_OPEN_GRAPH,
                      url: path,
                      title: `${title} | ${SITE_TITLE_SUFFIX}`,
                      description: pageDescription ?? SITE_DESCRIPTION,
                      ...(image ? {images: toOgImages(image, imageAlt ?? title)} : {}),
                  },
              }
            : {}),
    }
}
