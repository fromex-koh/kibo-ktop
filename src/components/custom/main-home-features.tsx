'use client'

import {type CSSProperties, Fragment, useEffect, useRef, useState, useSyncExternalStore} from 'react'
import Link from 'next/link'
import {RoundArrowMark} from '@/components/composite/round-arrow-link'
import {Check, Loader} from 'lucide-react'
import {ScrubText, SplitText} from '@/components/custom/scroll-text'
import {useInViewOnce} from '@/hooks/use-in-view-once'
import {useMotionPreferred} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_FEATURES} from '@/content/main/main-home'
import {cn} from '@/lib/utils'
import {toUserTypeHref} from '@/lib/user-type-href'
import type {UserType} from '@/constants/header-navigation'
import {
    mainFeatureCardClassName,
    mainFeatureCopyClassName,
    mainFeatureLabelClassName,
    mainFeatureLinkClassName,
    mainFeaturePanelClassName,
    mainFeatureTitleClassName,
    mainFeaturesBandClassName,
    mainFeaturesBandHeadClassName,
    mainFeaturesBandTitleClassName,
    mainFeaturesClassName,
    mainFeaturesHeadClassName,
    mainFeaturesKeywordChipClassName,
    mainFeaturesKeywordClassName,
    mainFeaturesKeywordSepClassName,
    mainFeaturesKeywordsAfterClassName,
    mainFeaturesKeywordsClassName,
    mainFeaturesKeywordsGroupClassName,
    mainFeaturesMarqueeClassName,
    mainFeaturesMarqueeGroupClassName,
    mainFeaturesMarqueeTextClassName,
    mainFeaturesMarqueeTrackClassName,
    mainFeaturesRowClassName,
    mainFeaturesRowWrapClassName,
    mainFeaturesTitleClassName,
} from '@/components/theme/main-home-features.variants'

// 메인 홈 ② 평가 · 분석. 문구는 content, 모양은 theme · styles/main-home-features.css(카드 그림).
//   · 제목은 떠오르며 나타나고(SplitText), 키워드 줄 '등급, 보고서, 지수' 는 결과 상태 카드의 낱말로 파란 칩 하나가 미끄러져 간다.
//   · 카드 — [카드 면(그림 + 오른쪽 아래 원형 화살표 CTA)] 아래에 [제목 두 줄 · 서비스 이름]을 둔다.
//   · 가리킴(PC) — 마우스가 간 카드, 또는 키보드 초점이 들어간 카드(CTA) 하나가 결과 상태가 된다.
//     키워드 낱말에 마우스를 올려도 그 키워드의 카드가 결과 상태가 된다.
//   · 태블릿 · 모바일 — 마우스 · 누르기 동작 없이, 카드가 화면 가운데 띠에 들어오면 결과(4초) ↔ 진행 중(2초)을 화면에 있는 동안
//     계속 되풀이한다(그림이 멈추지 않게).
//   · 카드 그림(500 × 600 무대를 그림 칸 폭에 맞춰 줄임 — --fx)
//       ① 체크리스트: 줄마다 고리가 돌다가 → 답 꼬리표 · 마지막 줄 등급(초록)
//       ② 보고서: 전체 진행률이 1.5초마다 20 → 40 → 60 → 80% 로 바뀌며 막대가 차오르다가 → 100% · 항목마다 '완료'
//       ③ Tech-Index: 두 장 겹친 카드 묶음이 살랑 흔들리다가 → 묶음째 뒤집혀(두 장이 잠깐 벌어졌다 모임) 뒤 카드의
//          4대 혁신역량 막대가 하나씩 자람
//   · 제목 아래 키워드 줄과 카드는 화면에 들어오면 떠오른다(카드는 0.09초 간격).
//   · 동작 줄이기면 키워드 줄은 처음부터 다 보이고(칩 없음), 값이 저절로 바뀌지 않으므로 모든 카드를 결과 상태로 둔다[6.3.1].
//   · 그림은 꾸밈이라 화면 읽기에서 뺀다(aria-hidden) — 같은 뜻은 카드 제목 · 서비스 이름이 전한다[5.1.1].
//   · 띠 제목은 스크롤에 맞춰 글자가 차오르고(ScrubText), 키워드 띠는 끝없이 흐르는 꾸밈이다(화면 읽기 제외 · 멈춤 조작 없음).

const {id: SECTION_ID, title, keywords, cards, band} = MAIN_HOME_FEATURES
const TITLE_ID = `${SECTION_ID}-title`

type FeatureVisual = (typeof cards)[number]['visual']

// 그림 무대 폭(px) — 그림 칸 폭 ÷ 이 값 = 배율(--fx).
const STAGE_WIDTH = 500
// 평소 값이 바뀌는 간격(ms).
const TICK_MS = 1500
// 카드가 화면 안으로 볼 비율.
const LIVE_THRESHOLD = 0.2
// 등장 — 화면 아래 12% 선 위로 올라오면 · 카드 사이 늦춤(초).
const REVEAL_MARGIN = '0px 0px -12% 0px'
const REVEAL_STEP = 0.09
// 아코디언 배치(PC, xl) — theme 의 xl: 배치와 같은 조건. 서버 렌더는 쌓인 배치(아코디언 아님)로 그린다.
const ACCORDION_QUERY = '(min-width: 80rem)'
const subscribeAccordion = (onChange: () => void) => {
    const media = window.matchMedia(ACCORDION_QUERY)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
}
const useIsAccordion = () =>
    useSyncExternalStore(
        subscribeAccordion,
        () => window.matchMedia(ACCORDION_QUERY).matches,
        () => false,
    )
// 태블릿 · 모바일 — 카드가 화면 가운데 띠(위아래 35% 를 뺀 영역)에 들어오면 결과 동작을 시작한다.
const SCROLL_PLAY_MARGIN = '-35% 0px -35% 0px'
// 태블릿 · 모바일 반복 — 결과(4초) → 진행 중(2초)을 화면에 있는 동안 되풀이한다. 판정 간격(ms).
const MOBILE_LOOP = {done: 4000, idle: 2000, tick: 250}
// 키워드 칩 — 결과 상태 낱말의 좌우 여백(글자 크기 대비, styles/main-home.css main-feature-keyword[data-on] 과 같게) ·
// 카드 사이로 마우스를 옮기는 찰나(잠깐 아무 카드도 결과 아님)에는 칩을 바로 끄지 않고 기다리는 시간(ms) — 그래야 다음 낱말로 미끄러진다.
const KEYWORD_PAD_EM = 0.24
const CHIP_OFF_DELAY_MS = 160
// ③ 카드 묶음이 뒤집힐 때 두 장이 가장 벌어진 자세(앞 카드는 앞으로 · 뒤 카드는 뒤로) · 벌어지는 시간 · 모이는 시간(ms).
// 쉬는 자세 · 결과 자세는 styles/main-home-features.css main-fx-card-a/b 가 정하고, 스크립트는 그 사이에 벌어짐만 끼워 넣는다.
const DECK_SPREAD = {
    a: 'translate3d(-22px, -18px, 180px) scale(1.06) rotateZ(-3.2deg)',
    b: 'translate3d(28px, 26px, -140px) scale(0.94) rotateZ(2.6deg)',
}
const EASE_EXPO = 'cubic-bezier(0.16, 1, 0.3, 1)'
const DECK_TIMING = {
    done: {spread: 320, settle: 520, ease: 'cubic-bezier(0.25, 1, 0.5, 1)'},
    idle: {spread: 325, settle: 450, ease: EASE_EXPO},
}

type StageVars = Partial<Record<'--d' | '--i' | '--w' | '--h', string>>
const vars = (values: StageVars): CSSProperties & StageVars => ({...values})

// 진행 중 → 완료 두 줄(결과 상태에서 위로 민다).
const StatusLabel = ({labels}: {labels: readonly string[]}) => (
    <span className="main-fx-label">
        {labels.map((label) => (
            <span key={label}>{label}</span>
        ))}
    </span>
)

const FeatureVisualArt = ({visual, tick, isDone}: {visual: FeatureVisual; tick: number; isDone: boolean}) => {
    if (visual.kind === 'check') {
        return (
            <div className="main-fx-panel main-fx-check">
                <StatusLabel labels={visual.labels} />
                <span className="main-fx-title">{visual.heading}</span>
                <ul className="main-fx-rows">
                    {visual.rows.map(([name, answer], index) => {
                        const isGrade = index === visual.rows.length - 1
                        return (
                            <li
                                key={name}
                                data-grade={isGrade || undefined}
                                className="main-fx-row"
                                style={vars({'--i': String(index)})}
                            >
                                <span className="main-fx-no">{isGrade ? <Check strokeWidth={3.2} /> : index + 1}</span>
                                <span className="main-fx-name">{name}</span>
                                <Loader strokeWidth={1.5} className="main-fx-wait" />
                                <span className="main-fx-answer">{answer}</span>
                            </li>
                        )
                    })}
                </ul>
            </div>
        )
    }

    if (visual.kind === 'report') {
        return (
            <div className="main-fx-panel main-fx-report">
                <StatusLabel labels={visual.labels} />
                <span className="main-fx-title">
                    <span className="main-fx-all">{visual.all}</span>
                    {/* 평소 진행률 — 결과 상태에서는 CSS 가 숨기고 100 을 보인다. */}
                    <span className="group-data-done/feat:hidden">{visual.idle[tick % visual.idle.length]}</span>
                    <span className="hidden group-data-done/feat:inline">{visual.final}</span>%
                    <span className="main-fx-ok">
                        <Check strokeWidth={3.2} />
                    </span>
                </span>
                <ul className="main-fx-bars">
                    {visual.items.map(([name, width], index) => (
                        <li
                            key={name}
                            className="main-fx-bar-row"
                            style={vars({'--i': String(index), '--w': `${width}%`})}
                        >
                            <span className="main-fx-bar" />
                            <span className="main-fx-bar-done">
                                {name}
                                <em>{visual.done}</em>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    return <ScoreDeck visual={visual} isDone={isDone} />
}

// ③ Tech-Index — 카드 두 장(A 점수 카드 · B 뒤 카드)을 한 묶음으로 뒤집는다. 뒤집히면 B 의 뒷면(4대 혁신역량)이 앞으로 오고,
// A 는 빈 뒷면으로 뒤에 간다. 뒤집히는 동안 두 장이 잠깐 벌어졌다 모인다(Web Animations — 시작 자세는 지금 화면의 자세).
const ScoreDeck = ({visual, isDone}: {visual: Extract<FeatureVisual, {kind: 'score'}>; isDone: boolean}) => {
    const cardARef = useRef<HTMLDivElement>(null)
    const cardBRef = useRef<HTMLDivElement>(null)
    const isMotion = useMotionPreferred()
    const wasDoneRef = useRef(isDone)
    // 카드마다 마지막으로 놓인 자세 — 움직임이 없을 때 벌어짐의 출발 자세로 쓴다.
    const restPoseRef = useRef<Partial<Record<'a' | 'b', string>>>({})

    useEffect(() => {
        if (wasDoneRef.current === isDone) return
        wasDoneRef.current = isDone
        if (!isMotion) return
        const timing = isDone ? DECK_TIMING.done : DECK_TIMING.idle
        const deckCards: ReadonlyArray<readonly ['a' | 'b', HTMLDivElement | null]> = [
            ['a', cardARef.current],
            ['b', cardBRef.current],
        ]
        deckCards.forEach(([key, card]) => {
            if (!card) return
            const running = card.getAnimations()
            // 움직이는 중이면 그 순간의 자세에서, 아니면 직전에 놓인 자세에서 출발한다.
            const current = getComputedStyle(card).transform
            running.forEach((animation) => animation.cancel())
            const target = getComputedStyle(card).transform
            const from = running.length ? current : (restPoseRef.current[key] ?? target)
            restPoseRef.current[key] = target
            card.animate(
                [
                    {transform: from, offset: 0, easing: timing.ease},
                    {
                        transform: DECK_SPREAD[key],
                        offset: timing.spread / (timing.spread + timing.settle),
                        easing: EASE_EXPO,
                    },
                    {transform: target, offset: 1},
                ],
                {duration: timing.spread + timing.settle},
            )
        })
    }, [isDone, isMotion])

    return (
        <div className="main-fx-deck">
            <div className="main-fx-tilt">
                <div className="main-fx-lift">
                    <div className="main-fx-flip">
                        <div ref={cardARef} className="main-fx-card main-fx-card-a">
                            <div className="main-fx-face">
                                <span className="main-fx-cap">{visual.label}</span>
                                <strong className="main-fx-score">{visual.score}</strong>
                                <span className="main-fx-good">{visual.ok}</span>
                                <span className="main-fx-scale">
                                    <span className="main-fx-segments">
                                        {Array.from({length: visual.segments}, (_, index) => (
                                            <i key={index} />
                                        ))}
                                        <span className="main-fx-knob" />
                                    </span>
                                    <span className="main-fx-range">
                                        {visual.range.map((label) => (
                                            <span key={label}>{label}</span>
                                        ))}
                                    </span>
                                </span>
                            </div>
                            <div className="main-fx-face main-fx-face-back" />
                        </div>
                        <div ref={cardBRef} className="main-fx-card main-fx-card-b">
                            <div className="main-fx-face main-fx-face-ghost" />
                            <div className="main-fx-face main-fx-face-back">
                                <span className="main-fx-cap">{visual.backLabel}</span>
                                <span className="main-fx-cols">
                                    {visual.bars.map(([name, value, height]) => (
                                        <span key={name} className="main-fx-col">
                                            <b>{value}</b>
                                            <i className="main-fx-col-track" style={vars({'--h': `${height}%`})} />
                                            <em>{name}</em>
                                        </span>
                                    ))}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const MainHomeFeatures = ({userType}: {userType: UserType}) => {
    const rowRef = useRef<HTMLDivElement>(null)
    const isMotion = useMotionPreferred()
    const [hovered, setHovered] = useState<number | null>(null)
    const [focused, setFocused] = useState<number | null>(null)
    const isAccordion = useIsAccordion()
    const [liveCards, setLiveCards] = useState<readonly boolean[]>(() => cards.map(() => false))
    // 평소 값(보고서 진행률)이 몇 번 바뀌었는지.
    const [tick, setTick] = useState(0)

    const keywordsRef = useRef<HTMLDivElement>(null)
    const keywordsGroupRef = useRef<HTMLSpanElement>(null)
    const isRowRevealed = useInViewOnce(rowRef, REVEAL_MARGIN)
    const isKeywordsRevealed = useInViewOnce(keywordsRef, REVEAL_MARGIN)
    // 펼친 카드 — 마우스가 간 카드, 없으면 키보드 초점이 들어간 카드(-1: 없음).
    const active = hovered ?? focused ?? -1
    const donePill = active >= 0 ? (cards[active]?.pill ?? -1) : -1
    // 태블릿 · 모바일 — 스크롤로 화면 가운데 띠에 들어온 카드(한 번 들어오면 결과 상태 유지).
    const [scrolledIn, setScrolledIn] = useState<readonly boolean[]>(() => cards.map(() => false))
    const isDoneAt = (index: number) => !isMotion || (isAccordion ? index === active : Boolean(scrolledIn[index]))
    // 칩이 갈 낱말 — PC 는 가리킨 카드의 낱말, 태블릿 · 모바일은 지금 결과 상태인 첫 카드의 낱말(동작 줄이기면 없음).
    const scrolledPill = cards.find((_, index) => scrolledIn[index])?.pill ?? -1
    const chipPill = !isMotion ? -1 : isAccordion ? donePill : scrolledPill
    const chipRef = useRef<HTMLSpanElement>(null)
    const cardOfPill = (pill: number) => {
        const index = cards.findIndex((card) => card.pill === pill)
        return index < 0 ? null : index
    }

    // 태블릿 · 모바일 — 마우스 · 누르기 동작 없이, 화면 가운데 띠에 들어온 카드부터 결과 ↔ 진행 중을 되풀이한다.
    // 카드가 가운데 띠를 벗어나면 멈추고(진행 중 모습), 다시 들어오면 처음(결과)부터.
    useEffect(() => {
        if (isAccordion || !isMotion) return undefined
        const items = Array.from(rowRef.current?.querySelectorAll<HTMLElement>('[data-feature-card]') ?? [])
        const enteredAt = items.map(() => 0)
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((entry) => {
                    const index = items.findIndex((item) => item === entry.target)
                    if (index < 0) return
                    enteredAt[index] = entry.isIntersecting ? enteredAt[index] || performance.now() : 0
                }),
            {rootMargin: SCROLL_PLAY_MARGIN},
        )
        items.forEach((item) => observer.observe(item))
        const cycle = MOBILE_LOOP.done + MOBILE_LOOP.idle
        const timer = window.setInterval(() => {
            const now = performance.now()
            const next = enteredAt.map((start) => Boolean(start) && (now - start) % cycle < MOBILE_LOOP.done)
            setScrolledIn((current) => (current.every((value, index) => value === next[index]) ? current : next))
        }, MOBILE_LOOP.tick)
        return () => {
            observer.disconnect()
            window.clearInterval(timer)
        }
    }, [isAccordion, isMotion])

    // 그림 무대(500 × 600)를 그림 칸 폭에 맞춰 줄인다 — 첫 카드 면 폭 ÷ 500 = --fx.
    useEffect(() => {
        const row = rowRef.current
        const panel = row?.querySelector<HTMLElement>('[data-feature-panel]')
        if (!row || !panel) return undefined
        const fit = () => row.style.setProperty('--fx', (panel.offsetWidth / STAGE_WIDTH).toFixed(4))
        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(panel)
        return () => observer.disconnect()
    }, [])

    // 화면 안 카드 — 평소 반복 동작 · 값 바뀜은 화면 안 카드만.
    useEffect(() => {
        const items = Array.from(rowRef.current?.querySelectorAll<HTMLElement>('[data-feature-card]') ?? [])
        const observer = new IntersectionObserver(
            (entries) => {
                setLiveCards((current) =>
                    current.map((isLive, index) => {
                        const entry = entries.find((item) => item.target === items[index])
                        return entry ? entry.isIntersecting : isLive
                    }),
                )
            },
            {threshold: LIVE_THRESHOLD},
        )
        items.forEach((item) => observer.observe(item))
        return () => observer.disconnect()
    }, [])

    // 평소 값 — 1.5초마다 보고서 진행률을 바꾼다(화면 안이고 가리킨 카드가 없을 때만).
    const stateRef = useRef({liveCards, donePill})
    useEffect(() => {
        stateRef.current = {liveCards, donePill}
    })
    useEffect(() => {
        if (!isMotion) return undefined
        const timer = window.setInterval(() => {
            const {liveCards: live, donePill: currentPill} = stateRef.current
            if (currentPill >= 0 || !live.some(Boolean)) return
            setTick((current) => current + 1)
        }, TICK_MS)
        return () => window.clearInterval(timer)
    }, [isMotion])

    // 키워드 칩 — 칩이 갈 낱말의 '여백이 다 벌어진 뒤' 자리 · 크기를 계산해 칩에 바로 쓴다(재서 그리는 꾸밈이라 React 상태로 두지 않는다).
    // 낱말 여백이 0.5초 동안 바뀌므로 지금 크기를 쓰지 않는다 — 벌어지는 낱말은 하나뿐이라, 그 낱말 앞 낱말들의 지금 여백을 빼면
    // 벌어진 뒤의 왼쪽 자리가 된다. 꺼져 있다가 처음 나타날 때는 미끄러지지 않고 그 자리에서 나타난다(data-jump). 줄 크기가 바뀌면 다시 잰다.
    useEffect(() => {
        const group = keywordsGroupRef.current
        const chip = chipRef.current
        if (!group || !chip) return undefined
        if (chipPill < 0) {
            const timer = window.setTimeout(() => chip.removeAttribute('data-on'), CHIP_OFF_DELAY_MS)
            return () => window.clearTimeout(timer)
        }
        const padOf = (word: HTMLElement) => {
            const style = getComputedStyle(word)
            return {
                total: parseFloat(style.paddingLeft) + parseFloat(style.paddingRight),
                fontSize: parseFloat(style.fontSize),
            }
        }
        const measure = () => {
            const words = Array.from(group.querySelectorAll<HTMLElement>('[data-keyword]'))
            const target = words[chipPill]
            if (!target) return
            const shiftBefore = words.slice(0, chipPill).reduce((sum, word) => sum + padOf(word).total, 0)
            const pad = padOf(target)
            const isAppearing = !chip.hasAttribute('data-on')
            if (isAppearing) chip.setAttribute('data-jump', '')
            chip.style.width = `${target.offsetWidth - pad.total + pad.fontSize * KEYWORD_PAD_EM * 2}px`
            chip.style.height = `${target.offsetHeight}px`
            chip.style.translate = `${target.offsetLeft - shiftBefore}px ${target.offsetTop}px`
            chip.setAttribute('data-on', '')
            if (isAppearing) window.requestAnimationFrame(() => chip.removeAttribute('data-jump'))
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(keywordsRef.current ?? group)
        return () => observer.disconnect()
    }, [chipPill])

    return (
        <section id={SECTION_ID} aria-labelledby={TITLE_ID} className={mainFeaturesClassName}>
            <header className={mainFeaturesHeadClassName}>
                <SplitText as="h2" id={TITLE_ID} lines={title} className={mainFeaturesTitleClassName} />
                {/* 제목 아래 부제 — 굵고 큰 글자라 <p> 면 WAVE 'Possible heading' 이 떠서 div 로 둔다(제목은 위 h2 하나). */}
                <div ref={keywordsRef} data-revealed={isKeywordsRevealed} className={mainFeaturesKeywordsClassName}>
                    {keywords.before}{' '}
                    <span ref={keywordsGroupRef} className={mainFeaturesKeywordsGroupClassName}>
                        {/* 칩 — 꾸밈(화면 읽기 제외). 낱말보다 앞에 두어 낱말 아래에 깔린다. */}
                        <span ref={chipRef} aria-hidden="true" className={mainFeaturesKeywordChipClassName} />
                        {keywords.pills.map((pill, index) => (
                            <Fragment key={pill}>
                                <span
                                    data-keyword={index}
                                    onMouseEnter={() => isAccordion && setHovered(cardOfPill(index))}
                                    onMouseLeave={() => setHovered(null)}
                                    data-on={index === chipPill || undefined}
                                    className={mainFeaturesKeywordClassName}
                                >
                                    {pill}
                                </span>
                                {index < keywords.pills.length - 1 ? (
                                    <span className={mainFeaturesKeywordSepClassName}>,</span>
                                ) : null}
                            </Fragment>
                        ))}
                    </span>{' '}
                    <span className={mainFeaturesKeywordsAfterClassName}>{keywords.after}</span>
                </div>
            </header>

            <div className={mainFeaturesRowWrapClassName}>
                <div
                    ref={rowRef}
                    data-revealed={isRowRevealed}
                    data-picked={active >= 0 || undefined}
                    className={mainFeaturesRowClassName}
                >
                    {cards.map((card, index) => {
                        const isDone = isDoneAt(index)
                        return (
                            <Link
                                key={card.label}
                                href={toUserTypeHref(card.link.href, userType)}
                                data-feature-card={index}
                                data-open={index === active || undefined}
                                data-done={isDone || undefined}
                                data-live={liveCards[index] || undefined}
                                onMouseEnter={() => isAccordion && setHovered(index)}
                                onMouseLeave={() => setHovered((current) => (current === index ? null : current))}
                                onFocus={() => isAccordion && setFocused(index)}
                                onBlur={(event) => {
                                    if (event.currentTarget.contains(event.relatedTarget)) return
                                    setFocused((current) => (current === index ? null : current))
                                }}
                                style={vars({'--d': `${(index * REVEAL_STEP).toFixed(2)}s`})}
                                className={mainFeatureCardClassName}
                            >
                                <div data-feature-panel data-tone={index} className={mainFeaturePanelClassName}>
                                    <div aria-hidden="true" className="main-fx">
                                        <div className="main-fx-stage">
                                            <FeatureVisualArt visual={card.visual} tick={tick} isDone={isDone} />
                                        </div>
                                    </div>
                                    <RoundArrowMark className={mainFeatureLinkClassName} />
                                </div>
                                <div className={mainFeatureCopyClassName}>
                                    <h3 className={mainFeatureTitleClassName}>
                                        {card.title.map((line, lineIndex) => (
                                            <span key={line} className="block">
                                                {line}
                                                {lineIndex < card.title.length - 1 ? ' ' : null}
                                            </span>
                                        ))}
                                    </h3>
                                    <p className={mainFeatureLabelClassName}>{card.label}</p>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>

            <div className={mainFeaturesBandClassName}>
                <div className={mainFeaturesBandHeadClassName}>
                    {/* 띠 제목 — 아래 흐르는 키워드 묶음의 소제목(h3). */}
                    <ScrubText hasFlash as="h3" lines={[band.title]} className={mainFeaturesBandTitleClassName} />
                </div>
                {/* 흐르는 키워드 띠 — 꾸밈(화면 읽기 제외 · 멈춤 조작 없음). 동작 줄이기면 흐르지 않고 줄바꿈된 글로 둔다. */}
                <div aria-hidden="true" className={mainFeaturesMarqueeGroupClassName}>
                    {band.rows.map((row, rowIndex) => (
                        <div key={row[0]} className={mainFeaturesMarqueeClassName}>
                            <div
                                data-reverse={rowIndex % 2 === 1 || undefined}
                                className={mainFeaturesMarqueeTrackClassName}
                            >
                                {/* 같은 줄을 두 벌 이어 절반만큼 흐른 뒤 처음으로(이음매 없음). */}
                                {[0, 1].map((copy) => (
                                    <span
                                        key={copy}
                                        className={cn(
                                            mainFeaturesMarqueeTextClassName,
                                            copy > 0 && 'motion-reduce:hidden',
                                        )}
                                    >
                                        {row.join(' · ')} ·{' '}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MainHomeFeatures
