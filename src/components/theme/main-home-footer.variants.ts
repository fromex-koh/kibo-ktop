import {cn} from '@/lib/utils'
import {wideGridClassName} from '@/components/theme/page-layout.variants'

// 메인 홈 전용 푸터 스타일 — 어두운 면 위에 슬로건 · 사이트맵 · 연락처 · 정책 링크 · 저작권.
// 바탕은 시작하기와 같은 밤색(시맨틱 main-footer — 라이트 extra.jet · 다크 extra.onyx)이라 끊김 없이 이어진다.
// 바탕은 현재 테마 값을 읽어야 해서 뿌리에는 dark 범위를 씌우지 않고, 늘 어두운 면 위 내용인 안쪽 틀에만 씌운다(시작하기와 같은 방식).
// 글자는 흰색의 투명도 단계 — 기본(연락처 · 정책 · 저작권 · 사이트맵 열 이름) 74% · 사이트맵 항목 86% · 슬로건 89% · 가리키면 100%.
// 정보(링크 · 관련 사이트 · 연락처)는 공용 푸터(composite/footer)와 같은 값, 사이트맵은 머리글 메뉴와 같은 값이다(composite/footer-info).
// 글자 크기 · 행간은 styles/main-home.css '메인 홈 푸터' 블록(text-main-footer-*).

// 글자 크기(text-main-footer-base)는 뿌리에, 글자색은 dark 범위 안쪽 틀에 둔다 — 한 cn 에 같이 넣으면 twMerge 가 둘 다 text-* 색으로 보고 하나를 지운다.
export const mainFooterClassName = 'bg-main-footer text-main-footer-base'
// 안쪽 틀 — 메인 홈 머리글(fluid)과 같은 넓은 그리드(wideGridClassName: lg 부터 여백 40 · 최대 1200, 2xl 여백 160 · 최대 1600)라
// 좌우 정렬선이 머리글 로고 · 유틸 버튼 끝과 맞는다. 위 64 · 아래 40(모바일 위 40 · 아래 32).
export const mainFooterInnerClassName = cn(
    'dark text-main-intro-foreground/74 grid-layout pt-10 pb-8 md:pt-16 md:pb-10',
    wideGridClassName,
)
// 본문 — PC(xl)는 좌우를 반반 나눈 2칸(간격 24): 왼쪽 슬로건 | 오른쪽 사이트맵 → 연락처 → 정책 링크, 저작권은 두 칸 전체.
// 그 아래 폭은 한 칸으로 위아래로 쌓는다(줄 간격 40). PC 의 줄 간격은 사이트맵 아래 92 → 연락처 아래 40 → 정책 아래 24 → 저작권 위 24.
export const mainFooterBodyClassName = 'col-span-full grid grid-cols-1 gap-y-10 xl:grid-cols-2 xl:gap-x-6 xl:gap-y-0'
// 슬로건 — 22(태블릿부터 28) 굵게 · 두 줄 · 흰 89%.
export const mainFooterSloganClassName = 'text-main-footer-slogan text-main-intro-foreground/89 break-keep'
export const mainFooterSloganLineClassName = 'block'

// 사이트맵 — 4칸 × 2줄(칸 사이 24 · 줄 사이 60), 모바일은 2칸(20 · 36). 칸마다 이름(14 · 74%) → 16 → 항목(16 굵게 600 · 86%, 사이 4 · 모바일 15).
// 기업 메뉴의 아래 줄 첫 칸은 빈 칸(자리만 — 모바일에서는 뺀다).
export const mainFooterSitemapClassName =
    'grid grid-cols-2 gap-x-5 gap-y-9 pb-4 md:grid-cols-4 md:gap-x-6 md:gap-y-15 xl:pb-23'
export const mainFooterColumnEmptyClassName = 'max-md:hidden'
export const mainFooterColumnClassName = 'flex min-w-0 flex-col gap-4'
export const mainFooterColumnTitleClassName = 'text-main-footer-base'
export const mainFooterListClassName = 'flex flex-col gap-1'
export const mainFooterLinkClassName =
    'text-main-footer-link text-main-intro-foreground/86 hover:text-main-intro-foreground outline-ring rounded-2xs inline-flex items-center break-keep transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid motion-reduce:transition-none'

// 연락처 — 대표전화 | 운영 시간 / 주소. 모바일은 대표전화 · 운영 시간도 줄을 나눈다(세로줄 없음). 세로줄은 꾸밈(60%).
export const mainFooterContactClassName = 'break-keep xl:col-start-2 xl:pb-10'
export const mainFooterContactItemClassName = 'max-md:block'
// 대표전화 링크 — 글자 모양은 문단을 따르고, 포커스 표시만 다른 푸터 링크와 같게 그린다.
export const mainFooterContactLinkClassName =
    'outline-ring rounded-2xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'
export const mainFooterContactDividerClassName = 'mx-2.5 opacity-60 max-md:hidden'
// 정책 링크 — 가로로 늘어서고 넘치면 줄바꿈(가로 28 · 세로 12). 개인정보처리방침은 가장 굵게(800).
export const mainFooterUtilityClassName = 'xl:col-start-2 xl:pb-6'
export const mainFooterUtilityListClassName = 'flex flex-wrap gap-x-7 gap-y-3'
export const mainFooterUtilityLinkClassName =
    'hover:text-main-intro-foreground outline-ring rounded-2xs inline-flex transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid motion-reduce:transition-none'
export const mainFooterUtilityLinkEmphasisClassName = 'font-extrabold'
// 저작권 — 위 24(모든 폭) · PC 는 두 칸 전체.
export const mainFooterCopyrightClassName = 'pt-6 xl:col-span-2 xl:col-start-1'
