import type {Metadata} from 'next'

// 사이트 정보 · 공유 카드(Open Graph) · 검색 노출(SEO) · 구조화 데이터 값은 모두 이 파일에서 고친다.
// 화면별 제목 · 대표 주소는 각 page.tsx 의 createPageMetadata, 화면별 설명은 constants/page-descriptions.ts.

// ─── 사이트 값 ────────────────────────────────────────────────────
// 공유 이미지 파일: public/og-image.png(같은 이름으로 덮어쓰면 적용).
// [프론트엔드 연동] SITE_URL 은 예시 주소 — 배포 전 실제 주소로 바꾼다(대표 주소 · 사이트맵 · 공유 카드 · 구조화 데이터의 기준).
//   서버마다 주소가 다르면 환경변수(NEXT_PUBLIC_SITE_URL)로 받는다.
export const SITE_URL = 'https://example.com'
export const SITE_NAME = 'K-TechON 개방형 기술평가 플랫폼'
export const SITE_SHORT_NAME = 'K-TechON'
export const SITE_DESCRIPTION =
    '기업의 혁신성장역량, 기술사업성, 원천기술 특성을 평가하는 개방형 기술평가 플랫폼입니다.'
// 화면 제목 뒤에 붙는 이름 — 브라우저 탭 · 검색 결과 · 공유 카드에 "화면 이름 | K-TechON" 으로 보인다.
export const SITE_TITLE_SUFFIX = SITE_SHORT_NAME
export const SITE_OG_IMAGE = '/og-image.png'
export const SITE_OG_IMAGE_ALT = SITE_NAME
export const SITE_ALLOW_INDEXING = true // 운영 서버가 아닌 서버(개발 · 검수 등)는 false(전체 수집 거부)
// 검색 엔진 소유 확인 값(구글 서치 콘솔 · 네이버 서치어드바이저). 빈 값이면 태그를 넣지 않는다.
export const SITE_GOOGLE_VERIFICATION = ''
export const SITE_NAVER_VERIFICATION = ''

// 퍼블리싱 인덱스의 저장소 링크(메타데이터와 무관)
export const REPOSITORY_URL = 'https://github.com/fromex-koh/kibo-ktop'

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
