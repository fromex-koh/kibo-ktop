'use client'

import {useEffect, useRef, useState, type ReactNode} from 'react'
import {cn} from '@/lib/utils'

// ScrollReveal — 화면에 들어올 때 한 번만 아래에서 떠오르며 나타나는 래퍼. 동작 줄이기면 처음부터 보인다[6.3.1].
// 쓰는 곳: 서비스 소개 4화면(기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립)의 구획 · 카드 · 목록.
//
// 알아둘 점
//   · 메인의 Reveal 과 달리 반복하지 않는다 — 읽는 화면에서 내용이 사라졌다 나타나지 않게.
//   · 요소 비율이 아니라 위치로 판단한다(윗부분이 화면 아래 15% 선을 넘으면) — 화면보다 긴 덩어리도 나타난다.
//   · 안쪽을 나타나는 순간에 맞춰 움직이려면 group-data-[revealed=true]/reveal: 변형을 쓰고,
//     안쪽만 움직이려면 hasRise={false} 로 래퍼의 떠오름을 끈다.

// 감지 범위 — 아래는 화면 아래 15% 선까지, 위는 화면 위로 아주 멀리까지 연다. 빠르게 스크롤하거나(End 키 · 앵커 이동)
// 이미 지나간 채로 연 화면에서도 화면 위로 지나간 덩어리가 '보이는 중'으로 잡혀 숨은 채 남지 않는다.
const REVEAL_ROOT_MARGIN = '100000px 0px -15% 0px'

type ScrollRevealProps = {
    children: ReactNode
    className?: string
    /** 래퍼 자신이 떠오르며 나타날지. false 면 나타나는 시점(data-revealed)만 알리고 안쪽 조각이 움직인다. 기본 true. */
    hasRise?: boolean
    /** 감지 범위(IntersectionObserver rootMargin) — 기본은 화면 아래 15% 선. 아래쪽 조각까지 화면 안에서 재생해야 하면 선을 올린다. */
    revealMargin?: string
    /** 구획 머리용 — 래퍼 대신 바로 아래 자식들이 떠오르되 제목(h2, 글자 차오름 ScrubText)은 빼고 늘 그 자리에 둔다.
     *  제목은 옅은 글자에서 채워지는 연출만 보이고, 설명 · 그림 등이 함께 나타난다. 기본 false. */
    isTitleExcluded?: boolean
}

// 제목(h2)을 뺀 바로 아래 자식만 떠오른다(isTitleExcluded).
const CHILD_RISE_CLASS_NAME =
    'motion-safe:[&>:not(h2)]:ease-roll motion-safe:[&>:not(h2)]:transition-[opacity,translate] motion-safe:[&>:not(h2)]:duration-900 motion-safe:data-[revealed=false]:[&>:not(h2)]:translate-y-12 motion-safe:data-[revealed=false]:[&>:not(h2)]:opacity-0'

const ScrollReveal = ({
    children,
    className,
    hasRise = true,
    revealMargin = REVEAL_ROOT_MARGIN,
    isTitleExcluded = false,
}: ScrollRevealProps) => {
    const ref = useRef<HTMLDivElement>(null)
    const [isRevealed, setIsRevealed] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return undefined

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return
                setIsRevealed(true)
                observer.disconnect()
            },
            {rootMargin: revealMargin},
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [revealMargin])

    return (
        <div
            ref={ref}
            data-revealed={isRevealed}
            className={cn(
                'group/reveal',
                isTitleExcluded && CHILD_RISE_CLASS_NAME,
                hasRise &&
                    !isTitleExcluded &&
                    'motion-safe:ease-roll motion-safe:transition-[opacity,translate] motion-safe:duration-900 motion-safe:data-[revealed=false]:translate-y-12 motion-safe:data-[revealed=false]:opacity-0',
                className,
            )}
        >
            {children}
        </div>
    )
}

export {ScrollReveal}
export type {ScrollRevealProps}
