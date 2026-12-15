// 서비스 헤더 로고(라이트 · 다크) — K 심볼(연두 사선) + K-TechON 글자를 한 장에 담은 로고.
//   운영 사이트(kibo.or.kr/ktop) 헤더의 logo-k-techon(-white).svg 를 그대로 옮겼다(2026-12-15 판).
//   글자는 윤곽선(path)이라 웹폰트 없이 같은 모양으로 보인다.
//   라이트 = 남색(#00377C) 글자 · 심볼 · 다크 = 흰 글자 · 심볼, 연두 사선(#B2D235)은 둘 다 같다.
//   헤더에서 높이는 theme/header.variants.ts 의 headerLogoImageClassName(모든 화면 20), 폭은 비율대로다(약 123).
// [로고 교체] public/images/logo-k-techon.svg(라이트) · logo-k-techon-white.svg(다크)를 같은 이름으로 덮어쓰고,
//   아래 WIDTH · HEIGHT 를 새 SVG 의 viewBox 값으로 맞춘다(안 맞추면 로딩 직전 잠깐 옆 메뉴가 좌우로 밀릴 수 있다).
//   값은 정수로 반올림한다 — 소수(214.63)면 브라우저가 정수로 읽은 폭과 달라 next/image 가 '폭만 바뀜' 경고를 낸다.
//   브랜드 그림이 바뀌면 아이콘(app/favicon.ico · icon.svg · apple-icon.png · public/icon-192 · 512.png) · 공유 이미지(public/og-image.png)도 따로 덮어쓴다.
// 파일 이름을 바꾸면 아래 경로와 component-guide/(guide)/image/page.tsx 의 로고 import 를 함께 고친다.
export const SITE_LOGO_SRC = '/images/logo-k-techon.svg'
export const SITE_LOGO_DARK_SRC = '/images/logo-k-techon-white.svg'
export const SITE_LOGO_WIDTH = 222 // viewBox 222
export const SITE_LOGO_HEIGHT = 36
