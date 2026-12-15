import {Fragment, type ReactNode} from 'react'
import {ArrowUpRight, ChartNoAxesColumn, Gauge, ListChecks} from 'lucide-react'
import Link from 'next/link'
import {Button} from '@/components/ui/button'
import {
    IntroGuide,
    IntroGuideList,
    IntroGuideTitle,
    IntroHero,
    IntroInfoItem,
    IntroMain,
    IntroMore,
    IntroSection,
    IntroSplit,
} from '@/components/custom/intro-layout'
import {
    IntroCnAudienceFigure,
    IntroCnDiagFigure,
    IntroCnPillsFigure,
    IntroCnSplitFigure,
    IntroCnVerdictFigure,
} from '@/components/custom/intro-carbon-neutrality-visuals'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import {ScrubText} from '@/components/custom/scroll-text'
import {
    introCnCheckClassName,
    introCnCheckHeadClassName,
    introCnDiffContentClassName,
    introCnDiffIconClassName,
    introCnDiffListClassName,
    introCnDiffSectionClassName,
    introCnDiffTextClassName,
    introCnDiffTitleClassName,
    introCnLeadingHeadClassName,
    introCnNoteClassName,
    introCnStartLinkClassName,
} from '@/components/theme/intro-carbon-neutrality.variants'
import {
    introInfoListClassName,
    introInfoTextClassName,
    introSectionTitleClassName,
    introLineClassName,
} from '@/components/theme/intro-layout.variants'
import {
    INTRO_CN_DIFF,
    INTRO_CN_GUIDE,
    INTRO_CN_HERO,
    INTRO_CN_INTRO,
    INTRO_CN_LEADING,
    INTRO_CN_TAXONOMY,
    type IntroCnDiffIcon,
    type IntroCnLink,
} from '@/content/service/intro-carbon-neutrality'
import {cn} from '@/lib/utils'
import type {UserType} from '@/constants/header-navigation'
import heroImage from '@public/images/service-intro/carbon-neutrality/hero.webp'
import heroMobileImage from '@public/images/service-intro/carbon-neutrality/hero-mobile.webp'

// 서비스 소개 > 탄소중립 화면 본문 — 기업 · 기관 /platform/carbon-neutrality/page.tsx 가 함께 쓴다(다른 서비스 링크만 userType 으로 바뀐다).
// 문구는 content/service/intro-carbon-neutrality.ts, 배치는 공용 custom/intro-layout, 그림은 custom/intro-carbon-neutrality-visuals,
// 화면 배치 · 버튼은 theme/intro-carbon-neutrality.variants, 그림 무대는 styles/intro-carbon-neutrality.css(page.tsx 가 import).
//
// 짜임: 히어로(버튼 줄 없음) → 01 탄소감축부터 K-택소노미까지(정보 목록 2단 · 그림 항목 3개) → 02 쉽게 시작하는 이유(초록 번짐 · 아이콘 목록)
//   → 03 배출량 진단부터 감축계획까지(가운데 머리 · 넓은 그림) → 04 녹색경제활동 확인(머리 | 그림) → 이용 안내(펼침) → 다른 서비스 소개 보기.
// 그림이 문구보다 앞에 보이는 시안(모바일)과 달리 DOM 순서 = 읽기 순서(제목 · 설명 → 그림)를 지킨다[7.3.1].

const DIFF_ICON: Record<IntroCnDiffIcon, ReactNode> = {
    energy: <ChartNoAxesColumn aria-hidden="true" />,
    reduction: <Gauge aria-hidden="true" />,
    checklist: <ListChecks aria-hidden="true" />,
}

// 진단 시작 버튼(바깥 탄소중립 플랫폼 — 새 창).
const StartLink = ({link}: {link: IntroCnLink}) => (
    <Button asChild variant="secondary" className={introCnStartLinkClassName}>
        <Link href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
            <ArrowUpRight aria-hidden="true" />
            <span className="sr-only">(새 창)</span>
        </Link>
    </Button>
)

const IntroCarbonNeutrality = ({userType = 'corp'}: {userType?: UserType}) => {
    const {leader, taxonomy, audience} = INTRO_CN_INTRO
    const [leadingFirst, leadingSecond] = INTRO_CN_LEADING.texts
    const [checkFirst, checkSecond] = INTRO_CN_TAXONOMY.texts

    return (
        <IntroMain ariaLabelledby={INTRO_CN_HERO.titleId}>
            <IntroHero
                isCompactTitle
                hasActions={false}
                titleId={INTRO_CN_HERO.titleId}
                eyebrow={INTRO_CN_HERO.eyebrow}
                titleLines={INTRO_CN_HERO.titleLines}
                description={
                    <>
                        {INTRO_CN_HERO.description}
                        <strong>{INTRO_CN_HERO.descriptionStrong}</strong>
                    </>
                }
                image={heroImage}
                mobileImage={heroMobileImage}
                imageAlt={INTRO_CN_HERO.imageAlt}
            />

            {/* 01 탄소감축부터 K-택소노미까지, 한 곳에서 */}
            <IntroSection id={INTRO_CN_INTRO.id} titleId={INTRO_CN_INTRO.titleId}>
                <IntroSplit
                    titleId={INTRO_CN_INTRO.titleId}
                    titleLines={INTRO_CN_INTRO.titleLines}
                    texts={[INTRO_CN_INTRO.text]}
                >
                    <ul className={introInfoListClassName}>
                        <IntroInfoItem
                            title={leader.title}
                            description={leader.description}
                            media={<IntroCnPillsFigure />}
                        />
                        <IntroInfoItem
                            title={taxonomy.title}
                            description={taxonomy.description}
                            media={<IntroCnSplitFigure />}
                        />
                        <IntroInfoItem
                            title={audience.title}
                            description={audience.description}
                            media={<IntroCnAudienceFigure />}
                        />
                    </ul>
                </IntroSplit>
            </IntroSection>

            {/* 02 복잡한 계산 없이 쉽게 시작합니다 — 뒤에 초록 번짐 */}
            <IntroSection id={INTRO_CN_DIFF.id} titleId={INTRO_CN_DIFF.titleId} className={introCnDiffSectionClassName}>
                <div aria-hidden="true" className="intro-cn-halo" />
                <div className={introCnDiffContentClassName}>
                    <IntroSplit titleId={INTRO_CN_DIFF.titleId} titleLines={INTRO_CN_DIFF.titleLines}>
                        <ul className={introCnDiffListClassName}>
                            {INTRO_CN_DIFF.items.map((item) => (
                                <li key={item.title}>
                                    <ScrollReveal>
                                        <span className={introCnDiffIconClassName}>{DIFF_ICON[item.icon]}</span>
                                        <h3 className={introCnDiffTitleClassName}>{item.title}</h3>
                                        <p className={introCnDiffTextClassName}>{item.description}</p>
                                    </ScrollReveal>
                                </li>
                            ))}
                        </ul>
                    </IntroSplit>
                </div>
            </IntroSection>

            {/* 03 배출량 진단부터 감축계획까지 한 번에 — 가운데 머리 + 넓은 그림(떠 있는 카드 2장) */}
            <IntroSection id={INTRO_CN_LEADING.id} titleId={INTRO_CN_LEADING.titleId}>
                <ScrollReveal isTitleExcluded className={introCnLeadingHeadClassName}>
                    <ScrubText
                        id={INTRO_CN_LEADING.titleId}
                        lines={INTRO_CN_LEADING.titleLines}
                        className={introSectionTitleClassName}
                    />
                    <p className={introInfoTextClassName}>
                        <span className={introLineClassName}>{leadingFirst}</span>
                        <br /> <span className={introLineClassName}>{leadingSecond}</span>
                    </p>
                    <StartLink link={INTRO_CN_LEADING.action} />
                </ScrollReveal>
                <ScrollReveal>
                    <IntroCnDiagFigure />
                    <p className={introCnNoteClassName}>{INTRO_CN_LEADING.note}</p>
                </ScrollReveal>
            </IntroSection>

            {/* 04 녹색경제활동인지 직접 확인합니다 — 왼쪽 머리 | 오른쪽 그림 */}
            <IntroSection id={INTRO_CN_TAXONOMY.id} titleId={INTRO_CN_TAXONOMY.titleId}>
                <div className={introCnCheckClassName}>
                    <ScrollReveal isTitleExcluded className={introCnCheckHeadClassName}>
                        <ScrubText
                            id={INTRO_CN_TAXONOMY.titleId}
                            lines={INTRO_CN_TAXONOMY.titleLines}
                            className={cn(introSectionTitleClassName, 'mt-2')}
                        />
                        <p className={introInfoTextClassName}>
                            <span className={introLineClassName}>{checkFirst}</span>
                            <br /> <span className={introLineClassName}>{checkSecond}</span>
                        </p>
                        <StartLink link={INTRO_CN_TAXONOMY.action} />
                    </ScrollReveal>
                    <ScrollReveal>
                        <IntroCnVerdictFigure />
                    </ScrollReveal>
                </div>
            </IntroSection>

            {/* 탄소중립 플랫폼 이용 안내 — 펼쳐 둔다 */}
            <IntroSection id={INTRO_CN_GUIDE.id} ariaLabel={INTRO_CN_GUIDE.title}>
                <IntroGuide title={INTRO_CN_GUIDE.title}>
                    {INTRO_CN_GUIDE.sections.map((section) => (
                        <Fragment key={section.title}>
                            <IntroGuideTitle>{section.title}</IntroGuideTitle>
                            {'lead' in section ? <p>{section.lead}</p> : null}
                            <IntroGuideList items={section.items.map((item) => `${item.term} — ${item.text}`)} />
                        </Fragment>
                    ))}
                </IntroGuide>
            </IntroSection>

            <IntroMore current="carbon-neutrality" userType={userType} />
        </IntroMain>
    )
}

export {IntroCarbonNeutrality}
