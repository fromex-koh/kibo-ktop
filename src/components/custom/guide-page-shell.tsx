import {Children, isValidElement, type ReactNode} from 'react'
import Link from 'next/link'
import {GuideTitleLayerBadges} from '@/components/custom/component-layer-badge'
import GuideSection, {type GuideSectionProps} from '@/components/custom/guide-section'
import GuideToc, {type GuideTocItem} from '@/components/custom/guide-toc'
import {Badge} from '@/components/ui/badge'
import {GUIDE_SECTION_IDS} from '@/constants/guide-sections'
import {GUIDE_NAV_LABEL_BY_HREF} from '@/constants/publishing-guide'

// 컴포넌트 가이드 각 섹션 페이지의 공용 틀(래퍼 컴포넌트) — 타이틀 영역과 본문 간격을 통일한다.
// 라우트 특수파일 page.tsx 와 헷갈리지 않도록 컴포넌트임을 드러내는 'Shell' 이름을 쓴다.
// 사이드바 셸(헤더·네비)은 상위 layout.tsx 가 담당하므로 여기선 콘텐츠 컨테이너만 책임진다.
// 브레드크럼은 셸 상단 앱바(sidebar-layout)에 있으므로 페이지 안에서는 중복으로 띄우지 않는다.
//
// 가이드 문서 공통 포맷 = 머리(제목 · 배지 · 설명) + 섹션(GuideSection) + 꼬리(관련 문서).
// import 문은 '기본 사용' 코드 첫 줄에 적는다 — 머리에 따로 두면 같은 줄이 두 번 보인다.
//   · related         — 꼬리 '관련 문서'에 걸 가이드 주소. 이름은 사이드메뉴 이름을 그대로 쓴다.
//   · status          — 'wip' 이면 제목 옆에 '작업중' 배지. 제목 문자열에 상태를 적지 않는다.
//   · 목차            — 바로 아래 자식 중 GuideSection 이 있으면 xl 이상에서 오른쪽에 문서 안 목차를 둔다.
type GuidePageShellProps = {
    title: string
    description: ReactNode
    related?: readonly string[]
    status?: 'wip'
    children: ReactNode
}

// 자식 중 GuideSection 만 골라 목차를 만든다 — 섹션 이름 · 주소의 출처가 GuideSection 하나라 목차가 본문과 어긋나지 않는다.
const getTocItems = (children: ReactNode): GuideTocItem[] =>
    Children.toArray(children).flatMap((child) =>
        isValidElement<GuideSectionProps>(child) && child.type === GuideSection
            ? [{id: GUIDE_SECTION_IDS[child.props.name], label: child.props.name}]
            : [],
    )

const GuidePageShell = ({title, description, related, status, children}: GuidePageShellProps) => {
    const tocItems = getTocItems(children)
    const relatedItems = (related ?? []).flatMap((href) => {
        const label = GUIDE_NAV_LABEL_BY_HREF.get(href)
        return label ? [{href, label}] : []
    })

    return (
        <div className="max-w-content mx-auto flex w-full gap-10 px-6 py-12 md:py-16">
            <div className="flex min-w-0 flex-1 flex-col gap-10">
                <header className="flex flex-col gap-y-1">
                    {/* 제목 옆 배지 — 컴포넌트 가이드일 때 그 컴포넌트의 폴더(ui · composite · custom)를 알린다. */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h1 className="typo-display-s-bold text-foreground">{title}</h1>
                        <GuideTitleLayerBadges />
                        {status === 'wip' ? (
                            <Badge color="warning" variant="solid-pastel" shape="round" size="sm">
                                작업중
                            </Badge>
                        ) : null}
                    </div>
                    <p className="typo-title-l-regular text-foreground-subtle">{description}</p>
                </header>
                {children}
                {relatedItems.length ? (
                    <nav aria-labelledby="guide-related-title" className="flex flex-col gap-3">
                        <h2 id="guide-related-title" className="typo-title-m-bold text-foreground">
                            관련 문서
                        </h2>
                        <ul className="flex flex-wrap gap-2">
                            {relatedItems.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="typo-body-m-medium border-subtle-3 bg-card text-foreground hover:border-primary hover:text-primary outline-ring flex rounded-sm border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ) : null}
            </div>
            <GuideToc items={tocItems} />
        </div>
    )
}

export default GuidePageShell
