import {Fragment} from 'react'
import heroImage from '@public/images/service-intro/patent-evaluation/hero.webp'
import heroMobileImage from '@public/images/service-intro/patent-evaluation/hero-mobile.webp'
import {
    IntroCenter,
    IntroGuide,
    IntroGuideList,
    IntroGuideTitle,
    IntroHero,
    IntroItem,
    IntroMain,
    IntroMore,
    IntroSection,
    IntroSplit,
    VisualCard,
} from '@/components/custom/intro-layout'
import {
    IntroPeDonutFigure,
    IntroPeFlowFigure,
    IntroPeIndicatorFigure,
    IntroPeReportFigure,
    IntroPeSearchFigure,
} from '@/components/custom/intro-patent-evaluation-visuals'
import {introPeNoteClassName, introPeStageCardClassName} from '@/components/theme/intro-patent-evaluation.variants'
import {introInfoListClassName} from '@/components/theme/intro-layout.variants'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import type {UserType} from '@/constants/header-navigation'
import {
    INTRO_PE_GUIDE,
    INTRO_PE_HERO,
    INTRO_PE_PRINCIPLE,
    INTRO_PE_RESULT,
    INTRO_PE_VALUE,
} from '@/content/service/intro-patent-evaluation'

// 특허평가 소개 화면(기업 · 기관 공용) — 공용 소개 배치(custom/intro-layout)에 이 화면 그림(custom/intro-patent-evaluation-visuals)을 끼운다.
// 원고는 content/service/intro-patent-evaluation, 그림 스타일은 theme/intro-patent-evaluation.variants.
// 구성: 히어로 → 01 특허번호로 가치 확인(평가등급 흐름) → 02 특허 안과 밖(검색 · 지표 · 세 조각 원)
//   → 03 등급과 보고서(결과 보고서 쪽 넘김) → 이용 안내(펼침) → 다른 서비스 소개 보기.

const IntroPatentEvaluation = ({userType = 'corp'}: {userType?: UserType}) => {
    const hero = INTRO_PE_HERO
    const value = INTRO_PE_VALUE
    const principle = INTRO_PE_PRINCIPLE
    const result = INTRO_PE_RESULT
    const guide = INTRO_PE_GUIDE
    const [valueFirst, valueSecond] = value.texts

    return (
        <IntroMain ariaLabelledby={hero.titleId}>
            <IntroHero
                titleId={hero.titleId}
                eyebrow={hero.eyebrow}
                titleLines={hero.titleLines}
                description={
                    <>
                        {hero.description}
                        {/* 태블릿(md~xl)은 설명이 제목 아래 한 줄로 길게 놓여, 기술평가처럼 굵은 문장 앞에서 줄을 바꿔 두 줄로 보인다.
                        모바일 · PC(두 칸)는 칸이 좁아 바꾸면 짧은 줄이 남으므로 이어 쓴다. */}
                        <br className="hidden md:inline xl:hidden" />
                        <strong>{hero.descriptionStrong}</strong>
                    </>
                }
                image={heroImage}
                mobileImage={heroMobileImage}
                imageAlt={hero.imageAlt}
                hasActions={false}
            />

            {/* 01 특허번호로 특허의 가치를 확인합니다 — 가운데 정렬 */}
            <IntroSection id={value.id} titleId={value.titleId}>
                <IntroCenter
                    isCentered
                    titleId={value.titleId}
                    titleLines={value.titleLines}
                    texts={[
                        <>
                            {valueFirst}
                            {/* 태블릿부터 두 문장을 한 줄씩 — 모바일은 폭이 좁아 이어 쓴다. */}
                            <br className="max-md:hidden" /> {valueSecond}
                        </>,
                    ]}
                    media={<IntroPeFlowFigure />}
                />
                <ScrollReveal>
                    <p className={introPeNoteClassName}>{value.note}</p>
                </ScrollReveal>
            </IntroSection>

            {/* 02 특허 안과 밖을 함께 들여다봅니다 */}
            <IntroSection id={principle.id} titleId={principle.titleId}>
                <IntroSplit
                    titleId={principle.titleId}
                    titleLines={principle.titleLines}
                    texts={[principle.text]}
                    note={principle.note}
                >
                    <div className={introInfoListClassName}>
                        <IntroItem
                            title={principle.search.title}
                            description={principle.search.description}
                            media={
                                <VisualCard
                                    ariaLabel={principle.search.ariaLabel}
                                    className={introPeStageCardClassName}
                                >
                                    <IntroPeSearchFigure />
                                </VisualCard>
                            }
                        />
                        <IntroItem
                            title={principle.indicator.title}
                            description={principle.indicator.description}
                            media={
                                <VisualCard className={introPeStageCardClassName}>
                                    <IntroPeIndicatorFigure />
                                </VisualCard>
                            }
                        />
                        <IntroItem
                            title={principle.report.title}
                            description={principle.report.description}
                            media={
                                <VisualCard
                                    ariaLabel={principle.report.ariaLabel}
                                    className={introPeStageCardClassName}
                                >
                                    <IntroPeDonutFigure />
                                </VisualCard>
                            }
                        />
                    </div>
                </IntroSplit>
            </IntroSection>

            {/* 03 등급과 보고서를 한 번에 받습니다 */}
            <IntroSection id={result.id} titleId={result.titleId}>
                <IntroCenter
                    isCentered
                    titleId={result.titleId}
                    titleLines={result.titleLines}
                    texts={[
                        <>
                            {result.texts[0]}
                            <br className="max-md:hidden" /> {result.texts[1]}
                        </>,
                    ]}
                    media={<IntroPeReportFigure />}
                />
                <ScrollReveal>
                    <p className={introPeNoteClassName}>{result.note}</p>
                </ScrollReveal>
            </IntroSection>

            {/* 특허평가 이용 안내(번호 없는 접이식, 펼쳐 둠) */}
            <IntroSection id={guide.id} ariaLabel={guide.title}>
                <IntroGuide title={guide.title} isOpen>
                    <IntroGuideTitle>{guide.procedureTitle}</IntroGuideTitle>
                    <IntroGuideList
                        items={guide.procedure.map((step) => (
                            <>
                                <strong>{step.term}</strong> — {step.text}
                            </>
                        ))}
                    />
                    {guide.sections.map((section) => (
                        <Fragment key={section.title}>
                            <IntroGuideTitle>{section.title}</IntroGuideTitle>
                            <p>{section.text}</p>
                        </Fragment>
                    ))}
                </IntroGuide>
            </IntroSection>

            <IntroMore current="patent-evaluation" userType={userType} />
        </IntroMain>
    )
}

export {IntroPatentEvaluation}
