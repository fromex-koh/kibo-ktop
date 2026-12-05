import type {MetadataRoute} from 'next'
import {SITE_ALLOW_INDEXING, SITE_URL} from '@/constants/site'

// /robots.txt — 전체 수집 허용 · 사이트맵 위치. 값은 constants/site.ts(이 파일은 고치지 않는다).
// 화면 단위 수집 거부는 각 layout · page 의 NO_INDEX_METADATA 가 맡는다.
const robots = (): MetadataRoute.Robots => ({
    rules: {
        userAgent: '*',
        ...(SITE_ALLOW_INDEXING ? {allow: '/'} : {disallow: '/'}),
    },
    ...(SITE_ALLOW_INDEXING ? {sitemap: `${SITE_URL}/sitemap.xml`} : {}),
})

export default robots
