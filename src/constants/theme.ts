// next-themes 의 storageKey 로 쓰는 localStorage 키. [MD-010]

export const THEME_STORAGE_KEY = 'theme'

// 사이트 기본 테마 — 사용자가 헤더의 테마 버튼으로 고르기 전에 쓴다(시스템 설정은 따르지 않는다).
export const DEFAULT_THEME = 'dark'

// 브라우저 상단 바 색(meta theme-color) — 테마별 헤더 면(semantic menu-overlay)과 같은 색이다.
// meta 는 CSS 변수를 읽지 못해 값을 적어 둔다. tokens.json 의 menu-overlay(light: common.white · dark: gray.900)를 바꾸면 함께 고친다.
export const THEME_BROWSER_COLOR = {light: '#ffffff', dark: '#1d2023'} as const
