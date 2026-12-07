'use client'

import {type KeyboardEvent, useId, useRef, useState} from 'react'
import {ChevronRight} from 'lucide-react'
import Image, {type StaticImageData} from 'next/image'
import Link from 'next/link'
import {
    introTeTabsClassName,
    introTeUsageArrowClassName,
    introTeUsageBodyClassName,
    introTeUsageCardClassName,
    introTeUsageCardTitleClassName,
    introTeUsageClassName,
    introTeUsageEyebrowClassName,
    introTeUsageItemClassName,
    introTeUsageItemTextClassName,
    introTeUsageItemTitleClassName,
    introTeUsageLinkClassName,
    introTeUsageListClassName,
    introTeUsagePhotoClassName,
    introTeUsageRowClassName,
    introTeUsageRowPlainClassName,
    introTeUsageShadeClassName,
    introTeUsageStageClassName,
    introTeUsageTabClassName,
    introTeUsageTabsClassName,
    introTeUsageTextClassName,
    introTeUsageThumbClassName,
    introTeUsageTitleClassName,
} from '@/components/theme/intro-technology-evaluation.variants'
import type {UserType} from '@/constants/header-navigation'
import {INTRO_TE_USAGE, type IntroTeUsagePhoto} from '@/content/service/intro-technology-evaluation'
import {toUserTypeHref} from '@/lib/user-type-href'
import {cn} from '@/lib/utils'
import usageCompany from '@public/images/service-intro/technology-evaluation/usage-company.webp'
import usageInstitution from '@public/images/service-intro/technology-evaluation/usage-institution.webp'

// 서비스 소개 > 기술평가 '기업과 기관이 K-TechON에서 할 수 있는 일' — [기업][기관] 탭 + 어두운 사진 카드.
// 처음 고른 탭 = 지금 머리글의 기업 · 기관(userType). 스크롤 연출은 없다.
// 카드 그늘(사진 쪽으로 옅어지는 카드색) · 사진 기준점 · 노이즈는 styles/intro-technology-evaluation.css '4.' · '1.'.

const PHOTOS: Record<IntroTeUsagePhoto, {image: StaticImageData; positionClassName: string; shadeClassName?: string}> =
    {
        company: {image: usageCompany, positionClassName: 'intro-te-usage-photo-company'},
        institution: {
            image: usageInstitution,
            positionClassName: 'intro-te-usage-photo-institution',
            shadeClassName: 'intro-te-usage-shade-wide',
        },
    }
const TAB_KEYS = {next: 'ArrowRight', prev: 'ArrowLeft', first: 'Home', last: 'End'} as const
const PANEL_COUNT = INTRO_TE_USAGE.panels.length

const UsageTabs = ({userType = 'corp'}: {userType?: UserType}) => {
    const baseId = useId()
    const initial = Math.max(
        0,
        INTRO_TE_USAGE.panels.findIndex((panel) => panel.key === userType),
    )
    const [active, setActive] = useState(initial)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

    const pick = (next: number, shouldFocus = false) => {
        setActive(next)
        if (shouldFocus) tabRefs.current[next]?.focus()
    }

    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const targets: Record<string, number> = {
            [TAB_KEYS.next]: (index + 1) % PANEL_COUNT,
            [TAB_KEYS.prev]: (index - 1 + PANEL_COUNT) % PANEL_COUNT,
            [TAB_KEYS.first]: 0,
            [TAB_KEYS.last]: PANEL_COUNT - 1,
        }
        const next = targets[event.key]
        if (next === undefined) return
        event.preventDefault()
        pick(next, true)
    }

    const tabId = (index: number) => `${baseId}-tab-${index}`
    const panelId = (index: number) => `${baseId}-panel-${index}`

    return (
        <div className={introTeUsageClassName}>
            <h2 id={INTRO_TE_USAGE.titleId} className={introTeUsageTitleClassName}>
                {INTRO_TE_USAGE.titleLines.map((line, index) => (
                    <span key={line} className="block">
                        {index > 0 ? ' ' : null}
                        {line}
                    </span>
                ))}
            </h2>

            <div
                role="tablist"
                aria-label={INTRO_TE_USAGE.tabsLabel}
                className={cn(introTeTabsClassName, introTeUsageTabsClassName)}
            >
                <span aria-hidden="true" data-on={active === 1 || undefined} className={introTeUsageThumbClassName} />
                {INTRO_TE_USAGE.panels.map((panel, index) => (
                    <button
                        key={panel.key}
                        ref={(element) => {
                            tabRefs.current[index] = element
                        }}
                        type="button"
                        role="tab"
                        id={tabId(index)}
                        aria-controls={panelId(index)}
                        aria-selected={index === active}
                        tabIndex={index === active ? 0 : -1}
                        onClick={() => pick(index)}
                        onKeyDown={(event) => onTabKeyDown(event, index)}
                        className={introTeUsageTabClassName}
                    >
                        {panel.tab}
                    </button>
                ))}
            </div>

            <div className={introTeUsageStageClassName}>
                {INTRO_TE_USAGE.panels.map((panel, index) => {
                    const photo = PHOTOS[panel.photo]
                    const hasLinks = panel.items.some((item) => 'href' in item)
                    return (
                        // tabpanel 은 <article> 에 줄 수 없는 역할이라 <div> 를 쓴다[8.1.1].
                        <div
                            key={panel.key}
                            id={panelId(index)}
                            role="tabpanel"
                            aria-labelledby={tabId(index)}
                            hidden={index !== active}
                            className={introTeUsageCardClassName}
                        >
                            <div className={introTeUsagePhotoClassName}>
                                <Image
                                    src={photo.image}
                                    alt={panel.photoAlt}
                                    sizes="(min-width: 1024px) 64vw, 100vw"
                                    className={photo.positionClassName}
                                />
                            </div>
                            <div aria-hidden="true" className={cn(introTeUsageShadeClassName, photo.shadeClassName)} />
                            <div className={introTeUsageBodyClassName}>
                                <p className={introTeUsageEyebrowClassName}>{panel.eyebrow}</p>
                                <h3 className={introTeUsageCardTitleClassName}>{panel.title}</h3>
                                <p className={introTeUsageTextClassName}>{panel.description}</p>
                                <ul className={introTeUsageListClassName}>
                                    {panel.items.map((item) => (
                                        <li key={item.title} className={introTeUsageItemClassName}>
                                            {'href' in item && item.href ? (
                                                <Link
                                                    href={toUserTypeHref(item.href, userType)}
                                                    className={cn(introTeUsageRowClassName, introTeUsageLinkClassName)}
                                                >
                                                    <strong className={introTeUsageItemTitleClassName}>
                                                        {item.title}
                                                    </strong>
                                                    <span className={introTeUsageItemTextClassName}>{item.text}</span>
                                                    <ChevronRight
                                                        aria-hidden="true"
                                                        className={introTeUsageArrowClassName}
                                                    />
                                                </Link>
                                            ) : (
                                                <div
                                                    className={
                                                        hasLinks
                                                            ? introTeUsageRowClassName
                                                            : introTeUsageRowPlainClassName
                                                    }
                                                >
                                                    <strong className={introTeUsageItemTitleClassName}>
                                                        {item.title}
                                                    </strong>
                                                    <span className={introTeUsageItemTextClassName}>{item.text}</span>
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export {UsageTabs}
