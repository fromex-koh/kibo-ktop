import type {Metadata} from 'next'

// 사이트 정보 · 공유 카드(Open Graph) · 검색 노출(SEO) · 구조화 데이터 값은 모두 이 파일에서 고친다.
// 화면별 제목 · 대표 주소는 각 page.tsx 의 createPageMetadata, 화면별 설명은 constants/page-descriptions.ts.

// [퍼블리싱 전용 시작] 이 구간은 퍼블리싱 가이드 사이트 값이다(검색 수집 금지).
// frontend-handoff 생성 시 handoff/site.ts 의 실제 서비스 값으로 통째로 바뀐다 — 서비스 값은 handoff/site.ts 에서 고친다.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kibo-ktop.vercel.app'
export const SITE_NAME = '기술평가 통합 플랫폼 퍼블리싱 가이드'
export const SITE_SHORT_NAME = '퍼블리싱 가이드'
export const SITE_DESCRIPTION =
    '기술평가 통합 플랫폼(채널계)의 프론트엔드 퍼블리싱 가이드. 웹 접근성(KWCAG 2.1)과 표준 코드 컨벤션을 준수한 마크업·컴포넌트·화면 페이지 기준을 제공합니다.'
// 화면 제목 뒤에 붙는 이름 — 브라우저 탭 · 검색 결과 · 공유 카드에 "화면 이름 | 이 값" 으로 보인다.
export const SITE_TITLE_SUFFIX = SITE_NAME
export const SITE_OG_IMAGE = '/og-image.png'
export const SITE_OG_IMAGE_ALT = '기술평가 통합 플랫폼 퍼블리싱 가이드'
export const SITE_ALLOW_INDEXING = false
// 검색 엔진 소유 확인 값(구글 서치 콘솔 · 네이버 서치어드바이저). 빈 값이면 태그를 넣지 않는다.
export const SITE_GOOGLE_VERIFICATION = ''
export const SITE_NAVER_VERIFICATION = ''

// 퍼블리싱 인덱스의 저장소·FE 전달용 링크 전용 설정 (Open Graph·사이트 메타데이터와 무관)
export const REPOSITORY_URL = process.env.NEXT_PUBLIC_REPOSITORY_URL ?? 'https://github.com/fromex-koh/kibo-ktop'
// [퍼블리싱 전용 끝]

// ─── 검색 노출(SEO) ───────────────────────────────────────────────
// [프론트엔드 연동] 아래 주소 · 묶음은 퍼블리싱 화면 구조 기준이다. 실제 서비스에서 맞출 것:
// 1. 주소가 바뀌면 page.tsx 의 createPageMetadata({path}) · PUBLIC_SCREEN_PATHS · page-descriptions.ts 키를 함께 바꾼다(yarn check:seo 로 확인).
// 2. 기업 · 기관에 내용이 같은 화면(약관 · 정책 · 플랫폼 소개)은 주소 하나로 합친다 — 대표 주소 · 사이트맵도 그 주소 하나.
// 3. 로그인해야 보는 화면 · 상태 화면(로그인 종료 등)은 NO_INDEX_METADATA 를 넣고 사이트맵에서 뺀다.
// 4. 오류 화면은 app/not-found.tsx(404) · error.tsx(500)로 연결하고 /corp · /org 의 확인용 주소(not-found · server-error · maintenance)는 지운다.

// 수집 거부 — 묶음이면 layout.tsx, 한 화면이면 page.tsx 의 metadata 에 넣는다.
//   한 화면 예: {...createPageMetadata({title, path}), ...NO_INDEX_METADATA}
// 지금: 로그인 후 · 리포트 묶음, 로그인 종료, 에러 · 점검 확인용 주소(404 · 500 · 점검), 가이드 · 퍼블리싱 인덱스.
export const NO_INDEX_METADATA: Metadata = {robots: {index: false, follow: false}}

// 로그인 후 묶음 안에 있지만 로그인 없이 보는 화면 — 묶음의 수집 거부를 그 화면만 푼다(지금: 가격정책).
// 로그인 전 묶음으로 옮기면 필요 없다. 사이트 전체 수집 금지(SITE_ALLOW_INDEXING=false)일 때는 아무것도 바꾸지 않는다.
export const PUBLIC_IN_MEMBER_GROUP_METADATA: Metadata = SITE_ALLOW_INDEXING
    ? {robots: {index: true, follow: true}}
    : {}

// 사이트맵에 넣는 로그인 없이 보는 화면(기업 · 기관을 뺀 주소). 각 page.tsx 의 path 와 같아야 한다(yarn check:seo 가 검사).
// 공지 상세처럼 글 번호가 붙는 주소는 sitemap.ts 에서 백엔드 목록으로 더한다.
const PUBLIC_SCREEN_PATHS = [
    '/home',
    '/platform/technology-evaluation',
    '/platform/patent-evaluation',
    '/platform/k-bigx-report',
    '/platform/carbon-neutrality',
    '/auth',
    '/guide',
    '/pricing',
    '/notice/announcements',
    '/notice/faq',
    '/notice/resources',
    '/terms',
    '/terms/k-bigx',
    '/privacy-policy',
    '/privacy-policy/easy-privacy-policy',
    '/credit-information-policy',
] as const

// 기업 · 기관 주소로 각각 넣는다.
const USER_TYPE_PATH_PREFIXES = ['/corp', '/org'] as const

// 기업에만 있는 로그인 없이 보는 화면(전체 주소). 사이트맵에 그대로 넣는다.
const CORP_ONLY_SCREEN_PATHS = ['/corp/home/technology-evaluation-model-selection'] as const

export const SITEMAP_PATHS = [
    ...USER_TYPE_PATH_PREFIXES.flatMap((prefix) => PUBLIC_SCREEN_PATHS.map((path) => `${prefix}${path}`)),
    ...CORP_ONLY_SCREEN_PATHS,
]

// ─── 외부 링크 ────────────────────────────────────────────────────

// 기술보증기금 대표 사이트 — 헤더·전체 메뉴의 외부 링크가 함께 쓴다.
export const KIBO_SITE_URL = 'https://www.kibo.or.kr/index.do'

// 기보 ONE 플랫폼 — 기업회원 로그인을 맡는 외부 사이트(중소벤처기업부 통합 인증).
// [프론트엔드 연동] 실제 로그인 진입 주소는 복귀 주소(redirect)·클라이언트 식별자가 붙은 형태라 백엔드에서 받는다.
// 여기 값은 화면 확인용 대표 주소다.
export const KIBO_ONE_PLATFORM_URL = 'https://www.kibo.or.kr/portal'

// ─── 구조화 데이터(JSON-LD) ───────────────────────────────────────
// 검색 결과에 보이는 기관 정보 — 이름은 서비스명, 다른 이름에 운영 기관(기술보증기금). 주소는 SITE_URL 을 쓴다.
export const SITE_ORGANIZATION = {
    name: 'K-TechON',
    alternateNames: ['KIBO', '기술보증기금', '기보'],
    logo: '/images/logo-kibo.svg',
} as const
