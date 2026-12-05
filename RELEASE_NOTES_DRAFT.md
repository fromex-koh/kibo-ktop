# 다음 릴리스 변경사항

<!--
일반 변경사항은 불릿(-)으로 작성하세요.
아래 예시는 형식 안내용 주석이며 실제 릴리즈 내용으로 수집되지 않습니다.
프론트엔드 전달 항목은 ## 구분자, ### 작업명, - 라벨: 내용 순서로 작성하세요.
frontend-handoff에 실제 전달되는 파일의 변경만 작성하세요.
프로젝트 서비스 페이지가 아닌 퍼블리싱 가이드 관련 파일은 [덮어쓰기]로 분류하세요.
지워야 하는 파일·화면은 [삭제]로 따로 적으세요.
같은 작업의 카드는 # 작업: 작업 이름 아래에 모으고, 그 아래에서 ## 구분자부터 다시 씁니다.
# 작업: 바로 아래에 '- 작업 성격: <성격> / 검토: 가볍게|보통|꼼꼼히 — <설명>' 한 줄을 두면 작업 머리에 검토 배지로 보입니다.

## [Diff 확인]

### Header 반응형 개선
- 대상: src/components/composite/header.tsx
- 변경: 사용자 정보 영역 breakpoint 조정
- 결과: 768px 이상에서 사용자 정보 표시
- 커밋: [변경사항 보기](https://github.com/{organization}/{repository}/commit/{commit-hash})

## [신규 추가]

### EmailField 컴포넌트
- 대상: src/components/composite/email-field.tsx
- 적용: 신규 파일 추가

## [덮어쓰기]

### 문의 완료 화면
- 대상: src/components/custom/inquiry-complete
- 적용: 지정한 파일만 교체

컴포넌트 가이드 페이지는 `[페이지 제목](/component-guide/경로)` 형식으로 작성하면 새 창 링크로 표시됩니다.
릴리스 성공 후 내용은 자동으로 비워집니다.
-->

- 카드는 작업할 순서대로 나열했습니다.
- '한 번에 적용' 카드는 함께 넣어야 빌드됩니다.
- 적용 순서: 토큰 → 테마 → 헤더 · 푸터 → 화면

# 작업: 디자인 토큰 · 전역 스타일 교체

- 작업 성격: 토큰 추가 · 삭제 / 검토: 꼼꼼히 — 삭제된 토큰 · 클래스를 쓰는 곳이 없는지 확인

## [덮어쓰기]

### [스타일] tokens.json 교체 — 새 화면 토큰 추가 · 안 쓰는 토큰 삭제

- 대상:
    - tokens.json
    - scripts/build-tokens.mjs
- 적용: 지정한 파일만 교체 후 yarn tokens 실행
- 내용:
    - 추가: main-… · intro-… · glass-… · typo-intro-… · typo-main-… · typo-button-…
    - 삭제: semantic 49개(platform-… · service-hero-… · pill-tab-… 등)
    - 삭제: typo-hero-… · callout-… · rounded-glass · z-stack-…
    - 삭제: 높이 변형 pager-on · pager-off · landscape · stack-fallback(short: 만 남음)
    - semantic 값에서 mainpage 삭제(light · dark 만)
- 함께 작업: 아래 globals.css · cn 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/2797f10b95f81215479615cb67ce27429db4016d)

## [Diff 확인]

### [스타일] globals.css — 옛 메인 스타일 삭제 · 헤더 높이 유틸리티 추가

- 대상: src/app/globals.css
- 변경:
    - 삭제: mainpage: 변형 · 옛 메인 애니메이션 · StackPager 유틸리티
    - 추가: 헤더 높이 유틸리티(top-site-header · pt-site-header)
    - 추가: 앵커 이동 시 헤더 높이만큼 여백(scroll-padding)
    - 추가: 메인 홈 · 서비스 소개용 유틸리티(glass-surface · reveal-… 등)
- 함께 작업: 위 토큰 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/47c6b28dede7fe3117b0c6672e9b525259119a6a)

### [설정] cn 함수 — 새 토큰 클래스가 겹치지 않게 등록

- 대상: src/lib/utils.ts
- 변경: twMerge 에 segmented-… · glass-… · panel · popover 등록
- 함께 작업: 위 토큰 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/fbbff81dc5ab36db5c408f4c235c93f75b0117fc)

# 작업: [현업 요청사항] 메인페이지 전용 테마 없애기

- 작업 성격: 동작 변경 / 검토: 꼼꼼히 — 메인 홈도 테마 버튼을 따름(기본 다크)

## [Diff 확인]

### [컴포넌트] ThemeProvider — 메인 홈도 라이트 · 다크 전환

- 대상:
    - src/components/theme-provider.tsx
    - src/constants/theme.ts
- 변경:
    - 경로별 강제 테마 삭제
    - MAIN_PAGE_THEME 삭제
- 결과: 메인 홈도 테마 버튼으로 전환
- 함께 작업: 아래 삭제 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/9613dea10b20b2fe5b6e7f1bed9cf7dd5c02951c)

## [삭제]

### [설정] theme-routes.ts 삭제 — 경로별 강제 테마 제거

- 대상: src/constants/theme-routes.ts
- 적용: 파일 삭제
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/1f2069feabc43ac54da9c62ade10026b2c8e14c1)

# 작업: [현업 요청사항] 헤더 · 푸터 새 디자인 · 서비스명 K-TechON

- 작업 성격: 구조 · 동작 변경 / 검토: 꼼꼼히 — 메뉴 구성 · 계정 메뉴 · Footer prop 변경

## [신규 추가]

### [데이터] 새 로고 · 푸터 링크 데이터 추가

- 대상:
    - src/constants/site-logo.ts
    - src/components/composite/footer-info.ts
    - src/hooks/use-header-user-type.ts
    - src/styles/header-login.css
    - src/components/theme/page-layout.variants.ts
    - public/images/logo-k-techon.svg
    - public/images/logo-k-techon-white.svg
- 적용: 신규 파일 추가
- 내용:
    - site-logo: K-TechON 로고
    - footer-info: 푸터 링크 · 관련사이트 · 연락처
    - use-header-user-type: 헤더의 기업 · 기관 선택을 푸터가 따라감
- 함께 작업: 아래 헤더 · 푸터 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/335700b1fec0d3279c49b9d36e233eb50f995e79)

## [덮어쓰기]

### [스타일] 헤더 스타일 교체 — 메가 메뉴 · 계정 메뉴

- 대상: src/components/theme/header.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - 메가 메뉴 · 계정 메뉴 · 모바일 메뉴 스타일 추가
    - 삭제: headerMenuLabelClassName · headerHiddenWhenMenuOpenClassName
- 함께 작업: 아래 Header 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/32612d111dd0cdb34c2d4208d220a50f23ae86af)

## [Diff 확인]

### [컴포넌트] Header — 메가 메뉴 · 로그인 후 계정 메뉴로 변경

- 대상:
    - src/components/composite/header.tsx
    - src/constants/header-navigation.ts
- 변경:
    - GNB: 하위 메뉴를 묶음별로 보여 주는 메가 메뉴
    - 모바일: Sheet + 아코디언
    - 로그인 후: 계정 메뉴(이름 · 아이디 · 세션 연장 · 로그아웃)
    - 로그인 전: '로그인' 버튼 하나
    - lg 이상: 아래로 스크롤하면 헤더 숨김
    - 메뉴: '플랫폼 소개' → '서비스 소개', '알림마당' 추가
    - props: layout('grid' | 'fluid') 추가, HeaderUser.loginId 추가
- 연동: 계정 메뉴의 아이디 · 세션 연장에 로그인 · 세션 API 연결
- 확인 화면: [Header](/component-guide/header)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/c0fdfdbe4d49c717dcf47f9b7a1a1797f14ac935)

### [컴포넌트] Footer — variant prop 삭제 · 본문과 같은 폭

- 대상:
    - src/components/composite/footer.tsx
    - src/components/composite/page-layout.tsx
    - src/constants/preview-user.ts
- 변경:
    - Footer: variant prop · FooterVariant 타입 삭제
    - Footer: 안쪽 폭을 본문과 같은 grid-layout 으로
    - PageLayout: 헤더 layout 전달(서브 grid · 메인 fluid)
    - 미리보기 회원에 loginId 추가
- 결과: 헤더 · 푸터 폭이 본문과 맞음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b1d4a19d0705806e8b479edef3eb83197baf2cc2)

### [화면] 안내 · 약관 문구의 서비스명 K-TOP → K-TechON

- 대상:
    - src/components/custom/login-screen.tsx
    - src/components/custom/inquiry-form.tsx
    - src/content/service/consent-terms.ts
    - src/content/service/guide.ts
- 변경: 안내 · 약관 문구의 서비스명
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/0087d90d3746bf5722b9c166cf8ae6c6afa9ba88)

# 작업: [현업 요청사항] 검색 노출(SEO) 설정

- 작업 성격: 설정 추가 / 검토: 보통 — 배포 전 SITE_URL · 검색 소유 확인 값 입력

## [신규 추가]

### [설정] 화면 메타데이터 함수 · sitemap.xml 추가

- 대상:
    - src/lib/page-metadata.ts
    - src/lib/structured-data.ts
    - src/constants/page-descriptions.ts
    - src/app/sitemap.ts
    - scripts/check-seo-paths.mjs
    - public/og-image.png
- 적용: 신규 파일 추가
- 내용:
    - createPageMetadata: 제목 · 설명 · canonical · OG 생성
    - sitemap.xml: 로그인 없이 보는 화면
    - yarn check:seo: 공개 화면 경로 · 설명 검사
    - og-image.png: 링크 공유 시 보이는 이미지(1200×630)
- 할 일:
    - 공유 이미지를 바꾸려면 public/og-image.png 를 같은 이름 · 크기로 덮어쓰기
    - 공개 화면을 추가하면 page-descriptions.ts 에 설명 추가 후 yarn check:seo
- 함께 작업: 아래 사이트 설정 카드와 한 번에 적용
- 확인 화면: [메타데이터 (SEO)](/component-guide/metadata) · [Open Graph](/component-guide/open-graph)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/a044f7132fd9700e012c819592ddaf9e94e8181d)

## [Diff 확인]

### [설정] site.ts · robots — 서비스 주소 · 검색 소유 확인 설정

- 대상:
    - src/constants/site.ts
    - src/app/layout.tsx
    - src/app/robots.ts
    - src/app/page.tsx
    - package.json
- 변경:
    - site.ts: 제목 접미사 " | K-TechON", 수집 거부 메타데이터, 사이트맵 경로
    - layout: 검색 소유 확인 태그 · JSON-LD
    - robots: sitemap 주소 추가
    - package.json: check:seo 추가
- 할 일:
    - SITE_URL: 예시 주소(example.com)를 실제 서비스 주소로 변경
    - SITE_ALLOW_INDEXING: 개발 · 검수 서버는 false
    - SITE_GOOGLE_VERIFICATION · SITE_NAVER_VERIFICATION: 구글 서치 콘솔 · 네이버 서치어드바이저 등록 후 값 입력
    - yarn build · yarn start 후 /robots.txt · /sitemap.xml 을 열어 주소 확인
- 확인 화면: [메타데이터 (SEO)](/component-guide/metadata)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/6c113a234ce45ea82c7febf14a616d47c547148d)

### [화면] 화면마다 제목 · 설명 넣기 · 로그인 화면은 검색 제외

- 대상:
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/{auth,auth/agency-signup-guide,auth/find-account}/page.tsx
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/{guide,login-guide,login-end,credit-information-policy}/page.tsx
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/{terms,terms/k-bigx,privacy-policy,privacy-policy/easy-privacy-policy}/page.tsx
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/notice/{announcements,faq,resources}/page.tsx
    - src/app/(user-type)/corp/(service)/(logged-out)/home/technology-evaluation-model-selection/page.tsx
    - src/app/(user-type)/corp/(service)/(logged-out)/k-bigx-report/innovation-growth-report/login-guide/page.tsx
    - src/app/(user-type)/{corp,org}/(service)/(logged-in)/pricing/page.tsx
    - src/app/(user-type)/{corp,org}/{maintenance,not-found,server-error}/page.tsx
    - src/app/(user-type)/{corp,org}/(service)/(logged-in)/layout.tsx
    - src/app/(user-type)/org/(service)/(member-…)/layout.tsx
    - src/app/(user-type)/{corp,org}/(report)/layout.tsx
- 변경:
    - 공개 화면: createPageMetadata({title, path})
    - 로그인 후 · 회원 · 보고서 · 안내 화면: noindex
    - 가격정책만 로그인 후 묶음이지만 수집 허용
- 결과: 화면 변화 없음(head 태그만)
- 참고: 메인 홈 · 서비스 소개 page 의 메타데이터는 각 화면 카드에 포함
- 할 일:
    - 새 공개 화면: createPageMetadata({title, path}) 사용
    - 로그인해야 보는 새 화면: NO_INDEX_METADATA 넣기
- 확인 화면: [메타데이터 (SEO)](/component-guide/metadata)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/fae1a000a0013b7285b4073dbda5928a8f0d4ebf)

# 작업: [현업 요청사항] 메인 홈 새 디자인

- 작업 성격: 화면 전면 교체 / 검토: 꼼꼼히 — 새 파일 다수 · 영상 자산

## [신규 추가]

### [화면] 메인 홈 컴포넌트 · 영상 · 이미지 추가

- 대상:
    - src/components/custom/main-home-….tsx · .ts
    - src/components/theme/main-home….variants.ts · main-cta · round-arrow-link · scroll-text
    - src/styles/main-home….css · main-cta.css · round-arrow.css
    - src/components/composite/main-cta-link.tsx · round-arrow-link.tsx
    - src/components/custom/scroll-text.tsx · section-keyboard-nav.tsx · glass-refraction.ts
    - src/hooks/use-scroll-scene.ts · use-in-view-once.ts · use-list-swap-motion.ts · use-doc-metrics.ts
    - src/lib/user-type-href.ts · section-keys.ts
    - src/content/main/main-home.ts
    - public/videos/main(12MB) · public/images/main
- 적용: 신규 파일 추가
- 내용:
    - 스크롤 연출(동작 줄이기 설정이면 정지)
    - 히어로 영상: 자동재생이 막히면 첫 클릭 · 키 입력 때 재생
    - 히어로 영상 카드: 로드 순간 모서리가 바뀌며 번쩍이지 않게 첫 모양을 맞춤 · 영상은 서서히 나타남
    - 기업 · 기관 같은 화면(링크만 /org 로 바뀜)
- 함께 작업: 아래 메인 홈 화면 카드와 한 번에 적용
- 확인 화면: [메인 홈](/component-guide/main-home)
- 영향 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/285b77c682a6ac7e6f2cff874ab8c3661d98c4d5)

## [Diff 확인]

### [화면] 메인 홈 · 전체 메뉴 · 공지 팝업 화면을 새 메인 홈으로 연결

- 대상:
    - src/app/(user-type)/{corp,org}/home/page.tsx
    - src/app/(user-type)/{corp,org}/full-menu/page.tsx
    - src/app/(user-type)/{corp,org}/home-notice-popup/page.tsx
    - src/components/custom/home-notice-popup.tsx
    - src/components/custom/full-menu-auto-open.tsx
- 변경:
    - MainPageScreen → MainHomeScreen
    - 메타데이터: createPageMetadata · 전체 메뉴 · 공지 팝업은 noindex
- 영향 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/55e2e8d42c4f21ccae91e5175c1f3c3347fdddcb)

# 작업: [현업 요청사항] 서비스 소개 4화면 새 디자인 · 플랫폼 소개 화면 삭제

- 작업 성격: 화면 전면 교체 · 화면 삭제 / 검토: 꼼꼼히 — /platform 첫 화면 삭제

## [신규 추가]

### [화면] 서비스 소개 컴포넌트 · 이미지 추가

- 대상:
    - src/components/custom/intro-….tsx · deco-text.tsx
    - src/components/theme/intro-….variants.ts · platform-scroll-intro.variants.ts
    - src/styles/intro-….css
    - src/content/service/intro-….ts
    - public/images/service-intro
- 적용: 신규 파일 추가
- 내용:
    - 대상 화면: 기술평가 · 특허평가 · K-BIGx · 탄소중립 소개
    - 고정 연출은 xl · 높이 760 이상에서만
- 함께 작업: 아래 소개 화면 카드와 한 번에 적용
- 확인 화면: [IntroLayout](/component-guide/intro-layout) · [서비스 소개 화면](/component-guide/intro-screens)
- 영향 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [특허평가 소개 (기업)](/corp/platform/patent-evaluation) · [특허평가 소개 (기관)](/org/platform/patent-evaluation) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report) · [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/eb66e9d9174fc010a16c94345852987a10fd20cd)

## [Diff 확인]

### [화면] 서비스 소개 4화면 page 를 새 컴포넌트로 교체

- 대상:
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/platform/…/page.tsx(4화면)
    - src/app/(user-type)/{corp,org}/(service)/(logged-out)/platform/layout.tsx
    - src/components/custom/scroll-reveal.tsx
- 변경:
    - 4화면 본문을 intro-… 컴포넌트로 교체
    - 메타데이터: createPageMetadata 적용
    - 레이아웃: 맨 위로 버튼 → 키보드 구획 이동
    - ScrollReveal: revealMargin · isTitleExcluded prop 추가
- 영향 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [특허평가 소개 (기업)](/corp/platform/patent-evaluation) · [특허평가 소개 (기관)](/org/platform/patent-evaluation) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report) · [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/0ea3df8195b39ee6984963250d2eb923d8dec122)

## [삭제]

### [화면] 플랫폼 소개 화면(/platform) 삭제

- 대상:
    - src/app/(user-type)/corp/(service)/(logged-out)/platform/page.tsx
    - src/app/(user-type)/org/(service)/(logged-out)/platform/page.tsx
- 적용: 파일 삭제
- 결과: /corp/platform · /org/platform 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/f68006f95ed3a716615b2c6e799b83911077c84e)

# 작업: 공용 컴포넌트 옵션 추가 · 스크롤 동작 개선

- 작업 성격: 옵션 추가 · 동작 개선 / 검토: 보통 — 뒤로 가기 · 맨 위로 동작 변경

## [덮어쓰기]

### [스타일] SegmentedControl · Badge 새 variant · Button · FormTabs 스타일 수정

- 대상:
    - src/components/theme/segmented-control.variants.ts
    - src/components/theme/button.variants.ts
    - src/components/theme/badge.variants.ts
    - src/components/theme/form-tabs.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - SegmentedControl: matte variant 추가
    - Button plain: 포커스 테두리 모서리 둥글게
    - Badge: glass variant 추가
    - FormTabs: 모바일 고정 위치를 헤더 높이 토큰으로
- 함께 작업: 아래 SegmentedControl 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/335847e26fb2fdd05dafeeca9e581ee92f419acf)

## [Diff 확인]

### [컴포넌트] SegmentedControl — 미끄러지는 선택 표시(matte) 추가

- 대상: src/components/composite/segmented-control.tsx
- 변경: matte 일 때 선택 표시가 고른 칸으로 미끄러짐
- 결과: 기존 subtle · solid 는 그대로
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/f51d6583301a6d212c3b8f8a4180aabe840b51e0)

### [컴포넌트] 뒤로 가기 시 스크롤 위치 복원 · 맨 위로 버튼 반응 개선

- 대상:
    - src/components/composite/route-scroll-reset.tsx
    - src/components/composite/scroll-to-top-button.tsx
- 변경:
    - 링크 이동: 맨 위에서 시작
    - 뒤로 · 앞으로 가기: 떠날 때 스크롤 위치로 복원
    - 맨 위로 버튼: 한 번에 끝까지 이동, 휠 · 터치 · 키 입력 시 멈춤
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/3c1c538cb1b6ed37a79204ef49efe38cab1e6880)

### [화면] 목록 · 조회 화면 — 스크롤 이동 위치를 헤더 높이 기준으로

- 대상:
    - src/components/custom/evaluation-result-list.tsx
    - src/components/custom/org-evaluation-history-list.tsx
    - src/components/custom/k-bigx-report-history-list.tsx
    - src/components/custom/org-sub-account-list.tsx
    - src/components/custom/org-verification-application-list.tsx
    - src/components/custom/inquiry-list.tsx
    - src/components/custom/paid-service-history.tsx
    - src/components/custom/patent-grade-lookup.tsx
    - src/components/custom/innovation-growth-report-lookup.tsx
    - src/components/custom/verification-application-card.tsx
    - src/app/(user-type)/org/(service)/(logged-in)/batch-evaluation/evaluation-history-or-batch/batch-evaluation-form.tsx
    - src/app/(user-type)/org/(service)/(logged-in)/k-bigx-report/bulk-data-search/bulk-data-search-form.tsx
    - src/components/composite/mypage-sidebar.tsx
- 변경:
    - scroll-mt 를 작은 값으로(헤더 높이는 문서 여백이 맡음)
    - 마이페이지 사이드바: 헤더 높이 토큰 기준
- 결과: 화면 변화 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/ffff4a54f5bf09924c668a6d1ed8f727f24ff3c7)

# 작업: 폼 스크린리더 안내 보완

- 작업 성격: 접근성 속성 추가 / 검토: 보통 — 보이는 변화는 년월 칸 오류 문구 하나

## [Diff 확인]

### [컴포넌트] 이메일 · 파일 칸 스크린리더 연결 · 카드 제목 단계 옵션

- 대상:
    - src/components/composite/email-field.tsx
    - src/components/composite/file-upload.tsx
    - src/components/composite/file-upload-field.tsx
    - src/components/composite/attach-field.tsx
    - src/components/composite/form-tabs-submit.ts
    - src/components/composite/repeat-card.tsx
    - src/components/composite/section-header.tsx
    - src/components/composite/form-card.tsx
    - src/components/composite/mypage-form-card.tsx
    - src/components/custom/customer-consent-agreement.tsx
- 변경:
    - EmailField: label · labelledBy prop 추가(세 칸 그룹 이름)
    - 파일 칸: 지원 형식 안내를 스크린리더로 연결
    - 년월 칸: 미입력 시 '선택해 주세요' 문구
    - FormCard · MypageFormCard: titleAs 추가(h2 · h3 · h4)
    - SectionHeaderTitle: as 추가
- 결과: 기존 사용처 화면 변화 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/f79db45ae7dac68a2364cf520095eb5b51417be2)

### [컴포넌트] EvaluationModelCard — 안 쓰는 prop 2개 삭제

- 대상: src/components/custom/evaluation-model-card.tsx
- 변경: titleId · isArrowDesktopOnly 삭제
- 결과: 화면 변화 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/50fec0cc153d407dafee1a0ca23b60568fa5fab1)

# 작업: 코드 주석 정리

- 작업 성격: 주석만 수정 / 검토: 가볍게 — 동작 · 화면 변화 없음

## [Diff 확인]

### [컴포넌트] 차트 · 단계 이동 · 고정 사이드바 — 주석 문구 정리

- 대상:
    - src/components/custom/column-chart.tsx
    - src/components/custom/combo-value-chart.tsx
    - src/components/custom/distribution-curve-chart.tsx
    - src/components/custom/nested-column-chart.tsx
    - src/components/custom/rating-trend-chart.tsx
    - src/components/custom/word-cloud.tsx
    - src/components/composite/step-navigation.tsx
    - src/components/composite/sticky-sidebar.tsx
- 변경: 코드와 맞지 않거나 디자인 시안을 언급한 주석 수정
- 결과: 동작 변화 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/fe03bf71a1a89865765dca910c920905c75bf5e0)

# 작업: 안 쓰게 된 파일 삭제

- 작업 성격: 파일 삭제 / 검토: 가볍게 — import 하는 곳 없음

## [삭제]

### [컴포넌트] 옛 메인 홈 · 플랫폼 소개 컴포넌트 삭제

- 대상:
    - src/components/composite/rolling-accordion.tsx · self-diagnosis-input-header.tsx
    - src/components/custom/main-page-screen · main-page-header-state · main-second-section .tsx
    - src/components/custom/hero-section · hero-background · hero-stats-roller · animated-counter .tsx
    - src/components/custom/tech-eval-section · tech-eval-services · mobile-tech-eval-content · evaluation-model-tabs .tsx
    - src/components/custom/platform-intro · platform-intro-motion · platform-service-intro .tsx
    - src/components/custom/platform-carbon-neutrality · platform-k-bigx-report · platform-patent-evaluation .tsx
    - src/components/custom/ktrs-fm-structure-diagram · tech-index-structure-diagram · investment-model-structure-diagram · k-bigx-report-flow-diagram .tsx
    - src/components/custom/card-carousel · chip-marquee · stack-pager · procedure-steps · reveal .tsx
    - src/components/theme/{hero-section,hero-stats-roller,pill-tabs,stack-pager}.variants.ts
    - src/content/service/platform-{carbon-neutrality,intro,k-bigx-report,patent-evaluation,technology-evaluation}.ts
    - src/hooks/use-autoplay-pause.ts
    - src/styles/platform-intro.css
- 적용: 파일 삭제
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/2de61335ed4beb3f90f79966bb5fc555474a8654)

### [자산] 옛 메인 · 플랫폼 소개 이미지 · K-TOP 로고 삭제

- 대상:
    - public/images/main-hero · og-sample
    - public/images/platform-{carbon-neutrality,intro,k-bigx-report,patent-evaluation,technology-evaluation}
    - public/images/logo-ktop.svg · logo-ktop-white.svg
- 적용: 파일 삭제
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/6a54ef157a11d9a4e5f62be3a34dd2c8bc49885f)

# 작업: 탄소중립 소개 글자 대비 보완

- 작업 성격: 색 값 미세 조정 / 검토: 가볍게 — 원시 색 1개 · 탄소중립 소개만 영향

## [덮어쓰기]

### [스타일] tokens.json — 탄소중립 소개 보조 글자 대비 4.5:1 이상으로

- 대상: tokens.json
- 적용: 지정한 파일만 교체 후 yarn tokens 실행
- 내용:
    - extra.pale-sky: #6f7985 → #6b7581
    - 흰 카드 위 대비 4.42 → 4.68 (WAVE Very low contrast 해결)
    - 쓰는 곳: intro-cn-sub(라이트)뿐 · 다크는 변화 없음
- 함께 작업: 위 'tokens.json 교체' 카드와 같은 파일 · 그 카드에서 최종본으로 교체했다면 건너뛰어도 됨
- 영향 화면: [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b04a6d8850981bcab9a7cd5c0f739b3a477217d8)

# 작업: GNB 메가 메뉴 위치 개선

- 작업 성격: 동작 개선 / 검토: 보통 — 메뉴마다 하위 메뉴 위치가 달라짐

## [Diff 확인]

### [컴포넌트] Header — 하위 메뉴를 누른 메뉴 바로 아래에 표시 · 닫힐 때 잔상 제거

- 대상: src/components/composite/header.tsx
- 변경:
    - 하위 메뉴 열: 첫 메뉴 아래 고정 → 연 메뉴 글자 선에서 시작
    - 오른쪽 메뉴(알림마당 등)는 열이 GNB 끝을 넘지 않도록 왼쪽으로 당김 — 마지막 열 글자 끝 = GNB 끝
    - 닫히는 동안 위치를 그대로 유지 — 첫 메뉴 자리로 미끄러지던 잔상 제거
    - 위치는 --header-nav-x(useHeaderNavOffset)로 계산 — 스타일 · ui 셸 변경 없음
- 함께 작업: 위 'Header — 메가 메뉴 · 로그인 후 계정 메뉴로 변경' 카드 다음에 적용 · 같은 파일
- 영향 화면: 헤더가 있는 모든 화면 (xl 이상) · 예: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/4b43e631b8f98746753d92f46394c6bced44d0a2)

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] 컴포넌트 가이드 문서 형식 통일 · 새 문서 추가

- 대상:
    - src/app/component-guide/…
    - src/components/custom/guide-….tsx · props-table.tsx
    - src/lib/font-size-token.ts
    - src/constants/guide-sections.ts · publishing-guide.ts
    - src/components/composite/sidebar-layout.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - 전 문서: 같은 섹션 순서로 통일
    - 추가: 메인 홈 · IntroLayout · 서비스 소개 화면 · 메타데이터 · 비디오
    - 레이아웃 그리드 · 브레이크포인트: '새 창에서 미리보기' 버튼 · 미리보기 화면(component-guide/preview) 추가
    - 삭제: 옛 메인 · 플랫폼 소개 관련 문서 7개 · 데모
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/1d2aebd3703544396a3f85402a5bff09f9f9cf59)

### [문서] 퍼블리싱 인덱스 — 플랫폼 소개를 삭제 항목으로 표시

- 대상:
    - src/content/publishing-guide/publishing-index.json
    - src/content/publishing-guide/screen-registry.json
    - src/content/publishing-guide/screen-registry.generated.json
- 적용: 지정한 파일만 교체
- 내용: 플랫폼 소개를 '삭제된 항목'으로 표시
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/852243e722fc4dca8de6b44f830bf8e9ff969718)

### [문서] 접근성 검사 예외사항 — 기관 홈 예외 추가 · 삭제된 화면 표시

- 대상:
    - src/app/component-guide/(guide)/accessibility-exceptions/page.tsx
    - src/app/component-guide/(guide)/accessibility-exceptions/record-filter.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - 기관 홈 WAVE 기록: 꾸밈 영상(HTML5 video) · 중복 링크(Redundant link) 경고 추가
    - 고객사 요청 카드: '중복 링크 · Redundant link' 절 추가(실서버 참고 포함)
    - 플랫폼 소개 등 삭제된 화면: 행 빨간 바탕 · 화면명 · 경로 취소선, 화면 수에서 제외
- 함께 작업: 위 '컴포넌트 가이드 문서 형식 통일' 카드와 같은 파일 · 그 카드에서 최종본으로 교체했다면 건너뛰어도 됨
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/27b9908a509e29b62ef8eb6cbcc2aeeee17222c6)
