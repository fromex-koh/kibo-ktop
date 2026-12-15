'use client'

import {useEffect} from 'react'
import {useMotionAllowed} from '@/hooks/use-scroll-scene'

// 메인 홈 부드러운 휠 스크롤 — Lenis(lerp 0.11)와 같은 방식을 라이브러리 없이 구현했다.
// 휠 한 칸(약 100px)에 화면이 한 번에 뛰면 스크롤에 맞춰 움직이는 연출(데이터 상자 축소 · 글자 차오름 · 플랫폼 격자 등)이 계단처럼
// 끊겨 보이므로, 휠 입력은 목표 위치만 옮기고 실제 위치는 프레임마다 남은 거리의 11% 씩 따라간다.
//   · 마우스 휠만 다룬다 — 키보드는 구획 이동(custom/section-keyboard-nav), 스크롤바 · 터치는 브라우저 기본 스크롤(그 사이 목표 위치를 지금 위치로 맞춘다).
//   · 안쪽에 스스로 스크롤되는 영역(메뉴 · 목록 등)이 그 방향으로 더 움직일 수 있으면 건드리지 않는다.
//   · Ctrl + 휠(확대) · 가로 휠 · 스크롤 잠금(모달 · 메뉴가 열린 동안 body[data-scroll-locked])은 건드리지 않는다.
//   · 동작 줄이기 설정이면 켜지 않는다[6.3.1].
// 사용처: custom/main-home-screen.tsx(메인 홈에만 둔다).

const LERP = 0.11
// Lenis 와 같은 시간 기준 감쇠 — 60fps 기준 한 프레임 11% 를 화면 주사율과 무관하게(120Hz 에서도 같은 속도) 맞춘다.
// 한 프레임 비율 = 1 − e^(−LERP × 60 × 지난 초).
const FPS_BASE = 60
const MS_PER_S = 1000
// 남은 거리가 이보다 작으면 멈춘다(px).
const SETTLE_PX = 0.5
// deltaMode 단위 — 1: 줄(약 16px), 2: 쪽(화면 높이).
const LINE_PX = 16
const SCROLLABLE = /(auto|scroll|overlay)/
// 다른 스크립트가 스크롤을 직접 움직이기 시작할 때(히어로 자동 진행 — custom/main-home-hero-auto) 보내는 이벤트 — 따라가기를 멈춘다.
export const SMOOTH_SCROLL_TAKEOVER_EVENT = 'main-home:scroll-takeover'

// target 에서 위로 올라가며, 그 방향으로 더 스크롤할 수 있는 안쪽 영역이 있는지.
const canScrollInside = (target: EventTarget | null, deltaY: number) => {
    const start = target instanceof Element ? target : null
    const chain = (element: Element | null): boolean => {
        if (!element || element === document.body || element === document.documentElement) return false
        if (element instanceof HTMLElement && SCROLLABLE.test(getComputedStyle(element).overflowY)) {
            const canDown = element.scrollTop + element.clientHeight < element.scrollHeight - 1
            const canUp = element.scrollTop > 0
            if ((deltaY > 0 && canDown) || (deltaY < 0 && canUp)) return true
        }
        return chain(element.parentElement)
    }
    return chain(start)
}

const MainHomeSmoothScroll = () => {
    const isMotion = useMotionAllowed()

    useEffect(() => {
        if (!isMotion) return undefined
        const state = {target: window.scrollY, current: window.scrollY, frame: 0, last: 0}
        const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight
        const step = (now: number) => {
            const seconds = state.last ? (now - state.last) / MS_PER_S : 1 / FPS_BASE
            state.last = now
            state.current += (state.target - state.current) * (1 - Math.exp(-LERP * FPS_BASE * seconds))
            const isDone = Math.abs(state.target - state.current) < SETTLE_PX
            if (isDone) state.current = state.target
            window.scrollTo({top: state.current, behavior: 'instant'})
            state.frame = isDone ? 0 : window.requestAnimationFrame(step)
            if (isDone) state.last = 0
        }
        const handleWheel = (event: WheelEvent) => {
            if (event.ctrlKey || event.defaultPrevented) return
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
            if (document.body.hasAttribute('data-scroll-locked')) return
            if (canScrollInside(event.target, event.deltaY)) return
            event.preventDefault()
            const unit = event.deltaMode === 1 ? LINE_PX : event.deltaMode === 2 ? window.innerHeight : 1
            if (!state.frame) {
                state.target = window.scrollY
                state.current = window.scrollY
            }
            state.target = Math.min(maxScroll(), Math.max(0, state.target + event.deltaY * unit))
            if (!state.frame) state.frame = window.requestAnimationFrame(step)
        }
        // 키보드 · 스크롤바 · 앵커 이동처럼 휠이 아닌 스크롤 — 따라가는 중이 아니면 목표를 지금 위치로 맞춘다.
        const handleScroll = () => {
            if (state.frame) return
            state.target = window.scrollY
            state.current = window.scrollY
        }
        // 키를 누르거나 클릭하면(페이지 이동 키 · 맨 위로 버튼 등) 따라가기를 멈추고 브라우저 · 버튼에 맡긴다.
        const handleKey = () => {
            window.cancelAnimationFrame(state.frame)
            state.frame = 0
            state.last = 0
        }
        window.addEventListener('wheel', handleWheel, {passive: false})
        window.addEventListener('scroll', handleScroll, {passive: true})
        window.addEventListener('keydown', handleKey)
        window.addEventListener('pointerdown', handleKey)
        window.addEventListener(SMOOTH_SCROLL_TAKEOVER_EVENT, handleKey)
        return () => {
            window.cancelAnimationFrame(state.frame)
            window.removeEventListener('wheel', handleWheel)
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('keydown', handleKey)
            window.removeEventListener('pointerdown', handleKey)
            window.removeEventListener(SMOOTH_SCROLL_TAKEOVER_EVENT, handleKey)
        }
    }, [isMotion])

    return null
}

export default MainHomeSmoothScroll
