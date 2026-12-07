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

# 작업: 헤더 로고 교체

- 작업 성격: 이미지 교체 / 검토: 가볍게 — 로고 파일 2개 · 크기 값 1개, 헤더 높이 · 배치 변화 없음

## [덮어쓰기]

### [이미지] 헤더 로고 — K-TechON 글자를 Pretendard Bold 로

- 대상:
    - public/images/logo-k-techon.svg
    - public/images/logo-k-techon-white.svg
    - src/constants/site-logo.ts
    - src/components/theme/header.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - 로고 글자: K-TechOn(Michroma · Unbounded) → K-TechON(Pretendard Bold, N 대문자)
    - 원본 크기: 286×34 → 269×34(SITE_LOGO_WIDTH 269)
    - KIBO 심볼 · 워드마크와 라이트 · 다크 색은 그대로
    - header.variants 는 주석의 로고 이름만 변경
- 결과: 헤더 로고 폭이 조금 좁아짐(높이 24 기준 약 202 → 190) · 헤더 높이와 배치는 그대로
- 영향 화면: 헤더가 있는 모든 서비스 화면(예: [메인 홈 (기업)](/corp/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation))
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/2840582cb32b312a7333ddb70200efdbac82bb9a)

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] Header · Image — 새 로고 반영

- 대상:
    - src/app/component-guide/(guide)/header/page.tsx
    - src/app/component-guide/(guide)/image/page.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - Header: 로고 원본 크기 269×34
    - Image: 로고 이름 K-TechON
- 확인 화면: [Header](/component-guide/header) · [Image](/component-guide/image)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/6881d92c2add6e73e7759ebc5267eb3de5efb4dd)
