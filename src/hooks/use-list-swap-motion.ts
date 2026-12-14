'use client'

import {useCallback, useLayoutEffect, useRef} from 'react'

// 목록의 항목 구성이 바뀔 때(기업 ↔ 기관 전환) 항목이 들고나는 모션 — FLIP 방식(이전 자리를 재 두고 차이만큼 되돌려 재생).
//   · 빠지는 항목: 원래 자리에 떼어 둔 채(레이아웃에서는 바로 빠진다) 아래로 8px 내려가며 흐려진다(0.22초).
//   · 들어오는 항목: 위 8px · 흐림 6px · 투명에서 제자리로 온다(이동 0.38초 easeOutExpo, 투명 · 흐림 0.22초).
//   · 남는 항목: 바뀐 자리와의 차이만큼 되돌려 둔 뒤 제자리로 미끄러진다(0.38초 easeOutExpo).
// 항목은 data-swap-key 로 식별한다. 목록 요소(반환하는 ref 를 단 요소)는 position: relative 여야 한다 — 빠지는 항목을 목록 기준으로 떼어 둔다.
// 위치는 offsetLeft · offsetTop 을 offsetParent 사슬로 더한 값(레이아웃 기준, transform · 스크롤 영향 없음)으로 잰다.
// 목록 안 거리만 재면, 가운데 정렬된 넓은 헤더 GNB 처럼 항목 수가 바뀔 때 목록째 옮겨 가는 이동이 빠져 항목이 순간 이동해 보인다.
// 숨겨진 목록(display: none)과 prefers-reduced-motion 에서는 모션 없이 바로 바뀐다[6.3.1].

const SWAP_KEY_ATTRIBUTE = 'data-swap-key'
const MOVE_DURATION_MS = 380
const FADE_DURATION_MS = 220
const MOVE_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)'
const FADE_EASING = 'ease-out'
const SHIFT_PX = 8
const BLUR_PX = 6

// left · top 은 레이아웃 위치(getLayoutOrigin 기준)다.
type ItemSnapshot = {element: HTMLElement; left: number; top: number; width: number}
type LayoutOrigin = {left: number; top: number}

const getItems = (container: HTMLElement) =>
    [...container.children].filter(
        (child): child is HTMLElement => child instanceof HTMLElement && child.hasAttribute(SWAP_KEY_ATTRIBUTE),
    )

// 요소의 레이아웃 위치 — offsetParent 를 따라 올라가며 offsetLeft · offsetTop 을 더한다.
const getLayoutOrigin = (element: HTMLElement) => {
    const origin = {left: 0, top: 0}
    let current: Element | null = element
    while (current instanceof HTMLElement) {
        origin.left += current.offsetLeft
        origin.top += current.offsetTop
        current = current.offsetParent
    }
    return origin
}

const takeSnapshot = (container: HTMLElement) => {
    const origin = getLayoutOrigin(container)
    return new Map(
        getItems(container).map((element) => [
            element.getAttribute(SWAP_KEY_ATTRIBUTE) ?? '',
            {
                element,
                left: origin.left + element.offsetLeft,
                top: origin.top + element.offsetTop,
                width: element.offsetWidth,
            },
        ]),
    )
}

// 빠지는 항목 — React 가 이미 떼어 낸 요소를 원래 자리에 다시 붙여(조작 · 보조기기에서는 빼고) 흐리게 지운다.
const playExit = (container: HTMLElement, origin: LayoutOrigin, {element, left, top, width}: ItemSnapshot) => {
    element.removeAttribute(SWAP_KEY_ATTRIBUTE)
    element.setAttribute('aria-hidden', 'true')
    element.inert = true
    Object.assign(element.style, {
        position: 'absolute',
        left: `${left - origin.left}px`,
        top: `${top - origin.top}px`,
        width: `${width}px`,
        margin: '0',
        pointerEvents: 'none',
    })
    container.append(element)
    // 다시 붙인 요소는 등장 CSS 애니메이션이 처음부터 재생돼, 들어오는 항목과 겹쳐 글자가 두 겹으로 보인다. 취소한다.
    element.getAnimations().forEach((animation) => animation.cancel())
    const exit = element.animate(
        [
            {opacity: 1, translate: '0 0', filter: 'blur(0)'},
            {opacity: 0, translate: `0 ${SHIFT_PX}px`, filter: `blur(${BLUR_PX}px)`},
        ],
        {duration: FADE_DURATION_MS, easing: FADE_EASING, fill: 'forwards'},
    )
    exit.finished.then(() => element.remove()).catch(() => element.remove())
}

// 들어오는 항목 — 열 때의 등장 연출(CSS 애니메이션 · 순서 지연)이 걸려 있으면 걷고 전환 모션만 재생한다.
const playEnter = (element: HTMLElement) => {
    element.getAnimations().forEach((animation) => animation.cancel())
    element.animate([{translate: `0 -${SHIFT_PX}px`}, {translate: '0 0'}], {
        duration: MOVE_DURATION_MS,
        easing: MOVE_EASING,
    })
    element.animate(
        [
            {opacity: 0, filter: `blur(${BLUR_PX}px)`},
            {opacity: 1, filter: 'blur(0)'},
        ],
        {duration: FADE_DURATION_MS, easing: FADE_EASING},
    )
}

const playMove = (element: HTMLElement, origin: LayoutOrigin, previous: ItemSnapshot) => {
    const deltaX = previous.left - (origin.left + element.offsetLeft)
    const deltaY = previous.top - (origin.top + element.offsetTop)
    if (!deltaX && !deltaY) return
    element.animate([{translate: `${deltaX}px ${deltaY}px`}, {translate: '0 0'}], {
        duration: MOVE_DURATION_MS,
        easing: MOVE_EASING,
    })
}

const playSwap = (container: HTMLElement, previous: Map<string, ItemSnapshot>) => {
    const origin = getLayoutOrigin(container)
    const items = getItems(container)
    const currentKeys = new Set(items.map((element) => element.getAttribute(SWAP_KEY_ATTRIBUTE) ?? ''))

    previous.forEach((snapshot, key) => {
        if (!currentKeys.has(key)) playExit(container, origin, snapshot)
    })
    items.forEach((element) => {
        const before = previous.get(element.getAttribute(SWAP_KEY_ATTRIBUTE) ?? '')
        if (!before) {
            playEnter(element)
            return
        }
        playMove(element, origin, before)
    })
}

// swapKey(예: userType)가 바뀐 렌더에서만 모션을 재생한다. 반환하는 callback ref 를 목록 요소에 단다.
//   · 목록이 화면에 붙는 순간(포털 · Sheet 처럼 부모보다 늦게 붙는 경우 포함) 첫 '이전 자리'를 재고, 크기가 바뀔 때마다
//     (창 크기 · 아코디언 펼침 · 글꼴 로딩) 다시 잰다 — 렌더 없이 자리가 바뀌어도 다음 전환의 기준이 맞다.
//   · 전환이 아닌 렌더마다도 다시 잰다.
export const useListSwapMotion = (swapKey: string) => {
    const containerRef = useRef<HTMLElement | null>(null)
    const snapshotRef = useRef<Map<string, ItemSnapshot>>(new Map())
    const swapKeyRef = useRef(swapKey)

    useLayoutEffect(() => {
        const isSwap = swapKeyRef.current !== swapKey
        swapKeyRef.current = swapKey
        const container = containerRef.current
        if (!container) return

        const canAnimate =
            isSwap && container.offsetParent !== null && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (canAnimate) playSwap(container, snapshotRef.current)

        snapshotRef.current = takeSnapshot(container)
    })

    return useCallback((container: HTMLElement | null) => {
        containerRef.current = container
        if (!container) return

        snapshotRef.current = takeSnapshot(container)
        const observer = new ResizeObserver(() => {
            snapshotRef.current = takeSnapshot(container)
        })
        observer.observe(container)
        return () => {
            observer.disconnect()
            containerRef.current = null
        }
    }, [])
}
