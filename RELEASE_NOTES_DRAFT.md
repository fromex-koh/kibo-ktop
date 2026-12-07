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

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] 접근성 검사 예외사항 — WAVE 등장 연출 대비 오류 추가

- 대상:
    - src/app/component-guide/(guide)/accessibility-exceptions/page.tsx
    - src/app/component-guide/(guide)/accessibility-exceptions/screen-message-list.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - WAVE 탭: '검사 시점' 분류 · [등장 연출] Very low contrast 섹션 추가(기업 · 기관 각 14건)
    - 화면별 검사 기록: 메인 홈 · 서비스 소개 4종 반영
- 확인 화면: [접근성 검사 예외사항](/component-guide/accessibility-exceptions)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b5be8988d4d3fa43adb7901f71a15b240fe2d1f6)
