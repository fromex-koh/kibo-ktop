'use client'

import {useEffect, useState} from 'react'
import {ChevronUp} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {cn} from '@/lib/utils'

// 플로팅 "맨 위로" 버튼 — 일정 높이 이상 스크롤하면 우측 하단에 나타난다.
// 스크롤 리스너는 window 기준이다(이 프로젝트 레이아웃은 별도 스크롤 컨테이너 없이 문서 자체가 스크롤된다 —
// sidebar-layout 의 <main> 참고). boolean 하나를 비교하는 가벼운 연산이라 별도 스로틀 없이 그대로 둔다
// (React 는 같은 값으로의 setState 를 자체적으로 무시해 불필요한 리렌더가 없다).
// 보이지 않을 때는 DOM 에서 아예 제거한다 — 화면 밖에 숨겨진 버튼이 Tab 순서에 남아 포커스를 받는 것을
// 막기 위함이다([6.1.2] 포커스 순서 연계). 이렇게 마운트/언마운트로 켜고 끄면 opacity 전환(transition)은
// "이전 상태"가 없어 재생되지 않으므로, 대신 tw-animate-css 의 진입 키프레임(animate-in)을 쓴다 — 이
// 프로젝트의 Radix 컴포넌트(select·popover 등)가 열릴 때 쓰는 것과 같은 방식이라 별도 커스텀 애니메이션을
// 새로 정의하지 않는다. prefers-reduced-motion 은 motion-safe: 로 감싸 존중한다([6.3.1]).
// 클릭 시 맨 위로 스크롤할 때도 prefers-reduced-motion 을 존중해 부드러운 스크롤 대신 즉시 이동한다.
// 부드러운 이동은 브라우저 smooth 대신 프레임마다 직접 옮긴다 — smooth 는 다른 스크롤 코드(메인 홈 휠 스크롤 등)나
// 레이아웃 변화에 중간에 끊겨, 버튼을 여러 번 눌러야 올라가는 문제가 있었다. 사용자가 휠 · 터치 · 키로 스크롤하면 멈춘다.
const SCROLL_THRESHOLD_PX = 600
// 이동 시간 — 거리에 비례하되 짧은 거리도 너무 급하지 않게, 긴 거리도 지루하지 않게 묶는다(ms).
const SCROLL_DURATION_MIN_MS = 400
const SCROLL_DURATION_MAX_MS = 900
const SCROLL_DURATION_PER_PX = 0.1
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown'] as const

// 끝으로 갈수록 느려지는 이징(easeOutCubic).
const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3

const animateScrollToTop = () => {
    const startTop = window.scrollY
    const duration = Math.min(
        SCROLL_DURATION_MAX_MS,
        Math.max(SCROLL_DURATION_MIN_MS, startTop * SCROLL_DURATION_PER_PX),
    )
    const state = {frame: 0, startAt: 0}
    const stop = () => {
        window.cancelAnimationFrame(state.frame)
        USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, stop))
    }
    const step = (now: number) => {
        if (!state.startAt) state.startAt = now
        const progress = Math.min(1, (now - state.startAt) / duration)
        window.scrollTo({top: startTop * (1 - easeOutCubic(progress)), behavior: 'instant'})
        if (progress < 1) state.frame = window.requestAnimationFrame(step)
        else stop()
    }
    USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, stop, {passive: true}))
    state.frame = window.requestAnimationFrame(step)
}

type ScrollToTopButtonProps = {
    // 아이콘 전용 버튼의 접근성 라벨([5.1.1]).
    label?: string
    className?: string
}

const ScrollToTopButton = ({label = '맨 위로 이동', className}: ScrollToTopButtonProps) => {
    const [isPastThreshold, setIsPastThreshold] = useState(false)
    const [isFooterInView, setIsFooterInView] = useState(false)

    useEffect(() => {
        const handleScroll = () => setIsPastThreshold(window.scrollY > SCROLL_THRESHOLD_PX)

        handleScroll()
        window.addEventListener('scroll', handleScroll, {passive: true})
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // 푸터가 화면에 들어오면 숨긴다 — 모바일에서 푸터 정보 · 링크를 가리지 않게. 위로 올리면 다시 보인다.
    useEffect(() => {
        const footers = document.querySelectorAll('footer')
        const footer = footers[footers.length - 1]
        if (!footer) return

        const observer = new IntersectionObserver(([entry]) => setIsFooterInView(entry?.isIntersecting ?? false))
        observer.observe(footer)
        return () => observer.disconnect()
    }, [])

    const handleClick = () => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReducedMotion) {
            window.scrollTo({top: 0, behavior: 'instant'})
            return
        }
        animateScrollToTop()
    }

    if (!isPastThreshold || isFooterInView) return null

    return (
        <Button
            variant="default"
            size="icon"
            onClick={handleClick}
            aria-label={label}
            className={cn(
                'z-sticky shadow-1 fixed right-6 bottom-6 rounded-full',
                'motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300',
                className,
            )}
        >
            <ChevronUp aria-hidden="true" />
        </Button>
    )
}

export {ScrollToTopButton, SCROLL_THRESHOLD_PX}
export type {ScrollToTopButtonProps}
