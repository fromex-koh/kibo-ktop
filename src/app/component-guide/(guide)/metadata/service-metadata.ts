// [퍼블리싱 가이드 전용] 메타데이터 가이드의 "실제 서비스에 보이는 값" 을 만든다. 서비스 화면과 무관하다.
// 제목은 각 화면 page.tsx 의 createPageMetadata({title, path}) 를 읽고, 설명은 page-descriptions.ts 를 쓴다 — 손으로 옮겨 적지 않아 늘 코드와 같다.
import {readdirSync, readFileSync} from 'node:fs'
import {join} from 'node:path'
import {SITE_ORGANIZATION, SITEMAP_PATHS} from '@/constants/site'
import {findPageDescription} from '@/lib/page-metadata'
import {createSiteStructuredData} from '@/lib/structured-data'
// [원본 전용 시작] 원본 저장소의 src/constants/site.ts 는 퍼블리싱 가이드 사이트 값이라 서비스 값(handoff/site.ts)을 읽는다.
// 프론트엔드 전달본을 만들 때 이 구간은 src/constants/site.ts 의 값으로 바뀐다.
import {
    SITE_ALLOW_INDEXING,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_OG_IMAGE,
    SITE_OG_IMAGE_ALT,
    SITE_SHORT_NAME,
    SITE_TITLE_SUFFIX,
    SITE_URL,
} from '../../../../../handoff/site'
// [원본 전용 끝]

const APP_DIR = join(process.cwd(), 'src/app')
const PAGE_TITLE_PATTERN = /createPageMetadata\(\{\s*title:\s*'([^']*)',\s*path:\s*'([^']*)'/g
const CORP_PREFIX = '/corp'
const ORG_PREFIX = '/org'
// 태그 예시에 쓰는 화면 — 로그인 없이 보는 화면 하나 · 로그인 후 화면 하나.
const PUBLIC_EXAMPLE_PATH = '/corp/notice/faq'
const MEMBER_EXAMPLE_TITLE = '내 정보'

const listPageFiles = (dir: string): string[] =>
    readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
        const path = join(dir, entry.name)
        if (entry.isDirectory()) return entry.name === 'component-guide' ? [] : listPageFiles(path)
        return entry.name === 'page.tsx' ? [path] : []
    })

// 주소 → 화면 제목
const PAGE_TITLES = new Map(
    listPageFiles(APP_DIR).flatMap((file) =>
        [...readFileSync(file, 'utf8').matchAll(PAGE_TITLE_PATTERN)].map((match) => [match[2], match[1]] as const),
    ),
)

const toFullTitle = (title: string) => `${title} | ${SITE_TITLE_SUFFIX}`

export const SERVICE_SITE_URL = SITE_URL

// 사이트 공통 값 — 유관부서 확인용(코드 이름은 개발자 참고).
export const SERVICE_SITE_ROWS = [
    {key: 'name', cells: ['사이트 이름', SITE_NAME, 'SITE_NAME']},
    {key: 'title', cells: ['브라우저 탭 · 검색 결과 제목', toFullTitle('화면 이름'), 'SITE_TITLE_SUFFIX']},
    {key: 'description', cells: ['기본 설명(화면별 설명이 없을 때)', SITE_DESCRIPTION, 'SITE_DESCRIPTION']},
    {key: 'url', cells: ['서비스 주소', `${SITE_URL} (예시 — 배포 전 실제 주소로 교체)`, 'SITE_URL']},
    {
        key: 'image',
        cells: ['공유 이미지', `${SITE_OG_IMAGE} (1200×630, 대체 텍스트: ${SITE_OG_IMAGE_ALT})`, 'SITE_OG_IMAGE'],
    },
    {
        key: 'indexing',
        cells: ['검색 노출', SITE_ALLOW_INDEXING ? '허용(로그인 없이 보는 화면)' : '전체 거부', 'SITE_ALLOW_INDEXING'],
    },
    {
        key: 'organization',
        cells: [
            '검색 결과 기관 정보',
            `${SITE_ORGANIZATION.name} (다른 이름: ${SITE_ORGANIZATION.alternateNames.join(' · ')})`,
            'SITE_ORGANIZATION',
        ],
    },
]

// 검색에 노출하는 로그인 없이 보는 화면 — 사이트맵 순서. 기업 · 기관이 같으면 한 줄로 보인다.
export const SERVICE_SCREEN_ROWS = SITEMAP_PATHS.filter((path) => path.startsWith(CORP_PREFIX)).map((corpPath) => {
    const commonPath = corpPath.slice(CORP_PREFIX.length)
    const orgPath = `${ORG_PREFIX}${commonPath}`
    const corpTitle = PAGE_TITLES.get(corpPath) ?? '(제목 없음)'
    const corpDescription = findPageDescription(corpPath) ?? SITE_DESCRIPTION
    // 기업에만 있는 화면(CORP_ONLY_SCREEN_PATHS)은 기업 주소 그대로 보인다.
    if (!SITEMAP_PATHS.includes(orgPath))
        return {key: corpPath, cells: [toFullTitle(corpTitle), corpDescription, `${corpPath} (기업만)`]}
    const orgTitle = PAGE_TITLES.get(orgPath) ?? '(제목 없음)'
    const orgDescription = findPageDescription(orgPath) ?? SITE_DESCRIPTION
    return {
        key: commonPath,
        cells: [
            corpTitle === orgTitle
                ? toFullTitle(corpTitle)
                : `기업 ${toFullTitle(corpTitle)} · 기관 ${toFullTitle(orgTitle)}`,
            corpDescription === orgDescription ? corpDescription : `기업: ${corpDescription} / 기관: ${orgDescription}`,
            commonPath,
        ],
    }
})

const publicTitle = toFullTitle(PAGE_TITLES.get(PUBLIC_EXAMPLE_PATH) ?? '')
const publicDescription = findPageDescription(PUBLIC_EXAMPLE_PATH) ?? SITE_DESCRIPTION

// 화면 공유 카드 예 — Open Graph 가이드의 "화면 카드" 미리보기가 쓴다.
export const SERVICE_PUBLIC_CARD = {
    title: publicTitle,
    description: publicDescription,
    url: `${SITE_URL}${PUBLIC_EXAMPLE_PATH}`,
}
// 검색 결과 예시 — "K-TechON" 으로 검색했을 때 홈 + 하위 링크. 하위 링크는 검색엔진이 고르므로 예상 예시다.
const SERP_HOME_PATH = '/corp/home'
const SERP_SITELINK_PATHS = [
    '/corp/platform/technology-evaluation',
    '/corp/platform/patent-evaluation',
    '/corp/platform/k-bigx-report',
    '/corp/notice/announcements',
    '/corp/notice/faq',
] as const

export const SERVICE_SERP = {
    host: new URL(SITE_URL).host,
    siteName: SITE_SHORT_NAME,
    breadcrumb: [SITE_URL, ...SERP_HOME_PATH.split('/').filter(Boolean)].join(' › '),
    title: toFullTitle(PAGE_TITLES.get(SERP_HOME_PATH) ?? ''),
    description: findPageDescription(SERP_HOME_PATH) ?? SITE_DESCRIPTION,
    sitelinks: SERP_SITELINK_PATHS.map((path) => ({
        path,
        title: PAGE_TITLES.get(path) ?? '',
        description: findPageDescription(path) ?? SITE_DESCRIPTION,
    })),
}

export const SERVICE_TITLE_SUFFIX_LENGTH = ` | ${SITE_TITLE_SUFFIX}`.length

// 개발자용 — 화면 head 에 실제로 들어가는 태그(Next.js 출력 순서와 형식).
export const SERVICE_PUBLIC_TAGS = `<!-- 로그인 없이 보는 화면 예: ${PUBLIC_EXAMPLE_PATH} -->
<title>${publicTitle}</title>
<meta name="description" content="${publicDescription}"/>
<link rel="canonical" href="${SITE_URL}${PUBLIC_EXAMPLE_PATH}"/>
<meta property="og:title" content="${publicTitle}"/>
<meta property="og:description" content="${publicDescription}"/>
<meta property="og:url" content="${SITE_URL}${PUBLIC_EXAMPLE_PATH}"/>
<meta property="og:site_name" content="${SITE_NAME}"/>
<meta property="og:locale" content="ko_KR"/>
<meta property="og:image" content="${SITE_URL}${SITE_OG_IMAGE}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="${SITE_OG_IMAGE_ALT}"/>
<meta property="og:type" content="website"/>
<meta name="twitter:card" content="summary_large_image"/>
<!-- twitter:title · description · image 는 og 값과 같다 -->`

export const SERVICE_MEMBER_TAGS = `<!-- 로그인 후 화면 예: ${MEMBER_EXAMPLE_TITLE} -->
<title>${toFullTitle(MEMBER_EXAMPLE_TITLE)}</title>
<meta name="description" content="${SITE_DESCRIPTION}"/>
<meta name="robots" content="noindex, nofollow"/>`

export const SERVICE_ROBOTS_TXT = SITE_ALLOW_INDEXING
    ? ['User-Agent: *', 'Allow: /', `Sitemap: ${SITE_URL}/sitemap.xml`].join('\n')
    : ['User-Agent: *', 'Disallow: /'].join('\n')

export const SERVICE_SITEMAP_SAMPLE = `<url>
  <loc>${SITE_URL}${SITEMAP_PATHS[0]}</loc>
  <lastmod>배포(빌드) 시각</lastmod>
</url>
<!-- 로그인 없이 보는 화면 ${SITEMAP_PATHS.length}개 — 기업 · 기관 주소 각각(기업에만 있는 화면 포함). 실제 서비스에서는 실제 주소가 들어간다 -->`

export const SERVICE_STRUCTURED_DATA = JSON.stringify(
    createSiteStructuredData({
        siteUrl: SITE_URL,
        siteName: SITE_NAME,
        siteShortName: SITE_SHORT_NAME,
        siteDescription: SITE_DESCRIPTION,
        organization: SITE_ORGANIZATION,
    }),
    null,
    2,
)
