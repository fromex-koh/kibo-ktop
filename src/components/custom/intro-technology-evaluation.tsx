import {Fragment} from 'react'
import {
    IntroGuide,
    IntroGuideChips,
    IntroGuideTitle,
    IntroHero,
    IntroItem,
    IntroMain,
    IntroMore,
    IntroRow,
    IntroRows,
    IntroSection,
    IntroSectionHead,
    IntroSplit,
    VisualCard,
} from '@/components/custom/intro-layout'
import {ProcessDemo} from '@/components/custom/intro-technology-evaluation-process'
import {ReportDevices} from '@/components/custom/intro-technology-evaluation-report'
import {UsageTabs} from '@/components/custom/intro-technology-evaluation-usage'
import {
    ChecklistFigure,
    DistributionFigure,
    InvestmentFeatureIcon,
    InvestmentRows,
    KtrsFmCountFigure,
    KtrsFmTimeFigure,
    PartsFigure,
    ScoreCardFigure,
    StrandsFigure,
} from '@/components/custom/intro-technology-evaluation-visuals'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import {ScrubText} from '@/components/custom/scroll-text'
import {
    introInfoListClassName,
    introItemDescriptionClassName,
    introSectionTitleClassName,
    introLineClassName,
} from '@/components/theme/intro-layout.variants'
import {
    introTeFeatureIconClassName,
    introTeFeaturesClassName,
    introTeFeatureTitleClassName,
    introTeInvestmentClassName,
    introTeModelCardClassName,
    introTePanelCardClassName,
    introTeReportHeadClassName,
    introTeReportTextClassName,
    introTeReportTitleClassName,
    introTeSplitCardClassName,
    introTeStrandsCardClassName,
} from '@/components/theme/intro-technology-evaluation.variants'
import type {UserType} from '@/constants/header-navigation'
import {
    INTRO_TE_CHECKLIST,
    INTRO_TE_DISTRIBUTION,
    INTRO_TE_GUIDE,
    INTRO_TE_HERO,
    INTRO_TE_INVESTMENT,
    INTRO_TE_KTRS_FM,
    INTRO_TE_KTRS_FM_COUNT,
    INTRO_TE_KTRS_FM_TIME,
    INTRO_TE_MODELS,
    INTRO_TE_PARTS,
    INTRO_TE_PROCESS,
    INTRO_TE_REPORT,
    INTRO_TE_SCORE_CARD,
    INTRO_TE_TECH_INDEX,
    INTRO_TE_USAGE,
} from '@/content/service/intro-technology-evaluation'
import {cn} from '@/lib/utils'
import heroImage from '@public/images/service-intro/technology-evaluation/hero.webp'
import heroMobileImage from '@public/images/service-intro/technology-evaluation/hero-mobile.webp'

// 서비스 소개 > 기술평가 화면 본문 — 기업 · 기관 platform/technology-evaluation/page.tsx 가 함께 쓴다(링크 · 기업 · 기관 탭의 처음 값만 userType 으로 바뀐다).
// 짜임(위 → 아래): 히어로 → 01 세 가지 평가모형(행 3개 + 회색 판 그림) → 신청부터 결과 확인까지(단계 + 화면 슬라이드)
//   → 보고서로 바로 확인(모형 탭 + 노트북 · 휴대폰) → 02 신속표준모형(고정 제목 2단 + 항목수 막대 · 시간 원)
//   → 03 혁신성장역량 점수(고정 제목 2단 + 그림 2개) → 04 투자용 평가등급(두 갈래 선 그림 + 특징 3개) → 결과 안내(펼침) → 기업과 기관이 할 수 있는 일(탭 + 사진 카드) → 다른 서비스 소개 보기.
// 공용 배치는 custom/intro-layout, 움직이는 그림은 custom/intro-technology-evaluation-visuals · -process · -report · -usage,
// 문구 · 값은 content/service/intro-technology-evaluation, 이 화면 CSS 는 styles/intro-technology-evaluation.css(page.tsx 가 import)에서 고친다.

const MODEL_CARD_CLASS_NAME = cn(introTePanelCardClassName, introTeModelCardClassName)
const SPLIT_CARD_CLASS_NAME = cn(introTePanelCardClassName, introTeSplitCardClassName)

const IntroTechnologyEvaluation = ({userType = 'corp'}: {userType?: UserType}) => (
    <IntroMain>
        <IntroHero
            titleId={INTRO_TE_HERO.titleId}
            eyebrow={INTRO_TE_HERO.eyebrow}
            titleLines={INTRO_TE_HERO.titleLines}
            description={
                <>
                    <span className={introLineClassName}>{INTRO_TE_HERO.descriptionLines[0]}</span>
                    <br />
                    <strong className={introLineClassName}>{INTRO_TE_HERO.descriptionLines[1]}</strong>
                </>
            }
            image={heroImage}
            mobileImage={heroMobileImage}
            imagePosition="top"
            imageAlt={INTRO_TE_HERO.imageAlt}
            hasActions={false}
        />

        {/* 01 목적에 맞는 세 가지 평가모형 — 오른쪽 그림은 회색 판 하나(안쪽 흰 카드 없음) */}
        <IntroSection id="model" titleId={INTRO_TE_MODELS.titleId}>
            <IntroSectionHead titleId={INTRO_TE_MODELS.titleId} titleLines={INTRO_TE_MODELS.titleLines} />
            <IntroRows>
                <IntroRow
                    number={1}
                    title={INTRO_TE_MODELS.rows.ktrsFm.title}
                    description={INTRO_TE_MODELS.rows.ktrsFm.description}
                    note={INTRO_TE_MODELS.rows.ktrsFm.note}
                    media={
                        <VisualCard ariaLabel={INTRO_TE_CHECKLIST.ariaLabel} className={MODEL_CARD_CLASS_NAME}>
                            <ChecklistFigure />
                        </VisualCard>
                    }
                />
                <IntroRow
                    number={2}
                    title={INTRO_TE_MODELS.rows.techIndex.title}
                    description={INTRO_TE_MODELS.rows.techIndex.description}
                    note={INTRO_TE_MODELS.rows.techIndex.note}
                    media={
                        <VisualCard
                            ariaLabel={INTRO_TE_SCORE_CARD.ariaLabel}
                            className={cn(MODEL_CARD_CLASS_NAME, 'place-items-stretch')}
                        >
                            <ScoreCardFigure />
                        </VisualCard>
                    }
                />
                <IntroRow
                    number={3}
                    title={INTRO_TE_MODELS.rows.investment.title}
                    description={INTRO_TE_MODELS.rows.investment.description}
                    media={<InvestmentRows />}
                />
            </IntroRows>
        </IntroSection>

        {/* 기술평가 신청부터 결과 확인까지 — 번호 없음 */}
        <IntroSection id="process" titleId={INTRO_TE_PROCESS.titleId}>
            <ScrollReveal hasRise={false}>
                <ProcessDemo />
            </ScrollReveal>
        </IntroSection>

        {/* 평가가 끝나면 보고서로 바로 확인합니다 — 번호 없음, 가운데 머리 + 모형 탭 + 노트북 · 휴대폰 */}
        <IntroSection id="report" titleId={INTRO_TE_REPORT.titleId}>
            <ScrollReveal isTitleExcluded className={introTeReportHeadClassName}>
                <ScrubText
                    id={INTRO_TE_REPORT.titleId}
                    lines={INTRO_TE_REPORT.titleLines}
                    className={cn(introSectionTitleClassName, introTeReportTitleClassName)}
                />
                <p className={introTeReportTextClassName}>
                    {INTRO_TE_REPORT.textLines[0]}
                    <br className="max-xl:hidden" /> {INTRO_TE_REPORT.textLines[1]}
                </p>
            </ScrollReveal>
            <ScrollReveal>
                <ReportDevices />
            </ScrollReveal>
        </IntroSection>

        {/* 02 신속표준모형으로 빠르게 평가합니다 — 03 혁신성장역량과 같은 틀(왼쪽 고정 제목 · 오른쪽 항목 + 회색 판) */}
        <IntroSection id="ktrs-fm" titleId={INTRO_TE_KTRS_FM.titleId}>
            <IntroSplit
                titleId={INTRO_TE_KTRS_FM.titleId}
                titleLines={INTRO_TE_KTRS_FM.titleLines}
                // 고객사 요청: PC 에서 한 줄 — 왼쪽 머리의 오른쪽 여백(pe-10)까지 써야 들어가 줄을 바꾸지 않는다.
                texts={[
                    <span key="text" className="xl:whitespace-nowrap">
                        {INTRO_TE_KTRS_FM.text}
                    </span>,
                ]}
                note={INTRO_TE_KTRS_FM.note}
            >
                <div className={introInfoListClassName}>
                    <IntroItem
                        title={INTRO_TE_KTRS_FM.count.title}
                        description={INTRO_TE_KTRS_FM.count.description}
                        media={
                            <VisualCard ariaLabel={INTRO_TE_KTRS_FM_COUNT.ariaLabel} className={SPLIT_CARD_CLASS_NAME}>
                                <KtrsFmCountFigure />
                            </VisualCard>
                        }
                    />
                    <IntroItem
                        title={INTRO_TE_KTRS_FM.time.title}
                        description={INTRO_TE_KTRS_FM.time.description}
                        media={
                            <VisualCard ariaLabel={INTRO_TE_KTRS_FM_TIME.ariaLabel} className={SPLIT_CARD_CLASS_NAME}>
                                <KtrsFmTimeFigure />
                            </VisualCard>
                        }
                    />
                </div>
            </IntroSplit>
        </IntroSection>

        {/* 03 혁신성장역량을 점수로 확인합니다 — 그림은 회색 판 하나 위에 바로 */}
        <IntroSection id="tech-index" titleId={INTRO_TE_TECH_INDEX.titleId}>
            <IntroSplit
                titleId={INTRO_TE_TECH_INDEX.titleId}
                titleLines={INTRO_TE_TECH_INDEX.titleLines}
                note={INTRO_TE_TECH_INDEX.note}
            >
                <div className={introInfoListClassName}>
                    <IntroItem
                        title={INTRO_TE_TECH_INDEX.score.title}
                        description={INTRO_TE_TECH_INDEX.score.description}
                        media={
                            <VisualCard ariaLabel={INTRO_TE_DISTRIBUTION.ariaLabel} className={SPLIT_CARD_CLASS_NAME}>
                                <DistributionFigure />
                            </VisualCard>
                        }
                    />
                    <IntroItem
                        title={INTRO_TE_TECH_INDEX.parts.title}
                        description={INTRO_TE_TECH_INDEX.parts.description}
                        media={
                            <VisualCard ariaLabel={INTRO_TE_PARTS.ariaLabel} className={SPLIT_CARD_CLASS_NAME}>
                                <PartsFigure />
                            </VisualCard>
                        }
                    />
                </div>
            </IntroSplit>
        </IntroSection>

        {/* 04 전문가와 AI가 함께 분석한 투자용 평가등급 — 왼쪽 회색 판(그림) + 오른쪽 아이콘 칸 · 제목 · 설명 */}
        <IntroSection id="invest" titleId={INTRO_TE_INVESTMENT.titleId}>
            <IntroSectionHead titleId={INTRO_TE_INVESTMENT.titleId} titleLines={INTRO_TE_INVESTMENT.titleLines} />
            <div className={introTeInvestmentClassName}>
                <ScrollReveal>
                    <VisualCard
                        ariaLabel={INTRO_TE_INVESTMENT.figure.ariaLabel}
                        className={cn(introTePanelCardClassName, introTeStrandsCardClassName)}
                    >
                        <StrandsFigure />
                    </VisualCard>
                </ScrollReveal>
                <ul className={introTeFeaturesClassName}>
                    {INTRO_TE_INVESTMENT.features.map((feature) => (
                        <li key={feature.title}>
                            <ScrollReveal>
                                <span className={introTeFeatureIconClassName}>
                                    <InvestmentFeatureIcon icon={feature.icon} />
                                </span>
                                <h3 className={introTeFeatureTitleClassName}>{feature.title}</h3>
                                <p className={introItemDescriptionClassName}>
                                    {feature.descriptionLines.map((line, index) => (
                                        <Fragment key={line}>
                                            {index > 0 ? (
                                                <>
                                                    {' '}
                                                    <br className="max-xl:hidden" />
                                                </>
                                            ) : null}
                                            {line}
                                        </Fragment>
                                    ))}
                                </p>
                            </ScrollReveal>
                        </li>
                    ))}
                </ul>
            </div>
        </IntroSection>

        {/* 기술평가 결과 안내 — 펼쳐 둔다. */}
        <IntroSection id="guide" ariaLabel={INTRO_TE_GUIDE.title}>
            <IntroGuide title={INTRO_TE_GUIDE.title}>
                {INTRO_TE_GUIDE.items.map((item) => (
                    <Fragment key={item.title}>
                        <IntroGuideTitle>{item.title}</IntroGuideTitle>
                        <p>{item.text}</p>
                    </Fragment>
                ))}
                <IntroGuideTitle>{INTRO_TE_GUIDE.usageTitle}</IntroGuideTitle>
                <IntroGuideChips items={INTRO_TE_GUIDE.usage} />
            </IntroGuide>
        </IntroSection>

        {/* 기업과 기관이 K-TechON에서 할 수 있는 일 — 탭 + 사진 카드(처음 탭 = 지금 회원 유형) */}
        <IntroSection id="usage" titleId={INTRO_TE_USAGE.titleId}>
            <ScrollReveal>
                <UsageTabs userType={userType} />
            </ScrollReveal>
        </IntroSection>

        <IntroMore current="technology-evaluation" userType={userType} />
    </IntroMain>
)

export {IntroTechnologyEvaluation}
