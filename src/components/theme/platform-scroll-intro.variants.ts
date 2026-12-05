// 서비스 소개 화면 공용 키워드 칩 스타일. 사용처: custom/intro-layout · custom/intro-technology-evaluation-visuals

// 칩 · 칩 줄 — 키워드 꼬리표(읽기 전용).
// 옅은 회색 칩 — 바탕 accent-subtle(라이트 gray.50 · 다크 gray.800) + foreground-subtle 글자(라이트 6.5:1 · 다크 7.6:1) [5.3.3].
// 바탕이 페이지와 가까워 subtle-3 테두리(라이트 gray.100 · 다크 gray.600)로 칩 경계를 드러낸다.
export const platformScrollChipsClassName = 'flex flex-wrap gap-2'
export const platformScrollChipClassName =
    'typo-body-m-medium bg-accent-subtle border-subtle-3 text-foreground-subtle inline-flex border h-7.5 items-center rounded-sm px-3 whitespace-nowrap'
