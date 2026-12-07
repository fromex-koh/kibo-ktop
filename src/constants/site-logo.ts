// 서비스 헤더 로고(라이트 · 다크) — 기술보증기금 KIBO 심볼 · 영문 워드마크 + K-TechOn 글자를 한 장에 담은 로고.
//   예시 사이트(서비스 소개 v3 머리글)의 logo-ktechon-mix(-white).svg 를 그대로 옮겼다(2026-12-05).
//   KIBO 심볼 · 워드마크는 기보 원본 패스, K-TechOn 은 K = Michroma · -TechOn = Unbounded Regular 를 윤곽선(path)으로 바꾼 것이다
//   (서체 라이선스 SIL OFL 1.1 — 그림 안 글자는 웹폰트를 쓸 수 없어 윤곽선으로 고정한다).
//   라이트 = 남색(#05367B) 글자 · 연두 사각 · 다크 = 흰 글자 · 흰 사각(사각 안 숫자 1 은 #1D2023).
//   헤더에서 높이는 theme/header.variants.ts 의 headerLogoImageClassName(모바일 20 · 태블릿 이상 24), 폭은 비율대로다(24 높이에서 약 202).
// [로고 교체] public/images/logo-k-techon.svg(라이트) · logo-k-techon-white.svg(다크)를 같은 이름으로 덮어쓰고,
//   아래 WIDTH · HEIGHT 를 새 SVG 의 viewBox 값으로 맞춘다(안 맞추면 로딩 직전 잠깐 옆 메뉴가 좌우로 밀릴 수 있다).
//   값은 정수로 반올림한다 — 소수(214.63)면 브라우저가 정수로 읽은 폭과 달라 next/image 가 '폭만 바뀜' 경고를 낸다.
//   브랜드 그림이 바뀌면 아이콘(app/favicon.ico · icon.svg · apple-icon.png · public/icon-192 · 512.png) · 공유 이미지(public/og-image.png)도 따로 덮어쓴다.
// 파일 이름을 바꾸면 아래 경로와 component-guide/(guide)/image/page.tsx 의 로고 import 를 함께 고친다.
export const SITE_LOGO_SRC = '/images/logo-k-techon.svg'
export const SITE_LOGO_DARK_SRC = '/images/logo-k-techon-white.svg'
export const SITE_LOGO_WIDTH = 286 // viewBox 285.88 반올림
export const SITE_LOGO_HEIGHT = 34
