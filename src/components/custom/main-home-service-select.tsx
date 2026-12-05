import Image from 'next/image'
import {Fragment, type CSSProperties, type Ref} from 'react'
import {ArrowRight} from 'lucide-react'
import {MAIN_HOME_HERO} from '@/content/main/main-home'
import {SERVICE_SCREENS, type ScreenTheme} from '@/components/custom/main-home-service-parts'
import {clampUnit} from '@/hooks/use-scroll-scene'

// 메인 홈 ① 히어로 — 노트북 속 첫 화면 '서비스 선택'(카드 3장) · 가상 커서 · 카드 펼침. 모양은 src/styles/main-home-service-select.css.
// 화면 사본(꾸밈)이라 통째로 화면 읽기에서 뺀다(aria-hidden) — 같은 내용은 서비스 목록이 글로 제공한다.
//
// 움직임(custom/main-home-hero 가 매 프레임 createServiceSelectDriver 의 render 를 부른다)
//   · 뚜껑이 열리면(--lo) 카드가 차례로 올라오고 도형이 자란다.
//   · 서비스마다 앞에 '고르기'가 붙는다 — 진행 p 0 → 1 은 히어로가 시간으로 움직인다(약 1.3초 · 위로 되돌아가면 거꾸로 감김).
//       p 0 ~ 0.1   (두 번째 서비스부터) 앞 서비스 화면 위로 '서비스 선택' 화면이 다시 나타남
//       p ~ 0.4     커서가 오른쪽 아래에서 그 서비스 카드의 화살표 버튼으로 이동
//       p 0.45      누름 — 번지는 원 · 고른 카드 1.03 배 · 나머지 카드 사라짐
//       p 0.52 ~    1초 동안 자동 재생: 카드가 화면 가득 펼쳐지며 바탕이 다음 화면 색으로,
//                   다음 화면 조각이 제목 → 하위 카드(50ms 간격) → 아래 안내 순으로 떠오른다. 끝나면 이 층을 걷어 대표 화면이 드러난다.
//   · 동작 줄이기면 스크립트가 돌지 않아 카드 3장 첫 화면 그대로다.

const {select, services} = MAIN_HOME_HERO
// 고르기 구간 안 비율 — 누름(CLICK) · 펼침 시작(GO) · 다시 나타남(IN) · 커서 출발 자리(1440 × 888 좌표).
// 카드 화면이 나타나는 구간(PICK.in)을 나누는 지점 — 앞은 빈 바탕이 덮고, 뒤는 카드가 나타난다.
const FADE_SPLIT = 0.5
const PICK = {click: 0.45, go: 0.52, in: 0.1, firstStart: 0.04, arrive: 0.4}
const CURSOR_FROM = {x: 1240, y: 860}
// 커서 크기 — 화면 배율 × 1.7(0.62 ~ 1) · 화살 끝 자리(px).
const CURSOR_SCALE = {ratio: 1.7, min: 0.62, max: 1}
const CURSOR_TIP = {x: 24, y: 4}
// 자동 재생 길이(ms) · 프레임 최대 간격 · 첫 프레임 간격.
const AUTO_MS = 1000
const FRAME_MAX_MS = 64
const FRAME_FIRST_MS = 16
// 펼침(me)은 재생 앞 80%, 바탕(mb)은 5% 부터 45% 동안.
const GROW = {end: 0.8, surfaceStart: 0.05, surfaceRange: 0.45}
// 다음 화면 조각이 나타나는 구간(재생 진행 기준) — 제목 0.26 · 카드 0.32 부터 0.059(50ms) 간격 · 안내 0.52 · 나머지 전체 0.7.
// 흐린 바탕(blur)은 바탕색이 바뀌는 0.05 ~ 0.5 에 같이 나타나 밝기 · 색 배치를 먼저 맞추고, 조각이 나타나는 0.26 ~ 0.8 에
// 조각과 함께 초점이 맞춰진다(흐림이 한 번에 걷혀, 선명한 조각만 흐린 바탕 위에 떠 보이지 않게).
const REVEAL = {
    blur: 0.05,
    blurEnd: 0.5,
    sharpEnd: 0.8,
    title: 0.26,
    card: 0.32,
    cardGap: 0.059,
    note: 0.52,
    base: 0.7,
    range: 0.3,
    baseRange: 0.22,
    rise: 12,
}
const SCREEN = {w: 1440, h: 888}

// cubic-bezier(.22, 1, .36, 1) — CSS ease-roll 과 같은 곡선을 스크립트에서 계산한다.
const BEZIER = [0.22, 1, 0.36, 1] as const
const NEWTON_STEPS = 8
const NEWTON_EPSILON = 1e-5
const easeRoll = (t: number) => {
    if (t <= 0) return 0
    if (t >= 1) return 1
    const [x1, y1, x2, y2] = BEZIER
    const cx = 3 * x1
    const bx = 3 * (x2 - x1) - cx
    const ax = 1 - cx - bx
    const cy = 3 * y1
    const by = 3 * (y2 - y1) - cy
    const ay = 1 - cy - by
    const solve = (x: number, step: number): number => {
        const fx = ((ax * x + bx) * x + cx) * x - t
        if (step >= NEWTON_STEPS || Math.abs(fx) < NEWTON_EPSILON) return x
        const slope = (3 * ax * x + 2 * bx) * x + cx
        return solve(clampUnit(x - fx / (slope || NEWTON_EPSILON)), step + 1)
    }
    const x = solve(t, 0)
    return ((ay * x + by) * x + cy) * x
}
// 오른쪽 바닥색 막이 다 덮이는 펼침 지점 — 펼침이 시작되면 함께 차올라 80% 에서 다 덮인다.
const VEIL_BACK = 0.8
// 고르기 진행이 한 프레임에 이만큼 넘게 줄면 '다시 재생'으로 본다 — 스크롤로 되감을 때는 프레임마다 조금씩만 준다.
const REPLAY_JUMP = 0.5
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const lerp = (from: number, to: number, t: number) => from + (to - from) * t

type CardGeometry = {x: number; y: number; w: number; h: number; cx: number; cy: number; accent: string}
type RevealPart = {element: HTMLElement; start: number; end: number; isRising: boolean}

// 화면 사본을 움직이는 장치 — DOM 은 React 가 그리고, 이 장치는 CSS 변수 · data-* 만 바꾼다.
export const createServiceSelectDriver = (root: HTMLElement) => {
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-select-card]'))
    const grows = Array.from(root.querySelectorAll<HTMLElement>('[data-select-grow]'))
    const cursor = root.querySelector<HTMLElement>('[data-select-cursor]')
    const ripple = root.querySelector<HTMLElement>('[data-select-ripple]')
    const geometry: CardGeometry[] = []
    const parts: RevealPart[] = []
    const state = {
        geometry,
        target: -1,
        parts,
        auto: 0,
        autoTime: 0,
        frame: 0,
        last: {index: 0, progress: 0, scale: 1, isFadeIn: false},
        previous: 0,
        isReduced: false,
    }

    // 카드 자리 · 화살표 버튼 가운데(1440 × 888 좌표 — 줄이기 전 offset 값).
    const measure = () => {
        state.geometry = cards.map((card) => {
            const box = card.offsetParent instanceof HTMLElement ? card.offsetParent : card
            const go = card.querySelector<HTMLElement>('[data-select-go]')
            const x = box.offsetLeft + card.offsetLeft
            const y = box.offsetTop + card.offsetTop
            return {
                x,
                y,
                w: card.offsetWidth,
                h: card.offsetHeight,
                cx: x + (go ? go.offsetLeft + go.offsetWidth / 2 : card.offsetWidth / 2),
                cy: y + (go ? go.offsetTop + go.offsetHeight / 2 : card.offsetHeight / 2),
                accent: getComputedStyle(card).getPropertyValue('--ac').trim(),
            }
        })
        state.target = -1
    }

    // 고를 카드가 바뀌면 펼침 층의 자리 · 색 · 다음 화면 조각을 그 카드로.
    const setTarget = (index: number) => {
        const g = state.geometry[index]
        if (index === state.target || !g) return
        state.target = index
        root.style.setProperty('--gx', `${g.x}px`)
        root.style.setProperty('--gy', `${g.y}px`)
        root.style.setProperty('--gw', `${g.w}px`)
        root.style.setProperty('--gh', `${g.h}px`)
        root.style.setProperty('--rip-ac', g.accent)
        grows.forEach((grow, n) => grow.toggleAttribute('data-active', n === index))
        state.parts = Array.from(grows[index]?.querySelectorAll<HTMLElement>('[data-reveal-start]') ?? []).map(
            (element) => ({
                element,
                start: Number(element.dataset.revealStart),
                end: Number(element.dataset.revealEnd),
                isRising: element.hasAttribute('data-reveal-rise'),
            }),
        )
    }

    // 지금 값으로 그린다.
    const apply = () => {
        const {index, progress, scale, isFadeIn} = state.last
        const fadeIn = isFadeIn ? clampUnit(progress / PICK.in) : 1
        const visible = state.auto >= 1 ? 0 : fadeIn
        // 두 번째 서비스부터는 앞 서비스 화면 위로 나타난다 — 층 전체를 반투명하게 겹치면 두 화면이 포개져 잔상이 남으므로,
        // 앞 절반에 빈 바탕이 먼저 덮고(층 투명도) 뒤 절반에 카드가 흐림에서 초점을 맞추며 나타난다(--cin).
        const cover = state.auto >= 1 ? 0 : clampUnit(fadeIn / FADE_SPLIT)
        root.style.opacity = cover < 1 ? cover.toFixed(3) : ''
        root.style.visibility = cover <= 0 ? 'hidden' : ''
        root.style.setProperty('--cin', clampUnit((fadeIn - FADE_SPLIT) / (1 - FADE_SPLIT)).toFixed(3))
        // 화면 카드 오른쪽 바닥색 막(main-stage-frame-veil)을 걷는 정도(--sel) — 카드 화면이 보이는 만큼 걷어 카드 3장이 다 보이게 하고,
        // 고른 카드가 펼쳐지는 만큼 함께 차올라 펼침 VEIL_BACK 지점에서 다 덮는다. 막이 펼침 움직임에 묻혀 따로 붙는 게 보이지 않는다.
        // 카드 화면이 다시 나타날 때도 같은 값으로 걷힌다.
        root.closest<HTMLElement>('[data-stage-frame]')?.style.setProperty(
            '--sel',
            (visible * (1 - easeRoll(clampUnit(state.auto / VEIL_BACK)))).toFixed(3),
        )
        const g = state.geometry[index]
        if (visible <= 0 || !g) {
            state.previous = progress
            return
        }
        const start = isFadeIn ? PICK.in + 0.02 : PICK.firstStart
        const travel = easeInOut(clampUnit((progress - start) / (PICK.arrive - start)))
        const x = lerp(CURSOR_FROM.x, g.cx, travel)
        const y = lerp(CURSOR_FROM.y, g.cy, travel)
        // 서비스 영역에 막 도착했을 때 · 화면이 다시 나타나는 동안 · 펼침이 시작된 뒤에는 커서를 숨긴다.
        const isCursorOn = progress > start && state.auto < 0.04
        const cursorScale = Math.min(CURSOR_SCALE.max, Math.max(CURSOR_SCALE.min, scale * CURSOR_SCALE.ratio))
        if (cursor) {
            cursor.style.transform = `translate(${(x * scale - CURSOR_TIP.x * cursorScale).toFixed(1)}px, ${(y * scale - CURSOR_TIP.y * cursorScale).toFixed(1)}px) scale(${cursorScale.toFixed(3)})`
            cursor.toggleAttribute('data-on', isCursorOn)
            cursor.toggleAttribute('data-down', isCursorOn && progress >= PICK.click && progress < PICK.go)
        }
        const isPicked = progress >= PICK.click
        root.toggleAttribute('data-pick', isPicked)
        cards.forEach((card, n) => card.toggleAttribute('data-picked', n === index && isPicked))
        // 누를 때 번지는 원 — 앞으로 진행하며 누름 지점을 지날 때만.
        if (ripple && isCursorOn && state.previous < PICK.click && progress >= PICK.click) {
            ripple.style.left = `${g.cx * scale}px`
            ripple.style.top = `${g.cy * scale}px`
            ripple.removeAttribute('data-go')
            void ripple.offsetWidth
            ripple.setAttribute('data-go', '')
        }
        const grow = easeRoll(clampUnit(state.auto / GROW.end))
        const surface = easeRoll(clampUnit((state.auto - GROW.surfaceStart) / GROW.surfaceRange))
        root.toggleAttribute('data-grow', state.auto > 0)
        root.style.setProperty('--me', grow.toFixed(4))
        root.style.setProperty('--mb', surface.toFixed(4))
        state.parts.forEach((part) => {
            const t = easeRoll(clampUnit((state.auto - part.start) / (part.end - part.start)))
            part.element.style.opacity = t.toFixed(3)
            part.element.style.setProperty('--rt', t.toFixed(3))
            part.element.style.transform =
                part.isRising && t < 1 ? `translate3d(0, ${((1 - t) * REVEAL.rise).toFixed(2)}px, 0)` : ''
        })
        const sharp = easeRoll(clampUnit((state.auto - REVEAL.title) / (REVEAL.sharpEnd - REVEAL.title)))
        root.style.setProperty('--sharp', sharp.toFixed(3))
        state.previous = progress
    }

    const tick = (time: number) => {
        state.frame = 0
        const goal = state.last.progress >= PICK.go ? 1 : 0
        const elapsed = state.autoTime ? Math.min(FRAME_MAX_MS, time - state.autoTime) : FRAME_FIRST_MS
        state.autoTime = time
        state.auto =
            goal > state.auto
                ? Math.min(goal, state.auto + elapsed / AUTO_MS)
                : Math.max(goal, state.auto - elapsed / AUTO_MS)
        apply()
        if (state.auto !== goal) state.frame = window.requestAnimationFrame(tick)
        else state.autoTime = 0
    }

    // index: 고를 서비스 · progress: 고르기 진행(0 ~ 1) · scale: 화면 배율(화면 폭 ÷ 1440) · open: 뚜껑 열림(카드 등장)
    // · isFadeIn: 카드 화면이 앞 서비스 화면 위로 다시 나타나는지(두 번째 서비스부터 · 목록을 눌러 첫 서비스로 돌아올 때).
    // 아니면 카드 화면이 처음부터 떠 있다(화면이 자리 잡은 뒤 첫 서비스).
    const render = (index: number, progress: number, scale: number, open: number, isFadeIn = index > 0) => {
        if (!state.geometry.length) measure()
        root.style.setProperty('--k', scale.toFixed(5))
        root.style.setProperty('--lo', open.toFixed(4))
        const isChanged = index !== state.target
        setTarget(index)
        const goal = progress >= PICK.go ? 1 : 0
        // 다른 서비스로 바뀌면 재생 없이 그 상태로. 고르기 진행은 히어로가 시간으로 움직이므로(끝 · 처음에 바로 도착하지 않는다)
        // 펼침도 끝까지 시간으로 재생한다.
        // 목록을 다시 눌러 고르기가 처음으로 한 번에 돌아가면(REPLAY_JUMP 이상) 펼침도 되감지 않고 바로 처음 상태로.
        if (isChanged || state.last.progress - progress >= REPLAY_JUMP) state.auto = goal
        state.last = {index, progress, scale, isFadeIn}
        apply()
        if (state.auto !== goal && !state.frame) {
            state.autoTime = 0
            state.frame = window.requestAnimationFrame(tick)
        }
    }

    return {
        measure,
        render,
        destroy: () => window.cancelAnimationFrame(state.frame),
    }
}

type Card = (typeof select.cards)[number]
type IndexVar = CSSProperties & {'--i': number}
type RegionVar = CSSProperties & {'--rx': string; '--ry': string; '--rw': string; '--rh': string}

// 카드 아래 도형 — 카드 한 장(382 × 610, 1440 캔버스 기준) 좌표의 그림. 모양 그림이라 lucide 아이콘이 아니고 직접 그린다.
// 색은 카드 위 흰색(main-select-foreground, currentColor) 하나이고 진하기는 조각마다 opacity 로 준다.
const SHAPE_VIEWBOX = '0 0 382 610'
const SHAPE_PATHS: Record<Card['shape'], readonly {d: string; opacity: number}[]> = {
    // 겹친 원 3개(기술평가) — 지름 500 · 336 · 176, 카드 아래 변에 가운데가 걸친다.
    rings: [
        {
            d: 'M228 860C366.071 860 478 748.071 478 610C478 471.929 366.071 360 228 360C89.9288 360 -22 471.929 -22 610C-22 748.071 89.9288 860 228 860Z',
            opacity: 0.09,
        },
        {
            d: 'M228 778C320.784 778 396 702.784 396 610C396 517.216 320.784 442 228 442C135.216 442 60 517.216 60 610C60 702.784 135.216 778 228 778Z',
            opacity: 0.17,
        },
        {
            d: 'M228 698C276.601 698 316 658.601 316 610C316 561.399 276.601 522 228 522C179.399 522 140 561.399 140 610C140 658.601 179.399 698 228 698Z',
            opacity: 0.92,
        },
    ],
    // 큰 원 + 막대 4개 + 반짝임(K-BIGx) — 막대는 오른쪽으로 갈수록 높고 진하다.
    bars: [
        {
            d: 'M300 960C449.117 960 570 839.117 570 690C570 540.883 449.117 420 300 420C150.883 420 30 540.883 30 690C30 839.117 150.883 960 300 960Z',
            opacity: 0.08,
        },
        {
            d: 'M116 487C116 467.67 100.33 452 81 452C61.67 452 46 467.67 46 487V657C46 676.33 61.67 692 81 692C100.33 692 116 676.33 116 657V487Z',
            opacity: 0.24,
        },
        {
            d: 'M202 433C202 413.67 186.33 398 167 398C147.67 398 132 413.67 132 433V657C132 676.33 147.67 692 167 692C186.33 692 202 676.33 202 657V433Z',
            opacity: 0.44,
        },
        {
            d: 'M288 379C288 359.67 272.33 344 253 344C233.67 344 218 359.67 218 379V657C218 676.33 233.67 692 253 692C272.33 692 288 676.33 288 657V379Z',
            opacity: 0.64,
        },
        {
            d: 'M374 325C374 305.67 358.33 290 339 290C319.67 290 304 305.67 304 325V657C304 676.33 319.67 692 339 692C358.33 692 374 676.33 374 657V325Z',
            opacity: 0.86,
        },
        {d: 'M81 384L87.2 403.8L107 410L87.2 416.2L81 436L74.8 416.2L55 410L74.8 403.8L81 384Z', opacity: 1},
    ],
    // 큰 원 + 잎 2장(탄소중립).
    leaves: [
        {
            d: 'M240 935C369.787 935 475 829.787 475 700C475 570.213 369.787 465 240 465C110.213 465 5 570.213 5 700C5 829.787 110.213 935 240 935Z',
            opacity: 0.08,
        },
        {
            d: 'M214.266 641.188C204.839 533.433 257.126 415.712 365.355 358.246C398.961 471.236 344.865 595.016 214.266 641.188Z',
            opacity: 0.3,
        },
        {
            d: 'M221.458 674.34C131.24 676.523 51.4322 581.178 35.6105 469.653C134.587 477.634 219.699 561.323 221.458 674.34Z',
            opacity: 0.92,
        },
    ],
}

const CardShape = ({shape}: {shape: Card['shape']}) => (
    <svg viewBox={SHAPE_VIEWBOX} fill="currentColor" className="main-select-shape">
        {SHAPE_PATHS[shape].map((path) => (
            <path key={path.d} d={path.d} fillOpacity={path.opacity} />
        ))}
    </svg>
)

// 카드 안 — 카드와 펼침 층이 같은 내용을 쓴다(문구는 콘텐츠 한 곳에서만 관리).
const CardContent = ({card, isMeasured}: {card: Card; isMeasured: boolean}) => (
    <>
        <span className="main-select-eye">{card.eyebrow}</span>
        <span className="main-select-name">{card.name}</span>
        <span className="main-select-desc">
            {card.description.map((line, index) => (
                <Fragment key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                </Fragment>
            ))}
        </span>
        <CardShape shape={card.shape} />
        <span className="main-select-go" data-select-go={isMeasured || undefined}>
            <ArrowRight strokeWidth={2.4} />
        </span>
    </>
)

// 가상 커서 — 실제 화면 위를 움직이는 마우스 화살표 그림(아이콘이 아니라 연출용 그림이라 lucide 대신 직접 그린다).
const CURSOR_PATH = 'M24 4 L50 14.5 Q52.5 15.5 50 16.6 L38.5 20.5 L34.6 32 Q33.6 34.5 32.6 32 Z'

const revealTiming = (role: 'title' | 'card' | 'note', cardIndex: number) => {
    const start =
        role === 'title' ? REVEAL.title : role === 'card' ? REVEAL.card + cardIndex * REVEAL.cardGap : REVEAL.note
    return {start, end: Math.min(1, start + REVEAL.range)}
}

const regionStyle = (x: number, y: number, w: number, h: number): RegionVar => ({
    '--rx': `${x}px`,
    '--ry': `${y}px`,
    '--rw': `${w}px`,
    '--rh': `${h}px`,
})

const MainHomeServiceSelect = ({
    screenTheme,
    ref,
}: {
    screenTheme: ScreenTheme | undefined
    ref: Ref<HTMLDivElement>
}) => (
    <div ref={ref} aria-hidden="true" className="main-select">
        <div className="main-select-canvas">
            <div className="main-select-cards">
                {select.cards.map((card, index) => {
                    const cardStyle: IndexVar = {'--i': index}
                    return (
                        <div
                            key={card.name}
                            data-select-card
                            style={cardStyle}
                            className={`main-select-card main-select-tone-${card.tone}`}
                        >
                            <CardContent card={card} isMeasured />
                        </div>
                    )
                })}
            </div>
            {/* 펼침 층 — 카드마다 하나. 안쪽 = 카드 내용 복제 · 다음 화면 조각(그 서비스 대표 화면을 영역별로 자른 그림). */}
            {select.cards.map((card, index) => {
                const screen = SERVICE_SCREENS[services.items[index].screen]
                const cardRoles = screen.reveal.filter(([role]) => role === 'card')
                const regions = [
                    {
                        key: 'blur',
                        x: 0,
                        y: 0,
                        w: SCREEN.w,
                        h: SCREEN.h,
                        start: REVEAL.blur,
                        end: REVEAL.blurEnd,
                        isRising: false,
                        isBlur: true,
                        isSlice: false,
                    },
                    {
                        key: 'base',
                        x: 0,
                        y: 0,
                        w: SCREEN.w,
                        h: SCREEN.h,
                        start: REVEAL.base,
                        end: Math.min(1, REVEAL.base + REVEAL.baseRange),
                        isRising: false,
                        isBlur: false,
                        isSlice: false,
                    },
                    ...screen.reveal.map(([role, x, y, w, h], n) => ({
                        key: `${role}-${n}`,
                        x,
                        y,
                        w,
                        h,
                        ...revealTiming(
                            role,
                            cardRoles.findIndex((region) => region === screen.reveal[n]),
                        ),
                        isRising: role !== 'title',
                        isBlur: false,
                        isSlice: true,
                    })),
                ]
                return (
                    <div key={card.name} data-select-grow className={`main-select-grow main-select-tone-${card.tone}`}>
                        <span className={`main-select-grow-surface main-select-next-${screen.surface}`} />
                        <div className="main-select-growin">
                            <CardContent card={card} isMeasured={false} />
                        </div>
                        <div className="main-select-next">
                            {regions.map((region) => (
                                <div
                                    key={region.key}
                                    data-reveal-start={region.start}
                                    data-reveal-end={region.end}
                                    data-reveal-rise={region.isRising || undefined}
                                    data-blur={region.isBlur || undefined}
                                    data-slice={region.isSlice || undefined}
                                    style={regionStyle(region.x, region.y, region.w, region.h)}
                                    className="main-select-region"
                                >
                                    {/* 대표 화면과 같은 그림 주소(최적화 없이 원본) — 이미 받은 그림을 그대로 다시 쓴다.
                                    테마를 알기 전에는 그리지 않는다(대표 화면과 같은 이유 — main-home-hero 의 screenTheme). */}
                                    {screenTheme ? (
                                        <Image
                                            key={screenTheme}
                                            src={screen[screenTheme]}
                                            alt=""
                                            unoptimized
                                            loading="eager"
                                            fetchPriority="low"
                                        />
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
        <span data-select-ripple className="main-select-ripple" />
        <span data-select-cursor className="main-select-cursor">
            <svg viewBox="0 0 52 65">
                <path
                    d={CURSOR_PATH}
                    fill="currentColor"
                    strokeWidth={2.6}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                />
            </svg>
        </span>
    </div>
)

export default MainHomeServiceSelect
