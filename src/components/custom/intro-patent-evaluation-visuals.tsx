'use client'

import {type CSSProperties, type FocusEvent, type RefObject, useEffect, useId, useRef, useState} from 'react'
import {ChevronDown, Database, Search, Sparkles, TrendingUp} from 'lucide-react'
import {useMotionAllowed} from '@/hooks/use-scroll-scene'
import {
    introPeFlowArrowClassName,
    introPeFlowClassName,
    introPeFlowInputClassName,
    introPeFlowInputLabelClassName,
    introPeFlowLinesClassName,
    introPeFlowNumberClassName,
    introPeGradeClassName,
    introPeGradeItemClassName,
    introPeGradeListClassName,
    introPeGradeTitleClassName,
    introPeGradeValueClassName,
    introPeReportClassName,
    introPeReportPanelClassName,
    introPeRibbonClassName,
} from '@/components/theme/intro-patent-evaluation.variants'
import {
    INTRO_PE_PRINCIPLE,
    INTRO_PE_RESULT,
    INTRO_PE_VALUE,
    type IntroPePlacedLabel,
} from '@/content/service/intro-patent-evaluation'

// 특허평가 소개의 움직이는 그림 — 서버 화면(custom/intro-patent-evaluation)이 구획 · VisualCard 안에 끼운다.
//   · IntroPeFlowFigure      01 특허번호 → 세 갈래 띠 → 특허 평가등급이 차례로 나타난다.
//   · IntroPeSearchFigure    02-1 검색칸에 특허번호가 한 글자씩 입력되고 조회된 특허가 뜬다(반복).
//   · IntroPeIndicatorFigure 02-2 내재적 ↔ 외재적 지표가 번갈아 보인다. 이름 버튼을 누르면 그 지표에서 멈춘다.
//   · IntroPeDonutFigure     02-3 세 조각 원에서 한 조각씩 차례로 강조한다(반복).
//   · IntroPeReportFigure    03 결과 보고서 세 쪽을 차례로 넘긴다(반복).
// 공통 규칙
//   · 화면에 들어오면 재생하고 벗어나면 멈춘다(IntersectionObserver). 동작 줄이기면 움직임 없이 최종 모습만 보인다[6.3.1].
//   · 반복 연출은 마우스를 올리거나 안쪽에 포커스가 있으면 멈춘다[6.2.2]. 지표 그림은 버튼을 누르면 자동 전환을 끈다.
//   · 상태는 뿌리의 data-* 로만 넘기고, 모습 변화는 theme/intro-patent-evaluation.variants 의 group-data 변형이 맡는다.

// 화면에 이만큼(비율) 보이면 '보이는 중'으로 본다.
const FLOW_VISIBLE_RATIO = 0.3
const FIGURE_VISIBLE_RATIO = 0.35

// 검색 연출 시간(ms) — 시작 0.4초 뒤부터 글자마다 0.09초 · 다 친 뒤 0.4초에 음성 막대 · 1.3초 뒤 결과 · 3.9초 보여 주고 다시 처음부터.
const SEARCH_TIMING = {start: 400, perChar: 90, pause: 400, wave: 1300, hold: 3900} as const
// 지표가 머무는 시간(ms) — 내재적 3.6초 · 외재적 4.2초.
const INDICATOR_HOLD = {in: 3600, out: 4200} as const

type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>

const placeStyle = (item: IntroPePlacedLabel): CSSVariableStyle => ({'--x': item.x, '--y': item.y})
const orderStyle = (index: number): CSSVariableStyle => ({'--i': String(index)})

// SVG url(#…) 에 쓸 id — useId 의 특수문자(콜론 등)를 빼서 CSS url() 안에서도 안전하게 한다.
const useSvgId = (prefix: string) => `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

// 요소가 화면에 보이는 동안 true.
const useInView = (ref: RefObject<HTMLElement | null>, threshold: number) => {
    const [isInView, setIsInView] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return undefined
        const observer = new IntersectionObserver(([entry]) => setIsInView(Boolean(entry?.isIntersecting)), {
            threshold,
        })
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref, threshold])

    return isInView
}

// 마우스가 올라가 있거나 안쪽에 포커스가 있는 동안 true — 반복 연출을 잠시 멈춘다.
const usePauseOnInteract = () => {
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)

    const pauseHandlers = {
        onPointerEnter: () => setIsHovered(true),
        onPointerLeave: () => setIsHovered(false),
        onFocus: () => setIsFocused(true),
        onBlur: (event: FocusEvent<HTMLElement>) => {
            const nextTarget = event.relatedTarget
            // 안쪽 버튼끼리 포커스가 옮겨 가는 동안은 계속 멈춰 둔다.
            if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return
            setIsFocused(false)
        },
    }

    return {isPaused: isHovered || isFocused, pauseHandlers}
}

// ── 01 평가등급 흐름 ──
// 띠 모양(viewBox 200 × 272) — 왼쪽 특허번호 높이(118 ~ 154)에서 갈라져 오른쪽 등급 칸 세 줄로 이어진다.
const FLOW_VIEWBOX = '0 0 200 272'
const RIBBON_PATHS = [
    'M0 118 C100 118 100 65 200 65 L200 109 C100 109 100 130 0 130 Z',
    'M0 130 C100 130 100 133 200 133 L200 177 C100 177 100 142 0 142 Z',
    'M0 142 C100 142 100 201 200 201 L200 245 C100 245 100 154 0 154 Z',
] as const
// 띠 그라데이션 — 가운데(55%)가 가장 진하다. 강조 띠는 파랑(--ds-blue-400: 라이트 blue.400 · 다크 blue.500)을 옅게 쓴다.
const RIBBON_STOPS = {
    base: {color: 'var(--color-muted)', opacities: [0.25, 0.9, 0.35]},
    on: {color: 'var(--ds-blue-400)', opacities: [0.15, 0.45, 0.2]},
} as const
const RIBBON_STOP_OFFSETS = [0, 0.55, 1] as const

const IntroPeFlowFigure = () => {
    const {flow} = INTRO_PE_VALUE
    const ref = useRef<HTMLElement>(null)
    const isMotionAllowed = useMotionAllowed()
    const isInView = useInView(ref, FLOW_VISIBLE_RATIO)
    const baseGradientId = useSvgId('intro-pe-ribbon')
    const onGradientId = useSvgId('intro-pe-ribbon-on')
    // 동작 줄이기(서버 렌더 포함)면 처음부터 다 보인다. 화면을 벗어나면 처음 모습으로 돌아가 다시 들어올 때 다시 그린다.
    const isPlay = !isMotionAllowed || isInView

    return (
        <figure ref={ref} role="img" aria-label={flow.ariaLabel} data-play={isPlay} className={introPeFlowClassName}>
            <div aria-hidden="true" className={introPeFlowInputClassName}>
                <div className={introPeFlowInputLabelClassName}>{flow.inputLabel}</div>
                <div className={introPeFlowNumberClassName}>{flow.patentNumber}</div>
            </div>
            <ChevronDown aria-hidden="true" className={introPeFlowArrowClassName} />
            <svg
                viewBox={FLOW_VIEWBOX}
                preserveAspectRatio="none"
                aria-hidden="true"
                className={introPeFlowLinesClassName}
            >
                <defs>
                    {(
                        [
                            [baseGradientId, RIBBON_STOPS.base],
                            [onGradientId, RIBBON_STOPS.on],
                        ] as const
                    ).map(([id, stop]) => (
                        <linearGradient key={id} id={id} x1="0" x2="1" y1="0" y2="0">
                            {RIBBON_STOP_OFFSETS.map((offset, index) => (
                                <stop
                                    key={offset}
                                    offset={offset}
                                    style={{stopColor: stop.color, stopOpacity: stop.opacities[index]}}
                                />
                            ))}
                        </linearGradient>
                    ))}
                </defs>
                {RIBBON_PATHS.map((path, index) => (
                    <path
                        key={path}
                        d={path}
                        fill={`url(#${flow.grades[index]?.isOn ? onGradientId : baseGradientId})`}
                        style={orderStyle(index)}
                        className={introPeRibbonClassName}
                    />
                ))}
            </svg>
            <div aria-hidden="true" className={introPeGradeClassName}>
                <span className={introPeGradeTitleClassName} />
                <ul className={introPeGradeListClassName}>
                    {flow.grades.map((item, index) => (
                        <li
                            key={item.label}
                            data-on={item.isOn || undefined}
                            style={orderStyle(index)}
                            className={introPeGradeItemClassName}
                        >
                            <span>{item.label}</span>
                            <b className={introPeGradeValueClassName}>{item.grade}</b>
                        </li>
                    ))}
                </ul>
            </div>
        </figure>
    )
}

// ── 무대 축소 — 고정 크기 무대를 판(frame)이 꽉 차게 축소한다(판보다 크면 넘치는 쪽은 잘린다) ──
const useStageScale = () => {
    const frameRef = useRef<HTMLDivElement>(null)
    const stageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const frame = frameRef.current
        const stage = stageRef.current
        if (!frame || !stage) return undefined
        const fit = () => {
            const scale = Math.max(frame.clientWidth / stage.offsetWidth, frame.clientHeight / stage.offsetHeight)
            stage.style.setProperty('--k', scale.toFixed(4))
        }
        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(frame)
        return () => observer.disconnect()
    }, [])

    return {frameRef, stageRef}
}

// ── 02-1 검색 → 조회된 특허 ──
// 무대 1024 × 682 — 입력(type) → 음성 막대(wave) → 검색칸이 올라가고 조회 결과(hit). 모습은 styles '02-1 검색' 이 data-phase 로 바꾼다.
type SearchPhase = 'type' | 'wave' | 'hit'
const SEARCH_WAVE_BAR_COUNT = 5

const IntroPeSearchFigure = () => {
    const {search} = INTRO_PE_PRINCIPLE
    const {frameRef, stageRef} = useStageScale()
    const isMotionAllowed = useMotionAllowed()
    const isInView = useInView(frameRef, FIGURE_VISIBLE_RATIO)
    const {isPaused, pauseHandlers} = usePauseOnInteract()
    const [typedCount, setTypedCount] = useState(0)
    const [phaseNow, setPhaseNow] = useState<SearchPhase>('type')
    const queryChars = Array.from(search.query)
    const isRunning = isMotionAllowed && isInView && !isPaused

    useEffect(() => {
        if (!isRunning) return undefined
        const timers: number[] = []
        const at = (delay: number, run: () => void) => {
            timers.push(window.setTimeout(run, delay))
        }
        const charCount = Array.from(search.query).length
        const waveAt = SEARCH_TIMING.start + charCount * SEARCH_TIMING.perChar + SEARCH_TIMING.pause
        const hitAt = waveAt + SEARCH_TIMING.wave
        // 한 바퀴: 비우기 → 한 글자씩 입력 → 음성 막대 → 결과 → 잠시 뒤 다시 처음부터.
        const runCycle = () => {
            setPhaseNow('type')
            setTypedCount(0)
            Array.from({length: charCount}, (_, index) => index + 1).forEach((count) =>
                at(SEARCH_TIMING.start + count * SEARCH_TIMING.perChar, () => setTypedCount(count)),
            )
            at(waveAt, () => setPhaseNow('wave'))
            at(hitAt, () => setPhaseNow('hit'))
            at(hitAt + SEARCH_TIMING.hold, runCycle)
        }
        at(0, runCycle)
        return () => timers.forEach((timer) => window.clearTimeout(timer))
    }, [isRunning, search.query])

    // 멈춘 동안(동작 줄이기 · 화면 밖 · 마우스/포커스)은 다 입력되고 결과가 뜬 최종 모습.
    const shownQuery = isRunning ? queryChars.slice(0, typedCount).join('') : search.query
    const phase = isRunning ? phaseNow : 'hit'

    return (
        <div
            ref={frameRef}
            aria-hidden="true"
            data-pe-search=""
            data-phase={phase}
            className="absolute inset-0"
            {...pauseHandlers}
        >
            <div ref={stageRef} className="intro-pe-stage">
                <div className="intro-pe-s-bar">
                    <Search strokeWidth={2.6} />
                    <span className="intro-pe-s-query">{shownQuery}</span>
                    <i className="intro-pe-s-caret" />
                    <span className="intro-pe-s-wave">
                        {Array.from({length: SEARCH_WAVE_BAR_COUNT}, (_, index) => (
                            <i key={index} />
                        ))}
                    </span>
                </div>
                {/* 문단(p)이 아닌 div — 큰 굵은 글자 p 는 접근성 검사기가 '제목일 수 있음'으로 알린다(그림 속 글자, aria-hidden). */}
                <div className="intro-pe-s-hit">
                    <div>{search.hitTitle}</div>
                    <div>{search.hitApplicant}</div>
                </div>
            </div>
        </div>
    )
}

// ── 02-2 내재적 · 외재적 지표 ──
// 무대 1024 × 682 — 왼쪽 지표 이름 버튼 두 개 · 오른쪽 목록 카드(in) ↔ 기술환경 격자 + 칩(out).
type IndicatorMode = 'in' | 'out'

// 지표 이름 버튼 자리(무대 px, 위쪽).
const INDICATOR_KEY_TOPS = {in: 206, out: 348} as const
// 기술환경 격자 — 7줄 × 9칸, 줄마다 70 간격 · 홀수 줄은 35 왼쪽으로 어긋난다. 가운데 칸(295, 313)은 비워
// 목록 카드가 그 자리로 줄어든다. 가운데에서 멀수록 늦게 나타난다(거리 × 0.55ms).
const ENV_GRID = {rows: 7, cols: 9, top: 37, rowStep: 92, colStep: 70, evenLeft: 50, oddLeft: 15} as const
const ENV_CENTER = {left: 295, top: 313} as const
const ENV_DELAY_PER_PX = 0.55
const ENV_CHIP_DELAY_MS = 120
const ENV_CELLS = Array.from({length: ENV_GRID.rows}, (_, row) =>
    Array.from({length: ENV_GRID.cols}, (_, col) => ({
        left: (row % 2 ? ENV_GRID.oddLeft : ENV_GRID.evenLeft) + col * ENV_GRID.colStep,
        top: ENV_GRID.top + row * ENV_GRID.rowStep,
    })),
)
    .flat()
    .filter((cell) => cell.left !== ENV_CENTER.left || cell.top !== ENV_CENTER.top)
    .map((cell) => ({
        ...cell,
        delay: Math.round(Math.hypot(cell.left - ENV_CENTER.left, cell.top - ENV_CENTER.top) * ENV_DELAY_PER_PX),
    }))

const keyTopStyle = (top: number): CSSVariableStyle => ({'--y': `${top}px`})
const cellStyle = (cell: {left: number; top: number; delay: number}): CSSVariableStyle => ({
    '--x': `${cell.left}px`,
    '--y': `${cell.top}px`,
    '--d': `${cell.delay}ms`,
})
const chipStyle = (chip: IntroPePlacedLabel, index: number): CSSVariableStyle => ({
    ...placeStyle(chip),
    '--d': `${index * ENV_CHIP_DELAY_MS}ms`,
})

const IntroPeIndicatorFigure = () => {
    const {indicator} = INTRO_PE_PRINCIPLE
    const {frameRef, stageRef} = useStageScale()
    const isMotionAllowed = useMotionAllowed()
    const isInView = useInView(frameRef, FIGURE_VISIBLE_RATIO)
    const {isPaused, pauseHandlers} = usePauseOnInteract()
    const [mode, setMode] = useState<IndicatorMode>('in')
    // 사용자가 버튼으로 고르면 자동 전환을 끈다.
    const [isHeld, setIsHeld] = useState(false)
    const isRunning = isMotionAllowed && isInView && !isPaused && !isHeld

    useEffect(() => {
        if (!isRunning) return undefined
        const timer = window.setTimeout(() => setMode(mode === 'in' ? 'out' : 'in'), INDICATOR_HOLD[mode])
        return () => window.clearTimeout(timer)
    }, [isRunning, mode])

    // 화면을 벗어나면 내재적 지표로 돌아가고 고정도 푼다(다시 들어오면 처음부터). 렌더 중 이전 값과 비교해 맞춘다.
    const [wasInView, setWasInView] = useState(isInView)
    if (wasInView !== isInView) {
        setWasInView(isInView)
        if (!isInView) {
            setIsHeld(false)
            setMode('in')
        }
    }

    const keys = [
        {mode: 'in', title: indicator.inner.title, caption: indicator.inner.caption},
        {mode: 'out', title: indicator.outer.title, caption: indicator.outer.caption},
    ] as const satisfies readonly {mode: IndicatorMode; title: string; caption: string}[]

    const choose = (next: IndicatorMode) => {
        setIsHeld(true)
        setMode(next)
    }

    return (
        <div ref={frameRef} data-pe-ind="" data-mode={mode} className="absolute inset-0" {...pauseHandlers}>
            <p className="sr-only">{indicator.srText}</p>
            <div ref={stageRef} className="intro-pe-stage">
                {/* 무대 안 자식은 모두 absolute 라 버튼 묶음(role=group)은 크기 없는 틀로 두고 버튼만 자리 잡는다. */}
                <div role="group" aria-label={indicator.keysLabel} className="inset-0">
                    {keys.map((key) => (
                        <button
                            key={key.mode}
                            type="button"
                            aria-pressed={mode === key.mode}
                            onClick={() => choose(key.mode)}
                            style={keyTopStyle(INDICATOR_KEY_TOPS[key.mode])}
                            className="intro-pe-io-key absolute"
                        >
                            <strong>{key.title}</strong>
                            <span>{key.caption}</span>
                        </button>
                    ))}
                </div>
                <div aria-hidden="true" className="intro-pe-io-grid">
                    {ENV_CELLS.map((cell) => (
                        <span key={`${cell.left}-${cell.top}`} style={cellStyle(cell)} />
                    ))}
                </div>
                <div aria-hidden="true" className="intro-pe-io-card">
                    <ul>
                        {indicator.inner.items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
                {indicator.outer.chips.map((chip, index) => (
                    <span
                        key={chip.label}
                        aria-hidden="true"
                        style={chipStyle(chip, index)}
                        className="intro-pe-io-chip"
                    >
                        {chip.label}
                    </span>
                ))}
            </div>
        </div>
    )
}

// ── 02-3 기울어진 세 조각 원 ──
// 무대 1024 × 680 · 원 가운데 (512, 340) · 바깥 232 · 안 100. 조각마다 -12° 돌리고 세로 0.92 로 눌러 비스듬히 보이게 한다.
// 조각 하나 = 옆면(같은 모양을 바닥 → 윗면까지 촘촘히 겹친 층) + 윗면. 켜진 조각만 솟아 옆면이 보이고, 나머지는 바닥에 납작하게 붙는다
// (높이 --h 는 styles/intro-patent-evaluation.css). 이동은 화면 기준 위아래라 기울기 방향으로 미끄러지지 않는다.
// 가운데 구멍은 조각 안쪽 옆면만으로 보이게 두고, 따로 테두리 원을 얹지 않는다(높이가 바뀌는 조각과 따로 놀아 어색하다).
// 윗면 위에는 왼쪽 위에서 비치는 흰 윤기(sheen) + 가는 밝은 테두리를 한 겹 더 얹어 매트한 단색 대신 투명한 유리 느낌을 낸다.
// 그리는 순서 = 뒤 → 앞(왼쪽 위 회색 → 오른쪽 파랑 → 아래 진파랑)이라 앞 조각이 뒤 조각을 가린다.
const PIE_TRANSFORM = 'translate(512 340) rotate(-12) scale(1 .92) translate(-512 -340)'
const PIE_WALL_LAYERS = 20
const PIE_WALL_STEPS = Array.from({length: PIE_WALL_LAYERS}, (_, index) => index / PIE_WALL_LAYERS)
// 조각 그라데이션 — 파랑 두 조각(intro-pe-pie-blue-*)은 다크에서도 같은 색, 회색 조각은 intro-pe-pie-from · to. wall = 옆면 색.
const PIE_SEGMENTS = [
    {
        segment: 0,
        d: 'M309.88 453.89 A232 232 0 0 1 509.57 108.01 L510.95 240.01 A100 100 0 0 0 424.88 389.09 Z',
        stops: ['var(--color-intro-pe-pie-from)', 'var(--color-intro-pe-pie-to)'],
        wall: 'var(--color-intro-pe-pie-to)',
        tone: 'gray',
    },
    {
        segment: 1,
        d: 'M514.43 108.01 A232 232 0 0 1 691.27 487.26 L589.27 403.47 A100 100 0 0 0 513.05 240.01 Z',
        stops: ['var(--color-intro-pe-pie-blue-light)', 'var(--color-intro-pe-pie-blue)'],
        wall: 'var(--color-intro-pe-pie-blue)',
    },
    {
        segment: 2,
        d: 'M688.15 490.98 A232 232 0 0 1 312.31 458.1 L425.93 390.9 A100 100 0 0 0 587.93 405.08 Z',
        stops: ['var(--color-intro-pe-pie-blue)', 'var(--color-intro-pe-pie-blue-deep)'],
        wall: 'var(--color-intro-pe-pie-blue-deep)',
    },
] as const
// 윗면 노이즈 — 카드의 intro-noise(globals.css)와 같은 무늬를 SVG 필터로 만들어 조각 모양 안에만 깐다(::after 를 쓸 수 없는 SVG 라서).
// 무대가 약 0.6 배로 줄어 그려지므로 결 굵기를 카드 노이즈와 맞추려고 주파수를 0.85 → 0.65 로 낮춘다.
const PIE_NOISE = {frequency: 0.65, octaves: 3, matrix: '0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.4 -.2'} as const
const wallStyle = (fill: string, step: number): CSSVariableStyle => ({'--wall': fill, '--f': String(step)})
const PIE_CHIP_ICONS = [Database, TrendingUp, Sparkles] as const
const PIE_INTERVAL = 2200

const IntroPeDonutFigure = () => {
    const {report} = INTRO_PE_PRINCIPLE
    const {frameRef, stageRef} = useStageScale()
    const isMotionAllowed = useMotionAllowed()
    const isInView = useInView(frameRef, FIGURE_VISIBLE_RATIO)
    const {isPaused, pauseHandlers} = usePauseOnInteract()
    const [activeIndex, setActiveIndex] = useState(0)
    const gradientId = useSvgId('intro-pe-pie')
    const chipCount = report.chips.length
    const isRunning = isMotionAllowed && isInView && !isPaused

    useEffect(() => {
        if (!isRunning) return undefined
        const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % chipCount), PIE_INTERVAL)
        return () => window.clearInterval(timer)
    }, [isRunning, chipCount])

    // 화면을 벗어나면 첫 조각으로 돌아간다(렌더 중 이전 값과 비교해 맞춘다).
    const [wasInView, setWasInView] = useState(isInView)
    if (wasInView !== isInView) {
        setWasInView(isInView)
        if (!isInView) setActiveIndex(0)
    }

    return (
        <div ref={frameRef} aria-hidden="true" className="absolute inset-0" {...pauseHandlers}>
            <div ref={stageRef} className="intro-pe-stage">
                <svg viewBox="0 0 1024 680" className="intro-pe-pie">
                    <defs>
                        {PIE_SEGMENTS.map((item) => (
                            <linearGradient
                                key={item.segment}
                                id={`${gradientId}-${item.segment}`}
                                x1="0"
                                x2="1"
                                y1="0"
                                y2="1"
                            >
                                {item.stops.map((color, index) => (
                                    <stop key={color} offset={index} style={{stopColor: color}} />
                                ))}
                            </linearGradient>
                        ))}
                        <linearGradient id={`${gradientId}-sheen`} x1="0" x2="0.7" y1="0" y2="1">
                            <stop offset="0" className="intro-pe-pie-sheen-start" />
                            <stop offset="0.55" className="intro-pe-pie-sheen-end" />
                        </linearGradient>
                        <filter id={`${gradientId}-noise`} x="0" y="0" width="100%" height="100%">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency={PIE_NOISE.frequency}
                                numOctaves={PIE_NOISE.octaves}
                                stitchTiles="stitch"
                            />
                            <feColorMatrix values={PIE_NOISE.matrix} />
                            <feComposite in2="SourceGraphic" operator="in" />
                        </filter>
                    </defs>
                    <g className="intro-pe-pie-floor">
                        {PIE_SEGMENTS.map((item) => (
                            <g
                                key={item.segment}
                                data-on={item.segment === activeIndex || undefined}
                                data-tone={'tone' in item ? item.tone : undefined}
                                className="intro-pe-pie-seg"
                            >
                                <g className="intro-pe-pie-walls">
                                    {PIE_WALL_STEPS.map((step) => (
                                        <path
                                            key={step}
                                            d={item.d}
                                            transform={PIE_TRANSFORM}
                                            style={wallStyle(item.wall, step)}
                                            className="intro-pe-pie-wall"
                                        />
                                    ))}
                                </g>
                                <path
                                    d={item.d}
                                    transform={PIE_TRANSFORM}
                                    fill={`url(#${gradientId}-${item.segment})`}
                                    className="intro-pe-pie-top"
                                />
                                <path
                                    d={item.d}
                                    transform={PIE_TRANSFORM}
                                    fill={`url(#${gradientId}-sheen)`}
                                    className="intro-pe-pie-top intro-pe-pie-sheen"
                                />
                                <path
                                    d={item.d}
                                    transform={PIE_TRANSFORM}
                                    filter={`url(#${gradientId}-noise)`}
                                    className="intro-pe-pie-top intro-pe-pie-noise"
                                />
                            </g>
                        ))}
                    </g>
                </svg>
                {report.chips.map((chip, index) => {
                    const Icon = PIE_CHIP_ICONS[index % PIE_CHIP_ICONS.length] ?? Sparkles
                    return (
                        <span
                            key={chip.label}
                            data-on={index === activeIndex || undefined}
                            style={placeStyle(chip)}
                            className="intro-pe-pie-chip left-point-x top-point-y"
                        >
                            <span>
                                <Icon strokeWidth={2.2} />
                            </span>
                            {chip.label}
                        </span>
                    )
                })}
            </div>
        </div>
    )
}

// ── 03 결과 보고서 — 넓은 판 위 흰 종이, 2.6초마다 1 → 2 → 3쪽으로 올라간다(반복) ──
// 마우스가 올라가 있으면 멈춘다[6.2.2]. 그림 속 글자는 aria-hidden, 뜻은 sr-only 한 문장으로 읽힌다.
// 종이 안 자리(무대 px): 제목 52 · 등급 줄 156 + 120n · 2쪽 제목 592 · 막대 678 + 120n · 3쪽 제목 1132. 쪽마다 540 씩 올린다.
const REPORT_LAYOUT = {
    titleY: 52,
    rowY: 156,
    compareTitleY: 592,
    barY: 678,
    distTitleY: 1132,
    step: 120,
    pageShift: 540,
    barDelayMs: 120,
    distMaxPx: 280,
} as const
const REPORT_PAGE_COUNT = 3
const REPORT_INTERVAL = 2600

type ReportStyle = CSSProperties & Partial<Record<'--y' | '--w' | '--a' | '--d' | '--h' | '--i', string>>
const yStyle = (y: number): ReportStyle => ({'--y': `${y}px`})

const IntroPeReportFigure = () => {
    const {frameRef, stageRef} = useStageScale()
    const isMotionAllowed = useMotionAllowed()
    const isInView = useInView(frameRef, FIGURE_VISIBLE_RATIO)
    const {isPaused, pauseHandlers} = usePauseOnInteract()
    const [page, setPage] = useState(0)
    const {summary, compare, distribution} = INTRO_PE_RESULT
    const isAuto = isMotionAllowed && isInView && !isPaused

    useEffect(() => {
        if (!isAuto) return undefined
        const timer = window.setInterval(() => setPage((current) => (current + 1) % REPORT_PAGE_COUNT), REPORT_INTERVAL)
        return () => window.clearInterval(timer)
    }, [isAuto])

    // 화면을 벗어나면 1쪽으로 돌아간다. 렌더 중 이전 값과 비교해 맞춘다.
    const [wasInView, setWasInView] = useState(isInView)
    if (wasInView !== isInView) {
        setWasInView(isInView)
        if (!isInView) setPage(0)
    }

    const innerStyle: CSSVariableStyle = {'--intro-pe-page-y': `${-page * REPORT_LAYOUT.pageShift}px`}

    return (
        <div className={introPeReportClassName} {...pauseHandlers}>
            <p className="sr-only">{INTRO_PE_RESULT.srText}</p>
            <div
                ref={frameRef}
                aria-hidden="true"
                data-pe-report=""
                data-page={page}
                data-still={isMotionAllowed ? undefined : ''}
                className={introPeReportPanelClassName}
            >
                <div ref={stageRef} className="intro-pe-stage intro-pe-stage-wide">
                    <div className="intro-pe-sheet">
                        <div className="intro-pe-sheet-view">
                            <div style={innerStyle} className="intro-pe-sheet-in">
                                <div style={yStyle(REPORT_LAYOUT.titleY)} className="intro-pe-r-title">
                                    {summary.title}
                                </div>
                                {summary.grades.map((item, index) => (
                                    <div
                                        key={item.label}
                                        style={yStyle(REPORT_LAYOUT.rowY + index * REPORT_LAYOUT.step)}
                                        className="intro-pe-r-row"
                                    >
                                        <span>{item.label}</span>
                                        <b>{item.grade}</b>
                                    </div>
                                ))}
                                <div style={yStyle(REPORT_LAYOUT.compareTitleY)} className="intro-pe-r-head">
                                    {compare.title}
                                </div>
                                {compare.items.map((item, index) => {
                                    const style: ReportStyle = {
                                        ...yStyle(REPORT_LAYOUT.barY + index * REPORT_LAYOUT.step),
                                        '--w': `${item.score}%`,
                                        '--a': `${item.average}%`,
                                        '--d': `${index * REPORT_LAYOUT.barDelayMs}ms`,
                                    }
                                    return (
                                        <div key={item.label} style={style} className="intro-pe-r-bar">
                                            <div>{item.label}</div>
                                            <span>
                                                <i />
                                                <em />
                                            </span>
                                        </div>
                                    )
                                })}
                                <div style={yStyle(REPORT_LAYOUT.distTitleY)} className="intro-pe-r-head">
                                    {distribution.title}
                                </div>
                                <div className="intro-pe-r-dist">
                                    {distribution.grades.map((grade, index) => {
                                        const count = distribution.counts[index] ?? 0
                                        const style: ReportStyle = {
                                            '--i': String(index),
                                            '--h': `${(count / 100) * REPORT_LAYOUT.distMaxPx}px`,
                                        }
                                        return (
                                            <span
                                                key={grade}
                                                style={style}
                                                data-on={index === distribution.onIndex || undefined}
                                            >
                                                <i />
                                                <em>{grade}</em>
                                            </span>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export {IntroPeDonutFigure, IntroPeFlowFigure, IntroPeIndicatorFigure, IntroPeReportFigure, IntroPeSearchFigure}
