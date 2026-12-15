// 모바일 — md(768) 미만. 스크립트 · <source media> 에서 모바일을 가를 때 이 값을 쓴다.
// 사용처: 메인 홈 히어로 · 물결 · 갤러리(모바일 메모리 절약 · 영상) · 서비스 소개 히어로(모바일 그림) · 폼 탭(FORM_TABS_MOBILE_QUERY).
// tokens.json breakpoint.md 를 바꾸면 함께 고친다(미디어 쿼리 문자열은 CSS 변수를 읽지 못한다).
export const MOBILE_MEDIA_QUERY = '(max-width: 767px)'
