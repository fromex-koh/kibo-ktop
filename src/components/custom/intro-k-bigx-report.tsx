import Link from 'next/link'
import {
    IntroGuide,
    IntroGuideList,
    IntroGuideTitle,
    IntroHero,
    IntroMain,
    IntroMore,
    IntroSection,
    IntroSplit,
} from '@/components/custom/intro-layout'
import {
    IntroBxFanFigure,
    IntroBxInfoList,
    IntroBxPdfFigure,
    IntroBxSearchFigure,
} from '@/components/custom/intro-k-bigx-report-visuals'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import {ScrubText} from '@/components/custom/scroll-text'
import {
    introCenterTextClassName,
    introSectionTitleClassName,
    introLineClassName,
} from '@/components/theme/intro-layout.variants'
import {
    introBxFlowCardsClassName,
    introBxFlowClassName,
    introBxFlowHeadClassName,
    introBxGuideLinkClassName,
    introBxGuideNoteClassName,
    introBxIntroClassName,
    introBxIntroMediaClassName,
    introBxStepCaptionClassName,
    introBxStepClassName,
    introBxStepDownClassName,
} from '@/components/theme/intro-k-bigx-report.variants'
import {
    INTRO_BX_FEATURES,
    INTRO_BX_FLOW,
    INTRO_BX_GUIDE,
    INTRO_BX_HERO,
    INTRO_BX_INFO,
} from '@/content/service/intro-k-bigx-report'
import {cn} from '@/lib/utils'
import {toUserTypeHref} from '@/lib/user-type-href'
import heroImage from '@public/images/service-intro/k-bigx-report/hero.webp'
import heroMobileImage from '@public/images/service-intro/k-bigx-report/hero-mobile.webp'
import type {UserType} from '@/constants/header-navigation'

// 서비스 소개 > K-BIGx 보고서 화면 본문 — 기업 · 기관 platform/k-bigx-report/page.tsx 가 함께 쓴다(링크만 userType 으로 바뀐다).
// 문구는 content/service/intro-k-bigx-report.ts, 움직이는 그림은 custom/intro-k-bigx-report-visuals.
//
// 짜임(위에서 아래로): 히어로 → 01 서비스 소개(가운데 정렬 · 부채꼴 그림) → 02 확인할 수 있는 정보(그림 카드 4장)
//   → 03 검색하면 바로, 보고서는 PDF로(카드 2장 반복 재생) → 이용 안내(펼침) → 다른 서비스 소개 보기.
// 제목 단계: 히어로 h1 → 구획 h2 → 카드 · 안내 소제목 h3.

// 두 문장을 xl 이상에서만 줄을 바꿔 보인다(그보다 좁으면 이어 쓴다).
const WideBreak = () => <br className="hidden xl:inline" />

const IntroKBigxReport = ({userType = 'corp'}: {userType?: UserType}) => {
    const {usage, structure, briefing, techInfo} = INTRO_BX_GUIDE
    const {search, pdf} = INTRO_BX_FLOW

    return (
        <IntroMain>
            <IntroHero
                isCompactTitle
                titleId={INTRO_BX_HERO.titleId}
                eyebrow={INTRO_BX_HERO.eyebrow}
                titleLines={INTRO_BX_HERO.titleLines}
                description={
                    <>
                        {INTRO_BX_HERO.description.before}
                        <WideBreak /> <strong>{INTRO_BX_HERO.description.strong}</strong>
                    </>
                }
                image={heroImage}
                mobileImage={heroMobileImage}
                imageAlt={INTRO_BX_HERO.imageAlt}
                hasActions={false}
            />

            {/* 01 서비스 소개 — 가운데 정렬 */}
            <IntroSection id={INTRO_BX_FEATURES.id} titleId={INTRO_BX_FEATURES.titleId}>
                <ScrollReveal isTitleExcluded className={introBxIntroClassName}>
                    <ScrubText
                        id={INTRO_BX_FEATURES.titleId}
                        lines={INTRO_BX_FEATURES.titleLines}
                        className={introSectionTitleClassName}
                    />
                    <p className={introCenterTextClassName}>
                        {INTRO_BX_FEATURES.texts[0]}
                        <WideBreak /> {INTRO_BX_FEATURES.texts[1]}
                    </p>
                    <ScrollReveal className={introBxIntroMediaClassName}>
                        <IntroBxFanFigure ariaLabel={INTRO_BX_FEATURES.figureLabel} />
                    </ScrollReveal>
                </ScrollReveal>
            </IntroSection>

            {/* 02 확인할 수 있는 정보 — 왼쪽 머리(xl 고정) | 그림 카드 4장 */}
            <IntroSection id={INTRO_BX_INFO.id} titleId={INTRO_BX_INFO.titleId}>
                <IntroSplit
                    titleId={INTRO_BX_INFO.titleId}
                    titleLines={INTRO_BX_INFO.titleLines}
                    texts={[INTRO_BX_INFO.lead]}
                >
                    <IntroBxInfoList />
                </IntroSplit>
            </IntroSection>

            {/* 03 검색하면 바로, 보고서는 PDF로 — 카드 2장 엇갈림 */}
            <IntroSection id={INTRO_BX_FLOW.id} titleId={INTRO_BX_FLOW.titleId}>
                <div className={introBxFlowClassName}>
                    <div className={introBxFlowHeadClassName}>
                        <ScrubText
                            id={INTRO_BX_FLOW.titleId}
                            lines={INTRO_BX_FLOW.titleLines}
                            className={cn(introSectionTitleClassName, 'mt-2')}
                        />
                    </div>
                    <div className={introBxFlowCardsClassName}>
                        <ScrollReveal className={introBxStepClassName}>
                            <figure>
                                <IntroBxSearchFigure />
                                <figcaption className={introBxStepCaptionClassName}>
                                    <span className={introLineClassName}>{search.captionLines[0]}</span>
                                    <br />
                                    <span className={introLineClassName}>{search.captionLines[1]}</span>
                                </figcaption>
                            </figure>
                        </ScrollReveal>
                        <ScrollReveal
                            className={cn(introBxStepClassName, introBxStepDownClassName, 'motion-safe:delay-100')}
                        >
                            <figure>
                                <IntroBxPdfFigure />
                                <figcaption className={introBxStepCaptionClassName}>
                                    {pdf.captionLines[0]}
                                    <br />
                                    {pdf.captionLines[1]}
                                </figcaption>
                            </figure>
                        </ScrollReveal>
                    </div>
                </div>
            </IntroSection>

            {/* 이용 안내 — 펼쳐 둔다 */}
            <IntroSection id={INTRO_BX_GUIDE.id} ariaLabel={INTRO_BX_GUIDE.title}>
                <ScrollReveal>
                    <IntroGuide title={INTRO_BX_GUIDE.title} isOpen>
                        <IntroGuideTitle>{usage.title}</IntroGuideTitle>
                        <p>
                            {usage.before}
                            <Link
                                href={toUserTypeHref(usage.link.href, userType)}
                                className={introBxGuideLinkClassName}
                            >
                                {usage.link.label}
                            </Link>
                            {usage.after}
                        </p>
                        <p>
                            <small className={introBxGuideNoteClassName}>{usage.note}</small>
                        </p>
                        <IntroGuideTitle>{structure.title}</IntroGuideTitle>
                        <p>{structure.text}</p>
                        <IntroGuideTitle>{briefing.title}</IntroGuideTitle>
                        <p>{briefing.text}</p>
                        <IntroGuideTitle>{techInfo.title}</IntroGuideTitle>
                        <IntroGuideList items={techInfo.items} />
                    </IntroGuide>
                </ScrollReveal>
            </IntroSection>

            <IntroMore current="k-bigx-report" userType={userType} />
        </IntroMain>
    )
}

export {IntroKBigxReport}
