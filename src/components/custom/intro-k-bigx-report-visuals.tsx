'use client'

import {type CSSProperties, type ReactNode, type RefObject, useEffect, useId, useRef, useState} from 'react'
import DecoText, {DECO_TEXT_CLASS_NAME} from '@/components/custom/deco-text'
import {ScrollReveal} from '@/components/custom/scroll-reveal'
import {
    Building2,
    Check,
    Download,
    FileText,
    Lightbulb,
    Pause,
    Play,
    Search,
    ShieldCheck,
    TrendingUp,
} from 'lucide-react'
import {clampUnit, useMotionAllowed} from '@/hooks/use-scroll-scene'
import {
    INTRO_BX_FAN_CHIP_POSITION_CLASS,
    INTRO_BX_FAN_SURFACE_CLASS,
    introBxBarBadgeClassName,
    introBxBarClassName,
    introBxBarGoClassName,
    introBxBarSpinClassName,
    introBxBarTextClassName,
    introBxCaretClassName,
    introBxCheckClassName,
    introBxChipClassName,
    introBxChipIconClassName,
    introBxDocCaptionClassName,
    introBxDocClassName,
    introBxDocCorpClassName,
    introBxDocGaugeClassName,
    introBxDocGaugeSvgClassName,
    introBxDocLabelClassName,
    introBxDocScoreClassName,
    introBxEaseClassName,
    introBxFanBarClassName,
    introBxFanBarPairClassName,
    introBxFanBarSubClassName,
    introBxFanBarsClassName,
    introBxFanBlurClassName,
    introBxFanBoxClassName,
    introBxFanCardClassName,
    introBxFanChipSlotClassName,
    introBxFanCorpClassName,
    introBxFanDeckClassName,
    introBxFanGaugeClassName,
    introBxFanGradeClassName,
    introBxFanIndexClassName,
    introBxFanIndexLabelClassName,
    introBxFanIndexUnitClassName,
    introBxFanIndexValueClassName,
    introBxFanInnerClassName,
    introBxFanLabelClassName,
    introBxFanLabelInkClassName,
    introBxFanLabelLightClassName,
    introBxFanLineClassName,
    introBxFanLinesClassName,
    introBxFanPillClassName,
    introBxFanTileClassName,
    introBxFanTilesClassName,
    introBxFanTitleClassName,
    introBxFanTrendClassName,
    introBxInfoArtClassName,
    introBxLineEaseClassName,
    introBxMakeMessageClassName,
    introBxMakePaneClassName,
    introBxRingClassName,
    introBxRingDoneClassName,
    introBxRingPercentClassName,
    introBxRingSvgClassName,
    introBxRingSvgDoneClassName,
    introBxSearchBarClassName,
    introBxSearchBodyClassName,
    introBxSearchButtonClassName,
    introBxSearchCardClassName,
    introBxSearchIconClassName,
    introBxSearchQueryClassName,
    introBxSearchRowClassName,
    introBxSearchRowTextClassName,
    introBxSearchTileClassName,
    introBxStageBoxClassName,
    introBxStageClassName,
    introBxStepArtClassName,
    introBxSummaryClassName,
    introBxSummaryIconClassName,
    introBxSummaryTextClassName,
    introBxSummaryTitleClassName,
} from '@/components/theme/intro-k-bigx-report.variants'
import {
    introInfoItemClassName,
    introInfoListClassName,
    introInfoTextClassName,
    introPauseClassName,
    introSubheadingTextClassName,
} from '@/components/theme/intro-layout.variants'
import {INTRO_BX_FAN, INTRO_BX_FLOW, INTRO_BX_INFO, type IntroBxArt} from '@/content/service/intro-k-bigx-report'
import {cn} from '@/lib/utils'

// 서비스 소개 > K-BIGx 보고서의 움직이는 그림 — 서버 화면(custom/intro-k-bigx-report)이 끼워 쓴다.
//   · IntroBxFanFigure — 01 보고서 카드 5장: 화면에 들어올 때마다 겹침 → 부채꼴로 펼침(막대 · 선 그림) → 수치 칩 등장.
//   · IntroBxInfoList — 02 그림 카드 4장(단순화한 보고서 판): 화면에 들어올 때마다 목록 · 원 · 막대가 한 번 채워진다.
//   · IntroBxSearchFigure · IntroBxPdfFigure — 03 카드 2장: 보이는 동안 반복 재생(올려 두거나 포커스하면 멈춤 · 정지 버튼).
// 동작 줄이기면 모두 움직이지 않고 마지막 장면을 보여 준다[6.3.1]. 그림은 role="img" + aria-label 한 문장으로 읽히고
// 속 그림은 aria-hidden 이다[5.1.1]. 스타일은 theme/intro-k-bigx-report.variants, @keyframes · 02 보고서 판은 styles/intro-k-bigx-report.css.

type CSSVariableStyle = CSSProperties & Record<`--${string}`, string>

// 처음은 빠르고 끝은 느린 3차 곡선(ease-out cubic).
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3
// useId 값(콜론 등)을 SVG url(#…) 에 쓸 수 있는 글자로 바꾼다.
const toSvgId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

// ── 공통: 무대 크기 맞춤 · 화면 안 감지 ──
// 칸 폭 ÷ 무대 폭 × fit 을 --intro-bx-scale 로 넣는다(크기 변경 때마다). fit < 1 이면 무대를 칸보다 작게 둔다.
// stageHeight 를 주면 칸 안에 무대가 다 들어가도록(가로 · 세로 중 작은 쪽) 줄인다 — 칸이 무대보다 넓어지면 무대는 가운데, 좌우는 판 색.
const useStageScale = (stageWidth: number, fit = 1, stageHeight?: number) => {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const box = ref.current
        if (!box) return undefined
        const update = () => {
            const byWidth = box.clientWidth / stageWidth
            const scale = stageHeight ? Math.min(byWidth, box.clientHeight / stageHeight) : byWidth
            box.style.setProperty('--intro-bx-scale', String(scale * fit))
        }
        update()
        const observer = new ResizeObserver(update)
        observer.observe(box)
        return () => observer.disconnect()
    }, [stageWidth, fit, stageHeight])
    return ref
}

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

// ── 01 보고서 카드 5장 부채꼴 ──
// 무대 1024 × 678. 화면에 30% 이상 보이면 재생: 0ms 겹침(카드 모두 4도) → 450ms 펼침(카드마다 60ms 늦게) → 1300ms 칩 등장.
// 화면을 벗어나면 겹친 모습으로 되돌려 두었다가 다시 들어올 때 처음부터 재생한다.
const FAN_STAGE_WIDTH = 1024
const FAN_VIEW_THRESHOLD = 0.3
const FAN_SPREAD_AT_MS = 450
const FAN_CHIPS_AT_MS = 1300
const FAN_CARD_DELAY_MS = 60
// 카드별 펼친 각도(앞 → 뒤).
const FAN_ROTATE_DEG = [-58, -40, -14, 8, 22] as const
// 기업 정보 카드 글줄 길이(200 · 150 · 180 · 120 · 160).
const FAN_LINE_WIDTH_CLASS = ['w-50', 'w-37.5', 'w-45', 'w-30', 'w-40'] as const
// 기술분야 비교 막대 높이 [우리 기업, 비교 기업] 3쌍 · 쌍마다 80ms 늦게 자란다.
const FAN_BAR_HEIGHT_CLASS = [
    ['h-26', 'h-19.5'],
    ['h-21', 'h-18'],
    ['h-23', 'h-19.5'],
] as const
const FAN_BAR_DELAY_MS = 80
// 기술혁신정보 칸 6개 중 강조 칸.
const FAN_TILE_COUNT = 6
const FAN_TILE_ON_INDEX = 1
// 신용등급 게이지는 62% 까지 채운다(남은 비율 0.38) · 추세선은 끝까지.
const FAN_GAUGE_REST = 0.38
const FAN_ARC_PATH = 'M8 75 A67 67 0 0 1 142 75'
const FAN_TREND_PATH = 'M0 70 L33.14 58 L66.29 64 L99.43 44 L132.57 50 L165.71 30 L198.86 36 L232 14'
// 수치 칩 — 140ms 간격으로 나타나고, 0.9초 간격으로 한 번 둥실.
const FAN_CHIP_DELAY_MS = 140
const FAN_CHIP_FLOAT_DELAY_S = 0.9
const FAN_CHIP_ICONS = [Building2, Lightbulb, ShieldCheck, TrendingUp] as const

type FanPhase = 'armed' | 'spread' | 'done'

const fanCardStyle = (index: number): CSSVariableStyle => ({
    '--intro-bx-fan-rotate': `${FAN_ROTATE_DEG[index] ?? 0}deg`,
    transitionDelay: `${index * FAN_CARD_DELAY_MS}ms`,
})

const IntroBxFanFigure = ({ariaLabel}: {ariaLabel: string}) => {
    const isMotionAllowed = useMotionAllowed()
    const boxRef = useStageScale(FAN_STAGE_WIDTH)
    const isInView = useInView(boxRef, FAN_VIEW_THRESHOLD)
    const [phase, setPhase] = useState<FanPhase>('done')
    const gaugeId = `${toSvgId(useId())}-credit`

    useEffect(() => {
        if (!isMotionAllowed) return undefined
        const timers = [window.setTimeout(() => setPhase('armed'), 0)]
        if (isInView) {
            timers.push(window.setTimeout(() => setPhase('spread'), FAN_SPREAD_AT_MS))
            timers.push(window.setTimeout(() => setPhase('done'), FAN_CHIPS_AT_MS))
        }
        return () => timers.forEach((timer) => window.clearTimeout(timer))
    }, [isInView, isMotionAllowed])

    const shownPhase: FanPhase = isMotionAllowed ? phase : 'done'
    const isArmed = shownPhase === 'armed'
    const isChipShown = shownPhase === 'done'
    // 겹친 모습으로 바꿀 때는 전환 없이 즉시, 그 뒤로는 전환을 켠다.
    const motionClassName = isArmed ? 'transition-none' : introBxEaseClassName
    const lineClassName = cn('transition-all', isArmed ? 'transition-none' : introBxLineEaseClassName)
    const {labels} = INTRO_BX_FAN

    const fanCard = (index: number, children: ReactNode) => (
        <div
            style={fanCardStyle(index)}
            className={cn(
                introBxFanCardClassName,
                INTRO_BX_FAN_SURFACE_CLASS[index],
                'transition',
                motionClassName,
                isArmed ? 'rotate-4' : 'rotate-intro-bx-fan',
            )}
        >
            {children}
        </div>
    )

    return (
        <div
            ref={boxRef}
            role="img"
            aria-label={ariaLabel}
            className={cn(introBxStageBoxClassName, introBxFanBoxClassName)}
        >
            <div aria-hidden="true" className={cn(introBxStageClassName, 'h-169.5 w-256')}>
                <div className={introBxFanDeckClassName}>
                    {fanCard(
                        0,
                        <div className={introBxFanInnerClassName}>
                            <div className={introBxFanLabelClassName}>{labels.company}</div>
                            <div className={introBxFanLinesClassName}>
                                {FAN_LINE_WIDTH_CLASS.map((widthClassName) => (
                                    <i key={widthClassName} className={cn(introBxFanLineClassName, widthClassName)} />
                                ))}
                            </div>
                        </div>,
                    )}
                    {fanCard(
                        1,
                        <div className={introBxFanInnerClassName}>
                            <div className={introBxFanLabelClassName}>{labels.compare}</div>
                            <div className={introBxFanBarsClassName}>
                                {FAN_BAR_HEIGHT_CLASS.map(([mainHeight, subHeight], pairIndex) => {
                                    const barClassName = cn('transition', motionClassName, isArmed && 'scale-y-15')
                                    const delay = {transitionDelay: `${pairIndex * FAN_BAR_DELAY_MS}ms`}
                                    return (
                                        <span key={pairIndex} className={introBxFanBarPairClassName}>
                                            <i
                                                style={delay}
                                                className={cn(introBxFanBarClassName, mainHeight, barClassName)}
                                            />
                                            <i
                                                style={delay}
                                                className={cn(introBxFanBarSubClassName, subHeight, barClassName)}
                                            />
                                        </span>
                                    )
                                })}
                            </div>
                        </div>,
                    )}
                    {fanCard(
                        2,
                        <div className={introBxFanInnerClassName}>
                            <div className={introBxFanLabelInkClassName}>{labels.innovation}</div>
                            <div className={introBxFanTilesClassName}>
                                {Array.from({length: FAN_TILE_COUNT}, (_, tileIndex) => (
                                    <i
                                        key={tileIndex}
                                        data-on={tileIndex === FAN_TILE_ON_INDEX || undefined}
                                        className={introBxFanTileClassName}
                                    />
                                ))}
                            </div>
                        </div>,
                    )}
                    {fanCard(
                        3,
                        <div className={introBxFanInnerClassName}>
                            <div className={introBxFanLabelLightClassName}>{labels.credit}</div>
                            <div className={introBxFanGradeClassName}>{INTRO_BX_FAN.grade}</div>
                            <svg viewBox="0 0 150 83" fill="none" className={introBxFanGaugeClassName}>
                                <defs>
                                    <linearGradient id={gaugeId} x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0" stopColor="var(--color-intro-bx-fan-gauge-from)" />
                                        <stop offset="1" stopColor="var(--color-intro-bx-fan-gauge-to)" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d={FAN_ARC_PATH}
                                    strokeWidth="16"
                                    strokeLinecap="round"
                                    className="stroke-white/15"
                                />
                                <path
                                    d={FAN_ARC_PATH}
                                    pathLength={1}
                                    stroke={`url(#${gaugeId})`}
                                    strokeWidth="16"
                                    strokeLinecap="round"
                                    strokeDasharray="1"
                                    style={{strokeDashoffset: isArmed ? 1 : FAN_GAUGE_REST}}
                                    className={lineClassName}
                                />
                            </svg>
                        </div>,
                    )}
                    {fanCard(
                        4,
                        <>
                            <div className={introBxFanInnerClassName}>
                                <span className={introBxFanPillClassName}>{INTRO_BX_FAN.pill}</span>
                                <div className={introBxFanTitleClassName}>
                                    {INTRO_BX_FAN.reportTitleLines[0]}
                                    <br />
                                    {INTRO_BX_FAN.reportTitleLines[1]}
                                </div>
                                <div className={introBxFanCorpClassName}>{INTRO_BX_FAN.corp}</div>
                            </div>
                            <svg viewBox="0 0 232 90" fill="none" className={introBxFanTrendClassName}>
                                <path
                                    d={FAN_TREND_PATH}
                                    pathLength={1}
                                    strokeWidth="4"
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeDasharray="1"
                                    style={{strokeDashoffset: isArmed ? 1 : 0}}
                                    className={cn('stroke-white/80', lineClassName)}
                                />
                            </svg>
                            <div className={introBxFanIndexClassName}>
                                <div className={introBxFanIndexLabelClassName}>{INTRO_BX_FAN.indexLabel}</div>
                                <b className={introBxFanIndexValueClassName}>
                                    {INTRO_BX_FAN.indexValue}
                                    <span className={introBxFanIndexUnitClassName}>{INTRO_BX_FAN.indexUnit}</span>
                                </b>
                            </div>
                        </>,
                    )}
                </div>
                <div className={introBxFanBlurClassName} />
                {INTRO_BX_FAN.chips.map((chip, index) => {
                    const Icon = FAN_CHIP_ICONS[index] ?? Building2
                    const floatStyle: CSSVariableStyle = {
                        '--intro-bx-float-delay': `${index * FAN_CHIP_FLOAT_DELAY_S}s`,
                    }
                    return (
                        <div
                            key={chip}
                            style={{transitionDelay: `${index * FAN_CHIP_DELAY_MS}ms`}}
                            className={cn(
                                introBxFanChipSlotClassName,
                                INTRO_BX_FAN_CHIP_POSITION_CLASS[index],
                                'transition',
                                motionClassName,
                                !isChipShown && 'translate-y-2.5 opacity-0',
                            )}
                        >
                            <div
                                style={floatStyle}
                                className={cn(introBxChipClassName, isChipShown && isMotionAllowed && 'intro-bx-float')}
                            >
                                <span className={introBxChipIconClassName}>
                                    <Icon />
                                </span>
                                {chip}
                            </div>
                        </div>
                    )
                })}
                <div className={introBxSummaryClassName}>
                    <span className={introBxSummaryIconClassName}>
                        <FileText />
                    </span>
                    <span>
                        <strong className={introBxSummaryTitleClassName}>{INTRO_BX_FAN.summaryTitle}</strong>
                        <span className={introBxSummaryTextClassName}>{INTRO_BX_FAN.summaryText}</span>
                    </span>
                </div>
            </div>
        </div>
    )
}

// ── 02 그림 카드 4장 — 단순화한 보고서 판 ──
// 판이 35% 이상 보이면 data-in 을 넣어 채우고(CSS 전환), 완전히 벗어나면 빼서 다시 들어올 때 반복한다.
const INFO_VIEW_THRESHOLD = 0.35
// 원 그래프 — 둘레 100 인 원(지름 42 무대 안 r 15.9).
const DONUT = {size: 42, center: 21, radius: 15.9} as const

type ArtStyle = CSSProperties & Partial<Record<'--i' | '--a' | '--o' | '--h' | '--v', string>>
const indexStyle = (index: number): ArtStyle => ({'--i': String(index)})
const barStyle = (index: number, value: number): ArtStyle => ({'--i': String(index), '--v': String(value)})

const Donut = ({shares}: {shares: readonly number[]}) => {
    const offsets = shares.map((_, index) => shares.slice(0, index).reduce((sum, share) => sum + share, 0))
    return (
        <svg viewBox={`0 0 ${DONUT.size} ${DONUT.size}`} className="intro-bx-donut">
            <circle cx={DONUT.center} cy={DONUT.center} r={DONUT.radius} className="intro-bx-donut-track" />
            {shares.map((share, index) => {
                const style: ArtStyle = {'--a': String(share), '--o': String(offsets[index] ?? 0)}
                return (
                    <circle
                        key={`${share}-${offsets[index]}`}
                        cx={DONUT.center}
                        cy={DONUT.center}
                        r={DONUT.radius}
                        style={style}
                        className="intro-bx-donut-seg"
                    />
                )
            })}
        </svg>
    )
}

const ComposeArt = () => {
    const {compose} = INTRO_BX_INFO
    return (
        <>
            <div className="intro-bx-head">{compose.title}</div>
            <ul className="intro-bx-compose">
                {compose.items.map((item, index) => (
                    <li key={item} style={indexStyle(index)} className="intro-bx-compose-row">
                        <b data-text={item} className={DECO_TEXT_CLASS_NAME} />
                        <span style={indexStyle(index)} className="intro-bx-compose-check">
                            <Check strokeWidth={3} />
                        </span>
                    </li>
                ))}
            </ul>
        </>
    )
}

const PeerArt = () => {
    const {peer} = INTRO_BX_INFO
    return (
        <>
            <div className="intro-bx-head">{peer.title}</div>
            <div className="intro-bx-peer-donuts">
                {peer.donuts.map((donut) => (
                    <div key={donut.label} className="intro-bx-peer-donut">
                        <Donut shares={donut.shares} />
                        <div data-text={donut.label} className={DECO_TEXT_CLASS_NAME} />
                    </div>
                ))}
            </div>
            <div className="intro-bx-peer-bars">
                {peer.bars.map((height, index) => {
                    const isMe = index === peer.meIndex
                    const style: ArtStyle = {...indexStyle(index), '--h': String(height)}
                    return (
                        <span key={`${height}-${index}`} style={style} data-me={isMe || undefined}>
                            <i />
                            {isMe ? <em data-text={peer.meLabel} className={DECO_TEXT_CLASS_NAME} /> : null}
                        </span>
                    )
                })}
            </div>
        </>
    )
}

const PatentArt = () => {
    const {patent} = INTRO_BX_INFO
    return (
        <>
            <div className="intro-bx-head">{patent.title}</div>
            <div className="intro-bx-patent">
                <div data-head="" className="intro-bx-patent-row">
                    {patent.heads.map((head) => (
                        <span key={head} data-text={head} className={DECO_TEXT_CLASS_NAME} />
                    ))}
                </div>
                {patent.rows.map((row, index) => {
                    return (
                        <div key={row.name} className="intro-bx-patent-row">
                            <span data-text={String(index + 1)} className={DECO_TEXT_CLASS_NAME} />
                            <span data-text={row.name} className={cn('intro-bx-patent-name', DECO_TEXT_CLASS_NAME)} />
                            <span className="intro-bx-patent-index">
                                <i style={barStyle(index, row.score / patent.maxScore)} />
                                <b data-text={row.score.toFixed(1)} className={DECO_TEXT_CLASS_NAME} />
                            </span>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

type GrowthBar = {value: number; label: string}

const GrowthRow = ({
    index,
    left,
    right,
    lead,
    tone,
}: {
    index: number
    left: GrowthBar
    right?: GrowthBar
    lead?: ReactNode
    tone?: 'average' | 'me'
}) => (
    <div data-tone={tone} className="intro-bx-growth-row">
        <span>
            <em>
                {lead}
                <DecoText text={left.label} />
            </em>
            <i style={barStyle(index, left.value)} />
        </span>
        <span>
            {right ? (
                <>
                    <i style={barStyle(index, right.value)} />
                    <em>
                        <DecoText text={right.label} />
                    </em>
                </>
            ) : null}
        </span>
    </div>
)

const GrowthArt = () => {
    const {growth} = INTRO_BX_INFO
    const tagIndex = growth.rows.length
    return (
        <>
            <div className="intro-bx-head">{growth.title}</div>
            <div className="intro-bx-growth">
                {growth.rows.map((row, index) => (
                    <GrowthRow
                        key={row.left.label}
                        index={index}
                        left={row.left}
                        right={row.right}
                        lead={
                            'isStar' in row ? (
                                <b data-text="★" className={cn('intro-bx-growth-star', DECO_TEXT_CLASS_NAME)} />
                            ) : null
                        }
                    />
                ))}
                <GrowthRow
                    index={tagIndex}
                    tone="average"
                    left={growth.average.left}
                    right={growth.average.right}
                    lead={
                        <b
                            data-text={`${growth.average.tag} `}
                            className={cn('intro-bx-growth-tag', DECO_TEXT_CLASS_NAME)}
                        />
                    }
                />
                <GrowthRow
                    index={tagIndex + 1}
                    tone="me"
                    left={growth.me.left}
                    lead={
                        <b
                            data-text={`${growth.me.tag} `}
                            className={cn('intro-bx-growth-tag', DECO_TEXT_CLASS_NAME)}
                        />
                    }
                />
            </div>
        </>
    )
}

const INFO_ARTS: Record<IntroBxArt, () => ReactNode> = {
    compose: ComposeArt,
    peer: PeerArt,
    patent: PatentArt,
    growth: GrowthArt,
}

const InfoArt = ({art, ariaLabel}: {art: IntroBxArt; ariaLabel: string}) => {
    const ref = useRef<HTMLDivElement>(null)
    const isMotionAllowed = useMotionAllowed()
    const [isIn, setIsIn] = useState(false)
    const Art = INFO_ARTS[art]

    useEffect(() => {
        const element = ref.current
        if (!element || !isMotionAllowed) return undefined
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return
                if (entry.intersectionRatio >= INFO_VIEW_THRESHOLD) setIsIn(true)
                else if (!entry.isIntersecting) setIsIn(false)
            },
            {threshold: [0, INFO_VIEW_THRESHOLD]},
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [isMotionAllowed])

    return (
        <div
            ref={ref}
            role="img"
            aria-label={ariaLabel}
            data-in={isIn || !isMotionAllowed ? '' : undefined}
            data-still={isMotionAllowed ? undefined : ''}
            className={introBxInfoArtClassName}
        >
            <div aria-hidden="true" className="intro-bx-sheet">
                <Art />
            </div>
        </div>
    )
}

const IntroBxInfoList = () => (
    <ol className={introInfoListClassName}>
        {INTRO_BX_INFO.cards.map((card) => {
            const [firstText, secondText] = card.texts
            return (
                <li key={card.title} className={introInfoItemClassName}>
                    <ScrollReveal>
                        <h3 className={introSubheadingTextClassName}>{card.title}</h3>
                        <p className={introInfoTextClassName}>
                            {firstText}
                            <br className="max-md:hidden" /> {secondText}
                        </p>
                    </ScrollReveal>
                    <ScrollReveal>
                        <InfoArt art={card.art} ariaLabel={card.artLabel} />
                    </ScrollReveal>
                </li>
            )
        })}
    </ol>
)

// ── 03 반복 재생 그림 틀 ──
// 화면에 35% 이상 보이는 동안 시간(ms)을 재며 반복한다. 마우스를 올리거나 정지 버튼에 포커스하면 그 장면에서 멈추고,
// 정지 버튼을 누르면 다시 누를 때까지 멈춘다[6.2.2]. 화면을 벗어나면 처음으로 되돌린다.
// 자식에게는 흐른 시간(ms)을 넘기고, null 이면(동작 줄이기 · 화면 밖) 마지막 장면을 그린다.
const LOOP_VIEW_THRESHOLD = 0.35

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

type LoopFigureProps = {
    ariaLabel: string
    stageWidth: number
    fit?: number
    loopMs: number
    children: (elapsed: number | null) => ReactNode
}

// 03 카드 무대 높이(h-256 = 1024).
const LOOP_STAGE_HEIGHT = 1024

const LoopFigure = ({ariaLabel, stageWidth, fit, loopMs, children}: LoopFigureProps) => {
    const isMotionAllowed = useMotionAllowed()
    const boxRef = useStageScale(stageWidth, fit, LOOP_STAGE_HEIGHT)
    const isInView = useInView(boxRef, LOOP_VIEW_THRESHOLD)
    const [isPaused, setIsPaused] = useState(false)
    const [isHeld, setIsHeld] = useState(false)
    const elapsed = useLoopClock(isMotionAllowed && isInView, !isPaused && !isHeld, loopMs)

    return (
        <div
            className="relative"
            onPointerEnter={() => setIsHeld(true)}
            onPointerLeave={() => setIsHeld(false)}
            onFocus={() => setIsHeld(true)}
            onBlur={() => setIsHeld(false)}
        >
            <div
                ref={boxRef}
                role="img"
                aria-label={ariaLabel}
                className={cn(introBxStageBoxClassName, introBxStepArtClassName)}
            >
                <div aria-hidden="true" className={cn(introBxStageClassName, 'h-256 w-214.25')}>
                    {children(elapsed)}
                </div>
            </div>
            {isMotionAllowed ? (
                <button
                    type="button"
                    aria-label={isPaused ? INTRO_BX_FLOW.playLabel : INTRO_BX_FLOW.pauseLabel}
                    onClick={() => setIsPaused((current) => !current)}
                    className={introPauseClassName}
                >
                    {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
                </button>
            ) : null}
        </div>
    )
}

// ── 03 카드 1: 기업 검색 → 기업 선택 → 특허 선택 → 진행률 0 ~ 100% → 보고서 완성 ──
// 9.6초 반복: 160ms 부터 90ms 마다 한 글자 입력 · 2270ms 특허 선택 · 4270ms 만들기(1.5초 동안 0 → 100%) · 5850ms 완성.
const SEARCH = {
    loopMs: 9600,
    typeStartMs: 160,
    typeStepMs: 90,
    patentAtMs: 2270,
    makeAtMs: 4270,
    makeDurationMs: 1500,
    doneAtMs: 5850,
} as const
// 목록 줄 · 체크가 떠오르는 지연(ms) — 기업 줄 700 · 체크 1100 / 특허 줄 0 · 100, 체크 500 · 760.
const SEARCH_RISE_MS = {company: 700, companyCheck: 1100, patents: [0, 100], patentChecks: [500, 760]} as const
const SEARCH_STAGE = {width: 857} as const
// 무대는 칸보다 크게(121.56%) 키워 흰 박스 없는 그림이 판을 채우게 한다(넘치는 가장자리는 잘린다).
const SEARCH_STAGE_FIT = 1.2156
const RING_RADIUS = 52
const PERCENT = 100

type SearchStep = 'search' | 'patent' | 'make' | 'done'

const QUERY_CHARS = Array.from(INTRO_BX_FLOW.search.query)

const getSearchFrame = (elapsed: number | null): {step: SearchStep; typed: number; progress: number} => {
    if (elapsed === null || elapsed >= SEARCH.doneAtMs) return {step: 'done', typed: QUERY_CHARS.length, progress: 1}
    if (elapsed >= SEARCH.makeAtMs) {
        const progress = easeOutCubic(clampUnit((elapsed - SEARCH.makeAtMs) / SEARCH.makeDurationMs))
        return {step: 'make', typed: QUERY_CHARS.length, progress}
    }
    if (elapsed >= SEARCH.patentAtMs) return {step: 'patent', typed: QUERY_CHARS.length, progress: 0}
    const typed =
        elapsed < SEARCH.typeStartMs
            ? 0
            : Math.min(QUERY_CHARS.length, Math.floor((elapsed - SEARCH.typeStartMs) / SEARCH.typeStepMs) + 1)
    return {step: 'search', typed, progress: 0}
}

const riseStyle = (delayMs: number): CSSVariableStyle => ({'--intro-bx-rise-delay': `${delayMs}ms`})

const SearchScene = ({elapsed}: {elapsed: number | null}) => {
    const {step, typed, progress} = getSearchFrame(elapsed)
    const {search} = INTRO_BX_FLOW
    const isMaking = step === 'make' || step === 'done'

    return (
        <div className={introBxSearchCardClassName}>
            <div className={introBxSearchBarClassName}>
                <Search className={introBxSearchIconClassName} />
                <span className={introBxSearchQueryClassName}>
                    {QUERY_CHARS.slice(0, typed).join('')}
                    {step === 'search' ? <i className={cn(introBxCaretClassName, 'intro-bx-caret')} /> : null}
                </span>
            </div>
            <div className={introBxSearchBodyClassName}>
                {step === 'search' ? (
                    <div
                        data-picked=""
                        style={riseStyle(SEARCH_RISE_MS.company)}
                        className={cn(introBxSearchRowClassName, 'intro-bx-rise')}
                    >
                        <span className={introBxSearchTileClassName}>
                            <Building2 />
                        </span>
                        <div className={introBxSearchRowTextClassName}>{search.query}</div>
                        <span
                            style={riseStyle(SEARCH_RISE_MS.companyCheck)}
                            className={cn(introBxCheckClassName, 'intro-bx-rise')}
                        >
                            <Check strokeWidth={3} />
                        </span>
                    </div>
                ) : null}
                {step === 'patent'
                    ? search.patents.map((patent, index) => (
                          <div
                              key={patent}
                              style={riseStyle(SEARCH_RISE_MS.patents[index] ?? 0)}
                              className={cn(introBxSearchRowClassName, 'intro-bx-rise')}
                          >
                              <div className={introBxSearchRowTextClassName}>{patent}</div>
                              <span
                                  style={riseStyle(SEARCH_RISE_MS.patentChecks[index] ?? 0)}
                                  className={cn(introBxCheckClassName, 'intro-bx-rise')}
                              >
                                  <Check strokeWidth={3} />
                              </span>
                          </div>
                      ))
                    : null}
                {isMaking ? (
                    <div className={introBxMakePaneClassName}>
                        <div className={introBxRingClassName}>
                            <svg
                                viewBox="0 0 120 120"
                                fill="none"
                                className={cn(introBxRingSvgClassName, step === 'done' && introBxRingSvgDoneClassName)}
                            >
                                <circle cx="60" cy="60" r={RING_RADIUS} strokeWidth="10" className="stroke-muted" />
                                <circle
                                    cx="60"
                                    cy="60"
                                    r={RING_RADIUS}
                                    pathLength={1}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                    strokeDasharray="1"
                                    strokeDashoffset={1 - progress}
                                    className="stroke-primary"
                                />
                            </svg>
                            {step === 'done' ? (
                                <span className={introBxRingDoneClassName}>
                                    <Check strokeWidth={2.6} />
                                </span>
                            ) : (
                                <span className={introBxRingPercentClassName}>{Math.round(progress * PERCENT)}%</span>
                            )}
                        </div>
                        <div className={introBxMakeMessageClassName}>
                            {step === 'done' ? search.doneMessage : search.makingMessage}
                        </div>
                    </div>
                ) : null}
            </div>
            <span data-busy={step === 'make' || undefined} className={introBxSearchButtonClassName}>
                {search.buttons[step]}
            </span>
        </div>
    )
}

const IntroBxSearchFigure = () => (
    <LoopFigure
        ariaLabel={INTRO_BX_FLOW.search.figureLabel}
        stageWidth={SEARCH_STAGE.width}
        fit={SEARCH_STAGE_FIT}
        loopMs={SEARCH.loopMs}
    >
        {(elapsed) => <SearchScene elapsed={elapsed} />}
    </LoopFigure>
)

// ── 03 카드 2: 진단브리핑 점수 0.0 → 73.8 + 게이지 → 내려받기 → 받기 완료 ──
// 6.9초 반복: 900ms 부터 1.5초 동안 점수 · 게이지가 차고 · 2900ms 받는 중 · 4100ms 받기 완료.
const PDF = {loopMs: 6900, countAtMs: 900, countDurationMs: 1500, downloadAtMs: 2900, doneAtMs: 4100} as const
// 게이지는 73.8% 지점까지 채운다(남은 비율 0.262).
const PDF_GAUGE_REST = 0.262
const PDF_GAUGE_PATH = 'M13 160 A147 147 0 0 1 307 160'
const SCORE_DIGITS = 1

type PdfPhase = 'idle' | 'download' | 'done'

const getPdfFrame = (elapsed: number | null): {phase: PdfPhase; progress: number} => {
    if (elapsed === null) return {phase: 'done', progress: 1}
    const progress = easeOutCubic(clampUnit((elapsed - PDF.countAtMs) / PDF.countDurationMs))
    if (elapsed >= PDF.doneAtMs) return {phase: 'done', progress}
    return {phase: elapsed >= PDF.downloadAtMs ? 'download' : 'idle', progress}
}

const PdfScene = ({elapsed, gradientId}: {elapsed: number | null; gradientId: string}) => {
    const {phase, progress} = getPdfFrame(elapsed)
    const {pdf} = INTRO_BX_FLOW

    return (
        <>
            <div className={introBxDocClassName}>
                <div className={introBxDocLabelClassName}>{pdf.label}</div>
                <div className={introBxDocCorpClassName}>{pdf.corp}</div>
                <div className={introBxDocGaugeClassName}>
                    <svg viewBox="0 0 320 173" fill="none" className={introBxDocGaugeSvgClassName}>
                        <defs>
                            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0" stopColor="var(--color-intro-bx-doc-gauge-from)" />
                                <stop offset="1" stopColor="var(--color-intro-bx-doc-gauge-to)" />
                            </linearGradient>
                        </defs>
                        <path d={PDF_GAUGE_PATH} strokeWidth="26" strokeLinecap="round" className="stroke-white/10" />
                        <path
                            d={PDF_GAUGE_PATH}
                            pathLength={1}
                            stroke={`url(#${gradientId})`}
                            strokeWidth="26"
                            strokeLinecap="round"
                            strokeDasharray="1"
                            strokeDashoffset={1 - (1 - PDF_GAUGE_REST) * progress}
                        />
                    </svg>
                    <div className={introBxDocScoreClassName}>{(pdf.score * progress).toFixed(SCORE_DIGITS)}</div>
                    <div className={introBxDocCaptionClassName}>{pdf.scoreCaption}</div>
                </div>
            </div>
            <div className={introBxBarClassName}>
                <span className={introBxBarBadgeClassName}>{pdf.badge}</span>
                <div className={introBxBarTextClassName}>{phase === 'done' ? pdf.done : pdf.download}</div>
                <span className={introBxBarGoClassName}>
                    <svg
                        viewBox="0 0 100 100"
                        fill="none"
                        data-on={phase === 'download' || undefined}
                        className={introBxBarSpinClassName}
                    >
                        <circle
                            cx="50"
                            cy="50"
                            r="46"
                            pathLength={1}
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray="1"
                            strokeDashoffset={1}
                            className={cn('stroke-primary/35', phase === 'download' && 'intro-bx-draw')}
                        />
                    </svg>
                    {phase === 'done' ? (
                        <Check strokeWidth={2.6} className="intro-bx-rise" />
                    ) : (
                        <Download strokeWidth={2.4} />
                    )}
                </span>
            </div>
        </>
    )
}

const IntroBxPdfFigure = () => {
    const gradientId = `${toSvgId(useId())}-brief`
    return (
        <LoopFigure ariaLabel={INTRO_BX_FLOW.pdf.figureLabel} stageWidth={SEARCH_STAGE.width} loopMs={PDF.loopMs}>
            {(elapsed) => <PdfScene elapsed={elapsed} gradientId={gradientId} />}
        </LoopFigure>
    )
}

export {IntroBxFanFigure, IntroBxInfoList, IntroBxPdfFigure, IntroBxSearchFigure}
