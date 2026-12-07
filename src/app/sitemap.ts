import type {MetadataRoute} from 'next'
import {SITE_ALLOW_INDEXING, SITE_URL, SITEMAP_PATHS} from '@/constants/site'

// /sitemap.xml — 화면 목록은 constants/site.ts 의 PUBLIC_SCREEN_PATHS. SITE_ALLOW_INDEXING=false 면 빈 목록.
// [프론트엔드 연동] 최종 수정일(lastModified)은 지금 빌드 시각(배포마다 전부 갱신)이다. 실제 수정일로 바꾼다:
// - 공지사항 · 자료실: 최신 글 등록일 / 약관 · 정책: 시행일
// - 공지 상세(글 번호 주소): 백엔드 글 목록으로 주소 · 수정일을 만들어 더한다
const BUILD_TIME = new Date()

const sitemap = (): MetadataRoute.Sitemap =>
    SITE_ALLOW_INDEXING ? SITEMAP_PATHS.map((path) => ({url: `${SITE_URL}${path}`, lastModified: BUILD_TIME})) : []

export default sitemap
