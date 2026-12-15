'use client'

import {type CSSProperties, Fragment, type RefObject, useCallback, useEffect, useRef, useState} from 'react'
import {useTheme} from 'next-themes'
import {Badge} from '@/components/ui/badge'
import {createCounter} from '@/components/custom/main-home-counter'
import {createWave, type Rgb, type WaveOptions} from '@/components/custom/main-home-wave'
import {useGlassRefraction} from '@/components/custom/glass-refraction'
import {useMotionPreferred} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_STATS} from '@/content/main/main-home'
import {
    mainStatsCanvasClassName,
    mainStatsCenterClassName,
    mainStatsClassName,
    mainStatsCountClassName,
    mainStatsHeadClassName,
    mainStatsIntroDescriptionClassName,
    mainStatsIntroTitleClassName,
    mainStatsLabelClassName,
    mainStatsLabelTextClassName,
    mainStatsPointClassName,
    mainStatsPointDescriptionClassName,
    mainStatsPointsClassName,
    mainStatsPointTitleClassName,
    mainStatsRowClassName,
    mainStatsRowWrapClassName,
    mainStatsStatClassName,
    mainStatsTagClassName,
    mainStatsTagsClassName,
    mainStatsGlassDefsClassName,
    mainStatsTagBadgeClassName,
    mainStatsTextCharClassName,
    mainStatsTextCharWrapClassName,
    mainStatsTextClassName,
    mainStatsIntroClassName,
    mainStatsTitleBreakClassName,
    mainStatsTitleClassName,
    mainStatsTitleLineClassName,
    mainStatsUnitClassName,
    mainStatsValueClassName,
    mainStatsWaveBgClassName,
    mainStatsWaveClassName,
} from '@/components/theme/main-home-stats.variants'

// 메인 홈 ③ 데이터. 문구는 content, 모양은 theme.
//   · 제목 — 다 보이면 줄마다 0.1초 간격으로 흐림 → 또렷하게.
//   · 물결 — WebGL2 선 그림(main-home-wave). 색은 토큰(main-wave-line · main-wave-accent)을 화면에서 읽어 쓰고 테마가 바뀌면 다시 읽는다.
//   · 가운데 큰 값 — 물결 칸이 40% 보이면 나타나고, 그 뒤 시간 간격(숫자 3.8초 · 글자 2.6초)으로 빅데이터 → 업력 → AI 모델을 번갈아 보여 준다.
//     스크롤은 멈추지 않는다(페이지는 평소처럼 내려간다). 구획이 화면 밖이면 넘기지 않는다.
//     숫자는 스프링으로 굴러 올라가고(main-home-counter), 글자는 한 글자씩 올라온다. 이름표 5개는 0.9초 뒤부터 0.08초 간격으로.
//   · 아래 문구 — 80% 보이면 제목 → 설명(0.2초 뒤) → 세 칸(0.2초 간격).
//   · 동작 줄이기면 번갈아 보여 주지 않고, 물결은 멈춘 한 장 · 첫 항목을 다 그린 상태로 둔다[6.3.1 · 6.2.2].
//     정지 버튼은 두지 않는다 — 메인 홈 연출 우선(고객사 요청, 히어로 영상과 같은 예외).
//   · 큰 값 · 물결 · 이름표는 꾸밈이라 화면 읽기에서 빼고, 같은 내용을 목록(sr-only)으로 읽어 준다.

const {id: SECTION_ID, title, stats, tags, intro, points} = MAIN_HOME_STATS
const TITLE_ID = `${SECTION_ID}-title`
// 이름표 굴절 필터 id 앞부분 — url(#…) 에 쓰므로 콜론 없는 고정 문자열.
const GLASS_FILTER_ID = `${SECTION_ID}-glass`

// 등장 비율 — 제목 다(1) · 물결 40% · 아래 문구 80%.
const REVEAL = {title: 1, wave: 0.4, row: 0.4}
// 번갈아 보여 주는 간격(ms) — 숫자 항목 · 글자 항목(숫자는 굴러 올라가는 시간이 길어 더 오래 둔다).
const ROTATE_MS = {count: 3800, text: 2600}
// 바뀔 때 — 이름 빠짐 · 숫자 빠짐 · 글자 빠짐(ms).
const SWAP_MS = {label: 350, count: 400, text: 250}
// 늦춤(초) — 제목 줄 · 이름표(시작 · 간격) · 세 칸(시작 · 간격).
const DELAY = {titleLine: 0.1, tagStart: 0.9, tagStep: 0.08, pointStart: 0.1, pointStep: 0.2}
// 물결 — 테마별 밝기 · 투명도, 마우스 휨 세기 · 따라가는 빠르기.
// 예시 화면(index-v7)과 같은 값 — 라이트 밝기 1.2 · 투명도 0.7, 다크 1.4 · 0.9.
const WAVE_LOOK = {light: {brightness: 1.2, opacity: 0.7}, dark: {brightness: 1.4, opacity: 0.9}}
const WAVE_MOUSE = {mouse: true, mouseStrength: 0.12, mouseFollow: 0.8}

type DelayVar = CSSProperties & {'--d': string}
const delayVar = (seconds: number): DelayVar => ({'--d': `${seconds.toFixed(2)}s`})
type CharVar = CSSProperties & {'--n': string}
const charVar = (index: number): CharVar => ({'--n': String(index)})

// 토큰 색을 rgb 0 ~ 1 로 — 보이지 않는 요소에 색을 칠해 브라우저가 계산한 값을 읽는다.
const readTokenRgb = (variable: string): Rgb => {
    const probe = document.createElement('span')
    probe.style.color = `var(${variable})`
    probe.style.display = 'none'
    document.body.append(probe)
    const color = getComputedStyle(probe).color
    probe.remove()
    const channels = color.match(/[\d.]+/g)?.map(Number) ?? [1, 1, 1]
    const isUnit = color.startsWith('color(')
    const toUnit = (value: number | undefined) => (isUnit ? (value ?? 1) : (value ?? 255) / 255)
    return [toUnit(channels[0]), toUnit(channels[1]), toUnit(channels[2])]
}
const wavePalette = (isDark: boolean): Partial<WaveOptions> => ({
    color: readTokenRgb('--color-main-wave-line'),
    accentColor: readTokenRgb('--color-main-wave-accent'),
    ...(isDark ? WAVE_LOOK.dark : WAVE_LOOK.light),
})

// 요소가 비율 이상 보이면 한 번 true.
const useRevealOnce = (ref: RefObject<Element | null>, amount: number, isInstant: boolean) => {
    const [isShown, setIsShown] = useState(false)
    useEffect(() => {
        const element = ref.current
        if (!element || isInstant) return undefined
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= amount - 0.001)) return
                setIsShown(true)
                observer.disconnect()
            },
            {threshold: amount},
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref, amount, isInstant])
    return isShown || isInstant
}

// 요소가 화면 안에 조금이라도 있는지(나가면 false).
const useInView = (ref: RefObject<Element | null>) => {
    const [isInView, setIsInView] = useState(false)
    useEffect(() => {
        const element = ref.current
        if (!element) return undefined
        const observer = new IntersectionObserver((entries) =>
            setIsInView(entries.some((entry) => entry.isIntersecting)),
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref])
    return isInView
}

// 가운데 숫자 — 붙인 뒤 재고(init) 굴린다(run). 항목이 바뀌면 key 가 바뀌어 새로 만든다.
const CountValue = ({
    value,
    unit,
    isInstant,
    isOut,
}: {
    value: number
    unit: string
    isInstant: boolean
    isOut: boolean
}) => {
    const hostRef = useRef<HTMLSpanElement>(null)
    const [state, setState] = useState<'pre' | undefined>(isInstant ? undefined : 'pre')
    useEffect(() => {
        const host = hostRef.current
        if (!host) return undefined
        const counter = createCounter(value, isInstant)
        host.replaceChildren(counter.el)
        counter.init()
        if (isInstant) return () => counter.stop()
        const frame = window.requestAnimationFrame(() => {
            setState(undefined)
            counter.run()
        })
        return () => {
            window.cancelAnimationFrame(frame)
            counter.stop()
        }
    }, [value, isInstant])
    return (
        <span data-state={isOut ? 'out' : state} className={mainStatsCountClassName}>
            <span ref={hostRef} />
            <span className={mainStatsUnitClassName}>{unit}</span>
        </span>
    )
}

// 가운데 글자 — 한 글자씩 아래에서 올라온다(붙은 다음 프레임에 data-in).
const TextValue = ({text, isInstant, isOut}: {text: string; isInstant: boolean; isOut: boolean}) => {
    const [isIn, setIsIn] = useState(isInstant)
    useEffect(() => {
        if (isInstant) return undefined
        const frame = window.requestAnimationFrame(() => setIsIn(true))
        return () => window.cancelAnimationFrame(frame)
    }, [isInstant])
    return (
        <span data-in={isIn || undefined} data-state={isOut ? 'out' : undefined} className={mainStatsTextClassName}>
            {Array.from(text).map((char, index) => (
                <span key={`${char}-${index}`} className={mainStatsTextCharWrapClassName}>
                    <i style={charVar(index)} className={mainStatsTextCharClassName}>
                        {char}
                    </i>
                </span>
            ))}
        </span>
    )
}

const MainHomeStats = () => {
    const titleRef = useRef<HTMLHeadingElement>(null)
    const waveRef = useRef<HTMLDivElement>(null)
    const shownIndexRef = useRef(0)
    const swapTimersRef = useRef<number[]>([])
    const waveBgRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const rowRef = useRef<HTMLDivElement>(null)
    const sectionRef = useRef<HTMLElement>(null)
    // 이름표 유리 굴절 — 목록 안 유리 배지마다 필터를 만들어 빈 svg 에 넣는다(custom/glass-refraction).
    const tagsRef = useRef<HTMLUListElement>(null)
    const glassDefsRef = useRef<SVGSVGElement>(null)
    useGlassRefraction(tagsRef, glassDefsRef, GLASS_FILTER_ID)
    const isMotion = useMotionPreferred()
    const {resolvedTheme} = useTheme()
    const isTitleShown = useRevealOnce(titleRef, REVEAL.title, !isMotion)
    const isWaveShown = useRevealOnce(waveRef, REVEAL.wave, !isMotion)
    const isRowShown = useRevealOnce(rowRef, REVEAL.row, !isMotion)
    // 지금 항목 · 이름 전환 상태 · 값 전환 상태(바뀔 때 빠짐 → 새 값).
    const [index, setIndex] = useState(0)
    const [labelIndex, setLabelIndex] = useState(0)
    const [labelState, setLabelState] = useState<'out' | 'pre' | undefined>(undefined)
    const [isValueOut, setIsValueOut] = useState(false)
    const item = stats[index] ?? stats[0]
    const label = stats[labelIndex]?.label ?? ''

    // 물결 — 한 번 만들고, 테마가 바뀌면 색만 바꾼다.
    const waveApiRef = useRef<ReturnType<typeof createWave>>(null)
    useEffect(() => {
        const host = waveBgRef.current
        const canvas = canvasRef.current
        if (!host || !canvas) return undefined
        const wave = createWave(host, canvas, {
            ...WAVE_MOUSE,
            ...wavePalette(document.documentElement.classList.contains('dark')),
            paused: !isMotion,
        })
        waveApiRef.current = wave
        return () => {
            wave?.destroy()
            waveApiRef.current = null
        }
    }, [isMotion])
    useEffect(() => {
        if (!resolvedTheme) return
        // next-themes 가 html 클래스를 바꾼 뒤 토큰 색을 읽는다.
        const frame = window.requestAnimationFrame(() => waveApiRef.current?.set(wavePalette(resolvedTheme === 'dark')))
        return () => window.cancelAnimationFrame(frame)
    }, [resolvedTheme])

    // 항목 바꾸기 — 이름이 위로 빠지고 새 이름이 아래에서 들어오며, 값이 빠진 뒤 새 값이 올라온다.
    const swapTo = useCallback((next: number) => {
        const currentItem = stats[shownIndexRef.current]
        shownIndexRef.current = next
        swapTimersRef.current.forEach((timer) => window.clearTimeout(timer))
        const later = (ms: number, run: () => void) => swapTimersRef.current.push(window.setTimeout(run, ms))
        setLabelState('out')
        setIsValueOut(true)
        later(SWAP_MS.label, () => {
            setLabelIndex(next)
            setLabelState('pre')
            window.requestAnimationFrame(() => setLabelState(undefined))
        })
        later(currentItem?.count ? SWAP_MS.count : SWAP_MS.text, () => {
            setIndex(next)
            setIsValueOut(false)
        })
    }, [])
    useEffect(() => () => swapTimersRef.current.forEach((timer) => window.clearTimeout(timer)), [])

    // 번갈아 보여 주기 — 값이 나타난 뒤, 구획이 화면 안에 있는 동안만 간격마다 다음 항목으로.
    const isSectionInView = useInView(sectionRef)
    useEffect(() => {
        if (!isMotion || !isWaveShown || !isSectionInView) return undefined
        const timer = window.setTimeout(
            () => swapTo((shownIndexRef.current + 1) % stats.length),
            stats[shownIndexRef.current]?.count ? ROTATE_MS.count : ROTATE_MS.text,
        )
        return () => window.clearTimeout(timer)
    }, [isMotion, isWaveShown, isSectionInView, index, swapTo])

    const isInstant = !isMotion
    return (
        <section ref={sectionRef} id={SECTION_ID} aria-labelledby={TITLE_ID} className={mainStatsClassName}>
            <div className={mainStatsHeadClassName}>
                <h2
                    ref={titleRef}
                    id={TITLE_ID}
                    data-revealed={isTitleShown || undefined}
                    className={mainStatsTitleClassName}
                >
                    {title.map((line, lineIndex) => (
                        <Fragment key={line}>
                            {lineIndex === 1 ? <br className={mainStatsTitleBreakClassName} /> : null}
                            {lineIndex === 2 ? <br /> : null}
                            {lineIndex === 1 ? ' ' : null}
                            <span style={delayVar(lineIndex * DELAY.titleLine)} className={mainStatsTitleLineClassName}>
                                {line}
                            </span>
                        </Fragment>
                    ))}
                </h2>
            </div>

            <div ref={waveRef} data-revealed={isWaveShown || undefined} className={mainStatsWaveClassName}>
                <div ref={waveBgRef} aria-hidden="true" className={mainStatsWaveBgClassName}>
                    <canvas ref={canvasRef} className={mainStatsCanvasClassName} />
                </div>
                <div className={mainStatsCenterClassName}>
                    <ul className="sr-only">
                        {stats.map((stat) => (
                            <li key={stat.spoken}>{stat.spoken}</li>
                        ))}
                    </ul>
                    <div aria-hidden="true" className={mainStatsStatClassName}>
                        <span className={mainStatsLabelClassName}>
                            <span data-state={labelState} className={mainStatsLabelTextClassName}>
                                {label}
                            </span>
                        </span>
                        <div className={mainStatsValueClassName}>
                            {isWaveShown ? (
                                item.count ? (
                                    <CountValue
                                        key={index}
                                        value={item.count}
                                        unit={item.unit}
                                        isInstant={isInstant}
                                        isOut={isValueOut}
                                    />
                                ) : (
                                    <TextValue key={index} text={item.text} isInstant={isInstant} isOut={isValueOut} />
                                )
                            ) : null}
                        </div>
                    </div>
                    <svg ref={glassDefsRef} aria-hidden="true" className={mainStatsGlassDefsClassName} />
                    <ul ref={tagsRef} aria-hidden="true" className={mainStatsTagsClassName}>
                        {tags.map((tag, tagIndex) => (
                            <li
                                key={tag}
                                style={delayVar(DELAY.tagStart + tagIndex * DELAY.tagStep)}
                                className={mainStatsTagClassName}
                            >
                                <Badge variant="glass" size="glass-md" className={mainStatsTagBadgeClassName}>
                                    {tag}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* 아래 문구 — 머리글과 같은 페이지 격자(grid-layout)에 맞춘다(왼쪽 끝이 로고와 같은 선). */}
            <div className={mainStatsRowWrapClassName}>
                <div ref={rowRef} data-revealed={isRowShown || undefined} className={mainStatsRowClassName}>
                    <div className={mainStatsIntroClassName}>
                        <h3 className={mainStatsIntroTitleClassName}>
                            {intro.title.map((line, lineIndex) => (
                                <Fragment key={line}>
                                    {lineIndex > 0 ? <br /> : null}
                                    {line}
                                </Fragment>
                            ))}
                        </h3>
                        <p className={mainStatsIntroDescriptionClassName}>{intro.description}</p>
                    </div>
                    <div className={mainStatsPointsClassName}>
                        {points.map((point, pointIndex) => (
                            <div
                                key={point.title}
                                style={delayVar(DELAY.pointStart + pointIndex * DELAY.pointStep)}
                                className={mainStatsPointClassName}
                            >
                                <h4 className={mainStatsPointTitleClassName}>{point.title}</h4>
                                <p className={mainStatsPointDescriptionClassName}>{point.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default MainHomeStats
