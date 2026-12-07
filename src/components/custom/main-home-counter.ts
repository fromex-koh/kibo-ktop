// 메인 홈 ③ 데이터 — 굴러가는 숫자(스프링 움직임).
// 처음엔 일의 자리 '0' 한 글자 → 일의 자리가 한 바퀴 돌고, 나머지 자리는 오른쪽부터 0.04초 간격으로 넓어지며 제 숫자까지 굴러 올라간다.
// 빠르게 돌 때는 세로로 살짝 번진다(SVG 흐림). 꾸밈 글자라 DOM 을 직접 만든다(화면 낭독기는 감싼 쪽의 목록을 읽는다).
// 쓰는 곳: custom/main-home-stats.tsx — const counter = createCounter(860000, false); 붙인 뒤 counter.init() → counter.run()
import {
    mainCounterClassName,
    mainCounterCommaClassName,
    mainCounterCommaTextClassName,
    mainCounterDigitClassName,
    mainCounterFilterClassName,
    mainCounterGhostClassName,
    mainCounterNumberClassName,
    mainCounterStripClassName,
    mainCounterWindowClassName,
} from '@/components/theme/main-home-stats.variants'

// 스프링 — 한 바퀴 시간(초) · 튕김 · 자리 사이 늦춤(초). 번짐 — 속도 문턱 · 비율 · 최대(글자 크기 비율).
const SPRING = {duration: 1.6, bounce: 0.2, stagger: 0.04, showRatio: 0.85, substeps: 240}
const BLUR = {threshold: 3, rate: 0.006, max: 0.09, min: 0.25}
const MAX_DT = 0.05
const SETTLE = {pos: 0.002, vel: 0.02}
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
const THOUSANDS = 3
const DEFAULT_EM = 16
const SVG_NS = 'http://www.w3.org/2000/svg'

type Piece = {
    kind: 'digit' | 'symbol'
    place: number
    digit: number
    pos: number
    vel: number
    target: number
    shown: number
    shownVel: number
    shownTarget: number
    wait: number
    el: HTMLElement
    nums: HTMLElement[]
    strip: HTMLElement | null
    blur: SVGFEGaussianBlurElement | null
    filterId: string
    isBlurred: boolean
    natural: number
}
type Counter = {el: HTMLElement; init: () => void; run: () => void; stop: () => void}

const mod10 = (value: number) => ((value % 10) + 10) % 10
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const span = (className: string, text = '') => {
    const el = document.createElement('span')
    el.className = className
    el.textContent = text
    return el
}
let counterSeq = 0

export const createCounter = (value: number, isDone: boolean): Counter => {
    counterSeq += 1
    const uid = `main-counter-${counterSeq}-`
    const root = span(mainCounterClassName)
    const chars = String(Math.round(value)).split('')
    const length = chars.length
    let em = DEFAULT_EM
    let raf = 0
    let last = 0

    const pieces = chars.flatMap((char, index): Piece[] => {
        const place = length - 1 - index
        const isFirst = place === 0 || isDone
        const el = span(mainCounterDigitClassName)
        el.append(span(mainCounterGhostClassName, char))
        const win = span(mainCounterWindowClassName)
        const strip = span(mainCounterStripClassName)
        const nums = DIGITS.map((d) => span(mainCounterNumberClassName, String(d)))
        strip.append(...nums)
        win.append(strip)
        el.append(win)
        const svg = document.createElementNS(SVG_NS, 'svg')
        svg.setAttribute('class', mainCounterFilterClassName)
        svg.setAttribute('aria-hidden', 'true')
        const filter = document.createElementNS(SVG_NS, 'filter')
        filter.setAttribute('id', `${uid}${place}`)
        filter.setAttribute('color-interpolation-filters', 'sRGB')
        const blur = document.createElementNS(SVG_NS, 'feGaussianBlur')
        blur.setAttribute('stdDeviation', '0 0')
        filter.append(blur)
        svg.append(filter)
        el.append(svg)
        root.append(el)
        const digit = Number(char)
        const piece: Piece = {
            kind: 'digit',
            place,
            digit,
            pos: isDone ? digit : 0,
            vel: 0,
            target: isDone ? digit : 0,
            shown: isFirst ? 1 : 0,
            shownVel: 0,
            shownTarget: isFirst ? 1 : 0,
            wait: 0,
            el,
            nums,
            strip,
            blur,
            filterId: `${uid}${place}`,
            isBlurred: false,
            natural: 0,
        }
        if (place === 0 || place % THOUSANDS !== 0) return [piece]
        // 천 단위 쉼표 — 이 자리 뒤에 붙고, 같은 자리와 함께 넓어진다.
        const comma = span(mainCounterCommaClassName)
        comma.append(span(mainCounterCommaTextClassName, ','))
        root.append(comma)
        const symbol: Piece = {
            ...piece,
            kind: 'symbol',
            pos: 0,
            target: 0,
            shown: isDone ? 1 : 0,
            shownTarget: isDone ? 1 : 0,
            el: comma,
            nums: [],
            strip: null,
            blur: null,
        }
        return [piece, symbol]
    })

    const paint = (piece: Piece) => {
        const shown = clamp(piece.shown, 0, 1)
        if (piece.kind === 'digit') {
            piece.nums.forEach((num, digit) => {
                num.style.transform = `translateY(${(100 * (mod10(digit - piece.pos + 5) - 5)).toFixed(3)}%)`
            })
            const amount = clamp((Math.abs(piece.vel) - BLUR.threshold) * BLUR.rate, 0, BLUR.max) * em
            if (amount > BLUR.min && piece.blur && piece.strip) {
                piece.blur.setAttribute('stdDeviation', `0 ${amount.toFixed(2)}`)
                if (!piece.isBlurred) piece.strip.style.filter = `url(#${piece.filterId})`
                piece.isBlurred = true
            } else if (piece.isBlurred && piece.strip) {
                piece.strip.style.filter = ''
                piece.isBlurred = false
            }
        }
        piece.el.style.width = shown >= 1 ? '' : `${(piece.natural * shown).toFixed(2)}px`
        piece.el.style.opacity = shown >= 1 ? '' : shown.toFixed(3)
    }

    const step = (now: number) => {
        raf = 0
        const dt = clamp((now - last) / 1000, 0, MAX_DT)
        last = now
        const w = (2 * Math.PI) / SPRING.duration
        const z = 1 - SPRING.bounce
        const u = (2 * Math.PI) / (SPRING.showRatio * SPRING.duration)
        const isBusy = pieces
            .map((piece) => {
                const waited = Math.min(piece.wait, dt)
                piece.wait -= waited
                const t = dt - waited
                if (t > 0) {
                    const sub = Math.ceil(SPRING.substeps * t)
                    const h = t / sub
                    Array.from({length: sub}).forEach(() => {
                        piece.vel += (-w * w * (piece.pos - piece.target) - 2 * z * w * piece.vel) * h
                        piece.pos += piece.vel * h
                        piece.shownVel += (-u * u * (piece.shown - piece.shownTarget) - 2 * u * piece.shownVel) * h
                        piece.shown += piece.shownVel * h
                    })
                }
                const isSettled =
                    piece.wait <= 0 &&
                    Math.abs(piece.pos - piece.target) < SETTLE.pos &&
                    Math.abs(piece.vel) < SETTLE.vel &&
                    Math.abs(piece.shown - piece.shownTarget) < SETTLE.pos &&
                    Math.abs(piece.shownVel) < SETTLE.vel
                if (isSettled) {
                    piece.target = mod10(Math.round(piece.target))
                    piece.pos = piece.target
                    piece.vel = 0
                    piece.shown = piece.shownTarget
                    piece.shownVel = 0
                }
                paint(piece)
                return !isSettled
            })
            .some(Boolean)
        if (isBusy) raf = window.requestAnimationFrame(step)
    }

    return {
        el: root,
        // 화면에 붙인 뒤 한 번 — 글자 폭을 재고 첫 모습을 그린다. 상자가 줄어든(scale) 상태에서도 변환 전 폭으로 잰다.
        init: () => {
            em = Number.parseFloat(getComputedStyle(root).fontSize) || DEFAULT_EM
            const rect = root.getBoundingClientRect().width
            const ratio = rect > 0 && root.offsetWidth > 0 ? root.offsetWidth / rect : 1
            pieces.forEach((piece) => {
                const measured = piece.kind === 'digit' ? piece.el : (piece.el.firstElementChild ?? piece.el)
                piece.natural = measured.getBoundingClientRect().width * ratio
            })
            pieces.forEach(paint)
        },
        run: () => {
            const ones = pieces.at(-1)
            if (ones) {
                ones.target += 10
                ones.wait = 0
            }
            const moved = pieces.filter((piece) => {
                if (piece.kind !== 'digit') return false
                piece.shownTarget = 1
                const delta = mod10(piece.digit - mod10(Math.round(piece.target)))
                if (delta === 0 && piece.shown >= 1) return false
                piece.target += delta
                return true
            })
            const waits = new Map(
                [...moved].reverse().map((piece, index) => {
                    piece.wait = index * SPRING.stagger
                    return [piece.place, piece.wait] as const
                }),
            )
            pieces
                .filter((piece) => piece.kind === 'symbol')
                .forEach((piece) => {
                    piece.shownTarget = 1
                    piece.wait = waits.get(piece.place) ?? 0
                })
            if (!raf) {
                last = performance.now()
                raf = window.requestAnimationFrame(step)
            }
        },
        stop: () => {
            window.cancelAnimationFrame(raf)
            raf = 0
        },
    }
}
