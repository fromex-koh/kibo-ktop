import {
    CARBON_REDUCTION_GUIDE_URL,
    DEFAULT_HEADER_NAVIGATION,
    type HeaderNavLink,
    type UserType,
} from '@/constants/header-navigation'
import {KIBO_SITE_URL} from '@/constants/site'

// 푸터 정보(링크 · 관련 사이트 · 연락처) — 공용 푸터(composite/footer)와 메인 홈 전용 푸터(custom/main-home-footer)가 함께 쓴다.
// 클라이언트 컴포넌트 파일과 떼어 두어 서버 컴포넌트에서도 값으로 가져다 쓸 수 있게 한다.

export type FooterLink = {label: string; href: string; external?: boolean}

// 푸터 하단 유틸 링크. 서비스 userType이 있으면 해당 서비스 경로로 연결한다.
export const createUtilityLinks = (userType?: UserType): (FooterLink & {emphasized?: boolean})[] => [
    {label: '이용약관', href: '#'},
    {label: '신용정보 활용체제', href: userType ? `/${userType}/credit-information-policy` : '#'},
    {label: '가격정책', href: '#'},
    {label: '개인정보처리방침', href: userType ? `/${userType}/privacy-policy` : '#', emphasized: true},
    {label: '공지사항', href: userType ? `/${userType}/notice/announcements` : '#'},
]

// 관련사이트 목록. 선택하면 해당 외부 사이트를 새 창으로 연다.
export const FAMILY_SITES = [
    {value: 'mss', label: '중소벤처기업부', href: 'https://www.mss.go.kr/site/smba/main.do'},
    {value: 'tipa', label: '중소기업기술정보진흥원', href: 'https://www.tipa.or.kr/'},
    {value: 'kised', label: '창업진흥원', href: 'https://www.kised.or.kr/'},
]

export const CONTACT = {
    number: '1544-1120',
    hours: '평일 09시 ~ 18시 (토요일 및 공휴일 휴무)',
    address: '48400 부산광역시 남구 문현금융로 33 기술보증기금',
    // 기술보증기금 누리집(kibo.or.kr) 푸터 표기를 따른다. 그 사이트의 연도(2020) · 내부 코드((c21))는 이 서비스와 무관해 뺐다.
    copyright: 'Copyright © Kibo.or.kr All rights reserved.',
}

// ── 메인 홈 푸터 사이트맵 — 머리글 메뉴(DEFAULT_HEADER_NAVIGATION)를 그대로 열로 펼치고, 끝에 관련 사이트 열을 붙인다. ──
// 하위가 없는 메뉴(특허평가 · 탄소중립 · 일괄평가)는 그 메뉴 자체를 한 항목으로 둔다 — 항목 이름은 FOOTER_SINGLE_LABELS 로 바꿀 수 있다.
// 하위가 없는 메뉴도 각각 한 열이다(기관: 일괄평가 · 특허평가 두 열).
export type FooterSitemapColumn = {title: string; items: readonly FooterLink[]}

const FOOTER_SINGLE_LABELS: Readonly<Record<string, string>> = {
    특허평가: '특허 등급조회',
    탄소중립: '탄소중립 플랫폼',
}
// 메뉴에 없는 열 항목 — 탄소중립 열에 탄소감축 진단(외부)을 더한다.
const FOOTER_EXTRA_ITEMS: Readonly<Record<string, readonly FooterLink[]>> = {
    탄소중립: [{label: '탄소감축 진단', href: CARBON_REDUCTION_GUIDE_URL, external: true}],
}

const toFooterLink = ({label, href, external}: HeaderNavLink): FooterLink => ({label, href, external})

const toFooterMenuColumn = (link: HeaderNavLink): FooterSitemapColumn => ({
    title: link.label,
    items: [
        ...(link.items?.length
            ? link.items.map(toFooterLink)
            : [{...toFooterLink(link), label: FOOTER_SINGLE_LABELS[link.label] ?? link.label}]),
        ...(FOOTER_EXTRA_ITEMS[link.label] ?? []),
    ],
})

export const createFooterSitemap = (userType: UserType): FooterSitemapColumn[] => [
    ...DEFAULT_HEADER_NAVIGATION[userType].map(toFooterMenuColumn),
    {
        title: '관련사이트',
        items: [
            {label: '기술보증기금', href: KIBO_SITE_URL, external: true},
            ...FAMILY_SITES.map((site) => ({label: site.label, href: site.href, external: true})),
        ],
    },
]
