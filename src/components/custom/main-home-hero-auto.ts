'use client'

import {useEffect, type RefObject} from 'react'
import {SMOOTH_SCROLL_TAKEOVER_EVENT} from '@/components/custom/main-home-smooth-scroll'

// 메인 홈 ① 히어로 자동 진행 — 첫 화면에서 아래로 한 번 스크롤하면 영상 장면 → 하얀 막 · 슬로건 → 노트북 → 서비스 화면 시작까지
// 이어서 재생한다(고객사 요청: 스크롤 양만큼만 움직이면 한 장면에 오래 머물고, 노트북이 반쯤 열린 채 멈춘다).
//   · 아래로: 영상 구간(첫 화면 ~ 노트북 직전)에서 AUTO_ON(px) 을 넘으면 영상 구간은 같은 빠르기로(INTRO_SEC), 노트북 구간은 그 빠르기에서
//     이어 받아 끝에서 부드럽게 멈춘다(AUTO_SEC — 속도가 끊기지 않게 Hermite 곡선).
//   · 위로: 영상 구간 안이면 맨 위(첫 화면)까지(INTRO_UP_SEC), 노트북 구간 안이면 노트북 직전(하얀 막 + 슬로건)까지 되감는다.
//   · 재생은 스크롤 위치를 프레임마다 옮기는 것뿐 — 장면은 히어로 render 가 스크롤 위치로 그대로 그린다.
//   · 재생 중 휠 · 터치 · 스크롤 키 입력은 무시한다(중간 상태로 멈추지 않게). 무엇이든 누르면(목록 · 왼쪽 메뉴 · 스크롤 안내) 재생을 멈추고 그 이동에 맡긴다.
//   · 사용자가 직접 스크롤했을 때만 건다 — 버튼이 움직이는 스크롤(목록 · 왼쪽 메뉴 · 스크롤 안내)은 그대로 지나간다.
//   · 동작 줄이기면 켜지 않는다(히어로가 일반 흐름이다)[6.3.1].
// 사용처: custom/main-home-hero.tsx

// 자동 재생이 걸리는 거리(px) · 재생 길이(초, PC · 모바일).
const AUTO_ON = 12
const AUTO_SEC = {pc: 2.6, mobile: 2.2}
const INTRO_SEC = {pc: 2.4, mobile: 2.0}
const INTRO_UP_SEC = {pc: 1.2, mobile: 1.0}
// 영상 구간 출발 가속 시간(초) · 노트북 직전으로 보는 거리(px) · 가장 짧은 재생(초).
const INTRO_ACCEL = 0.3
const INTRO_NEAR = 24
const MIN_SEC = {intro: 0.5, laptop: 0.6}
// 재생 직후 남은 관성 입력으로 곧바로 반대 재생이 걸리지 않게 기다리는 시간(ms) · 직접 스크롤로 보는 입력 뒤 시간(ms).
const AUTO_COOL_MS = 300
const INPUT_WINDOW_MS = 400
// 새로고침으로 노트북 구간 중간에 놓였으면 잠시 뒤 서비스 화면 시작으로 정리한다(ms — 영상 구간은 그대로).
const RESTORE_DELAY_MS = 600
const MS_PER_S = 1000
// 재생 중 막는 키(스크롤 키).
const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '])

type HeroSpan = {intro: number; rise: number; zoom: number; dock: number; isMobile: boolean}
type Ease = (t: number) => number

// 처음부터 바로 움직이고 끝에서 부드럽게 멈춘다(sine).
const easeSine: Ease = (t) => -(Math.cos(Math.PI * t) - 1) / 2

// 시간 0 ~ 1 → 거리 0 ~ 1. 영상 구간(introSec 동안 introDist): 출발 가속 뒤 같은 빠르기 ·
// 노트북 구간(laptopSec 동안 laptopDist): 그 빠르기에서 출발해 멈춤.
const introEase = (introSec: number, introDist: number, laptopSec: number, laptopDist: number): Ease => {
    const accel = Math.min(INTRO_ACCEL, introSec / 2)
    const speed = introDist / (introSec - accel / 2)
    const total = introSec + laptopSec
    const distance = introDist + laptopDist
    const startSlope = Math.min(speed * laptopSec, 3 * laptopDist)
    return (progress) => {
        const t = progress * total
        if (t <= accel) return (speed * t * t) / (2 * accel) / distance
        if (t <= introSec) return ((speed * accel) / 2 + speed * (t - accel)) / distance
        const u = Math.min(1, (t - introSec) / laptopSec)
        const x = introDist + (-2 * u ** 3 + 3 * u ** 2) * laptopDist + (u ** 3 - 2 * u ** 2 + u) * startSlope
        return Math.min(1, x / distance)
    }
}

const useHeroAutoScroll = (
    rootRef: RefObject<HTMLElement | null>,
    geometryRef: RefObject<HeroSpan | null>,
    isMotion: boolean,
) => {
    useEffect(() => {
        if (!isMotion) return undefined
        const state = {frame: 0, isBusy: false, coolUntil: 0, lastInput: 0, lastY: window.scrollY, dir: 1}

        const stop = () => {
            window.cancelAnimationFrame(state.frame)
            state.frame = 0
            state.isBusy = false
        }
        // to 까지 seconds 동안 ease 곡선으로 스크롤한다.
        const play = (to: number, seconds: number, ease: Ease) => {
            stop()
            // 휠 스크롤을 따라가던 부드러운 스크롤을 멈춘다 — 둘이 같은 프레임에 위치를 다투지 않게.
            window.dispatchEvent(new Event(SMOOTH_SCROLL_TAKEOVER_EVENT))
            state.isBusy = true
            const from = window.scrollY
            const start = performance.now()
            const step = (now: number) => {
                const progress = Math.min(1, (now - start) / (seconds * MS_PER_S))
                window.scrollTo({top: from + (to - from) * ease(progress), behavior: 'instant'})
                if (progress < 1) {
                    state.frame = window.requestAnimationFrame(step)
                    return
                }
                state.frame = 0
                state.isBusy = false
                state.coolUntil = performance.now() + AUTO_COOL_MS
            }
            state.frame = window.requestAnimationFrame(step)
        }

        const check = (isRestore: boolean) => {
            const root = rootRef.current
            const g = geometryRef.current
            if (!root || !g || state.isBusy || performance.now() < state.coolUntil) return
            if (document.body.hasAttribute('data-scroll-locked')) return
            const y = window.scrollY
            const top = root.getBoundingClientRect().top + y
            const laptopStart = top + g.intro
            const laptopEnd = laptopStart + g.rise + g.zoom + g.dock
            const laptopSec = g.isMobile ? AUTO_SEC.mobile : AUTO_SEC.pc
            // 영상 구간 — 새로고침 정리(isRestore)는 건드리지 않는다.
            if (!isRestore && y > top + AUTO_ON && y <= laptopStart + AUTO_ON) {
                if (state.dir < 0) {
                    const upSec = g.isMobile ? INTRO_UP_SEC.mobile : INTRO_UP_SEC.pc
                    play(top, Math.max(MIN_SEC.intro, (upSec * (y - top)) / g.intro), easeSine)
                    return
                }
                const introDist = Math.max(0, laptopStart - y)
                const laptopDist = laptopEnd + 1 - Math.max(y, laptopStart)
                if (introDist < INTRO_NEAR) {
                    play(laptopEnd + 1, laptopSec, easeSine)
                    return
                }
                const introSec = Math.max(
                    MIN_SEC.intro,
                    ((g.isMobile ? INTRO_SEC.mobile : INTRO_SEC.pc) * introDist) / g.intro,
                )
                play(laptopEnd + 1, introSec + laptopSec, introEase(introSec, introDist, laptopSec, laptopDist))
                return
            }
            // 노트북 구간 — 움직인 방향으로 마저 재생한다(중간에서 시작하면 남은 만큼만).
            if (y <= laptopStart + AUTO_ON || y >= laptopEnd - AUTO_ON) return
            const to = state.dir > 0 ? laptopEnd + 1 : laptopStart
            play(to, Math.max(MIN_SEC.laptop, (laptopSec * Math.abs(to - y)) / (laptopEnd - laptopStart)), easeSine)
        }

        const handleScroll = () => {
            const y = window.scrollY
            if (y !== state.lastY) state.dir = y > state.lastY ? 1 : -1
            state.lastY = y
            if (state.isBusy || performance.now() - state.lastInput > INPUT_WINDOW_MS) return
            check(false)
        }
        // 직접 스크롤 입력 — 재생 중이면 막는다(휠은 부드러운 스크롤보다 먼저 받아야 하므로 capture).
        const handleInput = (event: Event) => {
            state.lastInput = performance.now()
            if (state.isBusy && event.cancelable) event.preventDefault()
        }
        const handleKey = (event: KeyboardEvent) => {
            if (!SCROLL_KEYS.has(event.key)) return
            // 입력 칸 · 버튼 안의 키(스페이스 누름 등)는 그대로 둔다.
            const target = event.target
            if (
                target instanceof Element &&
                target !== document.body &&
                target.closest('input,textarea,select,button,a')
            )
                return
            handleInput(event)
        }
        // 무엇이든 누르면 재생을 멈추고 그 동작(목록 · 메뉴 · 스크롤바)에 맡긴다.
        const handlePointer = () => {
            if (state.isBusy) stop()
        }
        const restoreId = window.setTimeout(() => check(true), RESTORE_DELAY_MS)

        window.addEventListener('scroll', handleScroll, {passive: true})
        window.addEventListener('wheel', handleInput, {capture: true, passive: false})
        window.addEventListener('touchmove', handleInput, {capture: true, passive: false})
        window.addEventListener('keydown', handleKey, {capture: true})
        window.addEventListener('pointerdown', handlePointer)
        return () => {
            stop()
            window.clearTimeout(restoreId)
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('wheel', handleInput, {capture: true})
            window.removeEventListener('touchmove', handleInput, {capture: true})
            window.removeEventListener('keydown', handleKey, {capture: true})
            window.removeEventListener('pointerdown', handlePointer)
        }
    }, [rootRef, geometryRef, isMotion])
}

export default useHeroAutoScroll
