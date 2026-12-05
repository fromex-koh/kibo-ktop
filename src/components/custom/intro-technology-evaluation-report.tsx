'use client'

import {type CSSProperties, type KeyboardEvent, useEffect, useId, useRef, useState} from 'react'
import {CountUp, useFigurePhase} from '@/components/custom/intro-technology-evaluation-visuals'
import DecoText, {DECO_TEXT_CLASS_NAME} from '@/components/custom/deco-text'
import {
    introTeDevicesClassName,
    introTeListSetClassName,
    introTeTabClassName,
    introTeTabsClassName,
} from '@/components/theme/intro-technology-evaluation.variants'
import {INTRO_TE_REPORT} from '@/content/service/intro-technology-evaluation'
import {cn} from '@/lib/utils'

// 서비스 소개 > 기술평가 '평가가 끝나면 보고서로 바로 확인합니다' — 모형 탭 + 노트북 · 휴대폰 화면 예시.
// 노트북 왼쪽 = 모형별 결과 판, 오른쪽 = 평가결과 조회 목록(회색 막대), 휴대폰 = 같은 모형의 모바일 요약. 수치는 예시다(content).
// 기기 그림 스타일은 styles/intro-technology-evaluation.css '3. 보고서 기기'(intro-te-*) — 글자 크기가 화면 폭에 따라 한 덩어리로 바뀐다.
//
// 움직임 — 무대가 화면에 25% 이상 보이면 4.5초마다 다음 모형으로 넘어간다(끝 → 처음).
//   탭을 누르거나 방향키로 고르면 자동 넘김을 멈춘다[6.2.2]. 마우스를 올린 동안 · 키보드 포커스가 안에 있는 동안에도 멈춘다.
//   KTRS-FM 판이 켜지면 막대가 자란 뒤 강조가 낮은 등급 → AA 로 옮겨 가며 위 큰 등급이 따라 바뀐다. Tech-Index 판은 점수가 0 → 72.4 로 오른다.
//   동작 줄이기면 자동 넘김 · 차오름 없이 최종 모습만 보인다[6.3.1].
// 그림은 aria-hidden 이고, 지금 모형의 결과는 sr-only 문장으로 읽힌다 — 사용자가 탭을 고른 뒤에만 바로 알린다(aria-live).

type FillStyle = CSSProperties & {'--intro-te-d': number}
type BarStyle = CSSProperties & {'--intro-te-h': number}
type PhoneBarStyle = CSSProperties & {'--intro-te-v': number}
const fillStyle = (value: number): FillStyle => ({'--intro-te-d': value})
const barStyle = (value: number): BarStyle => ({'--intro-te-h': value})
const phoneBarStyle = (value: number): PhoneBarStyle => ({'--intro-te-v': value})

const REPORT = {visibleRatio: 0.25, autoMs: 4500, ktrsFirstMs: 450, ktrsStepMs: 260, tiCountMs: 1100} as const
const TAB_KEYS = {next: 'ArrowRight', prev: 'ArrowLeft', first: 'Home', last: 'End'} as const
// 반원 그래프 — 가로 120 · 세로 68 칸에 반지름 50 의 반원(양끝 = 10 · 110, 바닥 60).
const GAUGE_PATH = 'M10 60 A50 50 0 0 1 110 60'
const GAUGE_VIEW_BOX = '0 0 120 68'
const DONUT = {size: 120, radius: 48} as const
const FULL_PATH = 100

const MODEL_COUNT = INTRO_TE_REPORT.models.length
const KTRS_TARGET = INTRO_TE_REPORT.ktrs.targetIndex
const LIST_CARDS = Array.from({length: INTRO_TE_REPORT.listCardCount}, (_, index) => index)

const ReportDevices = () => {
    const baseId = useId()
    const {ref, phase} = useFigurePhase<HTMLDivElement>(REPORT.visibleRatio)
    const isPlaying = phase === 'play'
    const [active, setActive] = useState(0)
    const [isUserPicked, setIsUserPicked] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [ktrsStep, setKtrsStep] = useState<number>(KTRS_TARGET)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

    const isAuto = isPlaying && !isUserPicked && !isHovered && !isFocused

    // 자동 넘김 — 모형이 바뀔 때마다 4.5초를 다시 센다.
    useEffect(() => {
        if (!isAuto) return undefined
        const timer = window.setTimeout(() => setActive((prev) => (prev + 1) % MODEL_COUNT), REPORT.autoMs)
        return () => window.clearTimeout(timer)
    }, [isAuto, active])

    // KTRS-FM 등급 강조 — 판이 켜질 때(또는 무대가 다시 보일 때) 0.45초 뒤부터 0.26초마다 한 칸씩.
    useEffect(() => {
        if (!isPlaying || active !== 0) return undefined
        const timers = Array.from({length: KTRS_TARGET + 1}, (_, index) =>
            window.setTimeout(() => setKtrsStep(index), REPORT.ktrsFirstMs + index * REPORT.ktrsStepMs),
        )
        return () => {
            timers.forEach((timer) => window.clearTimeout(timer))
            setKtrsStep(KTRS_TARGET)
        }
    }, [isPlaying, active])

    const pick = (next: number, shouldFocus = false) => {
        setIsUserPicked(true)
        setActive(next)
        if (shouldFocus) tabRefs.current[next]?.focus()
    }

    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const targets: Record<string, number> = {
            [TAB_KEYS.next]: (index + 1) % MODEL_COUNT,
            [TAB_KEYS.prev]: (index - 1 + MODEL_COUNT) % MODEL_COUNT,
            [TAB_KEYS.first]: 0,
            [TAB_KEYS.last]: MODEL_COUNT - 1,
        }
        const next = targets[event.key]
        if (next === undefined) return
        event.preventDefault()
        pick(next, true)
    }

    const stageId = `${baseId}-stage`
    const tabId = (index: number) => `${baseId}-tab-${index}`
    const activeModel = INTRO_TE_REPORT.models[active] ?? INTRO_TE_REPORT.models[0]
    const {ktrs, ti, inv, phone} = INTRO_TE_REPORT
    const ktrsBig = ktrs.bars[ktrsStep]?.grade ?? ktrs.bars[KTRS_TARGET]?.grade

    return (
        <div
            ref={ref}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={introTeDevicesClassName}
        >
            <div role="tablist" aria-label={INTRO_TE_REPORT.tabsLabel} className={introTeTabsClassName}>
                {INTRO_TE_REPORT.models.map((model, index) => (
                    <button
                        key={model.key}
                        ref={(element) => {
                            tabRefs.current[index] = element
                        }}
                        type="button"
                        role="tab"
                        id={tabId(index)}
                        aria-controls={stageId}
                        aria-selected={index === active}
                        tabIndex={index === active ? 0 : -1}
                        onClick={() => pick(index)}
                        onKeyDown={(event) => onTabKeyDown(event, index)}
                        className={introTeTabClassName}
                    >
                        {model.tab}
                    </button>
                ))}
            </div>

            <div id={stageId} role="tabpanel" aria-labelledby={tabId(active)} className="intro-te-dev-stage">
                <p className="sr-only" aria-live={isUserPicked ? 'polite' : 'off'}>
                    {activeModel.srText}
                </p>

                {/* 노트북 */}
                <div aria-hidden="true" className="intro-te-lap">
                    <div className="intro-te-lap-screen intro-noise">
                        <div className="intro-te-lap-main">
                            {/* KTRS-FM */}
                            <div data-on={active === 0 || undefined} className="intro-te-rp">
                                <div data-text={ktrs.title} className={cn('intro-te-rp-title', DECO_TEXT_CLASS_NAME)} />
                                <div className="intro-te-rp-chips">
                                    {ktrs.chips.map((chip) => (
                                        <span key={chip} data-text={chip} className={DECO_TEXT_CLASS_NAME} />
                                    ))}
                                </div>
                                <div
                                    data-text={ktrs.caption}
                                    className={cn('intro-te-rp-caption', DECO_TEXT_CLASS_NAME)}
                                />
                                <div className="intro-te-rp-big">{ktrsBig}</div>
                                <div className="intro-te-bars">
                                    {ktrs.bars.map((bar, index) => {
                                        return (
                                            <span
                                                key={bar.grade}
                                                style={barStyle(bar.height / FULL_PATH)}
                                                data-on={index === ktrsStep || undefined}
                                            >
                                                <i />
                                                <em data-text={bar.grade} className={DECO_TEXT_CLASS_NAME} />
                                            </span>
                                        )
                                    })}
                                </div>
                                <dl className="intro-te-rp-sub">
                                    {ktrs.sub.map((item) => (
                                        <div key={item.term}>
                                            <dt data-text={item.term} className={DECO_TEXT_CLASS_NAME} />
                                            <dd
                                                data-text={item.value}
                                                className={cn('isOk' in item && 'intro-te-ok', DECO_TEXT_CLASS_NAME)}
                                            />
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            {/* Tech-Index */}
                            <div data-on={active === 1 || undefined} className="intro-te-rp">
                                <div data-text={ti.title} className={cn('intro-te-rp-title', DECO_TEXT_CLASS_NAME)} />
                                <div className="intro-te-rp-chips">
                                    {ti.chips.map((chip) => (
                                        <span key={chip} data-text={chip} className={DECO_TEXT_CLASS_NAME} />
                                    ))}
                                </div>
                                <div className="intro-te-ti">
                                    <div className="intro-te-donut">
                                        <svg viewBox={`0 0 ${DONUT.size} ${DONUT.size}`}>
                                            <circle
                                                cx={DONUT.size / 2}
                                                cy={DONUT.size / 2}
                                                r={DONUT.radius}
                                                className="intro-te-track"
                                            />
                                            <circle
                                                cx={DONUT.size / 2}
                                                cy={DONUT.size / 2}
                                                r={DONUT.radius}
                                                pathLength={FULL_PATH}
                                                transform={`rotate(-90 ${DONUT.size / 2} ${DONUT.size / 2})`}
                                                style={fillStyle(ti.score)}
                                                className="intro-te-value"
                                            />
                                        </svg>
                                        <div>
                                            <small data-text={ti.donutLabel} className={DECO_TEXT_CLASS_NAME} />
                                            <b>
                                                <CountUp
                                                    value={ti.score}
                                                    isPlaying={isPlaying && active === 1}
                                                    durationMs={REPORT.tiCountMs}
                                                />
                                            </b>
                                            <span data-text={ti.grade} className={DECO_TEXT_CLASS_NAME} />
                                        </div>
                                    </div>
                                    <div className="intro-te-bands">
                                        {ti.bands.map((band) => (
                                            <span key={band.range} data-on={'isOn' in band || undefined}>
                                                <span data-text={band.range} className={DECO_TEXT_CLASS_NAME} />
                                                <span data-text={band.label} className={DECO_TEXT_CLASS_NAME} />
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <ul className="intro-te-caps">
                                    {ti.parts.map((part) => (
                                        <li key={part.name}>
                                            <span data-text={part.name} className={DECO_TEXT_CLASS_NAME} />
                                            <b data-text={part.score} className={DECO_TEXT_CLASS_NAME} />
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* 투자모형 */}
                            <div data-on={active === 2 || undefined} className="intro-te-rp">
                                <div data-text={inv.title} className={cn('intro-te-rp-title', DECO_TEXT_CLASS_NAME)} />
                                <div className="intro-te-rp-chips">
                                    {inv.chips.map((chip) => (
                                        <span key={chip} data-text={chip} className={DECO_TEXT_CLASS_NAME} />
                                    ))}
                                </div>
                                <div className="intro-te-gauges">
                                    {inv.gauges.map((gauge) => (
                                        <div key={gauge.label} data-main={'isMain' in gauge || undefined}>
                                            <div className="intro-te-gauge">
                                                <svg viewBox={GAUGE_VIEW_BOX}>
                                                    <path
                                                        d={GAUGE_PATH}
                                                        pathLength={FULL_PATH}
                                                        className="intro-te-track"
                                                    />
                                                    <path
                                                        d={GAUGE_PATH}
                                                        pathLength={FULL_PATH}
                                                        style={fillStyle(gauge.fill)}
                                                        className="intro-te-value"
                                                    />
                                                </svg>
                                                <b>{gauge.grade}</b>
                                            </div>
                                            <span data-text={gauge.label} className={DECO_TEXT_CLASS_NAME} />
                                        </div>
                                    ))}
                                </div>
                                <ul className="intro-te-scales">
                                    {inv.scales.map((scale) => (
                                        <li key={scale.label}>
                                            <em data-text={scale.label} className={DECO_TEXT_CLASS_NAME} />
                                            <ol>
                                                {Array.from({length: inv.scaleCount}, (_, index) => (
                                                    <li
                                                        key={index}
                                                        data-on={index === scale.onIndex || undefined}
                                                        data-text={`${scale.prefix}${index + 1}`}
                                                        className={DECO_TEXT_CLASS_NAME}
                                                    />
                                                ))}
                                            </ol>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* 평가결과 조회 — 모형 탭 밑줄 + 결과 카드(회색 막대) */}
                        <div className="intro-te-lap-list">
                            <div
                                data-text={INTRO_TE_REPORT.listTitle}
                                className={cn('intro-te-rp-title', DECO_TEXT_CLASS_NAME)}
                            />
                            <div className="intro-te-ls-tabs">
                                {INTRO_TE_REPORT.models.map((model, index) => (
                                    <span
                                        key={model.key}
                                        data-on={index === active || undefined}
                                        data-text={model.tab}
                                        className={DECO_TEXT_CLASS_NAME}
                                    />
                                ))}
                            </div>
                            <div key={active} className={introTeListSetClassName}>
                                {LIST_CARDS.map((card) => (
                                    <div key={card} className="intro-te-ls-card">
                                        <i />
                                        <i />
                                        <i />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="intro-te-lap-base">
                        <i />
                    </div>
                </div>

                {/* 휴대폰 — 같은 모형의 모바일 요약 */}
                <div aria-hidden="true" className="intro-te-phone intro-noise">
                    <div className="intro-te-phone-screen">
                        <div data-on={active === 0 || undefined} className="intro-te-pp">
                            <div
                                data-text={phone.ktrs.title}
                                className={cn('intro-te-pp-title', DECO_TEXT_CLASS_NAME)}
                            />
                            <div className="intro-te-pp-value">
                                <b>{phone.ktrs.value}</b>
                            </div>
                            <div
                                data-text={phone.ktrs.caption}
                                className={cn('intro-te-pp-caption', DECO_TEXT_CLASS_NAME)}
                            />
                            <ul className="intro-te-pp-rows">
                                {phone.ktrs.rows.map((row) => (
                                    <li key={row.term}>
                                        <span data-text={row.term} className={DECO_TEXT_CLASS_NAME} />
                                        <b
                                            data-text={row.value}
                                            className={cn('isOk' in row && 'intro-te-ok', DECO_TEXT_CLASS_NAME)}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {[phone.ti, phone.inv].map((item, index) => (
                            <div key={item.title} data-on={active === index + 1 || undefined} className="intro-te-pp">
                                <div data-text={item.title} className={cn('intro-te-pp-title', DECO_TEXT_CLASS_NAME)} />
                                <div className="intro-te-pp-value">
                                    <b>{item.value}</b>
                                    {'unit' in item ? <DecoText text={item.unit} /> : null}
                                </div>
                                <div
                                    data-text={item.caption}
                                    className={cn('intro-te-pp-caption', DECO_TEXT_CLASS_NAME)}
                                />
                                <ul className="intro-te-pp-bars">
                                    {item.bars.map((bar) => (
                                        <li key={bar.name} style={phoneBarStyle(bar.ratio)}>
                                            <span data-text={bar.name} className={DECO_TEXT_CLASS_NAME} />
                                            <b data-text={bar.value} className={DECO_TEXT_CLASS_NAME} />
                                            <i />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export {ReportDevices}
