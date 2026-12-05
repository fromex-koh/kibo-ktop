'use client'

import {type RefObject, useEffect, useState} from 'react'

// 요소가 처음 화면에 들어오면 true 가 되고 그 뒤로 유지된다(등장 연출을 한 번만 재생할 때).
// rootMargin 을 주면 그만큼 안쪽 선을 넘어야 들어온 것으로 본다(예: '0px 0px -30% 0px' — 화면 아래 30% 위로 올라와야 재생).
// 사용처: custom/scroll-text(SplitText) · custom/main-home-features
export const useInViewOnce = (ref: RefObject<Element | null>, rootMargin?: string): boolean => {
    const [isInView, setIsInView] = useState(false)

    useEffect(() => {
        const element = ref.current
        if (!element) return undefined
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return
                setIsInView(true)
                observer.disconnect()
            },
            {rootMargin},
        )
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref, rootMargin])

    return isInView
}
