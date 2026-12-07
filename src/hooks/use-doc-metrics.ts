'use client'

import {type RefObject, useEffect, useRef} from 'react'

// 요소의 문서 기준 위치 · 높이를 크기가 바뀔 때만 재 두는 훅 — 스크롤 연출이 매 프레임 getBoundingClientRect 로 위치를 읽으면,
// 같은 프레임에 다른 연출이 스타일을 쓴 뒤라 강제 레이아웃이 생겨 스크롤이 끊긴다. 스크롤 중에는 window.scrollY 와 이 값으로 계산한다.
// sticky 로 멈추는 요소도 문서 흐름상 자리(멈추기 전)를 잰다 — 잴 때 scrollY 를 더한 값이므로 맨 위에서 다시 잰 값과 같다.
// 사용처: custom/main-home-gallery · main-home-stats · main-home-dark-zone
export type DocMetrics = {top: number; height: number; isReady: boolean}

export const measureDocMetrics = (element: HTMLElement): DocMetrics => {
    const rect = element.getBoundingClientRect()
    return {top: rect.top + window.scrollY, height: element.offsetHeight, isReady: true}
}

export const useDocMetrics = (ref: RefObject<HTMLElement | null>) => {
    const metricsRef = useRef<DocMetrics>({top: 0, height: 0, isReady: false})
    useEffect(() => {
        const element = ref.current
        if (!element) return undefined
        const measure = () => {
            metricsRef.current = measureDocMetrics(element)
        }
        measure()
        // 문서 높이가 바뀌면(앞 구획 크기 변화 · 글꼴 로드 등) 다시 잰다.
        const observer = new ResizeObserver(measure)
        observer.observe(document.body)
        observer.observe(element)
        window.addEventListener('resize', measure)
        return () => {
            observer.disconnect()
            window.removeEventListener('resize', measure)
        }
    }, [ref])
    return metricsRef
}

// 화면 근처인지 — 요소가 화면 위아래로 margin(화면 높이 배율)만큼 넓힌 범위에 걸치면 true.
export const isNearViewport = (metrics: DocMetrics, margin = 0.5) => {
    if (!metrics.isReady) return true
    const viewTop = window.scrollY - window.innerHeight * margin
    const viewBottom = window.scrollY + window.innerHeight * (1 + margin)
    return metrics.top + metrics.height > viewTop && metrics.top < viewBottom
}
