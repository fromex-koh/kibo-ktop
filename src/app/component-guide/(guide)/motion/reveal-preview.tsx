'use client'

// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import {useEffect, useRef, useState} from 'react'
import {RotateCcw} from 'lucide-react'
import {Button} from '@/components/ui/button'

// 등장(reveal-*) 미리보기 — 실제 유틸리티(reveal-line · reveal-item · reveal-stagger)를 그대로 붙였다.
// '다시 보기'를 누르면 묶음의 data-revealed 를 false 로 바꿔 숨긴 뒤 다음 프레임에 true 로 돌려, 처음부터 다시 나타난다.
// 동작 줄이기 설정이면 유틸리티가 움직이지 않으므로 늘 보인다[6.3.1].

const SAMPLE_LINES = ['제목 첫 줄', '제목 둘째 줄'] as const
const SAMPLE_ITEMS = ['목록 항목 1', '목록 항목 2', '목록 항목 3'] as const

const RevealPreview = () => {
    const [isRevealed, setIsRevealed] = useState(true)
    const frameRef = useRef(0)

    useEffect(() => () => window.cancelAnimationFrame(frameRef.current), [])

    const replay = () => {
        setIsRevealed(false)
        window.cancelAnimationFrame(frameRef.current)
        // 숨긴 모습이 한 번 그려진 뒤 나타나야 전환이 일어난다 — 두 프레임 뒤에 돌린다.
        frameRef.current = window.requestAnimationFrame(() => {
            frameRef.current = window.requestAnimationFrame(() => setIsRevealed(true))
        })
    }

    return (
        <div className="flex flex-col items-start gap-4">
            <div data-revealed={isRevealed} className="flex flex-col gap-3">
                <p className="typo-title-m-bold text-foreground reveal-stagger">
                    {SAMPLE_LINES.map((line) => (
                        <span key={line} className="reveal-line block">
                            {line}
                        </span>
                    ))}
                </p>
                <ul className="reveal-stagger flex flex-col gap-1">
                    {SAMPLE_ITEMS.map((item) => (
                        <li key={item} className="reveal-item typo-body-m-regular text-label-foreground">
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={replay}>
                <RotateCcw aria-hidden="true" />
                다시 보기
            </Button>
        </div>
    )
}

export default RevealPreview
