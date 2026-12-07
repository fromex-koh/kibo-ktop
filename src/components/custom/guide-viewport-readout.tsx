'use client'

import {useSyncExternalStore} from 'react'
import tokens from '@tokens'

// [퍼블리싱 가이드 전용] 지금 창의 폭(px)과 브레이크포인트 구간을 보여 주는 띠 — 새 창 미리보기 화면 머리에 둔다.
// 창 크기를 바꾸면 바로 갱신된다.

const ENTRIES = Object.entries(tokens.breakpoint).sort((a, b) => a[1] - b[1])
const MOBILE_KEY = 'mobile'

const subscribe = (onChange: () => void) => {
    window.addEventListener('resize', onChange)
    return () => window.removeEventListener('resize', onChange)
}
const getWidth = () => window.innerWidth
// 서버 렌더에서는 폭을 알 수 없다 — 0 이면 값 대신 '—' 를 보인다.
const getServerWidth = () => 0

const getBreakpointKey = (width: number) =>
    ENTRIES.reduce((current, [key, minWidth]) => (width >= minWidth ? key : current), MOBILE_KEY)

const GuideViewportReadout = () => {
    const width = useSyncExternalStore(subscribe, getWidth, getServerWidth)
    const hasWidth = width > 0

    return (
        <p
            aria-live="polite"
            className="border-primary/30 bg-primary-subtle typo-body-l-regular text-foreground flex flex-wrap items-center gap-x-6 gap-y-2 rounded-sm border p-5"
        >
            <span>
                창 폭:{' '}
                <strong className="typo-body-xl-bold text-primary-strong">{hasWidth ? `${width}px` : '—'}</strong>
            </span>
            <span>
                현재 구간:{' '}
                <strong className="typo-body-xl-bold text-primary-strong">
                    {hasWidth ? getBreakpointKey(width) : '—'}
                </strong>
            </span>
        </p>
    )
}

export default GuideViewportReadout
