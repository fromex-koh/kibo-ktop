// 메인 홈 ④ 플랫폼 — 서비스 세로 카드 도형의 자동 재생(마우스 반응 없음).
// 그리기가 끝난 뒤(구획 data-settled)부터 동작한다. 카드 · 글자는 그대로 두고 도형만 바꾼다(꾸밈 — 화면 읽기와 무관).
//   기술평가  바늘이 게이지 위를 움직이고 바늘이 가리키는 구간이 밝아진다
//   특허평가  차례로 다른 막대가 강조 막대가 되고 점이 그 위로 옮겨 간다
//   K-BIGx    차례로 한 조각이 강조색이 되며 바깥으로 살짝 나온다
//   탄소중립  끝점이 추세선을 따라 움직이고 그 아래 막대가 밝아진다
// 자동 재생 — 세로 카드가 정사각형으로 줄기 시작할 때부터 확대 초반까지 네 도형이 아래 동작을 스스로 반복한다.
// 좌표는 도형 viewBox(240 × 170) 기준 — custom/main-home-gallery.tsx 의 도형 좌표와 같다. 쓰는 곳: custom/main-home-gallery.tsx

type Controller = {
    svg: SVGSVGElement
    card: HTMLElement
    go: (value: number) => void
    reset: () => void
    sequence: readonly number[]
    step: number
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const setOn = (list: readonly Element[], index: number) =>
    list.forEach((element, i) => element.toggleAttribute('data-on', i === index))
const setVar = (element: Element | null, name: string, value: string | null) => {
    if (!(element instanceof SVGElement)) return
    if (value === null) element.style.removeProperty(name)
    else element.style.setProperty(name, value)
}

// 게이지 — 바늘 각도 왼쪽 0° ~ 오른쪽 180°, 구간 3개(60°씩). 원래 = 80°(가운데 구간).
const GAUGE = {slice: 60, initial: 1, sequence: [150, 30, 80]}
// 막대 9개(x = 16 + 24i) · 점 = 원래 강조 막대(i = 3, 높이 104) 위.
const BARS = {heights: [140, 128, 116, 104, 92, 80, 68, 56, 44], step: 24, hot: 3, sequence: [6, 1, 8, 3]}
// 원형 — 조각 경계(12시부터 시계 방향, 도) · 튀어나오는 거리.
const DONUT = {bounds: [0, 180, 258, 316, 360], push: 4, sequence: [1, 2, 3, 0]}
// 추세선 — 선의 x 범위 36 ~ 204 · 끝점 원래 자리(204, 112) · 막대 간격 42 · 선 따라 옮기는 시간(ms) · 길이 탐색 횟수.
const TREND = {
    from: 36,
    to: 204,
    endY: 112,
    barStep: 42,
    bars: 4,
    tween: 900,
    search: 18,
    sequence: [120, 36, 162, 204],
}

const createGauge = (svg: SVGSVGElement) => {
    const segments = Array.from(svg.querySelectorAll('.gx-seg'))
    const needle = svg.querySelector('.gx-needle')
    const go = (angle: number) => {
        setVar(needle, '--ang', `${angle.toFixed(1)}deg`)
        setOn(segments, Math.min(2, Math.floor(angle / GAUGE.slice)))
    }
    return {
        go,
        reset: () => {
            setVar(needle, '--ang', null)
            setOn(segments, GAUGE.initial)
        },
        sequence: GAUGE.sequence,
    }
}

const createBars = (svg: SVGSVGElement) => {
    const bars = Array.from(svg.querySelectorAll('.gx-bar'))
    const dot = svg.querySelector('.gx-dot')
    const hotHeight = BARS.heights[BARS.hot] ?? 0
    const go = (index: number) => {
        setOn(bars, index)
        setVar(dot, '--dx', `${(index - BARS.hot) * BARS.step}px`)
        setVar(dot, '--dy', `${hotHeight - (BARS.heights[index] ?? hotHeight)}px`)
    }
    return {
        go,
        reset: () => {
            setOn(bars, BARS.hot)
            setVar(dot, '--dx', null)
            setVar(dot, '--dy', null)
        },
        sequence: BARS.sequence,
    }
}

const createDonut = (svg: SVGSVGElement) => {
    const slices = Array.from(svg.querySelectorAll('.gx-slice'))
    const go = (picked: number) =>
        slices.forEach((slice, index) => {
            const mid = (((DONUT.bounds[index] ?? 0) + (DONUT.bounds[index + 1] ?? 0)) / 2) * (Math.PI / 180)
            const isOn = index === picked
            slice.toggleAttribute('data-on', isOn)
            if (slice instanceof SVGElement) {
                slice.style.transform = isOn
                    ? `translate(${(Math.sin(mid) * DONUT.push).toFixed(2)}px, ${(-Math.cos(mid) * DONUT.push).toFixed(2)}px)`
                    : ''
            }
        })
    return {
        go,
        // 원래 모습 — 첫 조각만 강조하고 튀어나옴은 없앤다.
        reset: () =>
            slices.forEach((slice, index) => {
                slice.toggleAttribute('data-on', index === 0)
                if (slice instanceof SVGElement) slice.style.transform = ''
            }),
        sequence: DONUT.sequence,
    }
}

const createTrend = (svg: SVGSVGElement) => {
    const line = svg.querySelector('.gx-line')
    const dot = svg.querySelector('.gx-dot')
    const bars = Array.from(svg.querySelectorAll('.gx-bar'))
    if (!(line instanceof SVGPathElement)) return null
    const total = line.getTotalLength()
    let raf = 0
    let currentX: number = TREND.to
    // 선 위에서 x 에 해당하는 점 — 길이를 이분법으로 찾는다.
    const pointAtX = (x: number) => {
        const range = Array.from({length: TREND.search}).reduce<{lo: number; hi: number}>(
            ({lo, hi}) => {
                const mid = (lo + hi) / 2
                return line.getPointAtLength(mid).x < x ? {lo: mid, hi} : {lo, hi: mid}
            },
            {lo: 0, hi: total},
        )
        return line.getPointAtLength((range.lo + range.hi) / 2)
    }
    const put = (x: number) => {
        const point = pointAtX(clamp(x, TREND.from, TREND.to))
        currentX = point.x
        setVar(dot, '--dx', `${(point.x - TREND.to).toFixed(2)}px`)
        setVar(dot, '--dy', `${(point.y - TREND.endY).toFixed(2)}px`)
        setOn(bars, Math.round(clamp((point.x - TREND.from) / TREND.barStep, 0, TREND.bars)))
    }
    const stopTween = () => {
        window.cancelAnimationFrame(raf)
        raf = 0
        svg.removeAttribute('data-tween')
    }
    return {
        // 자동 재생 — 직선이 아니라 선을 따라 움직이도록 매 프레임 위치를 계산한다.
        go: (x: number) => {
            stopTween()
            const from = currentX
            svg.setAttribute('data-tween', '')
            const startedAt = performance.now()
            const frame = (now: number) => {
                const t = clamp((now - startedAt) / TREND.tween, 0, 1)
                put(lerp(from, x, easeInOut(t)))
                if (t < 1) raf = window.requestAnimationFrame(frame)
                else stopTween()
            }
            raf = window.requestAnimationFrame(frame)
        },
        reset: () => {
            stopTween()
            currentX = TREND.to
            setVar(dot, '--dx', null)
            setVar(dot, '--dy', null)
            setOn(bars, -1)
        },
        sequence: TREND.sequence,
    }
}

const FACTORIES = {gauge: createGauge, bars: createBars, donut: createDonut, trend: createTrend} as const
const isArt = (value: string | undefined): value is keyof typeof FACTORIES => value !== undefined && value in FACTORIES

// 자동 재생 — 1.6초마다 다음 값으로 · 카드마다 0.18초씩 늦게.
const AUTO = {interval: 1600, stagger: 180}

export const createGalleryArt = (section: HTMLElement) => {
    const controllers = Array.from(section.querySelectorAll<HTMLElement>('[data-tall]')).flatMap(
        (card): Controller[] => {
            const svg = card.querySelector('svg')
            const kind = svg?.dataset.art
            if (!svg || !isArt(kind)) return []
            const parts = FACTORIES[kind](svg)
            return parts ? [{...parts, svg, card, step: 0}] : []
        },
    )
    let interval = 0
    let timers: number[] = []
    const tick = () => {
        timers = controllers.map((controller, index) =>
            window.setTimeout(() => {
                controller.go(controller.sequence[controller.step % controller.sequence.length] ?? 0)
                controller.step += 1
            }, index * AUTO.stagger),
        )
    }
    const stopAuto = () => {
        if (!interval) return
        window.clearInterval(interval)
        interval = 0
        timers.forEach((timer) => window.clearTimeout(timer))
        timers = []
        controllers.forEach((controller) => controller.svg.removeAttribute('data-auto'))
        controllers.forEach((controller) => controller.reset())
    }
    const startAuto = () => {
        if (interval) return
        controllers.forEach((controller) => {
            controller.step = 0
            // 자동 재생 중 표시 — 바늘 · 점이 천천히 움직인다(globals 의 [data-auto]).
            controller.svg.setAttribute('data-auto', '')
        })
        tick()
        interval = window.setInterval(tick, AUTO.interval)
    }

    return {
        // 자동 재생 구간인지 알려 준다(탭이 가려진 동안은 멈춘다).
        setAuto: (isOn: boolean) => (isOn && !document.hidden ? startAuto() : stopAuto()),
        destroy: () => {
            stopAuto()
            controllers.forEach((controller) => controller.reset())
        },
    }
}
