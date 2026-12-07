'use client'

import Image from 'next/image'
import Link from 'next/link'
import {useState, type ComponentProps} from 'react'
import {useHeaderUserType} from '@/hooks/use-header-user-type'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/composite/select-field'
import type {UserType} from '@/components/composite/header'
import {CONTACT, FAMILY_SITES, createUtilityLinks} from '@/components/composite/footer-info'
import {cn} from '@/lib/utils'

// Footer 합성 컴포넌트. 서비스 화면(SubPageLayout)이 쓴다. 메인 홈(기업 · 기관)은 같은 정보(아래 내보낸 링크 · 관련 사이트 ·
// 연락처)로 다시 짠 전용 푸터(custom/main-home-footer)를 쓴다.
// 색은 현재 테마(light/dark)만 따르고, 로고도 테마에 맞춰 교체한다.

// 링크와 전화번호에 공통 키보드 포커스 스타일을 적용한다 — 모서리(rounded-2xs)는 헤더 · 메인 홈 푸터 포커스와 같다.
const linkFocusClassName =
    'outline-ring focus-visible:outline-ring rounded-2xs outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid'

type FooterTheme = 'light' | 'dark'

type FooterProps = ComponentProps<'footer'> & {
    userType?: UserType
}

type FooterContentProps = FooterProps & {
    portalTheme?: FooterTheme
}

const FooterContent = ({userType, portalTheme, className, ...props}: FooterContentProps) => {
    const [selectedFamilySite, setSelectedFamilySite] = useState('')
    // 헤더의 기업|기관 선택을 따라간다(헤더가 없거나 알리기 전이면 userType prop).
    const headerUserType = useHeaderUserType(userType ?? 'corp')
    const utilityLinks = createUtilityLinks(userType ? headerUserType : undefined)

    const handleFamilySiteChange = (value: string) => {
        const site = FAMILY_SITES.find((item) => item.value === value)
        if (site) window.open(site.href, '_blank', 'noopener,noreferrer')

        // 외부 사이트로 이동한 뒤 Select를 placeholder 상태로 되돌린다.
        setSelectedFamilySite('')
    }

    return (
        <footer
            {...props}
            className={cn('border-subtle-3 bg-card text-label-foreground border-t', className)}
            aria-label="사이트 정보"
        >
            {/* 안쪽 폭은 헤더(layout="grid") · 본문과 같은 grid-layout — 좌우 끝선이 헤더 · 본문과 맞는다(md 792 · xl 1200). */}
            <div className="grid-layout gap-8 pt-10 pb-10 *:col-span-full">
                <div className="flex flex-col gap-8">
                    {/* 로고와 유틸 링크는 PC(xl)부터 한 줄에 선다 — 태블릿 폭에서 한 줄에 두면 링크 다섯 개가 로고 옆 좁은
                        칸에서 두 줄로 접혀 [공지사항]만 아래로 떨어진다. 태블릿까지는 링크가 로고 아래 한 줄을 쓴다. */}
                    <div className="flex flex-col items-start gap-6 xl:flex-row xl:items-center xl:justify-between">
                        {/* 현재 테마에 맞는 KIBO 로고만 표시한다. */}
                        <div className="flex w-fit items-center">
                            <span className="sr-only">기술보증기금</span>
                            <Image
                                src="/images/logo-kibo.svg"
                                alt=""
                                draggable={false}
                                width={240}
                                height={32}
                                loading="eager"
                                className="[display:var(--logo-on-light)] h-auto w-45 md:w-60"
                            />
                            <Image
                                src="/images/logo-kibo-white.svg"
                                alt=""
                                draggable={false}
                                width={240}
                                height={32}
                                loading="eager"
                                className="[display:var(--logo-on-dark)] h-auto w-45 md:w-60"
                            />
                        </div>
                        <nav aria-label="푸터 유틸 메뉴">
                            <ul className="flex flex-wrap items-center gap-6">
                                {utilityLinks.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className={cn(
                                                link.emphasized ? 'typo-body-xl-bold' : 'typo-body-xl-regular',
                                                linkFocusClassName,
                                            )}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex flex-col">
                            {/* 대표전화는 본문보다 진한 톤으로 표시한다. */}
                            <p className="text-foreground flex flex-wrap items-baseline gap-2">
                                <span className="typo-title-m-bold">대표전화</span>
                                <a href={`tel:${CONTACT.number}`} className={cn('typo-h4-bold', linkFocusClassName)}>
                                    {CONTACT.number}
                                </a>
                            </p>
                            <p className="typo-body-xl-regular">{CONTACT.hours}</p>
                        </div>
                        <p className="typo-body-xl-regular">{CONTACT.address}</p>
                    </div>
                </div>

                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <p className="typo-body-l-regular">{CONTACT.copyright}</p>
                    {/* 관련 사이트를 선택하면 해당 외부 URL을 새 창으로 연다. */}
                    <Select name="familySite" value={selectedFamilySite} onValueChange={handleFamilySiteChange}>
                        {/* Select 기본 배경과 테두리를 쓴다. */}
                        <SelectTrigger aria-label="관련 사이트" className="w-full md:w-70">
                            <SelectValue placeholder="관련사이트" />
                        </SelectTrigger>
                        {/* Portal로 렌더링되는 드롭다운에 가이드 테마를 전달한다. */}
                        {/* 옵션이 많아도 화면을 넘지 않도록 최대 높이와 내부 스크롤을 적용한다. */}
                        <SelectContent className={cn(portalTheme, 'max-h-[min(60vh,--spacing(120))]')}>
                            {FAMILY_SITES.map((site) => (
                                <SelectItem key={site.value} value={site.value}>
                                    {site.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </footer>
    )
}

const Footer = (props: FooterProps) => <FooterContent {...props} />

// 컴포넌트 가이드에서 드롭다운(Portal)까지 지정 테마로 확인한다.
export const FooterDemo = ({theme}: {theme?: FooterTheme}) => (
    <div className="border-border overflow-hidden rounded-lg border">
        <FooterContent portalTheme={theme} />
    </div>
)

export default Footer
