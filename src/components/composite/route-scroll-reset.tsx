'use client'

import {useLayoutEffect} from 'react'
import {usePathname} from 'next/navigation'

// 라우트 스크롤 처리 — 링크로 이동하면 맨 위에서 시작하고, 브라우저 뒤로 · 앞으로 가기면 떠날 때의 위치로 돌아간다.
//   · hash 가 있는 링크는 브라우저의 앵커 이동을 그대로 둔다.
//   · 위치는 화면 주소(경로 + 쿼리)별로 탭이 열려 있는 동안만 기억한다(새로고침하면 맨 위).
//   · 메인 홈 ↔ 서브 화면처럼 레이아웃이 바뀌어 이 컴포넌트가 새로 그려져도 이어지도록 기억은 모듈에 둔다.

// popstate 뒤 이 시간 안에 화면이 바뀌어야 뒤로 · 앞으로 가기로 본다(ms) — hash 만 바뀐 popstate 가 다음 이동에 섞이지 않게 한다.
const POP_NAVIGATION_WINDOW_MS = 1500
// 복원 위치에 닿을 때까지 다시 맞추는 최대 프레임 수(약 1초) — 화면 높이가 늦게 늘어나는 경우를 기다린다.
const RESTORE_MAX_FRAMES = 60
const RESTORE_TOLERANCE_PX = 1

const scrollMemory = {
    positions: new Map<string, number>(),
    currentKey: '',
    popAt: 0,
}

const getRouteKey = () => `${window.location.pathname}${window.location.search}`

const isPopNavigation = () => performance.now() - scrollMemory.popAt < POP_NAVIGATION_WINDOW_MS

if (typeof window !== 'undefined') {
    // 브라우저가 뒤로 가기 순간 옛 화면 높이로 위치를 잘라 버리지 않도록 복원은 이 컴포넌트가 맡는다.
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', () => {
        scrollMemory.popAt = performance.now()
    })
    window.addEventListener(
        'scroll',
        () => {
            // 뒤로 가기 직후 화면이 바뀌기 전의 스크롤은 떠나는 화면의 기억을 덮어쓰지 않는다.
            if (!scrollMemory.currentKey || isPopNavigation()) return
            scrollMemory.positions.set(scrollMemory.currentKey, window.scrollY)
        },
        {passive: true},
    )
}

const scrollToTop = () => window.scrollTo({top: 0, left: 0, behavior: 'instant'})

const RouteScrollReset = () => {
    const pathname = usePathname()

    useLayoutEffect(() => {
        const key = getRouteKey()
        const savedTop = scrollMemory.positions.get(key)
        const isRestore = isPopNavigation() && savedTop !== undefined
        scrollMemory.currentKey = key

        if (!isRestore && window.location.hash) return undefined

        // 라우트 전환 직후에는 Next 의 새 화면 반영과 스크롤 처리가 순서대로 일어날 수 있어 프레임마다 다시 맞춘다.
        //   · 새 이동: 두 프레임 동안 맨 위로.
        //   · 복원: 저장한 위치에 닿을 때까지(최대 RESTORE_MAX_FRAMES).
        const target = isRestore ? savedTop : 0
        const maxFrames = isRestore ? RESTORE_MAX_FRAMES : 2
        const frame = {id: 0, count: 0}
        const apply = () => {
            if (isRestore) window.scrollTo({top: target, left: 0, behavior: 'instant'})
            else scrollToTop()
            frame.count += 1
            const isReached = isRestore && Math.abs(window.scrollY - target) <= RESTORE_TOLERANCE_PX
            const isDone = isReached || frame.count >= maxFrames
            // 다 맞춘 뒤에야 뒤로 가기 표시를 지운다 — 개발 모드(StrictMode)에서 effect 가 두 번 돌아도 두 번째가 복원을 이어받는다.
            if (isDone) scrollMemory.popAt = 0
            frame.id = isDone ? 0 : window.requestAnimationFrame(apply)
        }
        frame.id = window.requestAnimationFrame(apply)

        return () => window.cancelAnimationFrame(frame.id)
    }, [pathname])

    return null
}

export default RouteScrollReset
