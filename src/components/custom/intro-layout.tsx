import type {ReactNode} from 'react'
import Image, {type StaticImageData} from 'next/image'
import Link from 'next/link'
import {Plus} from 'lucide-react'
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from '@/components/ui/accordion'
import {IntroShareButton} from '@/components/custom/intro-share-button'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import {ScrubText, SplitText} from '@/components/custom/scroll-text'
import {
    introBulletItemClassName,
    introBulletListClassName,
    introCenterCenteredClassName,
    introCenterClassName,
    introCenterMediaClassName,
    introCenterTextClassName,
    introGuideBodyClassName,
    introGuideChipClassName,
    introGuideClassName,
    introGuideIconClassName,
    introGuideItemClassName,
    introGuideListItemClassName,
    introGuideTitleClassName,
    introGuideTriggerClassName,
    introHeroActionsClassName,
    introHeroClassName,
    introHeroDescriptionClassName,
    introHeroEyebrowClassName,
    introHeroHintClassName,
    introHeroMediaClassName,
    introHeroTitleClassName,
    introHeroTitleCompactClassName,
    introHeroTopCompactClassName,
    introHeroTopClassName,
    introMainClassName,
    introMoreBodyClassName,
    introMoreCardClassName,
    introMoreCardTitleClassName,
    introMoreClassName,
    introMoreEyebrowClassName,
    introMoreGridClassName,
    introMoreGridTrioClassName,
    introMoreMediaClassName,
    introMoreTitleClassName,
    introRowClassName,
    introRowDescriptionClassName,
    introRowMediaClassName,
    introRowNoteClassName,
    introRowNumberClassName,
    introRowsClassName,
    introRowTitleSubClassName,
    introSectionClassName,
    introSectionHeadClassName,
    introSectionLeadClassName,
    introSectionNoteClassName,
    introSectionTitleClassName,
    introInfoItemClassName,
    introInfoMediaClassName,
    introInfoTextClassName,
    introSplitClassName,
    introSplitLeftClassName,
    introSplitTextClassName,
    introVisualCardClassName,
    introVisualCardDarkClassName,
    introVisualCardFlushClassName,
    introVisualCardTallClassName,
    introVisualTagClassName,
    introWrapClassName,
    introSubheadingTextClassName,
} from '@/components/theme/intro-layout.variants'
import {
    platformScrollChipClassName,
    platformScrollChipsClassName,
} from '@/components/theme/platform-scroll-intro.variants'
import {cn} from '@/lib/utils'
import {toUserTypeHref} from '@/lib/user-type-href'
import type {UserType} from '@/constants/header-navigation'
import {INTRO_MORE_TITLE, INTRO_SERVICES, type IntroServiceKey} from '@/content/service/intro-more'
import moreCarbonNeutrality from '@public/images/service-intro/more/carbon-neutrality.webp'
import moreKBigxReport from '@public/images/service-intro/more/k-bigx-report.webp'
import morePatentEvaluation from '@public/images/service-intro/more/patent-evaluation.webp'
import moreTechnologyEvaluation from '@public/images/service-intro/more/technology-evaluation.webp'

// 서비스 소개 화면 공용 배치(기사형) — 기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립 소개(기업 · 기관 공용)가 함께 쓴다.
// 화면 고유 그림 · 연출은 각 화면 파일(custom/intro-<화면>*)이 만들고, 이 부품들의 media · children 자리에 끼운다.
//
// 부품 한눈에
//   IntroMain(<main id="main">) · IntroHero(히어로) · IntroSection(구획)
//   IntroSectionHead(제목 · 설명 · 주석) · IntroRows/IntroRow(번호 | 제목 · 설명 | 그림) · IntroCenter(문구 + 그림)
//   IntroSplit(왼쪽 고정 제목 | 오른쪽 IntroItem · IntroInfoItem 목록) · VisualCard(예시 그림 카드)
//   IntroGuide(이용 안내 접이식 — 안의 소제목 IntroGuideTitle · 칩 IntroGuideChips · 목록 IntroGuideList) · IntroMore(다른 서비스 소개 보기) · IntroChips · IntroBulletList
// 제목 줄바꿈은 lines 배열 한 칸 = 한 줄이다. 구획 제목은 스크롤로 글자가 차오르고(ScrubText), 히어로 제목은 글자가 떠오른다.
// 히어로 아래 글 · 그림 덩어리는 모두 ScrollReveal 로 화면 아래 15% 선에 들어올 때 떠오른다 — 구획 제목만은 떠오르지 않고 채워지는 연출만 한다.

const IntroMain = ({children, ariaLabelledby}: {children: ReactNode; ariaLabelledby?: string}) => (
    <main id="main" tabIndex={-1} aria-labelledby={ariaLabelledby} className={introMainClassName}>
        {children}
    </main>
)

// ── 히어로 ──
// 모바일 그림을 쓰는 폭 — md(768) 미만.
const HERO_MOBILE_QUERY = '(max-width: 767px)'

type IntroHeroProps = {
    titleId: string
    eyebrow: string
    titleLines: readonly string[]
    description: ReactNode
    image: StaticImageData
    // 모바일(767 이하)에 따로 쓰는 세로형 사진 — 없으면 image 하나를 잘라 쓴다.
    mobileImage?: StaticImageData
    imageAlt: string
    // 사진 자르는 기준 — 기본 가운데, top 이면 위쪽을 살린다.
    imagePosition?: 'center' | 'top'
    // 행동 줄(공유하기 · 링크) 을 두지 않는 화면(기본 true).
    hasActions?: boolean
    // 행동 줄 왼쪽 안내(예: 로그인 후 이용할 수 있어요.)
    hint?: string
    // 공유하기 뒤에 놓을 링크들.
    actions?: ReactNode
    // 제목이 긴 화면 — 제목 칸을 넓히고 글자를 한 단계 줄인다(기본 false).
    isCompactTitle?: boolean
}

const IntroHero = ({
    titleId,
    eyebrow,
    titleLines,
    description,
    image,
    mobileImage,
    imageAlt,
    imagePosition = 'center',
    hasActions = true,
    hint,
    actions,
    isCompactTitle = false,
}: IntroHeroProps) => (
    <section aria-labelledby={titleId} className={cn(introWrapClassName, introHeroClassName)}>
        <ScrollReveal hasRise={false}>
            {/* 분류 표시(기술평가 등) — 제목 위 짧은 이름표라 문단(p)이 아니다(WAVE Possible heading 방지). */}
            <div className={introHeroEyebrowClassName}>{eyebrow}</div>
        </ScrollReveal>
        <div className={cn(introHeroTopClassName, isCompactTitle && introHeroTopCompactClassName)}>
            <SplitText
                id={titleId}
                lines={titleLines}
                className={isCompactTitle ? introHeroTitleCompactClassName : introHeroTitleClassName}
            />
            <ScrollReveal>
                <p className={introHeroDescriptionClassName}>{description}</p>
            </ScrollReveal>
        </div>
        <ScrollReveal className="motion-safe:delay-100">
            <figure className={introHeroMediaClassName}>
                {/* 모바일 · PC 그림을 <picture> 한 장으로 — 브라우저가 화면 폭에 맞는 한 벌만 받는다.
                두 <Image> 를 CSS 로 숨기면 바로 받기(eager)라 숨긴 쪽도 내려받는다(Next 문서 'Art direction' 방식).
                contents — picture 상자를 없애 그림이 figure 크기(size-full)를 그대로 따른다.
                원본 그대로(unoptimized) — 원본이 이미 압축된 webp 라 Next 이미지 최적화가 품질 75로 한 번 더 압축하면 뭉개져 보인다.
                원본이 작아(PC 1672 · 2400px, 모바일 860px · 수십~수백 KB) 화면 폭별로 줄여 받던 이득보다 화질 손실이 크다. */}
                <picture className="contents">
                    {mobileImage ? <source media={HERO_MOBILE_QUERY} srcSet={mobileImage.src} /> : null}
                    <Image
                        src={image}
                        alt={imageAlt}
                        unoptimized
                        // 첫 화면 그림 — 바로 받는다(priority 는 Next 16 에서 지원 중단 — 문서 권장 loading="eager").
                        loading="eager"
                        className={cn('size-full object-cover', imagePosition === 'top' && 'object-top')}
                    />
                </picture>
            </figure>
        </ScrollReveal>
        {hasActions ? (
            <div className={introHeroActionsClassName}>
                {hint ? <span className={introHeroHintClassName}>{hint}</span> : null}
                <IntroShareButton title={titleLines.join(' ')} />
                {actions}
            </div>
        ) : null}
    </section>
)

// ── 구획 ──
const IntroSection = ({
    id,
    titleId,
    ariaLabel,
    className,
    children,
}: {
    id?: string
    titleId?: string
    ariaLabel?: string
    className?: string
    children: ReactNode
}) => (
    <section
        id={id}
        aria-labelledby={titleId}
        aria-label={titleId ? undefined : ariaLabel}
        className={cn(introWrapClassName, introSectionClassName, 'scroll-mt-6', className)}
    >
        {children}
    </section>
)

const formatNumber = (value: number | string) => (typeof value === 'number' ? String(value).padStart(2, '0') : value)

type IntroSectionHeadProps = {
    titleId?: string
    titleLines: readonly string[]
    lead?: ReactNode
    note?: ReactNode
    className?: string
}

// 구획 머리 — 제목은 늘 그 자리에서 옅은 글자부터 채워지고(ScrubText), 설명 · 주석만 화면 아래 15% 선에서 떠오른다(isTitleExcluded).
const IntroSectionHead = ({titleId, titleLines, lead, note, className}: IntroSectionHeadProps) => (
    <ScrollReveal isTitleExcluded className={cn(introSectionHeadClassName, className)}>
        <ScrubText id={titleId} lines={titleLines} className={introSectionTitleClassName} />
        {lead ? <p className={introSectionLeadClassName}>{lead}</p> : null}
        {note ? <p className={introSectionNoteClassName}>{note}</p> : null}
    </ScrollReveal>
)

// ── 행 목록 ──
const IntroRows = ({children}: {children: ReactNode}) => <div className={introRowsClassName}>{children}</div>

type IntroRowProps = {
    number: number | string
    title: string
    titleSub?: string
    description?: ReactNode
    note?: ReactNode
    // 설명 아래(칩 · 글자 링크 등).
    children?: ReactNode
    media?: ReactNode
}

const IntroRow = ({number, title, titleSub, description, note, children, media}: IntroRowProps) => (
    <ScrollReveal className={introRowClassName}>
        <span className={introRowNumberClassName}>{formatNumber(number)}</span>
        <div className="flex flex-col items-start">
            <h3 className={introSubheadingTextClassName}>
                {title}
                {titleSub ? <small className={introRowTitleSubClassName}>{titleSub}</small> : null}
            </h3>
            {description ? <p className={introRowDescriptionClassName}>{description}</p> : null}
            {note ? <p className={introRowNoteClassName}>{note}</p> : null}
            {children}
        </div>
        {media ? <div className={introRowMediaClassName}>{media}</div> : null}
    </ScrollReveal>
)

// ── 문구 + 그림(기본 왼쪽 정렬, isCentered = 제목 · 설명 가운데 정렬) ──
const IntroCenter = ({
    titleId,
    titleLines,
    texts,
    media,
    isCentered = false,
}: {
    titleId?: string
    titleLines: readonly string[]
    texts?: readonly ReactNode[]
    media?: ReactNode
    isCentered?: boolean
}) => (
    <ScrollReveal isTitleExcluded className={cn(introCenterClassName, isCentered && introCenterCenteredClassName)}>
        <ScrubText id={titleId} lines={titleLines} className={cn(introSectionTitleClassName, 'max-w-225')} />
        {texts?.map((text, index) => (
            <p key={index} className={introCenterTextClassName}>
                {text}
            </p>
        ))}
        {media ? <ScrollReveal className={introCenterMediaClassName}>{media}</ScrollReveal> : null}
    </ScrollReveal>
)

// ── 고정 제목 2단 ──
// 왼쪽 머리(제목 · 설명)는 xl 에서 헤더 아래 고정, 오른쪽은 목록. 네 화면이 같은 배치 · 글자(탄소중립 기준)를 쓴다.
//   오른쪽 IntroItem · IntroInfoItem 목록은 introInfoListClassName 으로 감싸 첫 항목 제목을 왼쪽 큰 제목 높이에 맞춘다.
const IntroSplit = ({
    titleId,
    titleAs = 'h2',
    titleLines,
    texts,
    note,
    leftExtra,
    children,
}: {
    titleId?: string
    // 제목 단계 — 기본 h2(화면 h1 바로 아래 구획). 다른 제목 아래에 놓일 때만 내린다[6.4.2].
    titleAs?: 'h2' | 'h3'
    titleLines: readonly string[]
    texts?: readonly ReactNode[]
    note?: ReactNode
    // 왼쪽 아래(버튼 · 글자 링크 등).
    leftExtra?: ReactNode
    // 오른쪽 목록(IntroItem 또는 IntroInfoItem).
    children: ReactNode
}) => (
    <div className={introSplitClassName}>
        <ScrollReveal isTitleExcluded className={introSplitLeftClassName}>
            <ScrubText
                as={titleAs}
                id={titleId}
                lines={titleLines}
                className={cn(introSectionTitleClassName, 'mt-2')}
            />
            {texts?.map((text, index) => (
                <p key={index} className={introSplitTextClassName}>
                    {text}
                </p>
            ))}
            {note ? <p className={introSectionNoteClassName}>{note}</p> : null}
            {leftExtra ? <div className="mt-2">{leftExtra}</div> : null}
        </ScrollReveal>
        <div>{children}</div>
    </div>
)

const IntroItem = ({
    title,
    description,
    children,
    media,
}: {
    title: string
    description?: ReactNode
    // 설명 아래(소제목 · 글머리 목록 등).
    children?: ReactNode
    media?: ReactNode
}) => (
    <article className={introInfoItemClassName}>
        <ScrollReveal>
            <h3 className={introSubheadingTextClassName}>{title}</h3>
            {description ? <p className={introInfoTextClassName}>{description}</p> : null}
            {children}
        </ScrollReveal>
        {media ? <ScrollReveal className={introInfoMediaClassName}>{media}</ScrollReveal> : null}
    </article>
)

// 정보 목록 항목 — 위 구분선 → 제목 + 설명 → 그림(나타나기 연출). <ol>/<ul> 안에서 쓴다.
const IntroInfoItem = ({title, description, media}: {title: string; description?: ReactNode; media?: ReactNode}) => (
    <li className={introInfoItemClassName}>
        <ScrollReveal>
            <h3 className={introSubheadingTextClassName}>{title}</h3>
            {description ? <p className={introInfoTextClassName}>{description}</p> : null}
        </ScrollReveal>
        {media ? <ScrollReveal className={introInfoMediaClassName}>{media}</ScrollReveal> : null}
    </li>
)

// ── 칩 · 글머리 목록 ──
const IntroChips = ({
    items,
    className,
    chipClassName,
}: {
    items: readonly string[]
    className?: string
    chipClassName?: string
}) => (
    <ul className={cn(platformScrollChipsClassName, 'mt-4', className)}>
        {items.map((item) => (
            <li key={item} className={cn(platformScrollChipClassName, chipClassName)}>
                {item}
            </li>
        ))}
    </ul>
)

const IntroBulletList = ({
    items,
    className,
    itemClassName,
}: {
    items: readonly ReactNode[]
    className?: string
    itemClassName?: string
}) => (
    <ul className={cn(introBulletListClassName, className)}>
        {items.map((item, index) => (
            <li key={index} className={cn(introBulletItemClassName, itemClassName)}>
                {item}
            </li>
        ))}
    </ul>
)

// ── 예시 그림 카드 ──
// 그림이 뜻을 전하면 role="img" + ariaLabel 로 한 문장을 읽히고, 속 그림은 aria-hidden 으로 둔다[5.1.1].
type VisualCardProps = {
    tone?: 'light' | 'dark'
    isTall?: boolean
    isFlush?: boolean
    // '예시' 꼬리표.
    tag?: string
    ariaLabel?: string
    className?: string
    children: ReactNode
}

const VisualCard = ({tone = 'light', isTall, isFlush, tag, ariaLabel, className, children}: VisualCardProps) => (
    <div
        role={ariaLabel ? 'img' : undefined}
        aria-label={ariaLabel}
        className={cn(
            introVisualCardClassName,
            tone === 'dark' && introVisualCardDarkClassName,
            isTall && introVisualCardTallClassName,
            isFlush && introVisualCardFlushClassName,
            className,
        )}
    >
        {tag ? (
            <span aria-hidden="true" className={introVisualTagClassName}>
                {tag}
            </span>
        ) : null}
        {children}
    </div>
)

// ── 이용 안내(접이식) — 처음부터 펼친 채로 둘 수 있다. 내용은 IntroGuideTitle(h4) · p · IntroBulletList 로 채운다 ──
// 더하기 아이콘 선 굵기(px) — 아이콘 크기(14)와 상관없이 1.5 로 고정.
const GUIDE_ICON_STROKE = 1.5

const IntroGuide = ({title, isOpen = true, children}: {title: string; isOpen?: boolean; children: ReactNode}) => (
    <ScrollReveal>
        <Accordion
            type="single"
            collapsible
            defaultValue={isOpen ? 'guide' : undefined}
            className={introGuideClassName}
        >
            <AccordionItem value="guide" className={introGuideItemClassName}>
                <AccordionTrigger className={introGuideTriggerClassName}>
                    {title}
                    <Plus
                        aria-hidden="true"
                        absoluteStrokeWidth
                        strokeWidth={GUIDE_ICON_STROKE}
                        className={introGuideIconClassName}
                    />
                </AccordionTrigger>
                <AccordionContent className={introGuideBodyClassName}>{children}</AccordionContent>
            </AccordionItem>
        </Accordion>
    </ScrollReveal>
)

// 안내 안 소제목 · 칩 · 글머리 목록 — IntroGuide 의 children 에서 쓴다(본문 문단은 <p>).
// 소제목은 h4 — 접이식 머리(AccordionTrigger 를 감싼 h3) 아래 단계라서[6.4.2].
const IntroGuideTitle = ({children}: {children: ReactNode}) => <h4 className={introGuideTitleClassName}>{children}</h4>
const IntroGuideChips = ({items}: {items: readonly string[]}) => (
    <IntroChips items={items} chipClassName={introGuideChipClassName} />
)
// 안내 글머리 목록 — 본문 문단과 같은 15 / 1.75.
const IntroGuideList = ({items}: {items: readonly ReactNode[]}) => (
    <IntroBulletList items={items} itemClassName={introGuideListItemClassName} />
)

// 카드가 차례로 떠오르는 지연(0 · 0.1 · 0.2 · 0.3초).
const REVEAL_DELAY_CLASS = ['', 'motion-safe:delay-100', 'motion-safe:delay-200', 'motion-safe:delay-300'] as const

// ── 다른 서비스 소개 보기(이 화면을 뺀 서비스 카드 3장) ──
// 원고 = content/service/intro-more. current = 지금 화면(그 카드는 뺀다).
const INTRO_MORE_IMAGES: Record<IntroServiceKey, StaticImageData> = {
    'technology-evaluation': moreTechnologyEvaluation,
    'patent-evaluation': morePatentEvaluation,
    'k-bigx-report': moreKBigxReport,
    'carbon-neutrality': moreCarbonNeutrality,
}
const INTRO_MORE_TITLE_ID = 'intro-more-title'

const IntroMore = ({current, userType = 'corp'}: {current: IntroServiceKey; userType?: UserType}) => {
    const items = INTRO_SERVICES.filter((item) => item.key !== current).map((item) => ({
        ...item,
        image: INTRO_MORE_IMAGES[item.key],
    }))
    return (
        <section aria-labelledby={INTRO_MORE_TITLE_ID} className={cn(introWrapClassName, introMoreClassName)}>
            <ScrollReveal>
                <h2 id={INTRO_MORE_TITLE_ID} className={introMoreTitleClassName}>
                    {INTRO_MORE_TITLE}
                </h2>
            </ScrollReveal>
            <div className={cn(introMoreGridClassName, introMoreGridTrioClassName)}>
                {items.map((item, index) => (
                    <ScrollReveal key={item.href} className={REVEAL_DELAY_CLASS[index % REVEAL_DELAY_CLASS.length]}>
                        <Link href={toUserTypeHref(item.href, userType)} className={introMoreCardClassName}>
                            <div className={introMoreMediaClassName}>
                                <Image
                                    src={item.image}
                                    alt=""
                                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 40vw, 100vw"
                                />
                            </div>
                            <div className={introMoreBodyClassName}>
                                <p className={introMoreEyebrowClassName}>{item.eyebrow}</p>
                                <h3 className={introMoreCardTitleClassName}>
                                    {item.titleLines.map((line, lineIndex) => (
                                        <span key={line}>
                                            {lineIndex > 0 ? <br /> : null}
                                            {line}
                                        </span>
                                    ))}
                                </h3>
                                {item.chips.length ? <IntroChips items={item.chips} /> : null}
                            </div>
                        </Link>
                    </ScrollReveal>
                ))}
            </div>
        </section>
    )
}

export {
    IntroBulletList,
    IntroCenter,
    IntroChips,
    IntroGuide,
    IntroGuideChips,
    IntroGuideList,
    IntroGuideTitle,
    IntroHero,
    IntroInfoItem,
    IntroItem,
    IntroMain,
    IntroMore,
    IntroRow,
    IntroRows,
    IntroSection,
    IntroSectionHead,
    IntroSplit,
    VisualCard,
}
export type {IntroHeroProps, IntroRowProps, VisualCardProps}
