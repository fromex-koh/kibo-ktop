'use client'

import {useCallback, useEffect, useRef, useState} from 'react'
import {useMotionAllowed, useScrollFrame} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_SCROLL_CUE, MAIN_HOME_SCROLL_NAV} from '@/content/main/main-home'
import {isInMainDarkZone} from '@/components/custom/main-home-dark-zone'
import {
    mainScrollCueClassName,
    mainScrollCueMouseClassName,
    mainScrollCueTextClassName,
    mainScrollCueWheelClassName,
} from '@/components/theme/main-home.variants'

// 메인 홈 스크롤 안내 — 화면 아래 가운데 마우스 모양 + 'SCROLL' 글자(고객사 요청). 모양 · 움직임은 theme/main-home.variants · styles/main-home.css.
//   · 누르면 지금 위치보다 아래에 있는 첫 멈출 곳으로 간다 — 서비스 화면(히어로가 알려 준 거리) · 평가 · 분석 · 데이터 · 플랫폼 · 시작하기 맨 위.
//     더 갈 곳이 없으면(시작하기 이후) 숨는다.
//   · 색 — 바탕과 반대: 히어로 영상 위 · 어두운 구간(플랫폼 후반 ~ 시작하기)은 흰색, 그 밖은 진한 글자색. 밝은 바탕에서는 흰 테두리 그림자가 없다.
//   · 움직임 — 처음 들어왔을 때와 스크롤을 멈추고 1초 뒤마다 3번(4.8초): 안내가 살짝 내려갔다 오고 · 휠이 굴러 내려가고 · 글자가 흐려졌다 돌아온 뒤 멈춘다[6.2.2]. 동작 줄이기면 그리지 않는다(히어로가 일반 흐름)[6.3.1].
// 사용처: custom/main-home-screen.tsx

const {items: NAV_ITEMS} = MAIN_HOME_SCROLL_NAV
// 스크롤을 멈춘 뒤 다시 움직이기까지(ms) · 지금 위치와 같은 멈출 곳으로 보는 거리(px) · 서비스 화면 전으로 보는 여유(px).
const NUDGE_DELAY_MS = 1000
const STOP_GAP = 10
const SERVICES_MARGIN = 40
// 바탕색을 볼 줄 — 화면 아래에서 이만큼 위(px, 안내가 놓인 높이).
const LINE_FROM_BOTTOM = 40

type Stops = {list: number[]; services: number; heroTop: number; darkUntil: number}

// 멈출 곳(문서 위치) — 문서 크기가 바뀔 때만 다시 잰다.
const measureStops = (): Stops | null => {
    const hero = document.getElementById('hero')
    if (!hero?.dataset.servicesY) return null
    const scrollY = window.scrollY
    const heroTop = hero.getBoundingClientRect().top + scrollY
    const services = heroTop + Number(hero.dataset.servicesY)
    const max = document.documentElement.scrollHeight - window.innerHeight
    const sections = NAV_ITEMS.filter((item) => item.target === 'section' && item.id !== 'hero').flatMap((item) => {
        const element = document.getElementById(item.id)
        return element ? [element.getBoundingClientRect().top + scrollY] : []
    })
    const list = [services, ...sections].map((value) => Math.round(Math.min(value, max))).sort((a, b) => a - b)
    return {list, services, heroTop, darkUntil: heroTop + Number(hero.dataset.darkUntil ?? 0)}
}

const MainHomeScrollCue = () => {
    const isMotion = useMotionAllowed()
    const buttonRef = useRef<HTMLButtonElement>(null)
    const stopsRef = useRef<Stops | null>(null)
    const [view, setView] = useState({isOff: true, isOnDark: true, isBeforeServices: true})

    const sync = useCallback(() => {
        stopsRef.current ??= measureStops()
        const stops = stopsRef.current
        if (!stops) return
        const y = window.scrollY
        const lineY = window.innerHeight - LINE_FROM_BOTTOM
        const next = {
            isOff: !stops.list.some((stop) => stop > y + STOP_GAP),
            // 영상 위(첫 영상 구간 · 노트북 뒤로 영상이 다시 보이는 동안 — 히어로가 data-video-under-cue 로 알려 준다) · 어두운 구간.
            isOnDark:
                y < stops.darkUntil ||
                Boolean(document.getElementById('hero')?.hasAttribute('data-video-under-cue')) ||
                isInMainDarkZone(lineY),
            isBeforeServices: y < stops.services - SERVICES_MARGIN,
        }
        // 값이 바뀔 때만 다시 그린다(매 스크롤 프레임마다 그리지 않게).
        setView((prev) =>
            prev.isOff === next.isOff &&
            prev.isOnDark === next.isOnDark &&
            prev.isBeforeServices === next.isBeforeServices
                ? prev
                : next,
        )
    }, [])
    useScrollFrame(sync, isMotion)

    // 문서 크기가 바뀌면(히어로가 치수를 잰 뒤 · 화면 크기 변경) 멈출 곳을 다시 잰다.
    useEffect(() => {
        if (!isMotion) return undefined
        const observer = new ResizeObserver(() => {
            stopsRef.current = null
            sync()
        })
        observer.observe(document.body)
        return () => observer.disconnect()
    }, [isMotion, sync])

    // 처음과 스크롤을 멈추고 1초 뒤마다 3번 움직인다(data-nudge — 애니메이션을 처음부터 다시 걸려면 속성을 뗐다 붙인다).
    useEffect(() => {
        const button = buttonRef.current
        if (!isMotion || !button) return undefined
        let timer = 0
        const nudge = () => {
            button.removeAttribute('data-nudge')
            window.clearTimeout(timer)
            timer = window.setTimeout(() => {
                // 숨어 있는 동안(더 갈 곳이 없을 때)은 움직이지 않는다.
                if (button.hasAttribute('data-off')) return
                void button.offsetWidth
                button.setAttribute('data-nudge', '')
            }, NUDGE_DELAY_MS)
        }
        nudge()
        window.addEventListener('scroll', nudge, {passive: true})
        return () => {
            window.clearTimeout(timer)
            window.removeEventListener('scroll', nudge)
        }
    }, [isMotion])

    const handleClick = () => {
        const next = stopsRef.current?.list.find((stop) => stop > window.scrollY + STOP_GAP)
        if (next !== undefined) window.scrollTo({top: next, behavior: 'smooth'})
    }

    if (!isMotion) return null

    return (
        <button
            ref={buttonRef}
            type="button"
            aria-label={view.isBeforeServices ? MAIN_HOME_SCROLL_CUE.labelToServices : MAIN_HOME_SCROLL_CUE.labelToNext}
            data-off={view.isOff || undefined}
            data-on-dark={view.isOnDark || undefined}
            onClick={handleClick}
            className={mainScrollCueClassName}
        >
            <span aria-hidden="true" className={mainScrollCueMouseClassName}>
                <span className={mainScrollCueWheelClassName} />
            </span>
            <span aria-hidden="true" className={mainScrollCueTextClassName}>
                {MAIN_HOME_SCROLL_CUE.text}
            </span>
        </button>
    )
}

export default MainHomeScrollCue
