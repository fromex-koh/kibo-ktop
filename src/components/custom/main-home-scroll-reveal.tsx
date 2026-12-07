'use client'

import {useEffect} from 'react'

// 메인 홈 태블릿 · 모바일 차례 노출 — 세로로 쌓이는 박스(기능 카드 · 숫자 포인트 · 플랫폼 카드 · 푸터 묶음)가 하나씩 화면에 들어올 때
// 아래에서 떠오르게 한다. 묶음 전체가 한 번에 판정되어 아래쪽 박스가 이미 나타나 있던 문제를 박스마다 따로 보는 것으로 바꾼다.
// 대상은 styles/main-home.css main-reveal-children 을 단 묶음의 자식들. 같은 순간에 함께 들어온 박스는 위에서부터 STAGGER_MS 간격으로 늦춘다.
// 모양(숨김 · 떠오름)은 태블릿 · 모바일(max-xl)에서만 걸리고, 동작 줄이기면 처음부터 보인다 — 여기서는 보였다는 표시(data-shown)만 단다.

const TARGET_SELECTOR = '.main-reveal-children > *'
// 화면 아래 12% 를 넘어 들어오면 나타난다.
const ROOT_MARGIN = '0px 0px -12% 0px'
const STAGGER_MS = 90

const MainHomeScrollReveal = () => {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries
                    .filter((entry) => entry.isIntersecting)
                    .map((entry) => entry.target)
                    .filter((target): target is HTMLElement => target instanceof HTMLElement)
                    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
                    .forEach((target, order) => {
                        target.style.setProperty('--reveal-d', `${order * STAGGER_MS}ms`)
                        target.setAttribute('data-shown', '')
                        observer.unobserve(target)
                    })
            },
            {rootMargin: ROOT_MARGIN},
        )
        // 화면 크기를 판정한 뒤 늦게 그려지는 박스(플랫폼 모바일 카드 등)도 잡도록, 문서가 바뀔 때마다 새 대상만 더 지켜본다.
        const watched = new WeakSet<Element>()
        const watchNew = () =>
            document.querySelectorAll(TARGET_SELECTOR).forEach((target) => {
                if (watched.has(target) || target.hasAttribute('data-shown')) return
                watched.add(target)
                observer.observe(target)
            })
        watchNew()
        const mutations = new MutationObserver(watchNew)
        mutations.observe(document.body, {childList: true, subtree: true})
        return () => {
            observer.disconnect()
            mutations.disconnect()
        }
    }, [])
    return null
}

export default MainHomeScrollReveal
