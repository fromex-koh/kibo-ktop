'use client'

import {useState} from 'react'
import {Menu, Pause, Play, RotateCcw, X} from 'lucide-react'
import {Button} from '@/components/ui/button'

// 미리보기 도형 종류 — 실제 유틸리티를 그대로 붙여 원본과 같은 시간·가속도로 움직인다.
export type MotionPreviewKind =
    'enter' | 'menu-close' | 'menu-return' | 'wipe-right' | 'wipe-left' | 'pop' | 'label' | 'marquee'

// 정지 조작이 필요한 이유
//  · 한 번만 도는 애니메이션은 페이지를 연 순간 끝나 버려, 표까지 내려오면 이미 멈춰 있다.
//  · 무한 반복은 반대로 계속 움직여, 자동 이동 콘텐츠에 정지 수단이 필요하다. [KWCAG 6.2.2]
// 그래서 반복이면 정지/재생, 한 번만 돌면 다시 재생 버튼을 둔다. 다시 재생은 key 를 바꿔 요소를
// 새로 만드는 방식이다 — CSS 애니메이션은 같은 요소에 다시 걸어도 처음부터 재생되지 않는다.

const PAUSABLE = 'data-[paused=true]:[animation-play-state:paused] motion-reduce:animate-none'

const PreviewShape = ({kind, isPaused}: {kind: MotionPreviewKind; isPaused: boolean}) => {
    if (kind === 'menu-close') {
        return <X data-paused={isPaused} className={`animate-header-menu-close-enter size-icon-lg ${PAUSABLE}`} />
    }
    if (kind === 'menu-return') {
        return <Menu data-paused={isPaused} className={`animate-header-menu-trigger-return size-icon-lg ${PAUSABLE}`} />
    }
    if (kind === 'wipe-right' || kind === 'wipe-left') {
        return (
            <span className="bg-muted block h-4 w-24 overflow-hidden rounded-sm">
                <span
                    data-paused={isPaused}
                    className={`bg-primary block size-full ${kind === 'wipe-right' ? 'animate-chart-wipe-right' : 'animate-chart-wipe-left'} ${PAUSABLE}`}
                />
            </span>
        )
    }
    if (kind === 'label') {
        // 막대(wipe-right)가 다 자란 뒤 값 글자가 나타나는 실제 조합.
        return (
            <span className="flex items-center gap-2">
                <span className="bg-muted block h-4 w-20 overflow-hidden rounded-sm">
                    <span
                        data-paused={isPaused}
                        className={`bg-primary animate-chart-wipe-right block size-full ${PAUSABLE}`}
                    />
                </span>
                <span
                    data-paused={isPaused}
                    className={`typo-body-m-bold text-foreground animate-chart-label tabular-nums ${PAUSABLE}`}
                >
                    13,547
                </span>
            </span>
        )
    }
    if (kind === 'marquee') {
        // 칩 두 벌을 이어 붙여 왼쪽으로 흐르는 실제 조합(-50% 이동이면 처음 모습과 같아진다).
        return (
            <span className="block w-24 overflow-hidden">
                <span data-paused={isPaused} className={`animate-marquee flex w-max gap-1 ${PAUSABLE}`}>
                    {['A', 'B', 'C', 'A', 'B', 'C'].map((label, index) => (
                        <span
                            key={`${label}-${index}`}
                            className="border-navy-200 typo-caption-bold text-navy-600 bg-blue-10 rounded-xs border px-2 py-1"
                        >
                            {label}
                        </span>
                    ))}
                </span>
            </span>
        )
    }
    if (kind === 'enter') {
        return (
            <span className="block h-12 w-24 overflow-hidden">
                <span
                    data-paused={isPaused}
                    className={`bg-primary animate-chart-rise block size-full rounded-md ${PAUSABLE}`}
                />
            </span>
        )
    }
    // 남은 kind 는 'pop' 하나다.
    return (
        <span data-paused={isPaused} className={`bg-primary animate-chart-pop block size-6 rounded-full ${PAUSABLE}`} />
    )
}

const MotionPreview = ({kind, loop, label}: {kind: MotionPreviewKind; loop: boolean; label: string}) => {
    const [runId, setRunId] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    const controlLabel = loop ? (isPaused ? `${label} 재생` : `${label} 정지`) : `${label} 다시 재생`

    return (
        <span className="flex items-center gap-3">
            <span aria-hidden="true" className="block">
                <PreviewShape key={runId} kind={kind} isPaused={isPaused} />
            </span>
            <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label={controlLabel}
                onClick={() => (loop ? setIsPaused((current) => !current) : setRunId((current) => current + 1))}
            >
                {loop ? (
                    isPaused ? (
                        <Play aria-hidden="true" />
                    ) : (
                        <Pause aria-hidden="true" />
                    )
                ) : (
                    <RotateCcw aria-hidden="true" />
                )}
            </Button>
        </span>
    )
}

export default MotionPreview
