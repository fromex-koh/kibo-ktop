'use client'

import {
    type CSSProperties,
    type FocusEvent,
    type ReactNode,
    type RefObject,
    useEffect,
    useId,
    useRef,
    useState,
} from 'react'
import {
    Building2,
    ChartColumn,
    Check,
    Database,
    FileText,
    Gauge,
    Leaf,
    ListChecks,
    type LucideIcon,
    Pause,
    Play,
    Search,
    ShieldCheck,
    TrendingUp,
    Zap,
} from 'lucide-react'
import {cn} from '@/lib/utils'
import {introPauseClassName} from '@/components/theme/intro-layout.variants'
import {
    introCnArtClassName,
    introCnCheckArtClassName,
    introCnDiagArtClassName,
    introCnPanelArtClassName,
} from '@/components/theme/intro-carbon-neutrality.variants'
import {
    INTRO_CN_INTRO,
    INTRO_CN_LEADING,
    INTRO_CN_MOTION,
    INTRO_CN_TAXONOMY,
} from '@/content/service/intro-carbon-neutrality'
import {useMotionAllowed} from '@/hooks/use-scroll-scene'

// 서비스 소개 > 탄소중립의 그림 — 서버 화면(custom/intro-carbon-neutrality)이 항목 · 구획 안에 끼운다.
//   · IntroCnPillsFigure    01-1 기능 알약 5개가 차례로 떠오른다(칸에 들어올 때마다 한 번).
//   · IntroCnSplitFigure    01-2 키워드 '태양광' 입력 → 추천 활동 / 질문 1 → 8 진행(반복 7.35초).
//   · IntroCnAudienceFigure 01-3 이용 대상 카드 6장이 천천히 흐른다(28초에 한 바퀴).
//   · IntroCnDiagFigure     03 떠 있는 카드 2장 — 1.4초마다 한 박자: Scope 1 → 2 → 3 강조 + 5단계 띠가 한 단계씩(반복 9.6초).
//   · IntroCnVerdictFigure  04 아무것도 안 고름 → [예] 누름 → [예] 고름(… 적합합니다)(반복 5.5초).
// 공통 규칙
//   · 그림은 고정 크기 무대에 그리고 칸 크기에 맞춰 줄인다(useStageFit). 좌표 · 모양은 styles/intro-carbon-neutrality.css.
//   · 칸에 35% 이상 보이는 동안만 재생하고, 벗어나면 처음으로 되돌린다. 마우스를 올리거나 정지 버튼에 포커스하면
//     그 장면에서 멈추고, 정지 버튼을 누르면 다시 누를 때까지 멈춘다[6.2.2].
//   · 동작 줄이기면 움직이지 않고 마지막 장면을 보여 준다[6.3.1].
//   · 칸은 role="img" + aria-label 한 문장으로 읽히고, 무대 속 글자는 aria-hidden 이다[5.1.1].

type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>
type Hue = 'blue' | 'violet' | 'teal' | 'orange' | 'green' | 'pink'

const VIEW_THRESHOLD = 0.35

// 처음은 빠르고 끝은 느린 3차 곡선(ease-out cubic).
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
const varStyle = (name: `--${string}`, value: number): CSSVariableStyle => ({[name]: String(value)})

// ── 공통: 무대 맞춤 · 화면 안 감지 · 반복 시계 ──
// contain = 무대가 칸 안에 다 들어가게, cover = 칸을 꽉 채우게(넘치는 좌우는 잘림).
// focus = cover 에서 칸 가운데로 올 무대 x(px) — 잘리는 범위 안에서만 민다(--fx).
type StageFit = {width: number; height: number; mode: 'contain' | 'cover'; focus?: number}

const useStageFit = ({width, height, mode, focus = width / 2}: StageFit) => {
    const frameRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const frame = frameRef.current
        if (!frame) return undefined
        const fit = () => {
            const frameWidth = frame.clientWidth
            const frameHeight = frame.clientHeight
            if (!frameWidth || !frameHeight) return
            const ratios = [frameWidth / width, frameHeight / height]
            const scale = mode === 'cover' ? Math.max(...ratios) : Math.min(...ratios)
            const room = Math.max(0, (width * scale - frameWidth) / 2)
            const offset = Math.max(-room, Math.min(room, (width / 2 - focus) * scale))
            frame.style.setProperty('--k', scale.toFixed(5))
            frame.style.setProperty('--fx', `${offset.toFixed(1)}px`)
        }
        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(frame)
        return () => observer.disconnect()
    }, [width, height, mode, focus])

    return frameRef
}

const useInView = (ref: RefObject<HTMLElement | null>) => {
    const [isInView, setIsInView] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return undefined
        const observer = new IntersectionObserver(([entry]) => setIsInView(Boolean(entry?.isIntersecting)), {
            threshold: VIEW_THRESHOLD,
        })
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref])

    return isInView
}

// 재생 중(isActive)이면 흐른 시간(ms, loopMs 마다 0 으로)을, 아니면 null(= 마지막 장면)을 준다. 멈춤(!isPlaying)이면 그 시간에 선다.
const useLoopClock = (isActive: boolean, isPlaying: boolean, loopMs: number) => {
    const [elapsed, setElapsed] = useState(0)
    const elapsedRef = useRef(0)

    useEffect(() => {
        if (!isActive) {
            elapsedRef.current = 0
            return undefined
        }
        if (!isPlaying) return undefined
        let frameId = 0
        let last = performance.now()
        const tick = (now: number) => {
            elapsedRef.current = (elapsedRef.current + now - last) % loopMs
            last = now
            setElapsed(elapsedRef.current)
            frameId = window.requestAnimationFrame(tick)
        }
        frameId = window.requestAnimationFrame(tick)
        return () => window.cancelAnimationFrame(frameId)
    }, [isActive, isPlaying, loopMs])

    return isActive ? elapsed : null
}

// ── 그림 틀 — 칸(role="img") + 무대 + 정지 버튼 ──
// loopMs 가 있으면 시계를 돌려 자식에게 흐른 시간을 넘긴다. hasControl 이면 정지 · 재생 버튼을 둔다.
// 칸의 data-live = 보이는 중(CSS 연출 시작) · data-paused = 멈춤(CSS 흐름 정지).
type StageFigureProps = {
    ariaLabel: string
    fit: StageFit
    frameClassName: string
    stageClassName?: string
    loopMs?: number
    hasControl?: boolean
    children: (elapsed: number | null) => ReactNode
}

const NO_LOOP_MS = 1

const StageFigure = ({
    ariaLabel,
    fit,
    frameClassName,
    stageClassName,
    loopMs,
    hasControl = Boolean(loopMs),
    children,
}: StageFigureProps) => {
    const isMotionAllowed = useMotionAllowed()
    const frameRef = useStageFit(fit)
    const isInView = useInView(frameRef)
    const [isPaused, setIsPaused] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const isLive = isMotionAllowed && isInView
    const isPlaying = !isPaused && !isHovered && !isFocused
    const elapsed = useLoopClock(isLive && Boolean(loopMs), isPlaying, loopMs ?? NO_LOOP_MS)

    return (
        <div
            className="relative"
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={(event: FocusEvent<HTMLDivElement>) => {
                const nextTarget = event.relatedTarget
                if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) return
                setIsFocused(false)
            }}
        >
            <div
                ref={frameRef}
                role="img"
                aria-label={ariaLabel}
                data-live={isLive || undefined}
                data-paused={(isLive && !isPlaying) || undefined}
                className={cn(introCnArtClassName, frameClassName)}
            >
                <div aria-hidden="true" className={cn('intro-cn-stage', stageClassName)}>
                    {children(loopMs ? elapsed : null)}
                </div>
            </div>
            {hasControl && isMotionAllowed ? (
                <button
                    type="button"
                    aria-label={isPaused ? INTRO_CN_MOTION.playLabel : INTRO_CN_MOTION.pauseLabel}
                    onClick={() => setIsPaused((current) => !current)}
                    className={introPauseClassName}
                >
                    {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                </button>
            ) : null}
        </div>
    )
}

// 01 그림 칸 공통 무대(1024 × 682) — 칸 안에 다 들어가게.
const PANEL_FIT: StageFit = {width: 1024, height: 682, mode: 'contain'}

// ── 01-1 기능 알약 5개 — 3 + 2 줄. 아이콘 · 색은 content 의 pills 순서와 같다 ──
const PILL_MARKS: readonly {icon: LucideIcon; hue: Hue}[] = [
    {icon: ChartColumn, hue: 'blue'},
    {icon: TrendingUp, hue: 'violet'},
    {icon: Gauge, hue: 'teal'},
    {icon: Zap, hue: 'orange'},
    {icon: Leaf, hue: 'green'},
]
const PILL_FIRST_ROW = 3

const Pill = ({label, index}: {label: string; index: number}) => {
    const mark = PILL_MARKS[index]
    const Icon = mark?.icon ?? Leaf
    return (
        <span className="intro-cn-pill" data-hue={mark?.hue} style={varStyle('--i', index)}>
            <span>
                <Icon aria-hidden="true" />
            </span>
            {label}
        </span>
    )
}

const IntroCnPillsFigure = () => {
    const {leader} = INTRO_CN_INTRO
    const rows = [leader.pills.slice(0, PILL_FIRST_ROW), leader.pills.slice(PILL_FIRST_ROW)]

    return (
        <StageFigure ariaLabel={leader.ariaLabel} fit={PANEL_FIT} frameClassName={introCnPanelArtClassName}>
            {() => (
                <div className="intro-cn-pills">
                    {rows.map((row, rowIndex) => (
                        <div key={row.join()}>
                            {row.map((label, index) => (
                                <Pill key={label} label={label} index={rowIndex * PILL_FIRST_ROW + index} />
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </StageFigure>
    )
}

// ── 01-2 키워드 검색 | 자가진단 ──
// 0.5초부터 0.22초마다 한 글자 → 다 친 뒤 0.3초에 추천 결과. 질문은 0.4초부터 0.65초마다 다음 문항(8까지),
// 문항이 바뀔 때마다 [예]가 0.32초 켜진다. 8번째 뒤 2.4초 쉬고 처음부터.
const SPLIT = {
    typeStart: 500,
    perChar: 220,
    resultDelay: 300,
    questionStart: 400,
    perQuestion: 650,
    yesFlash: 320,
    rest: 2400,
}

const getSplitScene = (elapsed: number | null, query: string, total: number, still: number) => {
    if (elapsed === null) return {typed: query, isTyping: false, question: still, isYesOn: true}
    const typedCount =
        elapsed < SPLIT.typeStart
            ? 0
            : Math.min(query.length, Math.floor((elapsed - SPLIT.typeStart) / SPLIT.perChar) + 1)
    const typingEnd = SPLIT.typeStart + query.length * SPLIT.perChar + SPLIT.resultDelay
    const passed = Math.floor((elapsed - SPLIT.questionStart) / SPLIT.perQuestion)
    const question = elapsed < SPLIT.questionStart ? 1 : Math.min(total, passed + 1)
    const questionAt = question === 1 ? 0 : SPLIT.questionStart + (question - 1) * SPLIT.perQuestion
    return {
        typed: query.slice(0, typedCount),
        isTyping: elapsed < typingEnd,
        question,
        isYesOn: elapsed - questionAt < SPLIT.yesFlash,
    }
}

const IntroCnSplitFigure = () => {
    const {taxonomy} = INTRO_CN_INTRO
    const {keyword, selfCheck} = taxonomy
    const loopMs = SPLIT.questionStart + (selfCheck.total - 1) * SPLIT.perQuestion + SPLIT.rest

    return (
        <StageFigure
            ariaLabel={taxonomy.ariaLabel}
            fit={PANEL_FIT}
            frameClassName={introCnPanelArtClassName}
            loopMs={loopMs}
        >
            {(elapsed) => {
                const scene = getSplitScene(elapsed, keyword.query, selfCheck.total, selfCheck.current)
                return (
                    <>
                        <div
                            className="intro-cn-half intro-cn-half-start"
                            data-typing={scene.isTyping || undefined}
                            data-waiting={scene.isTyping || undefined}
                        >
                            <span className="intro-cn-half-icon" data-hue="blue">
                                <Search />
                            </span>
                            <div className="intro-cn-half-title">{keyword.title}</div>
                            <div className="intro-cn-half-text">{keyword.description}</div>
                            <div className="intro-cn-keyword">
                                <Search />
                                <span>{scene.typed}</span>
                                <i className="intro-cn-caret" />
                            </div>
                            <div className="intro-cn-keyword-result">
                                <span className="intro-cn-chip">{keyword.result}</span>
                                <span>{keyword.resultCaption}</span>
                            </div>
                        </div>
                        <span className="intro-cn-half-line" />
                        <div className="intro-cn-half intro-cn-half-end">
                            <span className="intro-cn-half-icon" data-hue="violet">
                                <ListChecks />
                            </span>
                            <div className="intro-cn-half-title">{selfCheck.title}</div>
                            <div className="intro-cn-half-text">{selfCheck.description}</div>
                            <div className="intro-cn-question">
                                <span>{selfCheck.progressLabel}</span>
                                <b>
                                    <em>{scene.question}</em> / {selfCheck.total}
                                </b>
                            </div>
                            <span
                                className="intro-cn-question-bar"
                                style={varStyle('--q', scene.question / selfCheck.total)}
                            >
                                <span />
                            </span>
                            <div className="intro-cn-answers">
                                <span data-on={scene.isYesOn || undefined}>{selfCheck.yes}</span>
                                <span>{selfCheck.no}</span>
                            </div>
                        </div>
                    </>
                )
            }}
        </StageFigure>
    )
}

// ── 01-3 이용 대상 카드 6장 — 같은 6장을 한 벌 더 이어 붙여 끊김 없이 흐른다. 아이콘 · 색은 content 의 items 순서와 같다 ──
const AUDIENCE_MARKS: readonly {icon: LucideIcon; hue: Hue}[] = [
    {icon: Leaf, hue: 'green'},
    {icon: Building2, hue: 'blue'},
    {icon: ShieldCheck, hue: 'teal'},
    {icon: Database, hue: 'orange'},
    {icon: FileText, hue: 'violet'},
    {icon: ListChecks, hue: 'pink'},
]
const MARQUEE_SETS = ['first', 'second'] as const

const IntroCnAudienceFigure = () => {
    const {audience} = INTRO_CN_INTRO

    return (
        <StageFigure
            ariaLabel={audience.ariaLabel}
            fit={PANEL_FIT}
            frameClassName={introCnPanelArtClassName}
            hasControl
        >
            {() => (
                <div className="intro-cn-marquee-mask">
                    <div className="intro-cn-marquee">
                        {MARQUEE_SETS.map((set) =>
                            audience.items.map((item, index) => {
                                const mark = AUDIENCE_MARKS[index]
                                const Icon = mark?.icon ?? Leaf
                                return (
                                    <div key={`${set}-${item}`} className="intro-cn-audience">
                                        <div>{item}</div>
                                        <span data-hue={mark?.hue}>
                                            <Icon />
                                        </span>
                                    </div>
                                )
                            }),
                        )}
                    </div>
                </div>
            )}
        </StageFigure>
    )
}

// ── 03 진단 카드 2장(무대 2400 × 930, 칸을 꽉 채움) ──
// 박자(ms) — 5박자는 1.4초, 마지막(모두 완료)은 2.6초. 박자마다 Scope 조각 하나를 강조하고(1 → 2 → 3 반복) 5단계 띠를 한 칸 민다.
const DIAG_HOLDS = [1400, 1400, 1400, 1400, 1400, 2600] as const
const DIAG_LOOP_MS = DIAG_HOLDS.reduce((sum, hold) => sum + hold, 0)
const DIAG_STILL_BEAT = DIAG_HOLDS.length - 1
const SHARE_COUNT_MS = 700
// 띠에서 다음 단계를 흐리는 단계 수 상한(멀수록 더 흐림).
const STEP_BLUR_MAX = 2
// 완료 단계 체크 표시 선 굵기(큰 원 안에서 또렷하게).
const STEP_CHECK_STROKE = 3

// 반원 — 지름 316(가운데 200, 185) · 굵기 54 · 끝 둥글게. 조각 = [선 길이, 시작 위치(음수 = 앞으로 민 거리)].
// 반원 길이 496.4 에서 둥근 끝(굵기 절반 27)만큼 안쪽으로 줄인 값이며 Scope 비중(28 · 18 · 54%)을 따른다.
const DONUT_PATH = 'M42 185 A158 158 0 0 1 358 185'
const DONUT_STROKE = 54
const DONUT_SWEEP_STROKE = 78
const DONUT_GAP = 992.74
const DONUT_SEGMENTS = [
    {dash: 77.98, offset: -27},
    {dash: 21.35, offset: -172.98},
    {dash: 207.04, offset: -262.33},
] as const

const getBeat = (elapsed: number | null) => {
    if (elapsed === null) return {beat: DIAG_STILL_BEAT, local: SHARE_COUNT_MS}
    const found = DIAG_HOLDS.reduce(
        (acc, hold, index) => {
            if (acc.isFound) return acc
            if (acc.start + hold > elapsed) return {beat: index, start: acc.start, isFound: true}
            return {beat: index, start: acc.start + hold, isFound: false}
        },
        {beat: 0, start: 0, isFound: false},
    )
    return {beat: found.beat, local: elapsed - found.start}
}

const IntroCnDiagFigure = () => {
    const {scope, steps} = INTRO_CN_LEADING
    const maskId = `cn-scope-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
    const lastStep = steps.items.length - 1
    const shares = scope.items.map((item) => item.share)

    return (
        <StageFigure
            ariaLabel={INTRO_CN_LEADING.ariaLabel}
            fit={{width: 2400, height: 930, mode: 'cover'}}
            frameClassName={introCnDiagArtClassName}
            stageClassName="intro-cn-stage-diag"
            loopMs={DIAG_LOOP_MS}
        >
            {(elapsed) => {
                const {beat, local} = getBeat(elapsed)
                const on = beat % scope.items.length
                const stepIndex = Math.min(beat, lastStep)
                const from = beat === 0 ? 0 : (shares[(beat - 1) % shares.length] ?? 0)
                const to = shares[on] ?? 0
                const value = Math.round(from + (to - from) * easeOutCubic(Math.min(1, local / SHARE_COUNT_MS)))
                const [scopeLead, scopeTail] = scope.titleLines
                const [stepsLead, stepsTail] = steps.titleLines

                return (
                    <>
                        <div className="intro-cn-lift intro-cn-lift-scope intro-noise">
                            <div className="intro-cn-lift-title">
                                {scopeLead}
                                <br />
                                <strong>{scope.highlight}</strong>
                                {scopeTail?.replace(scope.highlight, '')}
                            </div>
                            <div className="intro-cn-donut">
                                <svg viewBox="0 0 400 185" fill="none">
                                    <defs>
                                        <mask
                                            id={maskId}
                                            maskUnits="userSpaceOnUse"
                                            x="0"
                                            y="-20"
                                            width="400"
                                            height="225"
                                        >
                                            <path
                                                className="intro-cn-sweep"
                                                d={DONUT_PATH}
                                                stroke="white"
                                                strokeWidth={DONUT_SWEEP_STROKE}
                                                pathLength={1}
                                                strokeDasharray={1}
                                            />
                                        </mask>
                                    </defs>
                                    <g mask={`url(#${maskId})`}>
                                        {DONUT_SEGMENTS.map((segment, index) => (
                                            <path
                                                key={segment.offset}
                                                className="intro-cn-seg"
                                                data-seg={index}
                                                data-on={index === on || undefined}
                                                d={DONUT_PATH}
                                                strokeWidth={DONUT_STROKE}
                                                strokeLinecap="round"
                                                strokeDasharray={`${segment.dash} ${DONUT_GAP}`}
                                                strokeDashoffset={segment.offset}
                                            />
                                        ))}
                                    </g>
                                </svg>
                                <div className="intro-cn-donut-center">
                                    {scope.items[on]?.label}
                                    <b>{value}%</b>
                                </div>
                            </div>
                            <ul className="intro-cn-legend">
                                {scope.items.map((item, index) => (
                                    <li key={item.label} data-seg={index} data-on={index === on || undefined}>
                                        <i />
                                        <span>{item.label}</span>
                                        <b>{item.share}%</b>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="intro-cn-lift intro-cn-lift-steps intro-noise">
                            <div className="intro-cn-lift-title">
                                {stepsLead}
                                <br />
                                <strong>{steps.highlight}</strong>
                                {stepsTail?.replace(steps.highlight, '')}
                            </div>
                            <div className="intro-cn-steps">
                                <div
                                    className="intro-cn-steps-strip"
                                    style={{...varStyle('--n', stepIndex), ...varStyle('--f', stepIndex)}}
                                >
                                    <span className="intro-cn-steps-track" />
                                    <span className="intro-cn-steps-fill" />
                                    {steps.items.map((label, index) => {
                                        const state = index < beat ? 'done' : index === beat ? 'now' : 'next'
                                        const blur = Math.min(Math.max(index - beat, 0), STEP_BLUR_MAX)
                                        return (
                                            <div
                                                key={label}
                                                className="intro-cn-step"
                                                data-state={state}
                                                style={{...varStyle('--i', index), ...varStyle('--bl', blur)}}
                                            >
                                                <span>
                                                    <Check strokeWidth={STEP_CHECK_STROKE} />
                                                    <b>{index + 1}</b>
                                                </span>
                                                <div>{label}</div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <span className="intro-cn-steps-blur" />
                        </div>
                    </>
                )
            }}
        </StageFigure>
    )
}

// ── 04 녹색경제활동 기여 여부(무대 1024 × 678, 칸을 꽉 채우고 무대 가운데 x 512 를 칸 가운데로 — 제목 + 카드 묶음이 가운데) ──
// 아무것도 안 고름 1.4초 → [예] 누름 0.9초 → [예] 고름 3.2초 → 처음부터.
const VERDICT = {press: 1400, yes: 2300, loop: 5500} as const

const IntroCnVerdictFigure = () => {
    const {result} = INTRO_CN_TAXONOMY

    return (
        <StageFigure
            ariaLabel={result.ariaLabel}
            fit={{width: 1024, height: 678, mode: 'cover', focus: 512}}
            frameClassName={introCnCheckArtClassName}
            stageClassName="intro-cn-stage-check"
            loopMs={VERDICT.loop}
        >
            {(elapsed) => {
                const state =
                    elapsed === null || elapsed >= VERDICT.yes ? 'yes' : elapsed >= VERDICT.press ? 'press' : 'ask'
                return (
                    <>
                        <span className="intro-cn-check-glow" />
                        <div className="intro-cn-verdict-title">
                            {result.firstLine}
                            <br />
                            <strong>{result.highlight}</strong>
                            {result.joiner}
                            {state === 'yes' ? result.doneEnd : result.askEnd}
                        </div>
                        <div className="intro-cn-verdict intro-noise" data-state={state}>
                            <div>{result.question}</div>
                            <div>
                                <span className="intro-cn-verdict-option" data-yes>
                                    <i />
                                    {result.yes}
                                </span>
                                <span className="intro-cn-verdict-option">
                                    <i />
                                    {result.no}
                                </span>
                            </div>
                        </div>
                    </>
                )
            }}
        </StageFigure>
    )
}

export {IntroCnAudienceFigure, IntroCnDiagFigure, IntroCnPillsFigure, IntroCnSplitFigure, IntroCnVerdictFigure}
