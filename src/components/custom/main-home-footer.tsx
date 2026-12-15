'use client'

import Link from 'next/link'
import {
    CONTACT,
    createFooterSitemap,
    createUtilityLinks,
    type FooterLink,
    type FooterSitemapColumn,
} from '@/components/composite/footer-info'
import {useHeaderUserType} from '@/hooks/use-header-user-type'
import {cn} from '@/lib/utils'
import type {UserType} from '@/constants/header-navigation'
import {
    mainFooterBodyClassName,
    mainFooterClassName,
    mainFooterColumnClassName,
    mainFooterColumnEmptyClassName,
    mainFooterColumnTitleClassName,
    mainFooterContactClassName,
    mainFooterContactDividerClassName,
    mainFooterContactItemClassName,
    mainFooterContactLinkClassName,
    mainFooterCopyrightClassName,
    mainFooterInnerClassName,
    mainFooterLinkClassName,
    mainFooterListClassName,
    mainFooterSitemapClassName,
    mainFooterSloganClassName,
    mainFooterSloganLineClassName,
    mainFooterUtilityClassName,
    mainFooterUtilityListClassName,
    mainFooterUtilityLinkClassName,
    mainFooterUtilityLinkEmphasisClassName,
} from '@/components/theme/main-home-footer.variants'
// 메인 홈 전용 CSS(바탕 · 차례 노출) — 화면 루트(main-home-screen)도 불러오지만, 가이드가 푸터만 따로 그릴 때를 위해 여기서도 불러온다.
import '@/styles/main-home.css'

// 메인 홈 전용 푸터(기업 · 기관 공용) — 시작하기 구획의 밤하늘이 흐려지며 이어지는 어두운 면.
//   PC(xl): 왼쪽 슬로건 | 오른쪽 사이트맵(4칸 × 2줄) → 대표전화 · 주소 → 정책 링크, 저작권은 두 칸 전체.
//   태블릿 · 모바일: 슬로건 → 사이트맵(태블릿 4칸 · 모바일 2칸) → 대표전화 · 주소 → 정책 링크 → 저작권.
// 사이트맵은 머리글 메뉴와 같은 데이터다(composite/footer-info 의 createFooterSitemap) — 메뉴를 바꾸면 함께 바뀌고,
// 머리글의 기업|기관 토글을 바꾸면 그 유형의 메뉴로 바뀐다(hooks/use-header-user-type).

const SLOGAN_LINES = ['기술의 가치를 증명하는', '개방형 기술평가 플랫폼'] as const
// 사이트맵 칸 배치(위 줄 4칸 · 아래 줄 4칸) — 열 이름으로 자리를 정한다. null 은 빈 칸(모바일에서는 빠진다).
// 여기 없는 열(메뉴가 늘어난 경우)은 맨 뒤에 이어 붙는다.
const SITEMAP_SLOTS: Readonly<Record<UserType, readonly (string | null)[]>> = {
    corp: ['서비스 소개', '기술평가', 'K-BIGx 보고서', '알림마당', null, '특허평가', '탄소중립', '관련사이트'],
    org: ['서비스 소개', '개별평가', 'K-BIGx 보고서', '알림마당', '일괄평가', '특허평가', '탄소중립', '관련사이트'],
}
const arrangeSitemap = (columns: readonly FooterSitemapColumn[], userType: UserType) => {
    const slots = SITEMAP_SLOTS[userType]
    const placed = slots.map((title) => (title ? (columns.find((column) => column.title === title) ?? null) : null))
    const rest = columns.filter((column) => !slots.includes(column.title))
    return [...placed, ...rest]
}

const FooterSitemapLink = ({link}: {link: FooterLink}) =>
    link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className={mainFooterLinkClassName}>
            {link.label}
            <span className="sr-only">(새 창)</span>
        </a>
    ) : (
        <Link href={link.href} className={mainFooterLinkClassName}>
            {link.label}
        </Link>
    )

const FooterSitemapList = ({column}: {column: FooterSitemapColumn}) => (
    <ul className={mainFooterListClassName}>
        {column.items.map((link) => (
            <li key={link.label}>
                <FooterSitemapLink link={link} />
            </li>
        ))}
    </ul>
)

const MainHomeFooter = ({userType: initialUserType}: {userType: UserType}) => {
    // 헤더의 기업|기관 토글을 따라 사이트맵 · 정책 링크가 그 유형으로 바뀐다.
    const userType = useHeaderUserType(initialUserType)
    const sitemap = arrangeSitemap(createFooterSitemap(userType), userType)

    return (
        <footer className={mainFooterClassName} aria-label="사이트 정보">
            <div className={mainFooterInnerClassName}>
                <div className={mainFooterBodyClassName}>
                    {/* 슬로건은 구획 제목이 아니라 문구라 헤딩으로 두지 않는다 — 큰 글씨의 <p> 는 '제목 같은 문단'으로 읽혀 div 로 둔다. */}
                    <div className={mainFooterSloganClassName}>
                        {SLOGAN_LINES.map((line) => (
                            <span key={line} className={mainFooterSloganLineClassName}>
                                {line}
                            </span>
                        ))}
                    </div>

                    <nav aria-label="사이트맵" className={mainFooterSitemapClassName}>
                        {sitemap.map((column, index) =>
                            column ? (
                                <div key={column.title} className={mainFooterColumnClassName}>
                                    <h2 className={mainFooterColumnTitleClassName}>{column.title}</h2>
                                    <FooterSitemapList column={column} />
                                </div>
                            ) : (
                                <div
                                    key={`empty-${index}`}
                                    aria-hidden="true"
                                    className={mainFooterColumnEmptyClassName}
                                />
                            ),
                        )}
                    </nav>

                    <div className={mainFooterContactClassName}>
                        <p>
                            <span className={mainFooterContactItemClassName}>
                                대표전화{' '}
                                <a href={`tel:${CONTACT.number}`} className={mainFooterContactLinkClassName}>
                                    {CONTACT.number}
                                </a>
                            </span>
                            <span aria-hidden="true" className={mainFooterContactDividerClassName}>
                                |
                            </span>
                            <span className="sr-only">, </span>
                            <span className={mainFooterContactItemClassName}>{CONTACT.hours}</span>
                        </p>
                        <p>{CONTACT.address}</p>
                    </div>

                    <nav aria-label="이용 정책" className={mainFooterUtilityClassName}>
                        <ul className={mainFooterUtilityListClassName}>
                            {createUtilityLinks(userType).map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            mainFooterUtilityLinkClassName,
                                            link.emphasized && mainFooterUtilityLinkEmphasisClassName,
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className={mainFooterCopyrightClassName}>{CONTACT.copyright}</p>
                </div>
            </div>
        </footer>
    )
}

export default MainHomeFooter
