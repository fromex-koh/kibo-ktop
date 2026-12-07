'use client'

import {useCallback, useEffect, useRef} from 'react'

// 가이드 전용 — 화면 폭 기준으로 배치가 바뀌는 컴포넌트(메인 홈 푸터 등)를 정해진 폭의 iframe 으로 열어,
// 가이드 상자 폭에 맞춰 통째로 줄여 보여 준다. iframe 안의 화면 폭 = canvasWidth 라 브레이크포인트가 실제와 같다.
//   · 줄임 비율(--frame-k) = 상자 폭 ÷ canvasWidth(1 이하)
//   · 높이(--frame-h) = iframe 문서 안 measureSelector 요소의 높이 — 아코디언을 펼치면 따라 늘어난다.
// 같은 출처의 가이드 전용 주소만 연다(src).

type GuideFramePreviewProps = {
    src: string
    // iframe 안 화면 폭(px) — 이 폭의 브레이크포인트로 그려진다.
    canvasWidth: number
    // 화면 읽기 프로그램이 읽는 iframe 이름[8.2.1].
    title: string
    // 높이를 잴 요소(iframe 문서 안) — body 는 min-h-full 이라 iframe 높이를 따라가므로 콘텐츠 요소를 고른다.
    measureSelector: string
}

const GuideFramePreview = ({src, canvasWidth, title, measureSelector}: GuideFramePreviewProps) => {
    const boxRef = useRef<HTMLDivElement>(null)
    const frameRef = useRef<HTMLIFrameElement>(null)

    const fit = useCallback(() => {
        const box = boxRef.current
        const target = frameRef.current?.contentDocument?.querySelector(measureSelector)
        if (!box) return
        box.style.setProperty('--frame-k', String(Math.min(1, box.clientWidth / canvasWidth)))
        box.style.setProperty('--frame-w', `${canvasWidth}px`)
        // iframe 문서의 요소는 다른 창의 HTMLElement 라 instanceof 로 거르지 않고 Element 의 측정값을 쓴다.
        if (target) box.style.setProperty('--frame-h', `${target.getBoundingClientRect().height}px`)
    }, [canvasWidth, measureSelector])

    useEffect(() => {
        const box = boxRef.current
        const frame = frameRef.current
        if (!box || !frame) return
        const boxObserver = new ResizeObserver(fit)
        boxObserver.observe(box)
        // iframe 문서가 다시 그려질 때(아코디언 펼침 등) 높이를 다시 잰다.
        const contentObserver = new ResizeObserver(fit)
        const watchContent = () => {
            const body = frame.contentDocument?.body
            if (body) contentObserver.observe(body)
            fit()
        }
        frame.addEventListener('load', watchContent)
        watchContent()
        return () => {
            boxObserver.disconnect()
            contentObserver.disconnect()
            frame.removeEventListener('load', watchContent)
        }
    }, [fit])

    return (
        <div
            ref={boxRef}
            className="border-border h-[calc(var(--frame-h)*var(--frame-k))] w-full overflow-hidden rounded-lg border"
        >
            <iframe
                ref={frameRef}
                src={src}
                title={title}
                loading="lazy"
                className="h-(--frame-h) w-(--frame-w) max-w-none origin-top-left scale-(--frame-k)"
            />
        </div>
    )
}

export default GuideFramePreview
