'use client'

import {type CSSProperties, useEffect, useRef, useState} from 'react'
import {createGalleryArt} from '@/components/custom/main-home-gallery-art'
import {isNearViewport, useDocMetrics} from '@/hooks/use-doc-metrics'
import {clampUnit, useMotionPreferred, useScrollFrame} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_GALLERY} from '@/content/main/main-home'
import {circlePathD} from '@/lib/svg-circle-path'
import {cn} from '@/lib/utils'
import {
    mainGalleryArtClassName,
    mainGalleryBlankClassName,
    mainGalleryBlankDotsClassName,
    mainGalleryBoldNameClassName,
    mainGalleryBoldSubClassName,
    mainGalleryCamClassName,
    mainGalleryCardClassName,
    mainGalleryClassName,
    mainGalleryColClassName,
    mainGalleryCopyClassName,
    mainGalleryCopyTextClassName,
    mainGalleryCopyTitleClassName,
    mainGalleryFutureClassName,
    mainGalleryFutureTextClassName,
    mainGalleryFutureTitleClassName,
    mainGalleryGridClassName,
    mainGalleryFutureLineBreakClassName,
    mainGalleryFutureLineClassName,
    mainGalleryLineBreakClassName,
    mainGalleryOverlayClassName,
    mainGalleryStatBigClassName,
    mainGalleryStatCaptionClassName,
    mainGalleryStatTagClassName,
    mainGalleryStatTextClassName,
    mainGalleryStatHeadClassName,
    mainGalleryStatTileClassName,
    mainGalleryStatUnitClassName,
    mainGalleryStickyClassName,
    mainGallerySvgClassName,
    mainGalleryTallClassName,
    mainGalleryTallWrapClassName,
    mainGalleryTileClassName,
    mainGalleryToneClassNames,
} from '@/components/theme/main-home-gallery.variants'
import {MOBILE_MEDIA_QUERY} from '@/constants/media-query'

// 메인 홈 ④ 플랫폼(카드 격자). 문구는 content, 모양은 theme.
// 스크롤 진행 p(0 ~ 1, 600vh 구획)에 맞춰
//   ① 영역 위쪽이 화면 60% 를 지나면 처음 문구 제목이 또렷해지고 세로 카드 4장이 올라온다(data-in) · 도형이 한 번 그려진다(data-drawn).
//   ② 세로 카드가 정사각형으로 줄며 계단 모양 자리로(p = 500px ~ 0.36) → 처음 문구가 사라짐(0.15 ~ +500px) →
//      타일 14장이 정해진 순서(order)로 반 크기에서 커지며 나타남(0.32 ~ 0.55).
//   ③ 격자 전체가 2.1배로 확대 · 흐려지며 사라지고(0.55 ~ 0.88) 화면이 어두워짐(0.6 ~ 0.82) → 가운데 문구(0.68 ~ 0.9) ·
//      제목 위로 파란 띠가 지나감(0.66 ~ 1).
//   ④ 도형 그리기가 끝나면 자동 재생(main-home-gallery-art)이 켜진다.
// 동작 줄이기면 고정 연출 없이 문구 → 격자(다 펼친 모습) → 어두운 바탕 마지막 문구를 위아래로 보여 준다[6.3.1].
// 격자 · 카드 그림은 꾸밈(aria-hidden) — 같은 뜻은 문구와 앞 구획들이 전한다.

const {id: SECTION_ID, copy, future, columns} = MAIN_HOME_GALLERY
type Cell = (typeof columns)[number][number]
type TallCell = Extract<Cell, {kind: 'tall'}>
type StatCell = Extract<Cell, {kind: 'stat'}>

// 스크롤 구간(진행 비율).
const STAGE = {
    squareEnd: 0.36,
    squareHold: 0.55,
    copyOut: 0.15,
    tiles: [0.32, 0.55],
    zoom: [0.55, 0.88],
    zoomFade: 0.35,
    dark: [0.6, 0.82],
    future: [0.68, 0.9],
    band: [0.66, 1],
    autoEnd: 0.62,
} as const
// 세로 카드 — 처음 높이(286 기준 460 × 0.85) · 처음 세로 어긋남(286 기준) · 기준 한 변. 문구가 사라지는 길이(px).
const TALL = {baseSide: 286, startHeight: 460 * 0.85, offsets: [225, 125, 25, -75]}
const COPY_FADE_PX = 500
// 타일 — 한 장 길이 · 사이 간격(진행 단위 내 비율). 카메라 — 최대 배율 · 흐림(px). 가운데 문구 — 처음 배율 · 흐림(px).
const TILE = {duration: 0.5, gap: 0.06}
// 모바일 타일 층 — 타일 구간보다 조금 앞에서 미리 올린다(진행 비율).
const TILE_LAYER_LEAD = 0.02
const CAM = {scale: 2.1, blur: 10}
const FUTURE = {scale: 0.82, blur: 14}
// 등장 — 영역 위쪽이 화면 60% 지점.
const ENTER_LINE = 0.6
// 모바일 맞춤 — 767 이하에서 큰 카드 4장 줄이 좌우 16 여백 안에 들어오게 격자를 줄인다(--gfit).
const FIT = {query: '(max-width: 47.9375rem)', edge: 32, cards: 4}
const TALL_STAGGER = 0.08
// 도형 그리기가 다 끝나는 시간(ms) — 가장 늦은 탄소중립 끝점(0.55 + 0.3 + 0.96 + 0.25초)보다 조금 뒤.
const SETTLE_MS = 2200
const TOTAL_TILES = columns.flat().filter((cell) => cell.kind !== 'tall').length
const TILE_TOTAL = TILE.duration + TILE.gap * (TOTAL_TILES - 1)
// 세로 카드 순번(서비스 순) — 등장 늦춤 · 도형 늦춤 · 처음 어긋남에 쓴다.
const TALL_INDEX = new Map(
    columns
        .flat()
        .filter((cell): cell is TallCell => cell.kind === 'tall')
        .map((cell, index) => [cell.name, index]),
)

const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const segment = (p: number, from: number, to: number) => clampUnit((p - from) / (to - from))
const outCubic = (t: number) => 1 - (1 - t) ** 3
// cubic-bezier(.6, 0, 0, .6) — x 에 해당하는 곡선 위 t 를 이분법으로 찾아 y 를 돌려준다.
const BEZIER_STEPS = 22
const bezier = (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    const curveX = (t: number) => 3 * (1 - t) * (1 - t) * t * 0.6 + t * t * t
    const t = Array.from({length: BEZIER_STEPS}).reduce<{lo: number; hi: number}>(
        ({lo, hi}) => {
            const mid = (lo + hi) / 2
            return curveX(mid) < x ? {lo: mid, hi} : {lo, hi: mid}
        },
        {lo: 0, hi: 1},
    )
    const mid = (t.lo + t.hi) / 2
    return 3 * (1 - mid) * mid * mid * 0.6 + mid * mid * mid
}
const easeInOutCubic = (t: number) => (t < 0.5 ? (2 * t) ** 3 / 2 : 1 - ((1 - t) * 2) ** 3 / 2)

type VarName = '--c' | '--p' | '--i' | '--wd' | '--wo'
type Vars = CSSProperties & Partial<Record<VarName, string>>
const vars = (values: Partial<Record<VarName, string>>): Vars => ({...values})

// ── 세로 카드 도형(viewBox 240 × 170) ──
const GaugeArt = () => (
    <>
        <path className="gx-seg" d="M21.13 153A99 99 0 0 1 62.91 77.12L70.95 91.04A83 83 0 0 0 37.15 153Z" />
        <path
            className="gx-seg"
            data-on=""
            d="M78.5 68.12A99 99 0 0 1 161.5 68.12L153.46 82.04A83 83 0 0 0 86.54 82.04Z"
        />
        <path className="gx-seg" d="M177.09 77.12A99 99 0 0 1 218.87 153L202.85 153A83 83 0 0 0 169.05 91.04Z" />
        <g className="gx-needle">
            <line x1="120" y1="158" x2="56" y2="158" />
            <circle cx="120" cy="158" r="7" />
        </g>
    </>
)
const PATENT_BARS = [140, 128, 116, 104, 92, 80, 68, 56, 44] as const
const PATENT_HOT = 3
const BarsArt = () => (
    <g className="gx-bars">
        {PATENT_BARS.map((height, index) => (
            <rect
                key={height}
                className="gx-bar"
                data-on={index === PATENT_HOT || undefined}
                style={vars({'--i': String(index)})}
                x={16 + index * 24}
                y={158 - height}
                width="16"
                height={height}
                rx="5"
            />
        ))}
        <circle className="gx-dot" cx="96" cy="42" r="5" />
    </g>
)
const DonutArt = ({maskId}: {maskId: string}) => (
    <>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="170">
            <path className="gx-sweep" d={circlePathD(120, 84, 61)} pathLength="100" transform="rotate(-90 120 84)" />
        </mask>
        <g mask={`url(#${maskId})`}>
            <path
                className="gx-slice"
                data-on=""
                d="M129 15.59A69 69 0 0 1 129 152.41L129 136.23A53 53 0 0 0 129 31.77Z"
            />
            <path
                className="gx-slice gx-slice-b"
                d="M111 152.41A69 69 0 0 1 54.96 107.03L70.78 103.66A53 53 0 0 0 111 136.23Z"
            />
            <path className="gx-slice" d="M51.21 89.42A69 69 0 0 1 66 41.04L77.24 52.68A53 53 0 0 0 67.04 86.06Z" />
            <path
                className="gx-slice gx-slice-b"
                d="M78.95 28.54A69 69 0 0 1 111 15.59L111 31.77A53 53 0 0 0 90.19 40.18Z"
            />
        </g>
    </>
)
const TREND_BARS = [124, 92, 66, 46, 32] as const
const TrendArt = () => (
    <g className="gx-trend">
        {TREND_BARS.map((height, index) => (
            <rect
                key={height}
                className="gx-bar"
                style={vars({'--i': String(index)})}
                x={19 + index * 42}
                y={158 - height}
                width="34"
                height={height}
                rx="5"
            />
        ))}
        <path
            className="gx-line"
            pathLength="100"
            d="M36 20C43 25.33 64 42.33 78 52C92 61.67 106 70.33 120 78C134 85.67 148 92.33 162 98C176 103.67 197 109.67 204 112"
        />
        <circle className="gx-dot" cx="204" cy="112" r="6" />
    </g>
)
const GalleryArt = ({art, index}: {art: TallCell['art']; index: number}) => (
    <svg
        viewBox="0 0 240 170"
        aria-hidden="true"
        data-art={art}
        style={vars({'--p': String(index)})}
        className={mainGallerySvgClassName}
    >
        {art === 'gauge' ? <GaugeArt /> : null}
        {art === 'bars' ? <BarsArt /> : null}
        {art === 'donut' ? <DonutArt maskId={`${SECTION_ID}-donut-mask`} /> : null}
        {art === 'trend' ? <TrendArt /> : null}
    </svg>
)

// 세로 카드(서비스) — 서비스명 · 한 줄 · 큰 도형.
const TallCard = ({cell, index}: {cell: TallCell; index: number}) => (
    <div
        data-tall=""
        className={cn(mainGalleryCardClassName, mainGalleryTallClassName, mainGalleryToneClassNames[cell.tone])}
    >
        <div className={mainGalleryArtClassName}>
            {/* 서비스 이름 — 카드 꾸밈 글자(굵고 큰 글자). <p> 면 WAVE 'Possible heading' 이 떠서 div 로 둔다(구획 제목은 위 h2). */}
            <div className={mainGalleryBoldNameClassName}>{cell.name}</div>
            <p className={mainGalleryBoldSubClassName}>{cell.sub}</p>
            <GalleryArt art={cell.art} index={index} />
        </div>
    </div>
)

// isBelow — 세로 카드 줄 아래 칸이면 [배지 · 수치 · 설명] 묶음을 타일 위쪽(가운데 쪽)에 붙인다(위 칸은 아래쪽).
const StatTile = ({cell, isBelow = false}: {cell: StatCell; isBelow?: boolean}) => (
    <div
        data-order={cell.order}
        data-below={isBelow || undefined}
        className={cn(mainGalleryCardClassName, mainGalleryTileClassName, mainGalleryStatTileClassName)}
    >
        <div className={mainGalleryArtClassName}>
            {/* 묶음 — [카테고리 + 큰 수치](6) → [+ 설명](12). */}
            <div className={mainGalleryStatTextClassName}>
                <div className={mainGalleryStatHeadClassName}>
                    <p className={mainGalleryStatTagClassName}>{cell.tag}</p>
                    {/* 큰 숫자 · 값 — 꾸밈 글자라 <p> 대신 div(WAVE 'Possible heading' 방지). */}
                    <div className={mainGalleryStatBigClassName}>
                        {cell.big}
                        {cell.unit ? <small className={mainGalleryStatUnitClassName}>{cell.unit}</small> : null}
                    </div>
                </div>
                <p className={mainGalleryStatCaptionClassName}>{cell.caption}</p>
            </div>
        </div>
    </div>
)

const MainHomeGallery = () => {
    const sectionRef = useRef<HTMLElement>(null)
    const stickyRef = useRef<HTMLDivElement>(null)
    const camRef = useRef<HTMLDivElement>(null)
    const overlayRef = useRef<HTMLDivElement>(null)
    const copyRef = useRef<HTMLDivElement>(null)
    const futureRef = useRef<HTMLDivElement>(null)
    const futureTitleRef = useRef<HTMLHeadingElement>(null)
    // 고정 연출은 모든 화면 폭에서(동작 줄이기면 끈다).
    const isMotion = useMotionPreferred()
    const [isIn, setIsIn] = useState(false)
    const [isDrawn, setIsDrawn] = useState(false)
    // 도형 그리기가 끝남(자동 재생 시작) · 자동 재생 구간(세로 카드가 줄기 시작 ~ 확대 초반).
    const [isSettled, setIsSettled] = useState(false)
    const [isGrid, setIsGrid] = useState(false)
    const artRef = useRef<ReturnType<typeof createGalleryArt> | null>(null)
    // 문서 위치 · 세로 카드 한 변은 크기가 바뀔 때만 잰다(스크롤 중 위치 읽기 → 강제 레이아웃 방지). 마지막으로 그린 진행.
    const metricsRef = useDocMetrics(sectionRef)
    const sideRef = useRef<number>(TALL.baseSide)
    const lastPRef = useRef(-1)
    useEffect(() => {
        const measureSide = () => {
            const section = sectionRef.current
            const tall = section?.querySelector<HTMLElement>('[data-tall]')
            sideRef.current = tall?.offsetWidth ?? TALL.baseSide
            lastPRef.current = -1
            // 모바일 맞춤 배율(--gfit) — 큰 카드 4장 + 간격 3개가 화면 폭 - 32 안에 들어오게.
            const grid = tall?.closest<HTMLElement>('[data-gallery-grid]')
            if (!section || !grid) return
            const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
            const row = FIT.cards * sideRef.current + (FIT.cards - 1) * gap
            const isFit = window.matchMedia(FIT.query).matches && row > 0
            section.style.setProperty(
                '--gfit',
                isFit ? Math.min(1, (document.documentElement.clientWidth - FIT.edge) / row).toFixed(4) : '1',
            )
        }
        measureSide()
        window.addEventListener('resize', measureSide)
        return () => window.removeEventListener('resize', measureSide)
        // 연출이 켜지고 꺼질 때 카드 크기가 바뀌므로 다시 잰다.
    }, [isMotion])

    // 등장 — 영역 위쪽이 화면 60% 를 지나면 켜고, 다시 위로 올라가면 끈다(도형 그리기는 처음 한 번만).
    useScrollFrame(() => {
        const metrics = metricsRef.current
        if (!metrics.isReady) return
        const isPast = metrics.top - window.scrollY <= window.innerHeight * ENTER_LINE
        setIsIn(isPast)
        if (isPast) setIsDrawn(true)
    }, isMotion)

    // 격자 · 문구 · 카메라 · 어두운 막 — 진행 p 에 맞춘 style.
    const drawStage = (section: HTMLElement, p: number, scrollRange: number) => {
        const talls = Array.from(section.querySelectorAll<HTMLElement>('[data-tall]'))
        const side = sideRef.current
        const r0 = scrollRange > 0 ? COPY_FADE_PX / scrollRange : 0
        // 세로 카드 — 높이 · 세로 위치
        const squareT =
            r0 < STAGE.squareEnd
                ? segment(p >= STAGE.squareHold ? STAGE.squareEnd : p, r0, STAGE.squareEnd)
                : p >= STAGE.squareEnd
                  ? 1
                  : 0
        const squareE = bezier(squareT)
        setIsGrid(squareT > 0 && p < STAGE.autoEnd)
        const startHeight = Math.round((TALL.startHeight / TALL.baseSide) * side)
        talls.forEach((tall, index) => {
            const offset = Math.round(((TALL.offsets[index] ?? 0) * side) / TALL.baseSide)
            tall.style.height = `${lerp(startHeight, side, squareE).toFixed(1)}px`
            tall.style.transform = `translate3d(0, ${lerp(offset, 0, squareE).toFixed(1)}px, 0)`
        })
        // 처음 문구
        if (copyRef.current)
            copyRef.current.style.opacity = (
                1 - outCubic(segment(p, STAGE.copyOut, STAGE.copyOut + Math.max(r0, 0.0001)))
            ).toFixed(3)
        // 타일
        // 모바일(767 이하)만 — 타일이 커지며 나타나는 동안 타일을 따로 층으로 올려(data-tiling → will-change) 매 프레임 글자 · 면을
        // 다시 그리지 않게 한다(아이모바일 사파리 끊김). 늘 올려 두면 앞 구간(세로 카드가 줄 때)이 오히려 무거워져 이 구간에서만 켠다.
        // 그리는 모양은 같다. 태블릿 · PC 는 원래대로.
        const isPhone = window.matchMedia(MOBILE_MEDIA_QUERY).matches
        section.toggleAttribute('data-tiling', isPhone && p >= STAGE.tiles[0] - TILE_LAYER_LEAD && p <= STAGE.tiles[1])
        const tileTime = segment(p, STAGE.tiles[0], STAGE.tiles[1]) * TILE_TOTAL
        section.querySelectorAll<HTMLElement>('[data-order]').forEach((tile) => {
            const order = Number(tile.dataset.order ?? 0)
            const e = outCubic(clampUnit((tileTime - order * TILE.gap) / TILE.duration))
            tile.style.opacity = e.toFixed(3)
            // 크기는 CSS scale 속성으로 쓴다 — 처음 모습(scale-50 클래스)도 같은 속성이라 transform 으로 쓰면 둘이 곱해져 반 크기에 머문다.
            tile.style.scale = lerp(0.5, 1, e).toFixed(4)
        })
        // 카메라 — 확대 · 흐림 · 사라짐
        const zoom = segment(p, STAGE.zoom[0], STAGE.zoom[1])
        const zoomE = easeInOutCubic(zoom)
        const cam = camRef.current
        if (cam) {
            cam.style.transform = zoom > 0 ? `scale(${lerp(1, CAM.scale, zoomE).toFixed(4)})` : 'none'
            // 모바일(767 이하)만 — 흐림을 넣지 않고, 다 사라진 확대 층은 숨긴다. 태블릿 · PC 는 원래대로.
            // 흐림을 넣지 않는 이유 — 확대된 크기로 흐림용 그림을 한 장 더 만들어 아이모바일 사파리 탭 메모리를 넘긴다.
            // 확대 · 사라짐이 함께 진행되는 짧은 순간이라 흐림 유무는 눈에 띄지 않는다.
            cam.style.filter = zoom > 0 && !isPhone ? `blur(${(CAM.blur * zoomE).toFixed(2)}px)` : 'none'
            const camOpacity = 1 - outCubic(clampUnit((zoom - STAGE.zoomFade) / (1 - STAGE.zoomFade)))
            cam.style.opacity = camOpacity.toFixed(3)
            // 다 사라진 확대 층 숨김 — 크게 다시 그려진 층은 투명(0)만으로는 메모리를 놓지 않는다(아이모바일 사파리).
            cam.style.visibility = isPhone && camOpacity <= 0 ? 'hidden' : ''
        }
        const dark = bezier(segment(p, STAGE.dark[0], STAGE.dark[1])).toFixed(3)
        if (overlayRef.current) overlayRef.current.style.opacity = dark
        // 무대 바탕도 같은 만큼 어두워진다 — 덮개 가장자리(소수점 픽셀)에서 밝은 바탕이 머리카락 선으로 비치지 않게(styles/main-home.css bg-main-gallery-stage).
        stickyRef.current?.style.setProperty('--gal-dark', dark)
        // 가운데 문구 · 띠
        const f = outCubic(segment(p, STAGE.future[0], STAGE.future[1]))
        const futureEl = futureRef.current
        if (futureEl) {
            futureEl.style.opacity = f.toFixed(3)
            futureEl.style.transform = `scale(${lerp(FUTURE.scale, 1, f).toFixed(4)})`
            futureEl.style.filter = f < 1 ? `blur(${(FUTURE.blur * (1 - f)).toFixed(2)}px)` : 'none'
        }
        // 마지막 문구 제목 위 파란 띠 — 100% → 0%(styles/main-home.css text-main-gallery-band-fill)
        futureTitleRef.current?.style.setProperty(
            '--band',
            `${(100 - 100 * segment(p, STAGE.band[0], STAGE.band[1])).toFixed(2)}%`,
        )
    }

    // 스크롤 연출 — 매 프레임 진행 p 에 맞춰 style 만 바꾼다.
    useScrollFrame(() => {
        const section = sectionRef.current
        const metrics = metricsRef.current
        if (!section) return
        const scrollRange = metrics.height - window.innerHeight
        const p = Number((scrollRange > 0 ? clampUnit((window.scrollY - metrics.top) / scrollRange) : 0).toFixed(4))
        const isNear = isNearViewport(metrics)
        if (!isNear) return
        // 진행이 그대로면(구획 앞뒤에서 0 · 1 에 머무는 동안 등) 격자는 다시 그리지 않는다.
        if (p !== lastPRef.current) {
            lastPRef.current = p
            drawStage(section, p, scrollRange)
        }
    }, isMotion)

    // 그리기가 끝나면 자동 재생을 켠다.
    useEffect(() => {
        if (!isMotion || !isDrawn) return undefined
        const timer = window.setTimeout(() => setIsSettled(true), SETTLE_MS)
        return () => window.clearTimeout(timer)
    }, [isMotion, isDrawn])
    useEffect(() => {
        const section = sectionRef.current
        if (!isSettled || !section) return undefined
        const art = createGalleryArt(section)
        artRef.current = art
        return () => {
            art.destroy()
            artRef.current = null
        }
    }, [isSettled])
    useEffect(() => {
        const sync = () => artRef.current?.setAuto(isGrid)
        sync()
        document.addEventListener('visibilitychange', sync)
        return () => document.removeEventListener('visibilitychange', sync)
    }, [isGrid, isSettled])

    // 고정 연출이 꺼지면(동작 줄이기) 스크립트가 넣은 style 을 모두 지운다 — 세로 카드 · 타일뿐 아니라
    // 처음 문구 · 마지막 문구(투명 · 축소 · 흐림) · 카메라 · 어두운 막까지. 남아 있으면 마지막 문구가 보이지 않는다.
    useEffect(() => {
        if (isMotion) return
        sectionRef.current?.removeAttribute('data-tiling')
        sectionRef.current?.querySelectorAll<HTMLElement>('[style]').forEach((element) => {
            if (element.dataset.tall !== undefined || element.dataset.order !== undefined)
                element.removeAttribute('style')
        })
        ;[copyRef, futureRef, futureTitleRef, camRef, overlayRef, stickyRef].forEach((ref) =>
            ref.current?.removeAttribute('style'),
        )
    }, [isMotion])

    return (
        <section
            ref={sectionRef}
            id={SECTION_ID}
            aria-labelledby={`${SECTION_ID}-title`}
            data-gallery=""
            data-motion={isMotion || undefined}
            data-in={isIn || undefined}
            data-drawn={isDrawn || !isMotion || undefined}
            data-settled={isSettled || undefined}
            className={mainGalleryClassName}
        >
            <div ref={stickyRef} className={mainGalleryStickyClassName}>
                <div ref={overlayRef} aria-hidden="true" className={mainGalleryOverlayClassName} />
                <div ref={camRef} aria-hidden="true" className={mainGalleryCamClassName}>
                    <div data-gallery-grid className={mainGalleryGridClassName}>
                        {columns.map((column, columnIndex) => (
                            <div
                                key={columnIndex}
                                style={vars({'--c': String(columnIndex)})}
                                className={mainGalleryColClassName}
                            >
                                {column.map((cell, rowIndex) => {
                                    if (cell.kind === 'blank') {
                                        return (
                                            <div
                                                key={`blank-${cell.order}`}
                                                data-order={cell.order}
                                                className={cn(
                                                    mainGalleryCardClassName,
                                                    mainGalleryTileClassName,
                                                    mainGalleryBlankClassName,
                                                    'isDotted' in cell &&
                                                        cell.isDotted &&
                                                        mainGalleryBlankDotsClassName,
                                                )}
                                            />
                                        )
                                    }
                                    if (cell.kind === 'stat')
                                        return (
                                            <StatTile
                                                key={cell.tag}
                                                cell={cell}
                                                isBelow={rowIndex === column.length - 1}
                                            />
                                        )
                                    const index = TALL_INDEX.get(cell.name) ?? 0
                                    return (
                                        <div
                                            key={cell.name}
                                            // 올라올 때는 오른쪽 카드부터(--wd), 다시 내려갈 때는 왼쪽 카드부터(--wo).
                                            style={vars({
                                                '--wd': `${((3 - index) * TALL_STAGGER).toFixed(2)}s`,
                                                '--wo': `${(index * TALL_STAGGER).toFixed(2)}s`,
                                            })}
                                            className={mainGalleryTallWrapClassName}
                                        >
                                            <TallCard cell={cell} index={index} />
                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </div>
                </div>
                <div ref={copyRef} className={mainGalleryCopyClassName}>
                    <h2 id={`${SECTION_ID}-title`} className={mainGalleryCopyTitleClassName}>
                        {copy.title}
                    </h2>
                    <p className={mainGalleryCopyTextClassName}>
                        {copy.description[0]} <br className={mainGalleryLineBreakClassName} />
                        {copy.description[1]}
                    </p>
                </div>
                <div ref={futureRef} data-gallery-future="" className={mainGalleryFutureClassName}>
                    <h2 ref={futureTitleRef} className={mainGalleryFutureTitleClassName}>
                        {future.title}
                    </h2>
                    <p className={mainGalleryFutureTextClassName}>
                        <span className={mainGalleryFutureLineClassName}>{future.description[0]}</span>{' '}
                        <br className={mainGalleryFutureLineBreakClassName} />
                        <span className={mainGalleryFutureLineClassName}>{future.description[1]}</span>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default MainHomeGallery
