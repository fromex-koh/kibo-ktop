'use client'

import {type CSSProperties, type ReactNode, type RefObject, useEffect, useRef} from 'react'
import {useInViewOnce} from '@/hooks/use-in-view-once'
import {clampUnit, useMotionAllowed, useScrollFrame} from '@/hooks/use-scroll-scene'
import {cn} from '@/lib/utils'
import {
    scrollTextLinesClassName,
    scrubTextCharClassName,
    scrubTextCharFlashClassName,
    scrubTextCharSoftClassName,
    scrubTextCharMotionClassName,
    splitTextCharClassName,
    splitTextClassName,
    splitTextFillClassName,
    splitTextFillMarkClassName,
    splitTextHighlightSweepClassName,
} from '@/components/theme/scroll-text.variants'

// 글자 단위 연출 — 메인 홈 · 서비스 소개(기술평가 · 특허평가 · K-BIGx · 탄소중립) 화면이 함께 쓴다.
//   · ScrubText — 스크롤에 맞춰 글자가 앞에서부터 옅은 색 → 본문 색으로 차오른다(구획 제목 · 큰 문단).
//   · SplitText — 화면에 들어오면 글자가 차례로 아래에서 떠오르며 흐림 → 또렷해진다(히어로 제목, 한 번만).
//     강조 구간(highlight)을 주면 그 글자들을 <mark> 로 감싸고, 글자가 다 떠오른 뒤 형광 밑줄이 칠해진다.
// 보조기기는 sr-only 한 줄을 읽고, 글자 조각은 aria-hidden 이다. 동작 줄이기면 연출 없이 처음부터 다 보인다[6.3.1].
// 줄바꿈은 lines 배열 한 칸 = 한 줄이다(모든 화면 폭에서 같은 자리에서 나뉜다).

type TextTag = 'h1' | 'h2' | 'h3' | 'p'

// 강조 구간 — lines 중 처음 나오는 text 한 곳. delayMs 로 강조 연출이 시작되는 시점을 정한다.
//   · effect 'underline'(기본) — 글자 아래 형광 밑줄을 칠한다. className 으로 면 색(bg-*)을 준다.
//   · effect 'gradient' — 밑줄 없이 글자 안을 블루 그라데이션이 왼쪽부터 채운다(text-fill-gradient).
type SplitHighlight = {
    text: string
    effect?: 'underline' | 'gradient'
    className?: string
    delayMs?: number
}

type SplitLinesProps = {
    lines: readonly string[]
    charClassName?: string
    // 글자마다 넣을 인라인 스타일(순번 기반 지연 등).
    charStyle?: (index: number) => CSSProperties | undefined
    highlight?: SplitHighlight
}

const charLength = (text: string) => Array.from(text).length

// 줄 → 단어(줄바꿈 금지) → 글자 조각. 글자 순번은 문장 전체에서 이어진다(공백 포함).
const SplitLines = ({lines, charClassName, charStyle, highlight}: SplitLinesProps) => {
    const lineOffsets = lines.reduce<number[]>(
        (acc, _line, index) => [...acc, index === 0 ? 0 : (acc[index - 1] ?? 0) + charLength(lines[index - 1] ?? '')],
        [],
    )
    const highlightLine = highlight ? lines.findIndex((line) => line.includes(highlight.text)) : -1

    // 글자 조각 — 공백은 텍스트로 두어 줄바꿈 자리가 된다. fill 이면 글자를 채움 span(data-fill)으로 한 번 더 감싼다.
    const renderRun = (text: string, start: number, fill?: CSSProperties): ReactNode[] =>
        Array.from(text).map((char, index) =>
            char === ' ' ? (
                ' '
            ) : (
                <span key={start + index} data-char="" className={charClassName} style={charStyle?.(start + index)}>
                    {fill ? (
                        <span data-fill="" className={splitTextFillClassName} style={fill}>
                            {char}
                        </span>
                    ) : (
                        char
                    )}
                </span>
            ),
        )

    // 단어마다 줄바꿈 금지로 묶는다(단어 안에서 줄이 갈리지 않게).
    const renderWords = (text: string, start: number) => {
        const words = text.split(' ')
        const wordStarts = words.reduce<number[]>(
            (acc, _word, index) => [
                ...acc,
                index === 0 ? start : (acc[index - 1] ?? 0) + charLength(words[index - 1] ?? '') + 1,
            ],
            [],
        )
        return words.map((word, index) => (
            <span key={wordStarts[index]}>
                {index > 0 ? ' ' : null}
                <span className="inline-block whitespace-nowrap">{renderRun(word, wordStarts[index] ?? start)}</span>
            </span>
        ))
    }

    // 강조가 든 줄 — 강조가 단어 중간에서 시작 · 끝나도(예: '플랫폼|에서') 그 단어는 한 덩어리로 묶는다.
    const renderHighlightLine = (line: string, base: number, mark: SplitHighlight) => {
        const at = line.indexOf(mark.text)
        const before = line.slice(0, at)
        const after = line.slice(at + mark.text.length)
        const headCut = before.lastIndexOf(' ') + 1
        const tailSpace = after.indexOf(' ')
        const tailCut = tailSpace === -1 ? after.length : tailSpace
        const lead = before.slice(0, headCut)
        const head = before.slice(headCut)
        const tail = after.slice(0, tailCut)
        const rest = after.slice(tailCut)
        const headStart = base + charLength(lead)
        const markStart = headStart + charLength(head)
        const tailStart = markStart + charLength(mark.text)
        const delay = mark.delayMs === undefined ? undefined : {transitionDelay: `${mark.delayMs}ms`}
        const isGradient = mark.effect === 'gradient'
        return (
            <>
                {lead ? renderWords(lead.slice(0, -1), base) : null}
                {lead ? ' ' : null}
                <span className="inline-block whitespace-nowrap">
                    {renderRun(head, headStart)}
                    <mark
                        // cn(twMerge)은 bg-<이름> 면 유틸리티를 배경색으로 보고 bg-transparent 를 지우므로(→ 브라우저 기본 노란 면) 그대로 잇는다.
                        className={[
                            isGradient ? splitTextFillMarkClassName : splitTextHighlightSweepClassName,
                            mark.className,
                        ]
                            .filter(Boolean)
                            .join(' ')}
                        style={isGradient ? undefined : delay}
                    >
                        {renderRun(mark.text, markStart, isGradient ? (delay ?? {}) : undefined)}
                    </mark>
                    {renderRun(tail, tailStart)}
                </span>
                {rest ? renderRun(' ', tailStart + charLength(tail)) : null}
                {rest ? renderWords(rest.slice(1), tailStart + charLength(tail) + 1) : null}
            </>
        )
    }

    return (
        <span aria-hidden="true" className={scrollTextLinesClassName}>
            {lines.map((line, lineIndex) => (
                <span key={`${lineIndex}-${line}`} className="block">
                    {highlight && lineIndex === highlightLine
                        ? renderHighlightLine(line, lineOffsets[lineIndex] ?? 0, highlight)
                        : renderWords(line, lineOffsets[lineIndex] ?? 0)}
                </span>
            ))}
        </span>
    )
}

type ScrollTextProps = {
    as?: TextTag
    lines: readonly string[]
    className?: string
    id?: string
}

type ScrubTextProps = ScrollTextProps & {
    /** 글자가 다 차올랐을 때 부른다(스크롤로 다시 비워져도 다시 부르지 않는다) — 뒤따르는 요소를 차오름 다음에 등장시킬 때 쓴다. */
    onFilled?: () => void
    /** 다 차오르는 선(화면 높이 비율, 기본 0.5 = 아랫줄이 화면 가운데) — 구획 끝에 놓여 가운데까지 못 올라오는 제목은 선을 내린다. */
    endLine?: number
    /** 차오름이 시작되는 선(화면 높이 비율, 기본 0.85 = 윗줄이 화면 아래 85%). */
    startLine?: number
    /** 진행 기준 — 'block'(기본): 윗줄이 시작 선 → 아랫줄이 끝 선 / 'top': 윗줄만 보고 시작 선 → 끝 선(짧은 한 덩어리 제목용). */
    basis?: 'block' | 'top'
    /** 고정(sticky) 무대 안 제목 — 제목이 화면에 멈춰 있으므로 제목 위치 대신 이 구획(긴 바깥 상자)을 얼마나 스크롤했는지로 차오른다.
     *  trackRange 는 구획 스크롤 진행(0 ~ 1) 중 차오름을 시작 · 끝내는 구간. */
    track?: RefObject<HTMLElement | null>
    trackRange?: readonly [number, number]
    /** 차오르는 앞머리(마지막으로 찬 글자 뒤)에 커서 표시(data-caret) — 모양은 사용처 스타일이 그린다. 다 차면 사라진다. */
    caret?: boolean
    /** 막 채워진 글자가 키컬러로 잠깐 빛난다(메인 홈). 기본 false — 서비스 소개는 색만 바뀐다. */
    hasFlash?: boolean
}

// 글자 차오름 구간 — 문단 윗줄이 화면 아래 85% 선에 들어오면 시작하고, 문단 아랫줄이 화면 가운데(50%)까지 올라오면 다 찬다.
// 문단 전체 높이를 기준으로 해 여러 줄 문단도 읽는 속도에 맞춰 차오른다(윗줄만 보면 아랫줄을 읽기 전에 끝난다).
const SCRUB_START = 0.85
const SCRUB_END = 0.5
// 화면 근처로 보는 범위 — 화면 위아래로 30% 를 넓힌 곳 밖에서는 차오름을 계산하지 않는다.
const SCRUB_NEAR_MARGIN = '30% 0px 30% 0px'
// 구획 기준 차오름 구간 기본값 — 구획 스크롤 전체.
const TRACK_RANGE = [0, 1] as const

const ScrubText = ({
    as: Tag = 'h2',
    lines,
    className,
    id,
    onFilled,
    endLine = SCRUB_END,
    startLine = SCRUB_START,
    basis = 'block',
    track,
    trackRange = TRACK_RANGE,
    caret = false,
    hasFlash = false,
}: ScrubTextProps) => {
    const rootRef = useRef<HTMLElement | null>(null)
    const isMotionAllowed = useMotionAllowed()
    const filledRef = useRef(-1)
    // 화면 근처인지(IntersectionObserver — 고정 구획 안에서도 실제 화면 위치로 판정). 먼 동안은 위치를 읽지 않는다
    // (같은 프레임에 다른 연출이 쓴 스타일 때문에 생기는 강제 레이아웃을 줄인다).
    const isNearRef = useRef(true)
    // 차오름 계산 — 스크롤 프레임과, 화면 근처로 막 들어왔을 때(아래) 함께 쓴다.
    const updateRef = useRef<() => void>(() => undefined)
    useEffect(() => {
        const root = rootRef.current
        if (!root) return undefined
        const observer = new IntersectionObserver(
            ([entry]) => {
                isNearRef.current = entry?.isIntersecting ?? true
                // 바로가기 · 새로고침처럼 스크롤 없이 한 번에 옮겨 오면 마지막 스크롤 프레임이 '먼 상태'로 끝나 차오름이 멈춰 있으므로,
                // 근처로 들어온 순간 한 번 더 계산한다.
                if (isNearRef.current) updateRef.current()
            },
            {rootMargin: SCRUB_NEAR_MARGIN},
        )
        observer.observe(root)
        return () => observer.disconnect()
    }, [])

    const update = () => {
        const root = rootRef.current
        if (!root || !isNearRef.current) return
        const rect = root.getBoundingClientRect()
        const chars = root.querySelectorAll<HTMLElement>('[data-char]')
        const startY = window.innerHeight * startLine
        // 0: 윗줄이 시작 선에 닿음 · 1: 아랫줄(block) 또는 윗줄(top)이 끝 선에 닿음.
        const distance = startY - window.innerHeight * endLine + (basis === 'block' ? rect.height : 0)
        const trackBox = track?.current?.getBoundingClientRect()
        // 구획 기준 — 구획 맨 위가 화면 맨 위에 닿은 뒤(고정 시작) 구획 끝이 화면 아래에 닿을 때까지가 0 → 1.
        const trackProgress = trackBox
            ? clampUnit(-trackBox.top / Math.max(1, trackBox.height - window.innerHeight))
            : 0
        const progress = trackBox
            ? clampUnit((trackProgress - trackRange[0]) / Math.max(1e-6, trackRange[1] - trackRange[0]))
            : clampUnit((startY - rect.top) / distance)
        const filled = Math.round(progress * chars.length)
        if (filled === filledRef.current) return
        filledRef.current = filled
        chars.forEach((char, index) => {
            char.toggleAttribute('data-on', index < filled)
            if (caret) char.toggleAttribute('data-caret', index === filled - 1 && filled < chars.length)
        })
        if (chars.length && filled === chars.length) onFilled?.()
    }
    useEffect(() => {
        updateRef.current = isMotionAllowed ? update : () => undefined
    })
    useScrollFrame(update, isMotionAllowed)

    return (
        <Tag
            ref={(element: HTMLElement | null) => {
                rootRef.current = element
            }}
            id={id}
            className={className}
        >
            <span className="sr-only">{lines.join(' ')}</span>
            <SplitLines
                lines={lines}
                charClassName={cn(
                    scrubTextCharClassName,
                    isMotionAllowed && scrubTextCharMotionClassName,
                    isMotionAllowed && hasFlash && scrubTextCharFlashClassName,
                    hasFlash && scrubTextCharSoftClassName,
                )}
            />
        </Tag>
    )
}

// 글자 사이 지연 22ms · 떠오름 0.9초(ease-roll) · 흐림 → 또렷.
const SPLIT_STAGGER_MS = 22

type SplitTextProps = ScrollTextProps & {
    // 첫 글자가 떠오르기 시작하는 시점(ms) — 앞선 요소(분류 표시 등)의 등장을 기다릴 때.
    delayMs?: number
    highlight?: SplitHighlight
    // 화면 안쪽 어디까지 올라와야 재생할지(IntersectionObserver rootMargin) — 스크롤로 만나는 제목이 화면 끝에서 몰래 재생되지 않게.
    revealMargin?: string
}

const SplitText = ({as: Tag = 'h1', lines, className, id, delayMs = 0, highlight, revealMargin}: SplitTextProps) => {
    const rootRef = useRef<HTMLElement | null>(null)
    const isShown = useInViewOnce(rootRef, revealMargin)
    const isGradient = highlight?.effect === 'gradient'

    // 그라데이션 채움 — 강조 구간 폭(--fill-w)과 글자마다 구간 안 위치(--fill-x)를 재서 넘긴다(글자 크기가 바뀌면 다시 잰다).
    // 떠오르는 동안의 이동은 세로뿐이라 가로 위치 측정에 영향이 없다.
    useEffect(() => {
        const root = rootRef.current
        if (!isGradient || !root) return undefined
        const measure = () => {
            const mark = root.querySelector('mark')
            const fills = Array.from(root.querySelectorAll<HTMLElement>('[data-fill]'))
            const first = fills[0]?.getBoundingClientRect()
            const last = fills.at(-1)?.getBoundingClientRect()
            if (!mark || !first || !last) return
            mark.style.setProperty('--fill-w', `${last.right - first.left}px`)
            fills.forEach((fill) =>
                fill.style.setProperty('--fill-x', `${fill.getBoundingClientRect().left - first.left}px`),
            )
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(root)
        return () => observer.disconnect()
    }, [isGradient])

    return (
        <Tag
            ref={(element: HTMLElement | null) => {
                rootRef.current = element
            }}
            id={id}
            data-shown={isShown || undefined}
            className={cn(splitTextClassName, className)}
        >
            <span className="sr-only">{lines.join(' ')}</span>
            <SplitLines
                lines={lines}
                charClassName={splitTextCharClassName}
                charStyle={(index) => ({transitionDelay: `${delayMs + index * SPLIT_STAGGER_MS}ms`})}
                highlight={highlight}
            />
        </Tag>
    )
}

export {ScrubText, SplitText, SPLIT_STAGGER_MS}
export type {ScrollTextProps, SplitHighlight, SplitTextProps}
