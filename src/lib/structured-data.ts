import {
    SITE_ALLOW_INDEXING,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_ORGANIZATION,
    SITE_SHORT_NAME,
    SITE_URL,
} from '@/constants/site'

// 구조화 데이터(JSON-LD) — 사이트(WebSite) · 기관(Organization). 검색 결과에 사이트 이름 · 기관 정보가 정확히 보이게 돕는다.
// 값은 constants/site.ts 에서 가져오므로 이 파일은 고치지 않는다. SITE_ALLOW_INDEXING=false 면 만들지 않는다.
// 확인: 배포 뒤 search.google.com/test/rich-results · validator.schema.org

type StructuredDataValues = {
    siteUrl: string
    siteName: string
    siteShortName: string
    siteDescription: string
    organization: {name: string; alternateNames: readonly string[]; logo: string}
}

// 값을 받아 JSON-LD 객체를 만든다 — 메타데이터 가이드도 같은 함수로 서비스 값 예시를 만든다.
export const createSiteStructuredData = ({
    siteUrl,
    siteName,
    siteShortName,
    siteDescription,
    organization,
}: StructuredDataValues) => {
    const organizationId = `${siteUrl}/#organization`
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': organizationId,
                name: organization.name,
                alternateName: organization.alternateNames,
                url: siteUrl,
                logo: `${siteUrl}${organization.logo}`,
            },
            {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                name: siteShortName,
                alternateName: siteName,
                url: `${siteUrl}/`,
                description: siteDescription,
                inLanguage: 'ko-KR',
                publisher: {'@id': organizationId},
            },
        ],
    }
}

// <script type="application/ld+json"> 에 넣을 문자열. '<' 를 바꿔 스크립트 태그가 끊기지 않게 한다(Next.js 권장).
export const SITE_STRUCTURED_DATA_JSON = SITE_ALLOW_INDEXING
    ? JSON.stringify(
          createSiteStructuredData({
              siteUrl: SITE_URL,
              siteName: SITE_NAME,
              siteShortName: SITE_SHORT_NAME,
              siteDescription: SITE_DESCRIPTION,
              organization: SITE_ORGANIZATION,
          }),
      ).replace(/</g, '\\u003c')
    : null
