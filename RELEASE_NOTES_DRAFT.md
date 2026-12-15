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

# 작업: [현업 요청사항] 헤더 — 로고 아래 'K-TOP의 새로운 이름' 흐르는 문구 추가 · 로고 교체 · GNB 점 정리

- 작업 성격: 고객사 요청(긴급) · 헤더 요소 추가 / 검토: 보통 — 로고 바로 아래에 좌우로 흐르는 문구 띠를 새로 넣음, 함께 로고 그림 교체 · 로고 높이 모든 화면 20
- 요청: 'K-TOP의 새로운 이름' 문구를 로고보다 작은 글씨로 좌우로 흐르게 반영 — 위치는 로고 아래로 정함
- 함께 고친 것: [현업 요청사항] GNB · 전체 메뉴에 마우스를 올리기만 해도 현재 위치 점이 붙던 것(점은 현재 위치에만, Bold 는 유지) · 흐르는 문구 구분점(·)이 투명도 50% 라 명도 대비 오류였던 것(글자와 같은 색으로, 라이트 6.5:1 · 다크 8.5:1)
- 확인 화면: 헤더가 있는 모든 서비스 화면(예: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)) — PC · 태블릿 · 모바일, 라이트 · 다크, GNB · 전체 메뉴(☰) hover

## [Diff 확인]

### globals.css — 흐르는 문구 애니메이션 · 기술평가 막대 격자

- 대상: src/app/globals.css
- 변경:
    - @theme 에 --animate-marquee-notice(marquee 12s linear infinite) 추가
    - grid-template-columns intro-te-compare · intro-te-compare-compact 삭제, intro-te-count(160 | 막대) · intro-te-count-bar(막대 | 48) 추가(아래 기술평가 소개 작업용)
- 결과: animate-marquee-notice · grid-cols-intro-te-count · grid-cols-intro-te-count-bar 사용 가능
- 확인 화면: 흐르는 문구 [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · 막대 격자 [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) 02 신속표준모형
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/e43315c8b1d7547251fd3ac06f013cb7fa537c40)

## [덮어쓰기]

### [스타일] 로고 아래 흐르는 문구 · 로고 높이 20 · GNB 점

- 대상: src/components/theme/header.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - headerLogoBlockClassName · headerLogoNotice* 추가 — 로고 아래 11 크기 흐르는 문구 띠, 양 끝 그라데이션, 마우스 올리면 멈춤, 동작 줄이기 설정이면 흐르지 않음, 구분점(·)은 글자와 같은 색
    - headerLogoImageClassName — 로고 높이를 모든 화면 20 으로(md 24 삭제)
    - headerNavLabelClassName · headerDrawerTriggerLabelClassName · headerDrawerLinkClassName — hover · 키보드 포커스 · 메가 메뉴 열림 때 점 삭제(Bold 는 유지)
- 확인 화면: 헤더가 있는 모든 서비스 화면(예: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)) — PC · 태블릿 · 모바일, 라이트 · 다크, GNB · 전체 메뉴(☰) hover
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/178a1aacf1b417980ea08588fede8bb4bd496966)

## [Diff 확인]

### 헤더에 흐르는 문구(LogoNotice) 넣기

- 대상: src/components/composite/header.tsx
- 함께 작업: 위 header.variants.ts · globals.css 와 한 번에 적용
- 변경: LOGO_NOTICE_TEXT · LogoNotice 추가, 로고 묶음(p)에 headerLogoBlockClassName 적용 후 로고 링크 아래 LogoNotice 배치
- 결과: 로고 아래 'K-TOP의 새로운 이름 · …' 이 왼쪽으로 흐름, 화면 낭독기에는 한 번만 읽힘(반복분 aria-hidden)
- 확인 화면: 헤더 로고 아래 — [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/0de1da2706dc17b976b279cdf0575411dc092597)

## [덮어쓰기]

### 로고 그림 교체(운영 사이트 로고)

- 대상:
    - public/images/logo-k-techon.svg
    - public/images/logo-k-techon-white.svg
- 적용: 지정한 파일만 교체
- 내용: 운영 사이트(kibo.or.kr/ktop) 헤더 로고로 교체(원본 222×36 · 라이트 남색 · 다크 흰색, 연두 사선은 공통)
- 확인 화면: 헤더 로고(라이트 · 다크) — [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/6fa4746940cdb4945c66311672f1b23627f092b5)

## [Diff 확인]

### 로고 크기 상수를 새 그림에 맞춤

- 대상: src/constants/site-logo.ts
- 함께 작업: 위 로고 그림과 한 번에 적용
- 변경: SITE_LOGO_WIDTH 269 → 222 · SITE_LOGO_HEIGHT 34 → 36, 로고 설명 주석 갱신
- 결과: 새 로고 비율대로 표시(높이 20 · 폭 약 123)
- 확인 화면: 헤더 로고 — [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b82ecdacae89f26defeafec393b3a6a01b1b15d4)

# 작업: [현업 요청사항] 푸터 — 저작권 문구 교체

- 작업 성격: 문구 수정 / 검토: 가볍게 — 한 줄 변경

## [Diff 확인]

### 저작권 문구 교체

- 대상: src/components/composite/footer-info.ts
- 변경: CONTACT.copyright 를 'Copyright © Kibo.or.kr All rights reserved.' 로 교체(기술보증기금 누리집 푸터 표기 기준)
- 결과: 서비스 푸터 · 메인 홈 푸터 저작권 줄이 함께 바뀜
- 확인 화면: 서비스 푸터 [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · 메인 홈 푸터 [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/e655f086b70e8228bc2c5e5c5689c3cc9d250ec6)

# 작업: [현업 요청사항] 다크 모드 — 그림자 · 모달 뒤 막을 흰색에서 검정으로

- 작업 성격: 고객사 요청 · 토큰 값 수정 / 검토: 보통 — 다크 값만 바뀜, 라이트는 그대로
- 현상: 다크 모드에서 떠 있는 패널 그림자와 모달 뒤 막이 흰색으로 깔려 화면이 뿌옇게 보임
- 기준: 헤더 프로필 메뉴 패널 그림자(shadow-popover)가 다크에서도 검정인 것에 맞춤

## [Diff 확인]

### tokens.json — 다크 그림자 · 오버레이 · 기술평가 · 스크롤 안내 글자

- 대상: tokens.json
- 변경:
    - effect.shadow — sm 흰 10% → 검정 25% · md 흰 25% → 검정 50% · lg 흰 50% → 검정 75%
    - overlay — sm · md · lg · xl 다크 값을 흰색에서 라이트와 같은 검정(10 · 25 · 50 · 75%)으로
    - typography — intro-te-count-name-bold · intro-te-time-label-semibold · intro-te-time-value-bold · intro-te-time-value-on-bold 추가, intro-compare-* 4개 삭제(아래 기술평가 소개 작업용)
    - letterSpacing.caps(1.4) · typography.main-scroll-cue-bold(10 · bold · 자간 caps) 추가(아래 메인 홈 작업용)
- 결과: yarn tokens 로 tokens.css 재생성
    - 다크 모드에서 셀렉트 · 콤보박스 · 드롭다운 · 팝오버 그림자와 다이얼로그 · 시트 · 홈 공지 팝업 뒤 막이 검정으로 깔림
    - typo-intro-te-count-* · typo-intro-te-time-* · typo-main-scroll-cue-bold 사용 가능
- 확인 화면: 다크 모드 모달 뒤 막 [홈 공지 팝업 (기업)](/corp/home-notice-popup) · [홈 공지 팝업 (기관)](/org/home-notice-popup) · 그림자와 막 [그림자 (Shadow)](/component-guide/shadow) · [오버레이 (Overlay)](/component-guide/overlay) · 글자 토큰 [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/006cda453b3036f7a0f23d5815e9d87fae6a831b)

# 작업: [현업 요청사항] 로그인 — 기업회원 카드 문구 정리

- 작업 성격: 고객사 요청 · 문구 수정 / 검토: 가볍게 — 기업회원 카드 문구 위치만 바뀜

## [Diff 확인]

### 기업회원 카드 — 부제 줄이고 버튼 아래 안내를 위 상자로 옮김

- 대상: src/components/custom/login-screen.tsx
- 변경:
    - CORP_SUBTITLE 에서 '(중소벤처기업부 통합 인증 서비스)' 삭제
    - 버튼 아래 안내(CORP_CTA_NOTE · CORP_CTA_NOTE_SECOND)를 지우고 같은 내용을 위 안내 상자(CORP_NOTICE_ITEMS) 세 번째 줄로 옮김
- 결과: 로그인(/corp/auth · /org/auth) 기업회원 카드 — 부제 짧아짐, '기보 ONE 로그인' 버튼 아래 문구 없음, 주소가 든 줄은 좁은 화면에서 넘치지 않게 줄바꿈
- 확인 화면: [로그인 (기업)](/corp/auth) · [로그인 (기관)](/org/auth)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/f978c54b5832fd2fd40a7ffadd66a358648eb4ad)

# 작업: 서비스 소개 — 모바일에서 한 단어만 다음 줄로 떨어지는 줄바꿈 수정

- 작업 성격: 줄바꿈 수정 / 검토: 가볍게 — 문구 그대로, 모바일(좁은 화면)에서만 줄 모양이 바뀜 · 태블릿 · PC 는 그대로
- 현상: <br /> 로 정해 둔 설명 줄이 좁은 모바일에서 넘쳐 한 단어만 다음 줄로 떨어짐

## [덮어쓰기]

### [스타일] 줄 감싸는 클래스(introLineClassName) 추가

- 대상: src/components/theme/intro-layout.variants.ts
- 적용: 지정한 파일만 교체
- 내용: introLineClassName(inline-block text-balance) 추가 — 폭이 되면 그 줄 그대로, 넘칠 때만 그 줄 안에서 고르게 나뉨
- 확인 화면: 모바일 폭에서 [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/d6813a22079427134293d8635a9082a7aee87ad6)

## [Diff 확인]

### 탄소중립 · K-BIGx 소개 — 설명 줄 감싸기

- 대상:
    - src/components/custom/intro-carbon-neutrality.tsx
    - src/components/custom/intro-k-bigx-report.tsx
- 함께 작업: 위 intro-layout.variants.ts 와 한 번에 적용
- 변경:
    - 탄소중립: 설명 두 곳(leading · check)의 각 줄을 <span className={introLineClassName}> 으로 감쌈
    - K-BIGx: 검색 그림 설명(captionLines)의 각 줄을 같은 방식으로 감쌈
- 결과: 360 · 320 폭에서 한 단어만 떨어지던 줄이 고르게 나뉨. 기술평가 소개 히어로 설명은 아래 기술평가 작업 카드에 함께 있음
- 확인 화면: 모바일 폭에서 [탄소중립 소개 (기업)](/corp/platform/carbon-neutrality) · [K-BIGx 소개 (기업)](/corp/platform/k-bigx-report) · [탄소중립 소개 (기관)](/org/platform/carbon-neutrality) · [K-BIGx 소개 (기관)](/org/platform/k-bigx-report)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/5883997c0b2328fc8aff62f5b72838ff42544789)

# 작업: [현업 요청사항] 기술평가 소개 — 신속표준모형 섹션 추가 · 평균 비교 삭제 · 문구 수정

- 작업 성격: 고객사 요청 · 콘텐츠 추가 / 삭제 · 문구 수정 / 검토: 꼼꼼히 — 새 섹션(움직이는 그림 2개)이 들어가고 항목 하나가 빠짐
- 요청: 기술평가 소개 텍스트 내용 및 일부 콘텐츠 삭제 · 추가(현업 코멘트 8건)
- 확인 화면: 서비스 소개 > 기술평가 — [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 반영 위치: 글자 토큰(tokens.json)은 위 '다크 모드 — 그림자 · 모달 뒤 막' 작업, 막대 격자(globals.css)는 위 '헤더 — 로고 아래 흐르는 문구' 작업 카드에 함께 있음

## [덮어쓰기]

### [스타일] 신속표준모형 그림 추가 · 평균 비교 그림 삭제

- 대상: src/components/theme/intro-technology-evaluation.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - introTeCount* 추가 — 평가 항목수 막대(왼쪽부터 자람, 강조 줄 파랑)
    - introTeTime* 추가 — 예상 평가 시간 원 두 개(강조 원이 더 큼) · 화살표 · 끝날 때 톡
    - introTeCompare* 삭제
- 확인 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) 02 신속표준모형
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/064653cc325ed7a130213afa3328445bbc13af60)

## [Diff 확인]

### 문구 · 그림 데이터 수정(현업 코멘트 8건)

- 대상: src/content/service/intro-technology-evaluation.ts
- 변경:
    - INTRO_TE_KTRS_FM · INTRO_TE_KTRS_FM_COUNT · INTRO_TE_KTRS_FM_TIME 추가(제목 · 설명 · 항목 2개 · 항목수 31 · 21 · 10 · 시간 30분 → 5분)
    - INTRO_TE_TECH_INDEX — 지수 제목 '혁신성장역량지수(0~100점)' · 지수 설명 · 4대 부문 설명 교체, compare 항목 삭제
    - INTRO_TE_COMPARE 삭제
    - INTRO_TE_INVESTMENT — 제목 '전문가와 AI가 함께 분석한 / 투자용 평가등급을 제공합니다' · 그림 '세 가지 등급으로 확인합니다' · 카드 '~확인할 수 있습니다'
    - INTRO_TE_GUIDE — 투자모형 결과 '~확인할 수 있습니다'
- 결과: 현업 코멘트 8건 문구 반영
- 확인 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b7287177ad29fb8140b172e902966635c6910738)

## [Diff 확인]

### 그림 컴포넌트 — 신속표준모형 추가 · 평균 비교 삭제

- 대상: src/components/custom/intro-technology-evaluation-visuals.tsx
- 함께 작업: 위 variants · content 와 한 번에 적용
- 변경: KtrsFmCountFigure · KtrsFmTimeFigure 추가, CompareFigure 삭제
- 결과: 항목수 막대는 화면에 들어오면 자라고, 시간 원은 들어올 때마다 0부터 함께 채워지며 숫자가 오름(5분 원이 먼저 끝남). 동작 줄이기면 처음부터 완성 모습
- 확인 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) 02 신속표준모형
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/b815d87f0ddc779dc1a6b3848a2b6ad36251b45c)

## [Diff 확인]

### 화면에 02 신속표준모형 섹션 넣기

- 대상: src/components/custom/intro-technology-evaluation.tsx
- 함께 작업: 위 visuals · intro-layout.variants.ts 와 한 번에 적용
- 변경:
    - '보고서로 바로 확인합니다' 다음에 #ktrs-fm 섹션(IntroSplit + 항목 2개) 추가 — 설명은 PC 에서 한 줄
    - 혁신성장역량 세 번째 항목 '중소기업 평균과 비교' 삭제
    - 히어로 설명 줄을 introLineClassName 으로 감쌈(좁은 모바일 줄바꿈)
- 결과: 순서 = 세 가지 평가모형 → 신청 절차 → 보고서 → 02 신속표준모형 → 03 혁신성장역량 → 04 투자용 평가등급
- 확인 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) 02 신속표준모형
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/3bde0c0bad3a24f3d07fe1b8dbc3947e80a6ff95)

# 작업: [현업 요청사항] 기술평가 소개 — Tech-Index 원 색을 라이트 · 다크 같은 초록으로

- 작업 성격: 고객사 요청 · 색 수정 / 검토: 가볍게 — 원 한 개 · 글자 한 개 색만 바뀜
- 요청: '평가가 끝나면 보고서로 바로 확인합니다' Tech-Index 원형 차트를 라이트 · 다크 모두 같은 초록으로

## [Diff 확인]

### Tech-Index 원 · '양호' 글자 색 고정

- 대상: src/styles/intro-technology-evaluation.css
- 변경: .intro-te-donut 의 원(.intro-te-value) 선 색 var(--ds-mint-700) → var(--raw-mint-700), '양호' 글자 var(--color-success) → var(--raw-mint-700) · 주석의 '폰' → '모바일'
- 결과: 라이트 · 다크 모두 같은 초록(#169f59) — 다크에서 옅은 민트로 바뀌던 원이 라이트와 같은 초록으로 보임
- 확인 화면: [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) Tech-Index 원(라이트 · 다크)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/e8696c47a70149f78e0212ca0fc7eb68d9187abc)

# 작업: 모바일 기준 미디어 쿼리를 공용 상수로 모으기(화면 변화 없음)

- 작업 성격: 구조 정리 / 검토: 가볍게 — 같은 값('(max-width: 767px)')을 한 곳으로 모음, 화면 · 동작 그대로

## [신규 추가]

### MOBILE_MEDIA_QUERY 상수 추가

- 대상: src/constants/media-query.ts
- 적용: 신규 파일 추가
- 내용: MOBILE_MEDIA_QUERY — 스크립트 · <source media> 에서 모바일(md 768 미만)을 가를 때 쓰는 값
- 확인 화면: 화면 변화 없음 — 모바일 폭에서 [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation) · [KTRS-FM 기업기술정보 (기업)](/corp/technology-evaluation/ktrs-fm/company-technology-info) · [KTRS-FM 기업기술정보 (기관)](/org/individual-evaluation/ktrs-fm/company-technology-info)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/c6611d5df2208407b12bc419a27e80619704e7c6)

## [Diff 확인]

### 폼 탭 · 서비스 소개 히어로 — 공용 상수로 교체

- 대상:
    - src/components/composite/form-tabs.tsx
    - src/components/custom/intro-layout.tsx
    - scripts/build-tokens.mjs
- 함께 작업: 위 media-query.ts 와 한 번에 적용
- 변경:
    - form-tabs: FORM_TABS_MOBILE_QUERY 값을 MOBILE_MEDIA_QUERY 로(이름은 그대로 — mypage-sidebar 는 수정 없음)
    - intro-layout: HERO_MOBILE_QUERY 삭제, 모바일 그림 source 에 MOBILE_MEDIA_QUERY
    - build-tokens: 모바일 쿼리가 토큰(breakpoint.md)과 맞는지 검사하는 대상을 form-tabs 에서 media-query.ts 로 옮김
- 결과: 화면 변화 없음
- 확인 화면: 화면 변화 없음 — 모바일 폭에서 [KTRS-FM 기업기술정보 (기업)](/corp/technology-evaluation/ktrs-fm/company-technology-info) · [KTRS-FM 기업기술정보 (기관)](/org/individual-evaluation/ktrs-fm/company-technology-info) · [기술평가 소개 (기업)](/corp/platform/technology-evaluation) · [기술평가 소개 (기관)](/org/platform/technology-evaluation)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/8b2004c6c980de3b986419dbbd8538c01ad09c9f)

# 작업: [현업 요청사항] 메인 홈 — 스크롤 안내 · 자동 진행 추가, 아이폰 화면 오류 수정

- 작업 성격: 고객사 요청 · 동작 추가 · 성능 수정 / 검토: 꼼꼼히 — 새 파일 2개, 히어로 무대 높이 기준 변경, 모바일 전용 메모리 절약
- 요청: 화면 아래 가운데 스크롤 안내(마우스 모양 + SCROLL) · 첫 화면에서 한 번 스크롤하면 서비스 화면 시작까지 이어서 재생 · 슬로건 두 구절 사이 선을 화면 가운데에(PC)
- 함께 고친 것: 아이폰 툴바가 접히면 영상 아래가 비던 것 · 로드 순간 카드 아래 번쩍임 · 아이폰 사파리에서 메인 홈을 오가면 탭이 다시 열리던 것 · 모바일 데이터 배지 사라짐
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home) — PC · 태블릿 · 모바일, 라이트 · 다크, 동작 줄이기
- 반영 위치: 스크롤 안내 글자 토큰(tokens.json)은 위 '다크 모드 — 그림자 · 모달 뒤 막' 작업 카드에 함께 있음

## [덮어쓰기]

### [스타일] 히어로 무대 높이 · 슬로건 가운데 정렬 · 스크롤 안내 모양

- 대상: src/components/theme/main-home.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - mainHeroStickyClassName — 무대 높이 h-svh → h-lvh, main-stage-sticky 추가
    - mainHeroServicesClassName — 아래를 툴바 띠(--main-bar-gap)만큼 올림
    - mainHeroSloganBefore · AfterClassName — PC 에서 두 구절이 같은 폭을 나눠 사이 선이 화면 가운데
    - mainScrollCue* 추가 — 스크롤 안내 모양
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/8760d73486d82c2ea7e25def2b8bac2dba1386be)

### [스타일] 플랫폼 타일 · 데이터 배지(모바일)

- 대상:
    - src/components/theme/main-home-gallery.variants.ts
    - src/components/theme/main-home-stats.variants.ts
- 적용: 지정한 파일만 교체
- 내용:
    - gallery: 타일 층 올림(group-data-tiling) · 마지막 설명 줄 mainGalleryFutureLineClassName 추가
    - stats: 배지 줄 모바일 숨김 삭제 · mainStatsTagBadgeClassName 추가(모바일은 유리 대신 outline neutral 모양)
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/e2c83128d80cdc0cae3b1e59d9c5160f4270fde1)

## [Diff 확인]

### 화면 CSS — 아이폰 툴바 대응 · 스크롤 안내 움직임

- 대상: src/styles/main-home.css
- 함께 작업: 위 main-home.variants.ts 와 한 번에 적용
- 변경:
    - main-stage-sticky — --main-bar-gap(100lvh − 100svh) 추가
    - 무대 구획 높이 · 첫 카드 아래 여백(--card-ib) · 슬로건 위치에 툴바 띠를 더함
    - 슬로건 위치(태블릿 · 모바일) — 스크롤 안내와 20 이상 띄움
    - main-scroll-cue* 블록 · 키프레임(bob · wheel · text) 추가
    - 어두운 머리글 바탕 — 모바일은 흐림 제거
- 결과: 아이폰에서 툴바가 접혀도 영상이 화면 끝까지 차고, 로드 때 카드 아래가 번쩍이지 않음
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/eaae39d137427479bd4c9d519a1caceccde51a8b)

### 스크롤 안내 문구 · 자동 진행용 스크롤 이벤트 추가

- 대상:
    - src/content/main/main-home.ts
    - src/components/custom/main-home-smooth-scroll.tsx
- 변경:
    - main-home.ts: MAIN_HOME_SCROLL_CUE(보이는 글자 · 버튼 이름) 추가
    - main-home-smooth-scroll: SMOOTH_SCROLL_TAKEOVER_EVENT 추가 — 받으면 휠 따라가기를 멈춤
- 결과: 아래 자동 진행 · 스크롤 안내가 사용
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/eac69932f58d9cb084f869e9add5569562461c0d)

## [신규 추가]

### 새 파일 — 자동 진행 · 스크롤 안내

- 대상:
    - src/components/custom/main-home-hero-auto.ts
    - src/components/custom/main-home-scroll-cue.tsx
- 적용: 신규 파일 추가
- 내용:
    - main-home-hero-auto: useHeroAutoScroll — 첫 화면에서 한 번 스크롤하면 서비스 화면 시작까지 재생, 위로는 첫 화면 · 노트북 직전까지 되감기. 재생 중 휠 · 터치 · 스크롤 키 무시, 누르면 멈춤
    - main-home-scroll-cue: MainHomeScrollCue — 누르면 다음 구획 맨 위로, 끝이면 숨김. 처음 · 스크롤 멈춘 뒤 1초마다 3번 움직임. 영상 위 · 어두운 구간은 흰색
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/d54e66c7ff791f63a550e18e7952d40e5e65057c)

## [Diff 확인]

### 히어로 — 아이폰 툴바 대응 · 자동 진행 연결 · 모바일 영상 내려놓기

- 대상: src/components/custom/main-home-hero.tsx
- 함께 작업: 위 main-home-hero-auto.ts · media-query.ts 와 한 번에 적용
- 변경:
    - measureStage — 툴바 띠(barGap)를 재고 노트북 자리 · 확대 끝 화면은 툴바가 펴진 높이 기준
    - 첫 카드 아래 여백(--ib)에 barGap 더함 — CSS 첫 값과 같음
    - 세로 화면은 확대 때 영상 카드가 위로 빠지지 않고 그 자리에서 사라짐
    - data-video-under-cue — 스크롤 안내 자리에 영상이 깔려 있으면 표시
    - useHeroAutoScroll 연결
    - 모바일: 무대를 한 화면 넘게 지나면 영상 source 를 빼 내려놓고 그리기를 쉼, 돌아오면 다시 받음
- 결과: 아이폰 툴바 · 로드 번쩍임 해결, 모바일에서 메인 홈을 오가도 탭이 다시 열리지 않음
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/92a2af345cbf4fb09624753c5cd2df0e24d5202e)

### 플랫폼 · 데이터 · 물결 — 모바일 메모리 절약 · 배지

- 대상:
    - src/components/custom/main-home-gallery.tsx
    - src/components/custom/main-home-stats.tsx
    - src/components/custom/main-home-wave.ts
- 함께 작업: 위 gallery · stats variants · media-query.ts 와 한 번에 적용
- 변경:
    - gallery: 모바일은 타일 구간에만 data-tiling, 확대 층 흐림 제거 · 다 사라지면 숨김. 마지막 설명 줄 감쌈
    - stats: 배지에 mainStatsTagBadgeClassName
    - wave: 모바일에서 화면과 한 화면 넘게 멀어지면 그림판을 1 × 1 로 줄여 잠듦, 가까워지면 다시 그림
- 결과: 태블릿 · PC 는 그대로, 모바일만 가벼워짐 · 모바일 데이터 배지 다시 보임
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/359fc810924a28e9cc29fc39ca7b92563ecc892a)

### 화면 루트에 스크롤 안내 넣기

- 대상: src/components/custom/main-home-screen.tsx
- 함께 작업: 위 main-home-scroll-cue.tsx 와 한 번에 적용
- 변경: MainHomeScrollCue 추가
- 결과: 메인 홈 아래 가운데 스크롤 안내 표시
- 확인 화면: [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/fd26ffaf3b10bdc0afcc8eb1b95ebc792b57fd32)

# 작업: 주석 용어 정리 — '폰' → '모바일'

- 작업 성격: 주석 수정 / 검토: 가볍게 — 코드 · 화면 변화 없음

## [덮어쓰기]

### [스타일] 메인 홈 시작하기 · 푸터 주석

- 대상:
    - src/components/theme/main-home-start.variants.ts
    - src/components/theme/main-home-footer.variants.ts
- 적용: 지정한 파일만 교체
- 내용: 주석의 '폰' 을 '모바일' 로 바꿈(클래스 그대로)
- 확인 화면: 화면 변화 없음 — [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/503d488aff6536d84cc0e513aba6fa074871ae15)

## [Diff 확인]

### 메인 홈 푸터 주석

- 대상: src/components/custom/main-home-footer.tsx
- 변경: 주석 두 곳의 '폰' → '모바일'
- 결과: 화면 변화 없음
- 확인 화면: 화면 변화 없음 — [메인 홈 (기업)](/corp/home) · [메인 홈 (기관)](/org/home)
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/8ae5f5da140fb7628714ae111bddf846b208360a)

# 작업: 컴포넌트 가이드 문서 갱신

- 작업 성격: 문서 / 검토: 가볍게 — 서비스 화면 영향 없음

## [덮어쓰기]

### [문서] Header · Image · 모션 · 그림자 · 오버레이 · IntroScreens · MainHome · 영상 · IntroLayout · 접근성 예외 · Footer

- 대상:
    - src/app/component-guide/(guide)/header/page.tsx
    - src/app/component-guide/(guide)/image/page.tsx
    - src/app/component-guide/(guide)/motion/page.tsx
    - src/app/component-guide/(guide)/shadow/page.tsx
    - src/app/component-guide/(guide)/overlay/page.tsx
    - src/app/component-guide/(guide)/intro-screens/page.tsx
    - src/app/component-guide/(guide)/main-home/page.tsx
    - src/app/component-guide/(guide)/video/page.tsx
    - src/app/component-guide/(guide)/intro-layout/page.tsx
    - src/app/component-guide/(guide)/accessibility-exceptions/page.tsx
    - src/app/component-guide/(guide)/footer/page.tsx
    - src/app/component-guide/preview/main-home-footer/page.tsx
- 적용: 지정한 파일만 교체
- 내용:
    - [Header](/component-guide/header): 로고 높이 20 · 로고 아래 흐르는 문구 · GNB 점은 현재 위치에만
    - [이미지 (Image)](/component-guide/image): 새 로고 이름 · 크기
    - [모션 (Motion)](/component-guide/motion): animate-marquee-notice · 스크롤 안내 움직임 추가
    - [그림자 (Shadow)](/component-guide/shadow): 다크도 검정 그림자
    - [오버레이 (Overlay)](/component-guide/overlay): 다크도 검정 막
    - [IntroScreens](/component-guide/intro-screens): 기술평가 02 신속표준모형 줄 추가 · 평균 비교 그림 삭제
    - [MainHome](/component-guide/main-home): 툴바 띠 · 자동 진행 · 스크롤 안내 · 모바일 메모리 절약 · 데이터 배지
    - [영상 (Video)](/component-guide/video): 모바일 기준 상수 · 모바일 영상 내려놓기
    - [IntroLayout](/component-guide/intro-layout): 정해진 줄 감싸기(introLineClassName)
    - [접근성 검사 예외사항](/component-guide/accessibility-exceptions): 고객사 요청에 작은 글자(Very small text) 추가 — 메인 홈 스크롤 안내 SCROLL
    - [Footer](/component-guide/footer) · 메인 홈 푸터 미리보기: 설명의 '폰' → '모바일'
- 커밋: [변경사항 보기](https://github.com/fromex-koh/kibo-ktop/commit/9fe6310e139cf909f583d7745006b06a227bc207)
