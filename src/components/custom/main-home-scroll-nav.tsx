'use client'

import {useCallback, useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent} from 'react'
import {useMotionAllowed, useScrollFrame} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_SCROLL_NAV} from '@/content/main/main-home'
import {isInMainDarkZone} from '@/components/custom/main-home-dark-zone'
import {
    mainScrollNavBarClassName,
    mainScrollNavClassName,
    mainScrollNavLabelClassName,
    mainScrollNavLinkClassName,
} from '@/components/theme/main-home.variants'

// 메인 홈 왼쪽 스크롤 위치 표시 — 막대 목록 + 이름표(툴팁, 반투명 알약). 모양은 theme/main-home.variants.
//   · 막대 — 줄 12 마다 하나. 마우스를 가까이 대면 가까운 줄일수록 길어지고(종 모양 분포, 퍼짐 48px · 기본 35%),
//     올린 줄은 왼쪽부터 진하게 채워진다. 값은 매 프레임 목표로 22% 씩 다가간다(동작 줄이기면 바로). 키보드 초점도 같다.
//   · 이름표 — 하나가 올린 줄 가운데로 0.18초에 따라 움직인다.
//   · 지금 구획 — 화면 가운데 줄에 걸친 구획(막대가 진함). 히어로 고정 무대는 서비스 4종이 나오는 거리(data-services-y)를 지나면 '서비스'.
//   · 누르면 그 구획으로 스크롤한다. '서비스'는 고정 무대 안이라 히어로가 알려 준 거리로 간다.
// 구획은 MAIN_HOME_SCROLL_NAV 순서대로 — 구획을 추가하면 그 목록만 늘린다.

const {label: NAV_LABEL, items: NAV_ITEMS} = MAIN_HOME_SCROLL_NAV
const HALF = 0.5
// 막대 — 기본 길이 비율 · 퍼짐(px) · 줄 높이(px, h-3) · 목표로 다가가는 비율 · 멈춤 판정 · 채움 위치 최대(%).
const SNAV = {base: 0.35, spread: 48, row: 12, follow: 0.22, settle: 0.002, fillMax: 130}

type NavItem = (typeof NAV_ITEMS)[number]

// 이동할 문서 위치 — 서비스 안내는 히어로 맨 위 + 히어로가 잰 거리.
const targetTop = (item: NavItem) => {
    if (item.target === 'services') {
        const hero = document.getElementById('hero')
        if (!hero) return null
        const top = hero.getBoundingClientRect().top + window.scrollY
        return top + Number(hero.dataset.servicesY ?? 0)
    }
    const section = document.getElementById(item.id)
    return section ? section.getBoundingClientRect().top + window.scrollY : null
}

// 구획들의 문서 위치(위 · 아래) — 매 프레임 위치를 읽으면 같은 프레임에 히어로가 쓴 스타일 때문에 강제 레이아웃이 생겨 스크롤이
// 끊기므로, 문서 크기가 바뀔 때만 다시 잰다(캐시). 스크롤 중에는 scrollY 로만 계산한다.
type Span = {top: number; bottom: number}
let spans: Map<string, Span> | null = null
let spanObserver: ResizeObserver | null = null
const readSpans = () => {
    if (!spanObserver) {
        spanObserver = new ResizeObserver(() => {
            spans = null
        })
        spanObserver.observe(document.body)
        window.addEventListener('resize', () => {
            spans = null
        })
    }
    if (spans) return spans
    const scrollY = window.scrollY
    spans = new Map(
        NAV_ITEMS.flatMap((item): [string, Span][] => {
            const element = document.getElementById(item.target === 'services' ? 'hero' : item.id)
            if (!element) return []
            const rect = element.getBoundingClientRect()
            return [[item.id, {top: rect.top + scrollY, bottom: rect.bottom + scrollY}]]
        }),
    )
    return spans
}

// 지금 구획 — 화면 가운데 줄에 걸친 마지막 구획(서비스 안내는 히어로 안에 있어 서비스 4종이 나오는 거리로 본다 —
// 히어로의 data-docked 를 보면 같은 프레임에서 히어로보다 먼저 계산될 때 한 박자 늦는다).
const findCurrent = () => {
    const middle = window.scrollY + window.innerHeight * HALF
    const hero = document.getElementById('hero')
    const map = readSpans()
    return NAV_ITEMS.reduce<string | null>((found, item) => {
        const span = map.get(item.id)
        if (!span || span.top > middle || span.bottom <= middle) return found
        if (item.target !== 'services') return item.id
        const servicesY = Number(hero?.dataset.servicesY ?? Number.POSITIVE_INFINITY)
        return window.scrollY - span.top >= servicesY ? item.id : found
    }, null)
}

// 줄 가운데 높이(px).
const rowCenter = (index: number) => index * SNAV.row + SNAV.row * HALF

const MainHomeScrollNav = () => {
    const isMotion = useMotionAllowed()
    const [currentId, setCurrentId] = useState<string | null>(null)
    const [hoverIndex, setHoverIndex] = useState(-1)
    const barsRef = useRef<(HTMLElement | null)[]>([])
    // 막대 길이 · 채움의 지금 값과 목표값, 다가가는 프레임.
    const valueRef = useRef({length: NAV_ITEMS.map(() => SNAV.base), fill: NAV_ITEMS.map(() => 0)})
    const targetRef = useRef({length: NAV_ITEMS.map(() => SNAV.base), fill: NAV_ITEMS.map(() => 0)})
    const frameRef = useRef(0)
    const stepRef = useRef<() => void>(() => undefined)

    // 어두운 바탕 위(히어로 영상이 화면을 덮는 동안 — 히어로가 알려 준 거리 data-dark-until 전 · 플랫폼 후반 ~ 시작하기 구간)
    // — 막대 · 이름표를 흰색 계열로 바꾼다.
    const [isOnDark, setIsOnDark] = useState(false)
    const sync = useCallback(() => {
        setCurrentId(findCurrent())
        const hero = document.getElementById('hero')
        const heroTop = readSpans().get('hero')?.top
        const scrolled = heroTop === undefined ? Number.POSITIVE_INFINITY : window.scrollY - heroTop
        setIsOnDark(scrolled < Number(hero?.dataset.darkUntil ?? 0) || isInMainDarkZone(window.innerHeight * HALF))
    }, [])
    useScrollFrame(sync, true)

    // 한 프레임 — 목표로 다가가고, 아직 움직이는 막대가 있으면 다음 프레임을 잡는다.
    useEffect(() => {
        stepRef.current = () => {
            frameRef.current = 0
            const rate = isMotion ? SNAV.follow : 1
            const value = valueRef.current
            const target = targetRef.current
            const isMoving = NAV_ITEMS.reduce((moving, _, index) => {
                const length = value.length[index] + (target.length[index] - value.length[index]) * rate
                const fill = value.fill[index] + (target.fill[index] - value.fill[index]) * rate
                const isDone =
                    Math.abs(target.length[index] - length) <= SNAV.settle &&
                    Math.abs(target.fill[index] - fill) <= SNAV.settle
                value.length[index] = isDone ? target.length[index] : length
                value.fill[index] = isDone ? target.fill[index] : fill
                const bar = barsRef.current[index]
                bar?.style.setProperty('--s', value.length[index].toFixed(4))
                bar?.style.setProperty('--f', `${(value.fill[index] * SNAV.fillMax).toFixed(2)}%`)
                return moving || !isDone
            }, false)
            if (isMoving) frameRef.current = window.requestAnimationFrame(() => stepRef.current())
        }
        return () => window.cancelAnimationFrame(frameRef.current)
    }, [isMotion])

    // y: 메뉴 안 세로 위치(px), null 이면 해제 — 가까운 줄일수록 길게, 올린 줄만 채운다.
    const point = (y: number | null) => {
        const hover = y === null ? -1 : Math.min(NAV_ITEMS.length - 1, Math.max(0, Math.floor(y / SNAV.row)))
        targetRef.current = {
            length: NAV_ITEMS.map((_, index) => {
                if (y === null) return SNAV.base
                if (!isMotion) return index === hover ? 1 : SNAV.base
                const distance = y - rowCenter(index)
                return SNAV.base + (1 - SNAV.base) * Math.exp(-(distance * distance) / (SNAV.spread * SNAV.spread))
            }),
            fill: NAV_ITEMS.map((_, index) => (index === hover ? 1 : 0)),
        }
        setHoverIndex(hover)
        if (!frameRef.current) frameRef.current = window.requestAnimationFrame(() => stepRef.current())
    }

    const handlePointerMove = (event: PointerEvent<HTMLElement>) =>
        point(event.clientY - event.currentTarget.getBoundingClientRect().top)
    const handleFocus = (event: FocusEvent<HTMLElement>) => {
        const index = Number(event.target.closest<HTMLElement>('[data-index]')?.dataset.index ?? -1)
        if (index >= 0) point(rowCenter(index))
    }

    const handleClick = (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
        const top = targetTop(item)
        if (top === null) return
        event.preventDefault()
        window.scrollTo({top, behavior: isMotion ? 'smooth' : 'auto'})
    }

    const hoverItem = NAV_ITEMS[hoverIndex]

    return (
        <nav
            aria-label={NAV_LABEL}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => point(null)}
            onFocus={handleFocus}
            onBlur={() => point(null)}
            data-on-dark={isOnDark || undefined}
            className={mainScrollNavClassName}
        >
            {/* 이름표 — 올린 줄 가운데에 하나만(꾸밈 — 링크 이름은 aria-label 이 전한다). */}
            <span
                aria-hidden="true"
                data-on={hoverItem ? true : undefined}
                style={{top: `${rowCenter(Math.max(0, hoverIndex))}px`}}
                className={mainScrollNavLabelClassName}
            >
                {hoverItem?.label}
            </span>
            {NAV_ITEMS.map((item, index) => (
                <a
                    key={item.id}
                    href={`#${item.id}`}
                    data-index={index}
                    aria-label={item.label}
                    aria-current={currentId === item.id ? 'location' : undefined}
                    onClick={(event) => handleClick(event, item)}
                    className={mainScrollNavLinkClassName}
                >
                    <span
                        ref={(element) => void (barsRef.current[index] = element)}
                        aria-hidden="true"
                        className={mainScrollNavBarClassName}
                    />
                </a>
            ))}
        </nav>
    )
}

export default MainHomeScrollNav
