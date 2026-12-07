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

# 작업: 기술평가 소개 투자용 평가등급 선 색 통일

- 작업 성격: 색 값 변경 / 검토: 가볍게 — 토큰 1개 · 기술평가 소개만 영향

## [덮어쓰기]

### [스타일] tokens.json — 성장투자평점 선 색을 라이트 · 다크 같은 청록으로

- 대상: tokens.json
- 적용: 지정한 파일만 교체 후 yarn tokens 실행
- 내용:
    - intro-te-strand-growth 라이트: mint.700(#169f59) → extra.turquoise(#0fa5b5)
    - 다크 · 밸류업투자평점 선(iris #7b61ff)은 변화 없음
- 영향 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/21ec8be04251d76934ff538ce3b98d7f6b74f855)

# 작업: W3C 마크업 오류 수정 — 원 그래프 · 탭 패널

- 작업 성격: 마크업 교체 / 검토: 보통 — 원 그래프 태그 · CSS 선택자 변경, 화면 변화 없음

## [신규 추가]

### [설정] 원을 path 로 그리는 함수 추가

- 대상: src/lib/svg-circle-path.ts
- 적용: 신규 파일 추가
- 내용: circlePathD(cx, cy, r) — <circle> 과 같은 원을 <path> 의 d 값으로 반환
- 함께 작업: 아래 원 그래프 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/3163aae51d7e16130db502b32fd07461d9aaa872)

## [Diff 확인]

### [화면] 원 그래프 — <circle pathLength> 를 <path> 로 교체

- 대상:
    - src/components/custom/main-home-gallery.tsx
    - src/components/custom/intro-technology-evaluation-report.tsx
    - src/components/custom/intro-technology-evaluation-visuals.tsx
    - src/components/custom/intro-k-bigx-report-visuals.tsx
    - src/styles/intro-technology-evaluation.css
- 변경:
    - 도넛 · 진행 고리: <circle pathLength> → <path d={circlePathD(…)} pathLength>
    - 기술평가 도넛 CSS: & circle → & :is(circle, path)
- 결과: 화면 변화 없음 · W3C 'pathLength not allowed on circle' 14건 해결
- 영향 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/74954a41d793d03b1a61405bb1b042c0d59b9430)

### [화면] 기술평가 소개 활용 탭 — 탭 패널을 article 에서 div 로

- 대상: src/components/custom/intro-technology-evaluation-usage.tsx
- 변경: <article role="tabpanel"> → <div role="tabpanel">
- 결과: 화면 변화 없음 · W3C 'tabpanel on article' 2건 해결
- 영향 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/ad6784595f916096bacc0017058543658ec4b8e4)

# 작업: 서비스 소개 반복 그림 정지 버튼 삭제

- 작업 성격: 버튼 삭제 / 검토: 보통 — 정지 버튼 · prop · 문구 · 스타일 삭제, 마우스 올리면 멈춤은 유지

## [Diff 확인]

### [화면] K-BIGx 소개 — 03 카드 2장 정지 · 재생 버튼 삭제

- 대상:
    - src/components/custom/intro-k-bigx-report-visuals.tsx
    - src/content/service/intro-k-bigx-report.ts
- 변경:
    - LoopFigure: 정지 버튼 · 정지 상태 삭제
    - INTRO_BX_FLOW: pauseLabel · playLabel 삭제
- 결과: 마우스를 올리면 멈춤 · 동작 줄이기면 정지는 그대로
- 함께 작업: 위 '원 그래프' 카드와 같은 파일 · 그 카드 다음에 적용 · 아래 스타일 카드와 한 번에 적용
- 영향 화면: [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/0f2c2b3fdd7ea23695f6bfc2d047c1be58c9377a)

### [화면] 탄소중립 소개 — 반복 그림 정지 · 재생 버튼 삭제

- 대상:
    - src/components/custom/intro-carbon-neutrality-visuals.tsx
    - src/content/service/intro-carbon-neutrality.ts
- 변경:
    - StageFigure: 정지 버튼 · hasControl prop · 포커스 멈춤 삭제
    - INTRO_CN_MOTION 삭제
- 결과: 마우스를 올리면 멈춤 · 동작 줄이기면 정지는 그대로
- 함께 작업: 아래 스타일 카드와 한 번에 적용
- 영향 화면: [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/93435b5923d4a4e3d4ca76cdda9802a545ef012f)

## [덮어쓰기]

### [스타일] intro-layout.variants — 정지 버튼 스타일 삭제

- 대상: src/components/theme/intro-layout.variants.ts
- 적용: 지정한 파일만 교체
- 내용: 삭제: introPauseClassName
- 함께 작업: 위 K-BIGx · 탄소중립 카드와 한 번에 적용
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b6b1567232252cfc3c43d3955fa8d7faf52cec8e)

# 작업: 서비스 소개 맨 위로 버튼 추가

- 작업 성격: 공용 버튼 추가 / 검토: 가볍게 — 레이아웃에 공용 버튼 한 줄

## [Diff 확인]

### [화면] 서비스 소개 레이아웃 — 맨 위로 버튼 추가

- 대상:
    - src/app/(user-type)/corp/(service)/(logged-out)/platform/layout.tsx
    - src/app/(user-type)/org/(service)/(logged-out)/platform/layout.tsx
- 변경: ScrollToTopButton 추가(메인 홈과 같은 공용 버튼)
- 결과: 일정 높이 이상 내리면 오른쪽 아래에 표시 · 푸터가 보이면 숨김
- 영향 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [특허평가 소개 (기업)](/corp/platform/patent-evaluation) · [특허평가 소개 (기관)](/org/platform/patent-evaluation) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report) · [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/f2dfedb0d5094784962eb6ac8b9005a99ba0e684)

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] IntroScreens · ScrollToTopButton — 오늘 변경 반영

- 대상:
    - src/app/component-guide/(guide)/intro-screens/page.tsx
    - src/app/component-guide/(guide)/scroll-to-top-button/page.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - IntroScreens: 맨 위로 버튼 · 정지 버튼 없음 · 투자용 평가등급 선 색 · 원 그래프 path · tabpanel div 규칙 추가
    - ScrollToTopButton: 사용처에 서비스 소개 4화면 · 기업혁신성장 보고서 추가
- 확인 화면: [IntroScreens](/component-guide/intro-screens) · [ScrollToTopButton](/component-guide/scroll-to-top-button)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/dc74d76f17eb66025c13d8b1c3ca963790034675)
