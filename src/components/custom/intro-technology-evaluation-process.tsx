'use client'

import {type CSSProperties, type PointerEvent, useEffect, useRef, useState} from 'react'
import Image, {type StaticImageData} from 'next/image'
import {IntroChips} from '@/components/custom/intro-layout'
import {useFigurePhase} from '@/components/custom/intro-technology-evaluation-visuals'
import {ScrubText} from '@/components/custom/scroll-text'
import {introSectionTitleClassName} from '@/components/theme/intro-layout.variants'
import {
    introTeProcessBodyClassName,
    introTeProcessBodyInnerClassName,
    introTeProcessButtonClassName,
    introTeProcessChipsClassName,
    introTeProcessClassName,
    introTeProcessNumberClassName,
    introTeProcessRevealClassName,
    introTeProcessStepClassName,
    introTeProcessStepsClassName,
    introTeProcessStepTitleClassName,
    introTeProcessTextClassName,
    introTeProcessTitleClassName,
    introTeShotClassName,
    introTeShotsClassName,
} from '@/components/theme/intro-technology-evaluation.variants'
import {INTRO_TE_PROCESS, type IntroTeProcessShot} from '@/content/service/intro-technology-evaluation'
import {cn} from '@/lib/utils'
import completeDark from '@public/images/service-intro/technology-evaluation/screen-complete-dark.webp'
import completeLight from '@public/images/service-intro/technology-evaluation/screen-complete-light.webp'
import infoDark from '@public/images/service-intro/technology-evaluation/screen-info-dark.webp'
import infoLight from '@public/images/service-intro/technology-evaluation/screen-info-light.webp'
import modelDark from '@public/images/service-intro/technology-evaluation/screen-model-dark.webp'
import modelLight from '@public/images/service-intro/technology-evaluation/screen-model-light.webp'
import resultsDark from '@public/images/service-intro/technology-evaluation/screen-results-dark.webp'
import resultsLight from '@public/images/service-intro/technology-evaluation/screen-results-light.webp'

// 서비스 소개 > 기술평가 '기술평가 신청부터 결과 확인까지' — 왼쪽 단계 목록(펼침) + 오른쪽 화면 슬라이드.
// 가운데 = 지금 단계 화면, 좌우 = 이전 · 다음 화면이 반투명하게 일부 보인다. 위치 · 끌기 모양은 styles/intro-technology-evaluation.css '2.'.
//
// 움직임 — 판이 화면에 35% 이상 보이면 4.5초마다 다음 단계(끝 → 처음). 단계나 옆 화면을 누르면 그 단계로 가고 자동 넘김은 이어진다.
//   화면에 마우스를 올린 동안 · 키보드 포커스가 안에 있는 동안 멈춘다[6.2.2]. 동작 줄이기면 자동 넘김이 없다[6.3.1].
//   화면을 좌우로 끌면 따라 움직이고, 놓을 때 일정 거리(화면 폭의 18%, 최대 120) 이상이면 이전 · 다음 단계로 간다. 세로 스크롤은 그대로다.
// 지금 단계 화면만 낭독되고(alt), 나머지는 aria-hidden 이다. 단계 버튼은 aria-expanded 로 펼침을 알린다.

type ShotStyle = CSSProperties & {'--intro-te-d': number}
type DragStyle = CSSProperties & {'--intro-te-dx': string}
type DragState = {pointerId: number; startX: number; startY: number; dx: number; isDragging: boolean; width: number}

const PROCESS = {
    visibleRatio: 0.35,
    autoMs: 4500,
    dragStartPx: 6,
    scrollCancelPx: 10,
    swipeMaxPx: 120,
    swipeRatio: 0.18,
} as const

const SHOT_IMAGES: Record<IntroTeProcessShot, {light: StaticImageData; dark: StaticImageData}> = {
    model: {light: modelLight, dark: modelDark},
    info: {light: infoLight, dark: infoDark},
    complete: {light: completeLight, dark: completeDark},
    results: {light: resultsLight, dark: resultsDark},
}

const STEPS = INTRO_TE_PROCESS.steps
const STEP_COUNT = STEPS.length

// 화면 순서 − 지금 단계를 앞뒤로 이어지게(4장이면 -2 ~ 1).
const relativeOf = (shotIndex: number, current: number) => {
    const forward = (((shotIndex - current) % STEP_COUNT) + STEP_COUNT) % STEP_COUNT
    return forward >= STEP_COUNT / 2 ? forward - STEP_COUNT : forward
}

const ProcessDemo = () => {
    const {ref, phase} = useFigurePhase<HTMLDivElement>(PROCESS.visibleRatio)
    const [current, setCurrent] = useState(0)
    const [previous, setPrevious] = useState(0)
    const [cycle, setCycle] = useState(0)
    const [isHeld, setIsHeld] = useState(false)
    const [dragX, setDragX] = useState<number | null>(null)
    const dragRef = useRef<DragState | null>(null)

    const isAuto = phase === 'play' && !isHeld && dragX === null

    const go = (next: number) => {
        setPrevious(current)
        setCurrent(next)
        setCycle((count) => count + 1)
    }

    // 자동 넘김 — 단계가 바뀔 때마다(누름 포함) 4.5초를 다시 센다.
    useEffect(() => {
        if (!isAuto) return undefined
        const timer = window.setTimeout(() => {
            setPrevious(current)
            setCurrent((current + 1) % STEP_COUNT)
        }, PROCESS.autoMs)
        return () => window.clearTimeout(timer)
    }, [isAuto, current, cycle])

    const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === 'mouse' && event.button !== 0) return
        const activeShot = event.currentTarget.querySelector<HTMLElement>('[data-active]')
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            dx: 0,
            isDragging: false,
            width: activeShot?.offsetWidth ?? event.currentTarget.offsetWidth,
        }
    }

    const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current
        if (!drag || event.pointerId !== drag.pointerId) return
        const dx = event.clientX - drag.startX
        const dy = event.clientY - drag.startY
        if (!drag.isDragging) {
            // 세로로 먼저 움직이면 스크롤로 둔다.
            if (Math.abs(dx) < PROCESS.dragStartPx || Math.abs(dx) < Math.abs(dy)) {
                if (Math.abs(dy) > PROCESS.scrollCancelPx) dragRef.current = null
                return
            }
            drag.isDragging = true
            event.currentTarget.setPointerCapture(event.pointerId)
        }
        drag.dx = dx
        setDragX(dx)
    }

    const endDrag = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current
        if (!drag || event.pointerId !== drag.pointerId) return
        dragRef.current = null
        if (!drag.isDragging) {
            // 끌지 않고 누른 경우 — 옆 화면이면 그 단계로 간다(키보드는 왼쪽 단계 버튼으로 같은 일을 한다).
            const shot = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-index]') : null
            const index = Number(shot?.dataset.index)
            if (shot && !shot.hasAttribute('data-active') && Number.isInteger(index)) go(index)
            return
        }
        setDragX(null)
        const need = Math.min(PROCESS.swipeMaxPx, drag.width * PROCESS.swipeRatio)
        if (drag.dx <= -need) go((current + 1) % STEP_COUNT)
        else if (drag.dx >= need) go((current - 1 + STEP_COUNT) % STEP_COUNT)
        // 터치는 pointerleave 가 오지 않을 수 있어 멈춤을 푼다.
        if (event.pointerType !== 'mouse') setIsHeld(false)
    }

    const dragStyle: DragStyle | undefined = dragX === null ? undefined : {'--intro-te-dx': `${dragX}px`}

    return (
        <div
            ref={ref}
            onFocus={() => setIsHeld(true)}
            onBlur={() => setIsHeld(false)}
            className={cn(introTeProcessClassName, introTeProcessRevealClassName)}
        >
            <ScrubText
                id={INTRO_TE_PROCESS.titleId}
                lines={[INTRO_TE_PROCESS.title]}
                className={cn(introSectionTitleClassName, introTeProcessTitleClassName)}
            />

            {/* 화면 슬라이드 */}
            <div
                data-dragging={dragX === null ? undefined : ''}
                style={dragStyle}
                onPointerEnter={() => setIsHeld(true)}
                onPointerLeave={() => setIsHeld(false)}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onDragStart={(event) => event.preventDefault()}
                className={introTeShotsClassName}
            >
                {STEPS.map((step, index) => {
                    const relative = relativeOf(index, current)
                    const before = relativeOf(index, previous)
                    const isActive = relative === 0
                    const style: ShotStyle = {'--intro-te-d': relative}
                    const images = SHOT_IMAGES[step.shot]
                    return (
                        <figure
                            key={step.shot}
                            aria-hidden={!isActive}
                            data-active={isActive || undefined}
                            data-far={Math.abs(relative) > 1 || undefined}
                            data-jump={Math.abs(relative - before) > 1 || undefined}
                            data-index={index}
                            style={style}
                            className={introTeShotClassName}
                        >
                            <Image
                                src={images.light}
                                alt={isActive ? step.shotAlt : ''}
                                sizes="(min-width: 1280px) 720px, 80vw"
                                draggable={false}
                                className="dark:hidden"
                            />
                            <Image
                                src={images.dark}
                                alt={isActive ? step.shotAlt : ''}
                                sizes="(min-width: 1280px) 720px, 80vw"
                                draggable={false}
                                className="hidden dark:block"
                            />
                        </figure>
                    )
                })}
            </div>

            <ol className={introTeProcessStepsClassName}>
                {STEPS.map((step, index) => {
                    const isActive = index === current
                    return (
                        <li key={step.title} className={introTeProcessStepClassName}>
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={isActive}
                                    onClick={() => go(index)}
                                    className={introTeProcessButtonClassName}
                                >
                                    <span className={introTeProcessNumberClassName}>{step.label}</span>
                                    <span className={introTeProcessStepTitleClassName}>{step.title}</span>
                                </button>
                            </h3>
                            <div data-on={isActive || undefined} className={introTeProcessBodyClassName}>
                                <div className={introTeProcessBodyInnerClassName}>
                                    {'chips' in step ? (
                                        <IntroChips items={step.chips} className={introTeProcessChipsClassName} />
                                    ) : (
                                        <p className={introTeProcessTextClassName}>{step.text}</p>
                                    )}
                                </div>
                            </div>
                        </li>
                    )
                })}
            </ol>
        </div>
    )
}

export {ProcessDemo}
