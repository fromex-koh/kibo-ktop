'use client'

import {useEffect} from 'react'
import {
    KEY_ARROW_SCROLL_STEP_PX,
    KEY_PAGE_SCROLL_RATIO,
    isArrowKey,
    isEdgeKey,
    isKeyReservedElsewhere,
    keyDirection,
} from '@/lib/section-keys'

// 스크롤 문서의 구획(섹션) 단위 키보드 이동 — 메인 홈 · 서비스 소개처럼 화면 전체를 스크롤로 읽는 화면에 둔다. [KWCAG 6.1.1]
// 키 규칙은 lib/section-keys. 구획은 <main> 안 가장 바깥 <section> 들이다(안에 든 section 은 구획이 아니다).
//   · 키 입력은 문서 전체에서 받는다(포커스 위치와 무관).
//   · 다음 — 지금 구획이 화면 아래로 더 남았으면 안쪽을 먼저 내리고(화살표 40px · 그 밖은 화면 높이의 87.5%, 다음 구획 시작에서 멈춤),
//     다 내렸으면 다음 구획 시작으로 간다.
//   · 이전 — 지금 구획 시작보다 아래면 안쪽을 먼저 올리고(구획 시작에서 멈춤), 시작에 있으면 앞 구획으로 간다.
//     앞 구획이 화면보다 길면 그 끝 화면으로 가서, 이어지는 입력이 다시 안쪽을 올린다.
//   · Home — 문서 맨 위 · End — 마지막 구획 시작.
//   · 키를 누르고 있어도(자동 반복) 구획 경계를 넘지 않는다 — 안쪽은 계속 내리되 경계에서 멈추고, 다시 눌러야 넘어간다.
//   · 동작 줄이기면 부드럽게 미끄러지지 않고 바로 간다[6.3.1].
// 사용처: custom/main-home-screen.tsx · 기업 · 기관 platform/layout.tsx

// 구획 시작과 같은 자리로 볼 오차(px).
const EDGE_SLACK_PX = 2
// 부드러운 이동 중 다음 입력이 오면 지금 위치 대신 가는 중인 목표를 기준으로 삼는다 — 목표가 유효한 시간(ms).
const PENDING_MS = 900

// <main> 안 가장 바깥 구획들의 문서 위치. 구획 시작은 scroll-margin-top 만큼 위(앵커 이동과 같은 자리).
const readSections = () => {
    const main = document.querySelector('main')
    if (!main) return []
    const scrollY = window.scrollY
    return Array.from(main.querySelectorAll('section'))
        .filter((section) => !section.parentElement?.closest('section'))
        .map((section) => {
            const rect = section.getBoundingClientRect()
            const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
            return {top: Math.max(0, rect.top + scrollY - margin), bottom: rect.bottom + scrollY}
        })
        .filter((section) => section.bottom > section.top)
}

const SectionKeyboardNav = () => {
    useEffect(() => {
        const pending = {top: 0, at: 0}
        const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

        // isInstant — 화살표 한 칸(40px)은 꾹 누르면 자동 반복으로 빠르게 이어지므로 부드럽게 미끄러지지 않고 바로 옮긴다.
        const scrollToTop = (top: number, isInstant = false) => {
            const clamped = Math.min(maxScroll(), Math.max(0, Math.round(top)))
            pending.top = clamped
            pending.at = performance.now()
            window.scrollTo({top: clamped, behavior: isInstant || reduceMotion.matches ? 'auto' : 'smooth'})
        }
        // 부드럽게 가는 중이면 그 목표, 아니면 지금 위치.
        const basePosition = () =>
            performance.now() - pending.at < PENDING_MS && Math.abs(window.scrollY - pending.top) > EDGE_SLACK_PX
                ? pending.top
                : window.scrollY

        const handleKeyDown = (event: KeyboardEvent) => {
            if (isKeyReservedElsewhere(event)) return
            const sections = readSections()
            if (!sections.length) return

            if (isEdgeKey(event)) {
                event.preventDefault()
                if (event.repeat) return
                // Home 은 문서 맨 위(첫 구획 위 머리글 자리까지), End 는 마지막 구획 시작.
                scrollToTop(event.key === 'Home' ? 0 : sections[sections.length - 1].top)
                return
            }

            const direction = keyDirection(event)
            if (direction === null) return
            event.preventDefault()

            const position = basePosition()
            const viewport = window.innerHeight
            const isArrow = isArrowKey(event)
            const step = isArrow ? KEY_ARROW_SCROLL_STEP_PX : viewport * KEY_PAGE_SCROLL_RATIO
            // 지금 구획 — 시작이 지금 위치 이하인 마지막 구획.
            const index = sections.reduce(
                (found, section, i) => (section.top <= position + EDGE_SLACK_PX ? i : found),
                0,
            )
            const current = sections[index]

            if (direction > 0) {
                // 누르고 있는 동안 안쪽을 내리다 구획 시작에 닿았으면 거기서 멈춘다(다시 눌러야 그 구획 안쪽으로 이어 간다).
                if (event.repeat && index > 0 && Math.abs(position - current.top) <= EDGE_SLACK_PX) return
                const next = sections[index + 1]
                const innerLeft = current.bottom - (position + viewport)
                if (innerLeft > EDGE_SLACK_PX) {
                    // 안쪽 먼저 — 다음 구획 시작을 넘지 않는다.
                    scrollToTop(Math.min(position + step, next ? next.top : position + step), isArrow)
                    return
                }
                if (!next || event.repeat) return
                scrollToTop(next.top)
                return
            }

            if (position > current.top + EDGE_SLACK_PX) {
                scrollToTop(Math.max(position - step, current.top), isArrow)
                return
            }
            const previous = sections[index - 1]
            if (!previous || event.repeat) return
            // 앞 구획이 화면보다 길면 그 끝 화면으로(이어서 위로 누르면 안쪽을 올린다).
            scrollToTop(Math.max(previous.top, previous.bottom - viewport))
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [])
    return null
}

export default SectionKeyboardNav
