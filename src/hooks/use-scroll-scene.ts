'use client'

import {useEffect, useRef, useSyncExternalStore} from 'react'

// 스크롤 연출(고정 무대 · 글자 차오름)의 공통 조각 — 서비스 소개 · 메인 홈 화면이 쓴다.
//   · useScrollSceneEnabled — 고정 연출을 켤 화면인지. PC(xl 1280 이상) · 높이 760 이상 · 동작 줄이기 꺼짐일 때만 켠다.
//     그 밖에는 일반 흐름(모바일 · 태블릿 배치)으로 둔다[6.3.1].
//   · useMotionAllowed — 동작 줄이기가 꺼져 있는지(화면 폭과 무관한 가벼운 연출용).
//   · useMotionPreferred — 같은 판정이되 서버 렌더에서는 켜짐으로 가정(연출로 배치가 바뀌는 메인 홈 — 로드 때 레이아웃 이동 방지).
//   · useScrollFrame — 스크롤 · 크기 변경 때 한 프레임에 한 번 콜백을 부른다(켜질 때도 한 번).
//   · getScrollProgress — 고정 무대(높이 = 화면 + 스크롤 거리)를 지나는 진행률 0 ~ 1.

const SCROLL_SCENE_QUERY = '(min-width: 80rem) and (min-height: 47.5rem) and (prefers-reduced-motion: no-preference)'
const MOTION_ALLOWED_QUERY = '(prefers-reduced-motion: no-preference)'

const subscribeMedia = (query: string) => (onChange: () => void) => {
    const media = window.matchMedia(query)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
}
const subscribeScene = subscribeMedia(SCROLL_SCENE_QUERY)
const subscribeMotion = subscribeMedia(MOTION_ALLOWED_QUERY)
// 서버 렌더에서는 꺼진 상태(일반 흐름)로 그린다 — 연출은 브라우저에서만 켠다.
const getServerSnapshot = () => false

const useScrollSceneEnabled = () =>
    useSyncExternalStore(subscribeScene, () => window.matchMedia(SCROLL_SCENE_QUERY).matches, getServerSnapshot)

const useMotionAllowed = () =>
    useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION_ALLOWED_QUERY).matches, getServerSnapshot)
// 서버 렌더에서 연출이 켜진 것으로 가정하는 판 — 연출 여부로 구획 높이 · 배치가 바뀌는 화면(메인 홈)에서 쓴다.
// 처음 그림부터 연출 배치로 그려 하이드레이션 때 레이아웃이 움직이지 않게 하고, 동작 줄이기 사용자만 그 뒤 정지 배치로 바뀐다.
const getServerMotionPreferred = () => true
const useMotionPreferred = () =>
    useSyncExternalStore(
        subscribeMotion,
        () => window.matchMedia(MOTION_ALLOWED_QUERY).matches,
        getServerMotionPreferred,
    )

const useScrollFrame = (onFrame: () => void, isEnabled: boolean) => {
    const frameRef = useRef(onFrame)

    useEffect(() => {
        frameRef.current = onFrame
    })

    useEffect(() => {
        if (!isEnabled) return undefined
        let frameId = 0
        const request = () => {
            if (frameId) return
            frameId = window.requestAnimationFrame(() => {
                frameId = 0
                frameRef.current()
            })
        }
        frameRef.current()
        window.addEventListener('scroll', request, {passive: true})
        window.addEventListener('resize', request)
        return () => {
            window.removeEventListener('scroll', request)
            window.removeEventListener('resize', request)
            window.cancelAnimationFrame(frameId)
        }
    }, [isEnabled])
}

const clampUnit = (value: number) => Math.min(1, Math.max(0, value))

const getScrollProgress = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const distance = rect.height - window.innerHeight
    return distance > 0 ? clampUnit(-rect.top / distance) : 0
}

export {clampUnit, getScrollProgress, useMotionAllowed, useMotionPreferred, useScrollFrame, useScrollSceneEnabled}
