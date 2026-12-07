'use client'

import {useEffect, useRef, useState} from 'react'
import {
    Award,
    ChartNoAxesColumnIncreasing,
    Check,
    CircleDot,
    Database,
    Pencil,
    Sparkles,
    TrendingUp,
    type LucideIcon,
} from 'lucide-react'
import {
    INTRO_TE_CHECK_TONE_CLASS,
    introTeAxisClassName,
    introTeAxisLabelClassName,
    introTeCheckClassName,
    introTeCheckIconClassName,
    introTeCheckItemClassName,
    introTeCheckLabelClassName,
    introTeCheckListClassName,
    introTeCheckMarkClassName,
    introTeCheckNumberClassName,
    introTeCheckPendingClassName,
    introTeCheckPopClassName,
    introTeCheckValueClassName,
    introTeCompareAverageClassName,
    introTeCompareBaseClassName,
    introTeCompareClassName,
    introTeCompareDiffClassName,
    introTeCompareDotClassName,
    introTeCompareKeyAverageClassName,
    introTeCompareKeyClassName,
    introTeCompareKeyMeClassName,
    introTeCompareLeadClassName,
    introTeCompareMoveOffClassName,
    introTeCompareNameClassName,
    introTeCompareRowClassName,
    introTeCompareRowsClassName,
    introTeCompareSegmentClassName,
    introTeCompareStatementClassName,
    introTeCompareTrackClassName,
    introTeCompareValueClassName,
    introTeDistributionClassName,
    introTeDotClassName,
    introTeInvRowClassName,
    introTeInvRowIconClassName,
    introTeInvRowTextClassName,
    introTeInvRowTitleClassName,
    introTeInvRowsClassName,
    introTeMeClassName,
    introTeMeDotClassName,
    introTeMeHaloClassName,
    introTeMeHaloPulseClassName,
    introTeMeLabelClassName,
    introTePanelTitleClassName,
    introTePartsClassName,
    introTePartsListClassName,
    introTePartsRowClassName,
    introTePartsTermClassName,
    introTePartsValueClassName,
    introTeRingClassName,
    introTeRingTrackClassName,
    introTeRingsClassName,
    introTeScoreCardClassName,
    introTeScoreCardLabelClassName,
    introTeScoreCardNumberClassName,
    introTeScoreCardValueClassName,
    introTeScoreCaretClassName,
    introTeScoreClassName,
    introTeScoreGradeClassName,
    introTeScoreGradesClassName,
    introTeScoreNumberClassName,
    introTeScoreTitleClassName,
    introTeScoreValueClassName,
    introTeStrandEndClassName,
    introTeStrandGrowthClassName,
    introTeStrandHiddenClassName,
    introTeStrandLabelClassName,
    introTeStrandsFigureClassName,
    introTeStrandSubClassName,
    introTeStrandSubStrongClassName,
    introTeStrandTitleClassName,
    introTeStrandValueUpClassName,
    introTeStrandsClassName,
} from '@/components/theme/intro-technology-evaluation.variants'
import {
    INTRO_TE_CHECKLIST,
    INTRO_TE_COMPARE,
    INTRO_TE_DISTRIBUTION,
    INTRO_TE_INVESTMENT,
    INTRO_TE_INVESTMENT_ROWS,
    INTRO_TE_PARTS,
    INTRO_TE_SCORE_CARD,
    type IntroTeCheckIcon,
    type IntroTeInvestmentIcon,
    type IntroTeInvestmentRowIcon,
} from '@/content/service/intro-technology-evaluation'
import {clampUnit, useMotionAllowed} from '@/hooks/use-scroll-scene'
import {circlePathD} from '@/lib/svg-circle-path'
import {cn} from '@/lib/utils'

// 서비스 소개 > 기술평가의 움직이는 그림 — 서버 화면(custom/intro-technology-evaluation)이
// VisualCard · 구획 안에 끼워 쓴다. 문구 · 값은 content/service/intro-technology-evaluation, 스타일은 theme/intro-technology-evaluation.variants.
//
// 예시 그림 움직임(useFigurePhase) — 그림이 화면에 35% 이상 들어오면 재생(play), 화면을 완전히 벗어나면 처음 모습(armed)으로 되돌린다.
// 동작 줄이기면 처음부터 최종 모습(final)이고 아무것도 움직이지 않는다[6.3.1]. 반복되는 그림(체크리스트 · 두 갈래 선 · 평균 비교)은
// 마우스를 올리면 멈춘다[6.2.2]. 보고서 기기 · 신청 절차 · 기업 · 기관 카드는 따로 -report · -process · -usage 파일이다.

type FigurePhase = 'final' | 'armed' | 'play'

// 그림이 이만큼 보이면 재생한다.
const PLAY_VISIBLE_RATIO = 0.35

const useFigurePhase = <T extends HTMLElement>(visibleRatio: number = PLAY_VISIBLE_RATIO) => {
    const ref = useRef<T>(null)
    const isMotionAllowed = useMotionAllowed()
    const [isInView, setIsInView] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element || !isMotionAllowed) return undefined
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return
                if (entry.isIntersecting && entry.intersectionRatio >= visibleRatio) setIsInView(true)
                if (!entry.isIntersecting) setIsInView(false)
            },
            {threshold: [0, visibleRatio]},
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [isMotionAllowed, visibleRatio])

    const phase: FigurePhase = !isMotionAllowed ? 'final' : isInView ? 'play' : 'armed'
    return {ref, phase}
}

// 반복 그림 멈춤 — 마우스를 올린 동안(포인터) 멈춘다.
const usePause = () => {
    const [isPaused, setIsPaused] = useState(false)
    return {
        isPaused,
        pauseHandlers: {onPointerEnter: () => setIsPaused(true), onPointerLeave: () => setIsPaused(false)},
    }
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
// 부드러운 0 → 1 구간(smoothstep).
const ramp = (time: number, from: number, to: number) => {
    const value = clampUnit((time - from) / (to - from))
    return value * value * (3 - 2 * value)
}
const decimalsOf = (value: number) => String(value).split('.')[1]?.length ?? 0

// 숫자 차오름 — 재생 중이면 0 → value, 아니면 value 그대로.
const CountUp = ({
    value,
    isPlaying,
    durationMs,
    delayMs = 0,
}: {
    value: number
    isPlaying: boolean
    durationMs: number
    delayMs?: number
}) => {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (!isPlaying) return undefined
        let frameId = 0
        let startedAt = 0
        const step = (now: number) => {
            if (!startedAt) startedAt = now
            const next = clampUnit((now - startedAt - delayMs) / durationMs)
            setProgress(next)
            if (next < 1) frameId = window.requestAnimationFrame(step)
        }
        frameId = window.requestAnimationFrame(step)
        return () => {
            window.cancelAnimationFrame(frameId)
            setProgress(0)
        }
    }, [isPlaying, durationMs, delayMs])

    const shown = isPlaying ? value * easeOutCubic(progress) : value
    return <>{shown.toFixed(decimalsOf(value))}</>
}

// ── 01 KTRS-FM 체크리스트 — 0.7초 뒤부터 1초마다 한 항목씩 선택, 다 고르면 2.6초 쉬고 처음부터 ──
const CHECK_TIMING = {firstMs: 700, stepMs: 1000, restMs: 2600} as const
const CHECK_ICON: Record<IntroTeCheckIcon, LucideIcon> = {
    database: Database,
    bars: ChartNoAxesColumnIncreasing,
    trend: TrendingUp,
}

const ChecklistFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()
    const {isPaused, pauseHandlers} = usePause()
    const [doneCount, setDoneCount] = useState(0)
    const items = INTRO_TE_CHECKLIST.items

    useEffect(() => {
        if (phase !== 'play' || isPaused) return undefined
        const timers: number[] = []
        const runCycle = () => {
            setDoneCount(0)
            items.forEach((_, index) =>
                timers.push(
                    window.setTimeout(
                        () => setDoneCount(index + 1),
                        CHECK_TIMING.firstMs + index * CHECK_TIMING.stepMs,
                    ),
                ),
            )
            timers.push(
                window.setTimeout(
                    runCycle,
                    CHECK_TIMING.firstMs + items.length * CHECK_TIMING.stepMs + CHECK_TIMING.restMs,
                ),
            )
        }
        timers.push(window.setTimeout(runCycle, 0))
        return () => timers.forEach((timer) => window.clearTimeout(timer))
    }, [phase, isPaused, items])

    return (
        <div ref={ref} aria-hidden="true" className="w-full" {...pauseHandlers}>
            <div className={introTeCheckClassName}>
                <div className={introTePanelTitleClassName}>{INTRO_TE_CHECKLIST.title}</div>
                <ol className={introTeCheckListClassName}>
                    {items.map((item, index) => {
                        const isDone = phase === 'final' || (phase === 'play' && index < doneCount)
                        const Icon = CHECK_ICON[item.icon]
                        return (
                            <li key={item.label} className={introTeCheckItemClassName}>
                                <span className={introTeCheckNumberClassName}>{index + 1}</span>
                                <span className={cn(introTeCheckIconClassName, INTRO_TE_CHECK_TONE_CLASS[item.tone])}>
                                    <Icon />
                                </span>
                                <span className="min-w-0">
                                    <span className={introTeCheckLabelClassName}>{item.label}</span>
                                    <span
                                        className={isDone ? introTeCheckValueClassName : introTeCheckPendingClassName}
                                    >
                                        {isDone ? item.value : INTRO_TE_CHECKLIST.pendingLabel}
                                    </span>
                                </span>
                                <span
                                    data-pending={isDone ? undefined : ''}
                                    className={cn(
                                        introTeCheckMarkClassName,
                                        isDone && phase === 'play' && introTeCheckPopClassName,
                                    )}
                                >
                                    <Check strokeWidth={3} />
                                </span>
                            </li>
                        )
                    })}
                </ol>
            </div>
        </div>
    )
}

// ── 01 Tech-Index 점수 판 — 화면에 들어오면 0.25초 뒤부터 1.8초 동안 0 → 점수로 오르고, 구간 알약이 따라 켜진다 ──
const SCORE_CARD = {delayMs: 250, countMs: 1800} as const
const FULL_PATH = 100

const gradeIndexOf = (value: number) => {
    const index = INTRO_TE_SCORE_CARD.grades.findIndex((grade) => value <= grade.max)
    return index < 0 ? INTRO_TE_SCORE_CARD.grades.length - 1 : index
}

const ScoreCardFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()
    const [shown, setShown] = useState<number>(INTRO_TE_SCORE_CARD.score)

    useEffect(() => {
        if (phase !== 'play') return undefined
        let frameId = 0
        let startedAt = 0
        const step = (now: number) => {
            if (!startedAt) startedAt = now
            const progress = clampUnit((now - startedAt - SCORE_CARD.delayMs) / SCORE_CARD.countMs)
            setShown(INTRO_TE_SCORE_CARD.score * easeOutCubic(progress))
            if (progress < 1) frameId = window.requestAnimationFrame(step)
        }
        frameId = window.requestAnimationFrame(step)
        return () => {
            window.cancelAnimationFrame(frameId)
            setShown(INTRO_TE_SCORE_CARD.score)
        }
    }, [phase])

    const onIndex = gradeIndexOf(shown)
    return (
        <div ref={ref} aria-hidden="true" className={introTeScoreCardClassName}>
            <div className={introTeScoreCardLabelClassName}>{INTRO_TE_SCORE_CARD.label}</div>
            <div className={introTeScoreCardValueClassName}>
                <b className={introTeScoreCardNumberClassName}>
                    {shown.toFixed(decimalsOf(INTRO_TE_SCORE_CARD.score))}
                </b>
                {INTRO_TE_SCORE_CARD.unit}
                <i className={introTeScoreCaretClassName} />
            </div>
            <ul className={introTeScoreGradesClassName}>
                {INTRO_TE_SCORE_CARD.grades.map((grade, index) => (
                    <li
                        key={grade.label}
                        data-on={index === onIndex || undefined}
                        className={introTeScoreGradeClassName}
                    >
                        {grade.label}
                    </li>
                ))}
            </ul>
        </div>
    )
}

// ── 01 투자모형 아이콘 3줄 ──
const INVESTMENT_ROW_ICON: Record<IntroTeInvestmentRowIcon, LucideIcon> = {
    trend: TrendingUp,
    target: CircleDot,
    award: Award,
}

const InvestmentRows = () => (
    <ul className={introTeInvRowsClassName}>
        {INTRO_TE_INVESTMENT_ROWS.map((row) => {
            const Icon = INVESTMENT_ROW_ICON[row.icon]
            return (
                <li key={row.title} className={introTeInvRowClassName}>
                    <span aria-hidden="true" className={introTeInvRowIconClassName}>
                        <Icon strokeWidth={2.2} />
                    </span>
                    <div>
                        <strong className={introTeInvRowTitleClassName}>{row.title}</strong>
                        <span className={introTeInvRowTextClassName}>{row.description}</span>
                    </div>
                </li>
            )
        })}
    </ul>
)

// ── 02 점 분포 — 점이 칸 순서 + 높이 순서로 22ms 씩 늦게 내려앉고, 1.05초에 '우리 기업' 점이 나타난다 ──
// 그림 좌표(viewBox) — 칸 25개를 12 간격으로, 점은 바닥 118 에서 위로 12 씩. 축은 132, 구간 이름은 156.
const DIST = {
    viewBox: '-4 -16 308 182',
    firstX: 6,
    gap: 12,
    baseY: 118,
    dotRadius: 4.2,
    meRadius: 5.6,
    haloRadius: 9,
    meLabelDx: 4,
    meLabelY: 52,
    axisY: 132,
    tickHalf: 5,
    labelY: 156,
    bandWidth: 60,
    labelSize: 12,
    meLabelSize: 13,
    staggerMs: 22,
    // 점 순번 = 칸 번호 + 높이 × 2.
    rowOrderWeight: 2,
    countMs: 1300,
    haloDelayMs: 1500,
} as const
const BOLD_WEIGHT = 700

const DISTRIBUTION_DOTS = INTRO_TE_DISTRIBUTION.columnCounts.flatMap((count, column) =>
    Array.from({length: count}, (_, row) => ({
        key: `${column}-${row}`,
        cx: DIST.firstX + column * DIST.gap,
        cy: DIST.baseY - row * DIST.gap,
        order: column + row * DIST.rowOrderWeight,
        isOn: column >= INTRO_TE_DISTRIBUTION.highlightFrom && column <= INTRO_TE_DISTRIBUTION.highlightTo,
    })),
)
const ME_X = DIST.firstX + INTRO_TE_DISTRIBUTION.meColumn * DIST.gap
const ME_Y = DIST.baseY - ((INTRO_TE_DISTRIBUTION.columnCounts[INTRO_TE_DISTRIBUTION.meColumn] ?? 1) - 1) * DIST.gap
const AXIS_TICKS = Array.from({length: INTRO_TE_DISTRIBUTION.bands.length + 1}, (_, index) => index * DIST.bandWidth)

const DistributionFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()

    return (
        <div ref={ref} aria-hidden="true" data-phase={phase} className={cn('group/te', introTeScoreClassName)}>
            <div>
                <div className={introTeScoreTitleClassName}>{INTRO_TE_DISTRIBUTION.title}</div>
                <div className={introTeScoreValueClassName}>
                    <span className={introTeScoreNumberClassName}>
                        <CountUp
                            value={INTRO_TE_DISTRIBUTION.score}
                            isPlaying={phase === 'play'}
                            durationMs={DIST.countMs}
                        />
                    </span>
                    {INTRO_TE_DISTRIBUTION.unit}
                </div>
            </div>
            <svg viewBox={DIST.viewBox} className={introTeDistributionClassName}>
                {DISTRIBUTION_DOTS.map((dot) => (
                    <circle
                        key={dot.key}
                        cx={dot.cx}
                        cy={dot.cy}
                        r={DIST.dotRadius}
                        data-on={dot.isOn || undefined}
                        style={{transitionDelay: `${dot.order * DIST.staggerMs}ms`}}
                        className={introTeDotClassName}
                    />
                ))}
                <g className={introTeMeClassName}>
                    <circle
                        cx={ME_X}
                        cy={ME_Y}
                        r={DIST.haloRadius}
                        style={{animationDelay: `${DIST.haloDelayMs}ms`}}
                        className={cn(
                            introTeMeHaloClassName,
                            introTeMeHaloPulseClassName,
                            'origin-center transform-fill',
                        )}
                    />
                    <circle cx={ME_X} cy={ME_Y} r={DIST.meRadius} className={introTeMeDotClassName} />
                    <text
                        x={ME_X + DIST.meLabelDx}
                        y={DIST.meLabelY}
                        textAnchor="middle"
                        fontSize={DIST.meLabelSize}
                        fontWeight={BOLD_WEIGHT}
                        className={introTeMeLabelClassName}
                    >
                        {INTRO_TE_DISTRIBUTION.meLabel}
                    </text>
                </g>
                <line x1={0} y1={DIST.axisY} x2={AXIS_TICKS.at(-1)} y2={DIST.axisY} className={introTeAxisClassName} />
                {AXIS_TICKS.map((x) => (
                    <line
                        key={x}
                        x1={x}
                        y1={DIST.axisY - DIST.tickHalf}
                        x2={x}
                        y2={DIST.axisY + DIST.tickHalf}
                        className={introTeAxisClassName}
                    />
                ))}
                {INTRO_TE_DISTRIBUTION.bands.map((band, index) => (
                    <text
                        key={band.label}
                        x={index * DIST.bandWidth + DIST.bandWidth / 2}
                        y={DIST.labelY}
                        textAnchor="middle"
                        fontSize={DIST.labelSize}
                        fontWeight={band.isOn ? BOLD_WEIGHT : undefined}
                        data-on={band.isOn || undefined}
                        className={introTeAxisLabelClassName}
                    >
                        {band.label}
                    </text>
                ))}
            </svg>
        </div>
    )
}

// ── 02 4대 부문 — 원(3/4 호)이 바깥부터 0.12초씩 늦게 차오른다. 원 길이 = 점수 × 0.75 ──
// 강조 부문(파랑)은 재생 중 2.4초마다 인프라 → 투입 → 활동 → 성과로 옮겨 가고, 화면을 벗어나면 처음 강조(투입)로 돌아간다.
// 마우스를 올리면 멈춘다[6.2.2].
const RINGS = {size: 220, radii: [92, 73, 54, 35], stroke: 13, arc: 0.75, staggerMs: 120, countMs: 1100} as const
const PARTS_ROTATE_MS = 2400
const PARTS_DEFAULT_INDEX = Math.max(
    0,
    INTRO_TE_PARTS.items.findIndex((item) => 'isOn' in item),
)

const PartsFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()
    const {isPaused, pauseHandlers} = usePause()
    const center = RINGS.size / 2
    const isPlaying = phase === 'play'
    const [onIndex, setOnIndex] = useState(PARTS_DEFAULT_INDEX)
    const itemCount = INTRO_TE_PARTS.items.length

    useEffect(() => {
        if (!isPlaying) return undefined
        const startId = window.setTimeout(() => setOnIndex(0), 0)
        return () => {
            window.clearTimeout(startId)
            setOnIndex(PARTS_DEFAULT_INDEX)
        }
    }, [isPlaying])

    useEffect(() => {
        if (!isPlaying || isPaused) return undefined
        const timer = window.setInterval(() => setOnIndex((prev) => (prev + 1) % itemCount), PARTS_ROTATE_MS)
        return () => window.clearInterval(timer)
    }, [isPlaying, isPaused, itemCount])

    return (
        <div
            ref={ref}
            aria-hidden="true"
            data-phase={phase}
            className={cn('group/te', introTePartsClassName)}
            {...pauseHandlers}
        >
            <dl className={introTePartsListClassName}>
                {INTRO_TE_PARTS.items.map((item, index) => (
                    <div key={item.name} data-on={index === onIndex || undefined} className={introTePartsRowClassName}>
                        <dt className={introTePartsTermClassName}>{item.name}</dt>
                        <dd className={introTePartsValueClassName}>
                            <CountUp
                                value={item.score}
                                isPlaying={isPlaying}
                                durationMs={RINGS.countMs}
                                delayMs={index * RINGS.staggerMs}
                            />
                        </dd>
                    </div>
                ))}
            </dl>
            <svg viewBox={`0 0 ${RINGS.size} ${RINGS.size}`} className={introTeRingsClassName}>
                {INTRO_TE_PARTS.items.map((item, index) => {
                    const radius = RINGS.radii[index] ?? RINGS.radii[0]
                    const length = phase === 'armed' ? 0 : item.score * RINGS.arc
                    const common = {
                        d: circlePathD(center, center, radius),
                        strokeWidth: RINGS.stroke,
                        strokeLinecap: 'round' as const,
                        pathLength: FULL_PATH,
                        transform: `rotate(-90 ${center} ${center})`,
                    }
                    return (
                        <g key={item.name}>
                            <path
                                {...common}
                                strokeDasharray={`${FULL_PATH * RINGS.arc} ${FULL_PATH}`}
                                className={introTeRingTrackClassName}
                            />
                            <path
                                {...common}
                                data-on={index === onIndex || undefined}
                                style={{
                                    strokeDasharray: `${length} ${FULL_PATH}`,
                                    transitionDelay: `${index * RINGS.staggerMs}ms`,
                                }}
                                className={introTeRingClassName}
                            />
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}

// ── 02 중소기업 평균과 비교 — 점이 평균 자리 → 우리 기업 자리로 움직인 뒤, 1.5초부터 2.8초마다 부문을 차례로 강조한다 ──
// 마우스를 올리면 멈춘다[6.2.2]. 그림 전체는 화면 낭독용 문장(sr-only)으로 대신한다.
const COMPARE = {firstMs: 1500, intervalMs: 2800, rowStaggerMs: 100, countMs: 1100, diffCountMs: 650} as const
// 선 눈금 범위 — 예시 점수(42 ~ 72)가 0 ~ 100 전체에 깔리면 좁은 화면에서 평균과의 차이가 점보다 짧아진다.
// 30 ~ 80 만 선 길이에 펴서 차이를 두 배로 보이게 한다(값이 바뀌어 범위를 벗어나면 이 두 수를 고친다).
const COMPARE_SCALE = {min: 30, max: 80} as const
const comparePercent = (value: number) => ((value - COMPARE_SCALE.min) / (COMPARE_SCALE.max - COMPARE_SCALE.min)) * 100

const CompareFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()
    const {isPaused, pauseHandlers} = usePause()
    const items = INTRO_TE_PARTS.items
    const [index, setIndex] = useState<number>(INTRO_TE_COMPARE.defaultIndex)
    const [pickCount, setPickCount] = useState(0)
    const [prevPhase, setPrevPhase] = useState(phase)

    // 화면을 벗어나면(armed) 처음 강조(투입)로 되돌린다 — 렌더 중 이전 값과 비교해 맞춘다.
    if (phase !== prevPhase) {
        setPrevPhase(phase)
        if (phase === 'armed') {
            setIndex(INTRO_TE_COMPARE.defaultIndex)
            setPickCount(0)
        }
    }

    const isAutoRunning = phase === 'play' && !isPaused

    useEffect(() => {
        if (!isAutoRunning) return undefined
        let intervalId = 0
        const advance = (next: (prev: number) => number) => {
            setIndex(next)
            setPickCount((count) => count + 1)
        }
        const firstId = window.setTimeout(() => {
            advance(() => 0)
            intervalId = window.setInterval(() => advance((prev) => (prev + 1) % items.length), COMPARE.intervalMs)
        }, COMPARE.firstMs)
        return () => {
            window.clearTimeout(firstId)
            window.clearInterval(intervalId)
        }
    }, [isAutoRunning, items.length])

    const current = items[index] ?? items[0]
    const diff = current.score - current.average
    const isMoved = phase !== 'armed'

    return (
        <div ref={ref} data-phase={phase} className={cn('group/te', introTeCompareClassName)} {...pauseHandlers}>
            <p className="sr-only">{INTRO_TE_COMPARE.srOnly}</p>
            <div aria-hidden="true">
                <div className={introTeCompareLeadClassName}>
                    {INTRO_TE_COMPARE.leadPrefix}
                    <strong className={introTeCompareStatementClassName}>
                        {current.name} {INTRO_TE_COMPARE.scoreSuffix}{' '}
                        <em className={cn(introTeCompareDiffClassName, 'not-italic')}>
                            <CountUp
                                key={pickCount}
                                value={Number(Math.abs(diff).toFixed(1))}
                                isPlaying={pickCount > 0}
                                durationMs={COMPARE.diffCountMs}
                            />
                            점
                        </em>{' '}
                        {diff >= 0 ? INTRO_TE_COMPARE.higher : INTRO_TE_COMPARE.lower}
                    </strong>
                </div>
                <ul className={introTeCompareRowsClassName}>
                    {items.map((item, rowIndex) => {
                        const average = comparePercent(item.average)
                        const score = comparePercent(item.score)
                        const start = isMoved ? Math.min(average, score) : average
                        const width = isMoved ? Math.abs(score - average) : 0
                        const dot = isMoved ? score : average
                        const moveStyle = {transitionDelay: `${rowIndex * COMPARE.rowStaggerMs}ms`}
                        const moveOff = phase === 'armed' && introTeCompareMoveOffClassName
                        return (
                            <li
                                key={item.name}
                                data-on={rowIndex === index || undefined}
                                className={introTeCompareRowClassName}
                            >
                                <span className={introTeCompareNameClassName}>{item.name}</span>
                                <span className={introTeCompareTrackClassName}>
                                    <span className={introTeCompareBaseClassName} />
                                    <span style={{left: `${average}%`}} className={introTeCompareAverageClassName} />
                                    <span
                                        style={{...moveStyle, left: `${start}%`, width: `${width}%`}}
                                        className={cn(introTeCompareSegmentClassName, moveOff)}
                                    />
                                    <span
                                        style={{...moveStyle, left: `${dot}%`}}
                                        className={cn(introTeCompareDotClassName, moveOff)}
                                    />
                                </span>
                                <span className={introTeCompareValueClassName}>
                                    <CountUp
                                        value={item.score}
                                        isPlaying={phase === 'play'}
                                        durationMs={COMPARE.countMs}
                                    />
                                </span>
                            </li>
                        )
                    })}
                </ul>
                <div className={introTeCompareKeyClassName}>
                    <span>
                        <span className={introTeCompareKeyAverageClassName} />
                        {INTRO_TE_COMPARE.averageKey}
                    </span>
                    <span>
                        <span className={introTeCompareKeyMeClassName} />
                        {INTRO_TE_COMPARE.meKey}
                    </span>
                </div>
            </div>
        </div>
    )
}

// ── 03 투자용 평가등급 — 두 갈래 선(각 5가닥)이 모였다 퍼지며 흔들리고, 끝점에서 하나가 된다(9초 한 바퀴 반복) ──
// 그림 좌표(viewBox 0 60 850 860) — 선은 위 176 에서 시작해 아래 720 의 끝점(425)으로 모인다. 위 65% 구간에서 모이고 나머지는 거의 곧다.
const STRAND = {
    viewBox: '0 60 850 860',
    growthX: 196,
    valueUpX: 654,
    gap: 14,
    endX: 425,
    top: 176,
    bottom: 720,
    samples: 64,
    mergeAt: 0.65,
    tailSway: 4,
    labelY: 128,
    // 제목 · 부제 — 제목 아래 부제와 사이를 제목 글자 높이만큼 띄운다(붙어 보이지 않게).
    titleY: 812,
    subY: 892,
    endRadius: 13,
    labelSize: 34,
    titleSize: 54,
    subSize: 30,
    restTime: 2600,
} as const
// 한 바퀴 타임라인(ms) — 라벨 등장 → 선이 모인 채 나타남 → 퍼지며 흔들림 → 끝점 → 마지막 0.6초 동안 사라짐.
const STRAND_TIMELINE = {
    cycle: 9000,
    fadeOut: [8400, 9000],
    spread: [600, 3000],
    sway: [900, 3200],
    growthLabel: [200, 900],
    valueUpLabel: [500, 1200],
    lines: [600, 2200],
    end: [2800, 3600],
} as const
const STRAND_KS = [-2, -1, 0, 1, 2] as const
const STRAND_WIDTH = {main: 4.5, side: 2.5} as const
const STRAND_OPACITY = [1, 0.55, 0.3] as const
const SEMIBOLD_WEIGHT = 600
const SWAY = {base: 14, perK: 9, speed: 0.0011, speedPerK: 0.00018, phasePerK: 1.3, valueUpPhase: 2.1} as const
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// 한 가닥 경로 — spread(0 ~ 1)만큼 위쪽 간격이 벌어지고, sway(0 ~ 1)만큼 시간(time)에 따라 흔들린다.
const strandPath = (isValueUp: boolean, k: number, spread: number, sway: number, time: number) => {
    const direction = isValueUp ? 1 : -1
    const startX = (isValueUp ? STRAND.valueUpX : STRAND.growthX) + k * STRAND.gap * spread * direction
    const amplitude =
        sway *
        (SWAY.base + SWAY.perK * Math.abs(k)) *
        Math.sin(time * (SWAY.speed + SWAY.speedPerK * k) + k * SWAY.phasePerK + (isValueUp ? SWAY.valueUpPhase : 0))
    return Array.from({length: STRAND.samples + 1}, (_, sample) => {
        const t = sample / STRAND.samples
        const y = STRAND.top + (STRAND.bottom - STRAND.top) * t
        const merge = Math.min(1, t / STRAND.mergeAt)
        const tail =
            t > STRAND.mergeAt
                ? -direction * STRAND.tailSway * Math.sin((Math.PI * (t - STRAND.mergeAt)) / (1 - STRAND.mergeAt))
                : 0
        const x = startX + (STRAND.endX - startX) * easeInOutCubic(merge) + amplitude * Math.sin(Math.PI * merge) + tail
        return `${sample ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    }).join(' ')
}

const STRANDS = [false, true].flatMap((isValueUp) =>
    STRAND_KS.map((k) => ({
        key: `${isValueUp ? 'value-up' : 'growth'}-${k}`,
        isValueUp,
        k,
        width: k === 0 ? STRAND_WIDTH.main : STRAND_WIDTH.side,
        opacity: STRAND_OPACITY[Math.abs(k)] ?? 1,
        restPath: strandPath(isValueUp, k, 1, 1, STRAND.restTime),
    })),
)

const StrandsFigure = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>()
    const {isPaused, pauseHandlers} = usePause()
    const pathRefs = useRef<(SVGPathElement | null)[]>([])
    const linesRef = useRef<SVGGElement>(null)
    const endRef = useRef<SVGCircleElement>(null)
    const growthLabelRef = useRef<SVGTextElement>(null)
    const valueUpLabelRef = useRef<SVGTextElement>(null)
    // 멈췄다 다시 재생할 때 이어서 가도록 지난 시간을 기억한다.
    const elapsedRef = useRef(0)

    useEffect(() => {
        if (phase !== 'play' || isPaused) return undefined
        let frameId = 0
        let startedAt = 0
        const setOpacity = (element: SVGElement | null, value: number) =>
            element?.style.setProperty('opacity', value.toFixed(3))
        const frame = (now: number) => {
            if (!startedAt) startedAt = now - elapsedRef.current
            elapsedRef.current = now - startedAt
            const time = elapsedRef.current % STRAND_TIMELINE.cycle
            const fade = 1 - ramp(time, ...STRAND_TIMELINE.fadeOut)
            const spread = ramp(time, ...STRAND_TIMELINE.spread)
            const sway = ramp(time, ...STRAND_TIMELINE.sway)
            setOpacity(growthLabelRef.current, ramp(time, ...STRAND_TIMELINE.growthLabel) * fade)
            setOpacity(valueUpLabelRef.current, ramp(time, ...STRAND_TIMELINE.valueUpLabel) * fade)
            setOpacity(linesRef.current, ramp(time, ...STRAND_TIMELINE.lines) * fade)
            setOpacity(endRef.current, ramp(time, ...STRAND_TIMELINE.end) * fade)
            STRANDS.forEach((strand, index) =>
                pathRefs.current[index]?.setAttribute('d', strandPath(strand.isValueUp, strand.k, spread, sway, now)),
            )
            frameId = window.requestAnimationFrame(frame)
        }
        frameId = window.requestAnimationFrame(frame)
        return () => window.cancelAnimationFrame(frameId)
    }, [phase, isPaused])

    // 재생이 끝나면(화면을 벗어남 · 동작 줄이기) 넣었던 값을 지우고 최종 모양으로 되돌린다.
    useEffect(() => {
        if (phase === 'play') return
        elapsedRef.current = 0
        ;[growthLabelRef.current, valueUpLabelRef.current, linesRef.current, endRef.current].forEach((element) =>
            element?.style.removeProperty('opacity'),
        )
        STRANDS.forEach((strand, index) => pathRefs.current[index]?.setAttribute('d', strand.restPath))
    }, [phase])

    return (
        <div
            ref={ref}
            aria-hidden="true"
            data-phase={phase}
            className={introTeStrandsFigureClassName}
            {...pauseHandlers}
        >
            <svg viewBox={STRAND.viewBox} className={introTeStrandsClassName}>
                <text
                    ref={growthLabelRef}
                    x={STRAND.growthX}
                    y={STRAND.labelY}
                    textAnchor="middle"
                    fontSize={STRAND.labelSize}
                    fontWeight={BOLD_WEIGHT}
                    className={cn(introTeStrandLabelClassName, introTeStrandHiddenClassName)}
                >
                    {INTRO_TE_INVESTMENT.figure.growthLabel}
                </text>
                <text
                    ref={valueUpLabelRef}
                    x={STRAND.valueUpX}
                    y={STRAND.labelY}
                    textAnchor="middle"
                    fontSize={STRAND.labelSize}
                    fontWeight={BOLD_WEIGHT}
                    className={cn(introTeStrandLabelClassName, introTeStrandHiddenClassName)}
                >
                    {INTRO_TE_INVESTMENT.figure.valueUpLabel}
                </text>
                <g ref={linesRef} className={introTeStrandHiddenClassName}>
                    {STRANDS.map((strand, index) => (
                        <path
                            key={strand.key}
                            ref={(element) => {
                                pathRefs.current[index] = element
                            }}
                            d={strand.restPath}
                            strokeWidth={strand.width}
                            strokeOpacity={strand.opacity}
                            strokeLinecap="round"
                            className={strand.isValueUp ? introTeStrandValueUpClassName : introTeStrandGrowthClassName}
                        />
                    ))}
                </g>
                <circle
                    ref={endRef}
                    cx={STRAND.endX}
                    cy={STRAND.bottom}
                    r={STRAND.endRadius}
                    className={cn(introTeStrandEndClassName, introTeStrandHiddenClassName)}
                />
                <text
                    x={STRAND.endX}
                    y={STRAND.titleY}
                    textAnchor="middle"
                    fontSize={STRAND.titleSize}
                    fontWeight={BOLD_WEIGHT}
                    className={introTeStrandTitleClassName}
                >
                    {INTRO_TE_INVESTMENT.figure.title}
                </text>
                <text
                    x={STRAND.endX}
                    y={STRAND.subY}
                    textAnchor="middle"
                    fontSize={STRAND.subSize}
                    className={introTeStrandSubClassName}
                >
                    <tspan fontWeight={SEMIBOLD_WEIGHT} className={introTeStrandSubStrongClassName}>
                        {INTRO_TE_INVESTMENT.figure.subStrong}
                    </tspan>{' '}
                    {INTRO_TE_INVESTMENT.figure.sub}
                </text>
            </svg>
        </div>
    )
}

const INVESTMENT_ICON: Record<IntroTeInvestmentIcon, LucideIcon> = {pencil: Pencil, sparkles: Sparkles, award: Award}

const InvestmentFeatureIcon = ({icon}: {icon: IntroTeInvestmentIcon}) => {
    const Icon = INVESTMENT_ICON[icon]
    return <Icon aria-hidden="true" />
}

export {
    ChecklistFigure,
    CompareFigure,
    CountUp,
    DistributionFigure,
    InvestmentFeatureIcon,
    InvestmentRows,
    PartsFigure,
    ScoreCardFigure,
    StrandsFigure,
    useFigurePhase,
}
export type {FigurePhase}
