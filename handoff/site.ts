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
