'use client'

import {useEffect, useRef} from 'react'
import {MAIN_HOME_GALLERY, MAIN_HOME_START} from '@/content/main/main-home'
import {clampUnit, useMotionPreferred} from '@/hooks/use-scroll-scene'
import {mainFutureLineClassName} from '@/components/theme/main-home-start.variants'

// 메인 홈 플랫폼 마지막 문구('함께 만드는 기술평가' 설명) 아래 가운데에서 흰 세로선이 시작해, 스크롤하는 만큼 아래로 길어지다가
// 시작하기 제목 바로 앞에서 멈춘다(되돌리면 다시 짧아진다). 꾸밈(aria-hidden) · 동작 줄이기면 그리지 않는다.
//   시작 = 플랫폼 구획 진행 0.9(마지막 문구가 다 또렷해진 뒤) · 끝 = 시작하기 제목 윗선이 화면 62% 지점에 닿을 때.
//   선의 위 · 아래 끝은 매 프레임 문구 · 제목의 실제 위치로 잰다(고정이 풀려 함께 올라가도 이어져 보인다).
// 모양은 styles/main-home.css main-future-line. 본문 · 푸터보다 뒤(DOM)에 두어 z-index 없이 그 위에 그린다.

const LINE = {gapTop: 28, gapBottom: 36, startAt: 0.9, endLine: 0.62}
const FROM_SELECTOR = `#${MAIN_HOME_GALLERY.id} [data-gallery-future] p`
const TO_SELECTOR = `#${MAIN_HOME_START.id} h2`

const MainHomeFutureLine = () => {
    const lineRef = useRef<HTMLSpanElement>(null)
    const isMotion = useMotionPreferred()

    useEffect(() => {
        const line = lineRef.current
        const gallery = document.getElementById(MAIN_HOME_GALLERY.id)
        const from = document.querySelector(FROM_SELECTOR)
        const to = document.querySelector(TO_SELECTOR)
        if (!isMotion || !line || !gallery || !from || !to) return undefined
        const range = {start: 0, end: 1}
        let frame = 0
        const measure = () => {
            const scrollY = window.scrollY
            const galleryTop = gallery.getBoundingClientRect().top + scrollY
            const galleryEnd = galleryTop + gallery.offsetHeight - window.innerHeight
            range.start = galleryTop + (galleryEnd - galleryTop) * LINE.startAt
            range.end = Math.max(
                range.start + 1,
                to.getBoundingClientRect().top + scrollY - window.innerHeight * LINE.endLine,
            )
        }
        const draw = () => {
            frame = 0
            const p = clampUnit((window.scrollY - range.start) / (range.end - range.start))
            const top = from.getBoundingClientRect().bottom + LINE.gapTop
            const end = to.getBoundingClientRect().top - LINE.gapBottom
            const height = (end - top) * p
            const isHidden = p <= 0 || height < 1 || end < 0
            line.style.opacity = isHidden ? '0' : ''
            if (isHidden) return
            line.style.transform = `translate3d(-50%, ${top.toFixed(1)}px, 0)`
            line.style.height = `${height.toFixed(1)}px`
        }
        const request = () => {
            if (!frame) frame = window.requestAnimationFrame(draw)
        }
        const resize = () => {
            measure()
            request()
        }
        // 구획 높이가 늦게 정해져도(연출 켜짐 · 글꼴) 다시 잰다.
        const observer = new ResizeObserver(resize)
        observer.observe(document.body)
        measure()
        draw()
        window.addEventListener('scroll', request, {passive: true})
        window.addEventListener('resize', resize)
        return () => {
            window.cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener('scroll', request)
            window.removeEventListener('resize', resize)
            line.removeAttribute('style')
        }
    }, [isMotion])

    if (!isMotion) return null
    return <span ref={lineRef} aria-hidden="true" className={mainFutureLineClassName} />
}

export default MainHomeFutureLine
