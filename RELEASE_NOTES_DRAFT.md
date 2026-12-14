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

# 작업: 메인 홈 — 아이폰 강제 종료 방지(그래픽 메모리 절약)

- 작업 성격: 동작 · 성능 개선 / 검토: 꼼꼼히 — 1023 이하는 1440 폭 그림을 받고, 노트북 속 화면(서비스 선택 · 서비스 화면 전환)의 흐림 효과를 모든 기기에서, 휴대폰에서는 노이즈를 뺌
- 현상: 출시 4년 이상 지난 아이폰(iPhone 14 Pro Max)의 Safari · Chrome 에서 메인 홈 테마를 바꾼 뒤 빠르게 스크롤하면 "문제가 반복적으로 발생했습니다" 화면이 뜨며 페이지가 강제로 다시 열림(최신 아이폰 아닌 기기에서 발생)
- 확인: 더 오래된 테스트폰(iPhone 12, 6년 전 출시)을 로컬에 연결해 디버깅 · 원인 확인 후 개선, 같은 기기에서 재현되지 않음을 확인
- 원인: 노트북 · 서비스 선택 화면 그림(2880 원본)과 겹쳐 합성되는 층이 그래픽 메모리를 많이 써, iOS 탭 메모리 한도(약 1.5GB)를 넘김

## [신규 추가]

### 메인 홈 서비스 화면 모바일 그림(1440 폭)

- 대상:
    - public/images/main/screen-tech-models-light-m.webp
    - public/images/main/screen-tech-models-dark-m.webp
    - public/images/main/screen-bigx-list-light-m.webp
    - public/images/main/screen-bigx-list-dark-m.webp
    - public/images/main/screen-carbon-intro-light-m.webp
    - public/images/main/screen-carbon-intro-dark-m.webp
- 적용: 신규 파일 추가
- 내용: 1023 이하 화면에서 2880 원본 대신 받는 1440 폭 그림
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/8400f90cac7034225dc028a859d91ff6440482be)

## [Diff 확인]

### 메인 홈 서비스 화면 그림 — 화면 폭별 한 장만 받기

- 대상:
    - src/components/custom/main-home-service-parts.tsx
    - src/components/custom/main-home-hero.tsx
    - src/components/custom/main-home-service-select.tsx
- 함께 작업: 한 번에 적용(위 신규 그림 필요)
- 변경:
    - service-parts: SERVICE_SCREENS 에 mobile 추가 · MainHomeScreenImage(<picture>) 신규
    - hero · service-select: 화면 그림 Image → MainHomeScreenImage
    - service-select: 조각 이동 translate3d → translate(2D)
- 결과: 모바일에서 화면 그림 메모리 약 4분의 1, 아이폰 Safari 에서 테마 전환 후 빠른 스크롤 시 강제 종료 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/04e6523629fb4b67e52f9cf8f77f6be463c76244)

### 메인 홈 화면 — 휴대폰에서 노이즈 끄기

- 대상: src/components/custom/main-home-screen.tsx
- 변경: 화면 루트 className 에 max-md:after:hidden · max-md:[&_.main-grain]:after:hidden 추가
- 결과: 휴대폰에서 화면 전체 · 카드 노이즈(혼합 모드)를 꺼 그래픽 메모리 평균 112MB → 75MB(아이폰 12), PC · 태블릿은 그대로
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/bdbbba537a3cc7c5160e97552135c9a1a82728e7)

### 서비스 선택 — 흐림 효과 빼기

- 대상:
    - src/styles/main-home-service-select.css
    - src/components/custom/main-home-service-select.tsx
- 함께 작업: 한 번에 적용
- 변경:
    - CSS: 카드 3장 · 다음 화면 조각의 filter: blur 삭제(모든 기기), 터치 기기(@media (pointer: coarse))는 조각 will-change 끔
    - service-select: 흐린 바탕 층(data-blur) · 흐림 진행 값(--sharp · --rt · REVEAL.blur · blurEnd · sharpEnd) 삭제
- 결과: 카드 · 조각이 흐렸다 선명해지는 대신 선명한 채 투명도 · 크기 전환으로 나타남. 움직임 · 순서 · 카드 펼침은 그대로, 그래픽 메모리 감소
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/1feba55013cfa496f4a55558b241f7c41d8fb640)

## [덮어쓰기]

### [스타일] 메인 홈 — 노트북 화면 그림 will-change 마우스 기기에서만 · 화면 전환 흐림 빼기

- 대상: src/components/theme/main-home.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - mainHeroPanelImageClassName — will-change 에 pointer-fine: 조건 추가
    - mainHeroPanelClassName — 서비스 화면 전환 흐림(blur-sm) 빼기, 10% 큰 상태에서 줄며 0.6초 교차하는 움직임은 그대로
- 확인 화면: 메인 홈(/corp/home · /org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/207ac6dc9a4e82111e4a934237854e587b16d304)

# 작업: 서비스 소개 — 아이폰 강제 종료 · 버벅임 개선(휴대폰 그래픽 메모리 절약)

- 작업 성격: 성능 개선 / 검토: 보통 — 휴대폰(768 미만)에서만 노이즈 · K-BIGx · 탄소중립 그림 속 흐림 · 마스크를 뺌, 애니메이션 · 글자 채움 · PC · 태블릿 화면은 그대로
- 현상: 아이폰 12 Safari 에서 K-BIGx 보고서 소개를 테마 전환 후 빠르게 스크롤하면 "문제가 반복적으로 발생했습니다" 화면이 뜨며 페이지가 다시 열림
- 원인: 줄여서 보여 주는 그림 무대 안에 흐림이 있으면 Safari 가 줄이기 전 크기로 그래픽 층을 만들어(그림 1장 30MB↑), Safari 그래픽 처리 메모리 한도(300MB)를 넘김
- 버벅임 · 메모리: K-BIGx 01 카드 부채꼴의 카드 묶음 마스크가 그래픽 메모리 30MB → 휴대폰에서 빼 165MB → 129MB(아이폰 12 측정). 탄소중립 '배출량 진단' 구간 5단계 띠의 흐림이 2400px 무대 크기 층을 만들어 → 휴대폰에서 빼 이 구간 190MB → 67MB
- 노이즈: 화면 전체 · 카드 노이즈가 혼합 모드(mix-blend)라 그래픽 층을 늘림 → 휴대폰에서 끄니 그래픽 메모리 평균(아이폰 12) 기술평가 70 → 37MB · 특허평가 75 → 43MB · K-BIGx 79 → 47MB · 탄소중립 94 → 52MB
- 배포용 빌드 확인: 배포용으로 빌드해 아이폰 12(iOS 27.2)로 메인 홈 · 소개 4화면을 테마 전환 후 끝까지 내렸다 올리기 3가지 속도로 시험 — 15회 모두 강제 종료 없음, 메모리는 개발 서버와 같음

## [Diff 확인]

### 탄소중립 소개 — 5단계 띠 흐림을 휴대폰에서 끄기

- 대상: src/styles/intro-carbon-neutrality.css
- 변경: .intro-cn-steps-blur 에 @variant max-md { backdrop-filter: none } 추가
- 결과: 휴대폰에서 '배출량 진단' 구간 그래픽 메모리 190MB → 67MB(아이폰 12), PC · 태블릿은 그대로
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/a5a11146bbe20b13f64fc9676fdca78a3901db3f)

## [덮어쓰기]

### [스타일] 서비스 소개 공용 — 휴대폰에서 노이즈 끄기

- 대상: src/components/theme/intro-layout.variants.ts
- 적용: 지정한 파일만 교체
- 내용: introMainClassName 에 max-md 조건 추가 — 화면 전체 노이즈(page-grain) · 박스 노이즈(intro-noise) · 특허 원그래프 윗면 노이즈 끄기
- 확인 화면: 서비스 소개 4화면(기업 · 기관)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/1df27ecbc6972906f1a541b612144707bb61238a)

### [스타일] K-BIGx 소개 그림 — 휴대폰에서 흐림 · 마스크 끄기

- 대상: src/components/theme/intro-k-bigx-report.variants.ts
- 적용: 지정한 파일만 교체
- 내용: max-md(768 미만)에서 그림 속 흐림 4곳(카드 아래 흐림 띠 · 보고서 구성 칩 · 분석 완료 요약 표 · 막대 판) · 01 부채꼴 카드 묶음 마스크 끄기 — 마스크 대신 흐림 띠에 바탕색 그러데이션
- 확인 화면: K-BIGx 보고서 소개(/corp/platform/k-bigx-report · /org/platform/k-bigx-report)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/008540c561dd6ff115b0c306a8596b18c9d1e2f4)

# 작업: 브라우저 상단 바 색 — 사이트 테마 따르기

- 작업 성격: 동작 변경 / 검토: 보통 — OS 설정 대신 사이트 테마 기준, meta 를 직접 관리 · 테마 전환 때 스크롤 1px 옮겼다 되돌림

## [Diff 확인]

### 상단 바 색(meta theme-color)을 테마에 맞추기

- 대상:
    - src/constants/theme.ts
    - src/app/layout.tsx
    - src/components/theme-provider.tsx
- 함께 작업: 한 번에 적용
- 변경:
    - constants/theme: DEFAULT_THEME · THEME_BROWSER_COLOR 추가(theme-provider 의 DEFAULT_THEME 이동)
    - layout: viewport.themeColor 삭제 · 첫 화면 meta 를 만드는 THEME_COLOR_SCRIPT 추가
    - theme-provider: 테마가 바뀌면 meta 를 새로 넣는 ThemeColorSync 추가 · 스크롤을 1px 옮겼다 되돌리는 nudgeScrollForTopColor 추가
- 결과: 아이폰 Safari 상단 바 색이 테마 전환에 바로 따라 바뀜(새로고침 불필요)
- 참고: iOS Safari 26 이상은 meta 대신 화면 위에 붙은 머리글 색을 상단 색으로 쓰고, 그 색을 스크롤할 때만 다시 읽음 → 테마를 바꾸면 스크롤을 1px 옮겼다 되돌려 다시 읽게 함(iOS 27.2 아이폰 12 확인)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/325be86d58d70d824f0806cf6d7370151f7f705f)

# 작업: 아이폰 상단 safe area(상태 표시줄 · 주소창 뒤) 비침 수정

- 작업 성격: 스타일 수정 / 검토: 보통 — 헤더 면 높이 · 전체 메뉴 열림 상태, 본문 바로가기 숨김 방식
- 수정 영역: 아이폰 Safari 화면 맨 위 safe area(상태 표시줄 · 주소창 뒤) — Safari 가 이 자리에도 페이지를 그려 본문 · 링크가 비쳤음. 안드로이드(삼성 인터넷 · Chrome)는 이 자리에 페이지를 그리지 않아 영향 없음

## [덮어쓰기]

### [스타일] 헤더 면 — 상단 safe area(상태 표시줄 · 주소창 뒤) 덮기

- 대상: src/components/theme/header.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - headerSurfaceClassName: 면을 헤더 아래 끝에서 위로 h-screen 만큼 늘려 상단 safe area 를 덮음(헤더 줄 높이 · 위치는 그대로)
    - 전체 메뉴(☰) 열림: 숨기지 않고 헤더 위쪽(상단 safe area)만 메뉴 면(90% · 흐림)으로 덮음
- 확인 화면: 아이폰 Safari 모바일 헤더 · 전체 메뉴 열기(라이트 · 다크)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/5dca531f21ab937341b01e415f013a8b5bc53161)

## [Diff 확인]

### 메인 홈 어두운 구간 머리글 바탕 위치

- 대상: src/styles/main-home.css
- 변경: .main-header-night 바탕을 header 대신 헤더 면 층에 깔고, 메가 메뉴 · 전체 메뉴가 열린 동안은 제외
- 결과: 메인 홈 어두운 구간(플랫폼 후반 ~ 푸터, 라이트 · 다크 공통)에서도 상단 safe area 가 머리글과 같은 어두운 바탕
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/258f11844f5d7636d358215198c745cc55a0a107)

### 본문 바로가기 — 상단 safe area 에 비치지 않게 숨기기

- 대상: src/components/composite/skip-nav.tsx
- 변경: 평소 not-focus:sr-only 로 숨김
- 결과: 아이폰 상단 safe area 에 링크가 비치지 않음, Tab 초점 시 그대로 나타남
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/4737aa6bd28176650a2c8af3b749a30621b08a22)

# 작업: 아이폰 Safari 하이드레이션 오류 · 메뉴 전환 겹침 수정

- 작업 성격: 버그 수정 / 검토: 가볍게 — 한두 줄 추가

## [Diff 확인]

### 전화번호 · 주소 자동 링크 끄기

- 대상: src/lib/page-metadata.ts
- 변경: formatDetection(telephone · email · address: false) 추가
- 결과: iOS Safari 가 숫자를 링크로 바꿔 생기던 하이드레이션 오류 없음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/9c2263f4db181ca042243d99f12cd2acf42a38cc)

### 기업 ↔ 기관 전환 때 메뉴 글자 겹침

- 대상: src/hooks/use-list-swap-motion.ts
- 변경: 다시 붙인 요소의 등장 애니메이션 취소(getAnimations().cancel())
- 결과: 전체 메뉴에서 빠지는 항목 · 들어오는 항목 글자가 두 겹으로 보이지 않음
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/efea2b0b5e5adc8cf806cd5ba6ecb1eee45d2521)

# 작업: 메인 홈 · 서비스 소개 제목 — Safari · Chrome 줄바꿈 통일

- 작업 성격: 스타일 · 문구 데이터 수정 / 검토: 보통 — 글자 연출 제목 전체에 적용, 문구는 같음
- 현상: 아이폰 Safari 에서 제목이 Chrome 과 다른 자리에서 갈라짐(예: '복잡한 / 계산 없이 / 쉽게 / 시작합니다', '한 / 곳에서')
- 원인: 글자 연출용 조각 묶음이 inline 이라 Safari 의 text-balance 가 짧은 줄도 가르고, 조각 사이 커닝을 Chrome 만 넣어 글자 폭이 달랐음

## [덮어쓰기]

### [스타일] 글자 연출 — 조각 묶음 block · 커닝 끔

- 대상: src/components/theme/scroll-text.variants.ts
- 적용: 지정한 파일만 교체
- 내용: scrollTextLinesClassName(block [font-kerning:none]) 추가
- 확인 화면: 메인 홈 · 서비스 소개 4종 제목(아이폰 Safari · Chrome 390 폭에서 22개 제목 줄바꿈 같음)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/cd87eaa7b22d955abd1e58bce0b6d42d436bf49f)

## [Diff 확인]

### 글자 연출 — 조각 묶음에 스타일 연결

- 대상: src/components/custom/scroll-text.tsx
- 함께 작업: 위 scroll-text.variants.ts 와 한 번에 적용
- 변경: aria-hidden 조각 묶음 span 에 scrollTextLinesClassName 추가
- 결과: ScrubText · SplitText 제목이 Safari · Chrome 에서 같은 자리에서 줄바꿈
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/2ce5ed41db9ccb368c54096c1d0099182d22fb8f)

### 소개 제목의 한 글자 단어를 다음 단어와 붙이기

- 대상:
    - src/content/service/intro-carbon-neutrality.ts
    - src/content/service/intro-more.ts
    - src/content/service/intro-k-bigx-report.ts
    - src/content/service/intro-patent-evaluation.ts
    - src/content/service/intro-technology-evaluation.ts
- 변경: titleLines 의 '한 곳에서' · '한 번에' · '한 권으로' · '세 가지' · '수 있는' 등 공백을 \u00A0 로 바꿈
- 결과: '한 곳에서' · '세 가지' 같은 말이 어느 브라우저에서도 함께 넘어감(화면낭독기 문장은 같음)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/4c555507054b7c3f65932ffb50404f9fc9617042)

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] Image · SkipNav · Header · ThemeToggle · 메타데이터 · MainHome · 모션 · IntroScreens

- 대상:
    - src/app/component-guide/(guide)/image/page.tsx
    - src/app/component-guide/(guide)/skip-nav/page.tsx
    - src/app/component-guide/(guide)/header/page.tsx
    - src/app/component-guide/(guide)/theme-toggle/page.tsx
    - src/app/component-guide/(guide)/metadata/page.tsx
    - src/app/component-guide/(guide)/main-home/page.tsx
    - src/app/component-guide/(guide)/motion/page.tsx
    - src/app/component-guide/(guide)/intro-screens/page.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - [이미지 (Image)](/component-guide/image): 메인 홈 모바일 그림(-m) 추가 · 문구 간결하게 정리
    - [SkipNav](/component-guide/skip-nav): 숨김 방식(sr-only)
    - [Header](/component-guide/header): 상단 자리 덮는 면 · 전체 메뉴 열림 동작
    - [ThemeToggle](/component-guide/theme-toggle): 기본 테마 · 상단 바 색 · iOS Safari 26 이상 상단 색 다시 읽기
    - [메타데이터 (SEO)](/component-guide/metadata): format-detection · theme-color
    - [MainHome](/component-guide/main-home): MainHomeScreenImage · 노트북 속 화면 흐림 효과 뺌 · 휴대폰 노이즈 끔(page-grain · main-grain)
    - [모션 (Motion)](/component-guide/motion): 글자 연출 줄바꿈 규칙(\u00A0 · 커닝 끔)
    - [IntroScreens](/component-guide/intro-screens): 휴대폰 노이즈 끔(page-grain · intro-noise)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/e8e0b4e6f4a5222985b91b53e52e1ddb54c21ede)
