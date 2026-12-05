'use client'

import type {ComponentPropsWithoutRef} from 'react'
import {Bar, BarChart, CartesianGrid, Cell, LabelList, ReferenceLine, XAxis, YAxis} from 'recharts'
import {ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig} from '@/components/ui/chart'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import {useIsHydrated} from '@/hooks/use-is-hydrated'
import {CHART_ANIMATION_MS, useChartAnimation} from '@/components/custom/chart-reveal'
import {cn} from '@/lib/utils'
import {
    CELLS_DIVIDER_DASH,
    CELLS_GRID_STROKE,
    CELLS_MAX_VALUE_RATIO,
    CELLS_X_AXIS_HEIGHT,
    CELLS_X_TICK,
    CELLS_X_TICK_MARGIN,
    cellsBarDomain,
    cellsBottomLine,
    cellsDividerLines,
    cellsEdgeLines,
    cellsMinPointSize,
    renderCellsBarValueLabel,
} from '@/components/custom/chart-cells'
import {ChartTooltipRow} from '@/components/composite/chart-tooltip-parts'
import {chartTooltipClassName, chartTooltipTitleClassName} from '@/components/theme/chart-tooltip.variants'

type ColumnChartItem = {
    color?: string
    id: string
    label: string
    value: number
}

type ColumnChartProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
    ariaLabel: string
    /** 막대 두께(px). 16~120 으로 맞춘다. */
    barWidth?: number
    color?: string
    data: ColumnChartItem[]
    showValueLabels?: boolean
    /** 값 위에 올렸을 때 뜨는 말풍선. 값이 막대 위에 모두 적혀 있는 보고서에서는 끈다. */
    showTooltip?: boolean
    /** 그리는 움직임. 안 주면 useChartAnimation() 값을 따른다(chart-reveal.tsx). 인쇄용 문서처럼 그린 즉시 찍혀야 하는 곳에서는 끈다. */
    animate?: boolean
    unit?: string
    /**
     * 모양. 'plain' 은 'cells' 와 같은 칸 짜임(바닥 · 양 끝 실선 · 항목 사이 점선)에 막대만 세우고, 항목 이름은
     * 그림 밖에 글자로 둔다 — 이름에 줄바꿈(\n)을 넣으면 그대로 두 줄로 선다. y축 · 값 글자는 없다.
     * 'default' 는 y축 · 점선 눈금 · 위 모서리 12 둥근 막대다. 'cells' 는 K-BIGx 보고서 "인당 매출액" 카드 모양 —
     * 높이 200 칸 상자(위 선 없음 · 바닥 · 양 끝 실선 · 항목 사이 점선)에 위 모서리 8 둥근 막대, 값 11 Regular(gray.600),
     * 항목 이름 12 Regular(gray.700)이다. y축 · 가로 눈금 · 단위 글자는 없다(단위는 카드 머리에 둔다).
     */
    variant?: 'default' | 'cells' | 'plain'
    valueFractionDigits?: number
    yAxisStep?: number
    /**
     * cells: 세로 눈금의 기준 최댓값(예: 점수 100). 주면 이 값이 칸 높이의 78% 에 닿고, 값이 더 크면 그 값을 쓴다.
     * 여러 카드가 같은 눈금으로 견줘야 할 때(4대 혁신역량 점수) 쓴다 — 주지 않으면 카드마다 제 가장 큰 값이 78% 가 된다.
     */
    scaleMax?: number
    /**
     * cells: 가장 큰 값(또는 scaleMax)이 닿는 칸 높이 비율. 기본 0.78, 0.78~0.9 로 맞춘다 — 0.9 면 위에 값 글자 한 줄
     * (막대 끝 4 + 글자 11) 자리만 남는다. 칸형 막대 공통 비율을 바꾸지 않고 이 차트만 막대를 키울 때 쓴다.
     */
    maxValueRatio?: number
    /** 값을 불러오는 중. 같은 자리 · 같은 높이의 스켈레톤을 대신 보인다. */
    isLoading?: boolean
    /** 불러오는 중에 화면 낭독기가 읽을 말. */
    loadingLabel?: string
    /**
     * cells: 값이 없는 항목(숫자가 아닌 value)을 자리에 남기고 막대 대신 이 글자를 적는다(예: '-').
     * 주지 않으면 지금처럼 모든 value 를 숫자로 본다 — 값이 빠질 수 있는 화면만 넘긴다(K-BIGx 인당 매출액).
     */
    missingValueText?: string
    /**
     * cells: 6자를 넘는 값 글자를 '123.5만'으로 줄일지(기본 true — 옆 값과 겹치지 않게). 항목이 적어 자리가 넉넉하고
     * 단위와 함께 정확한 값을 읽어야 하는 막대만 false 로 둔다(K-BIGx 인당 매출액 — '38.9만 천원' 으로 읽히지 않게).
     */
    compactValueLabels?: boolean
}

const numberFormatter = new Intl.NumberFormat('ko-KR')
// variant 'cells' — 막대 위 모서리 반경 8.
const CELLS_BAR_RADIUS = 8
// variant 'plain' — 위 모서리만 살짝 둥글다.
const PLAIN_BAR_RADIUS = 2

const ColumnChart = ({
    data,
    barWidth = 56,
    color = 'var(--ds-chart-1)',
    showValueLabels = true,
    showTooltip = true,
    animate: animateProp,
    unit,
    variant = 'default',
    valueFractionDigits = 0,
    yAxisStep,
    scaleMax,
    maxValueRatio = CELLS_MAX_VALUE_RATIO,
    isLoading = false,
    loadingLabel = '그래프를 불러오는 중입니다.',
    missingValueText,
    compactValueLabels = true,
    ariaLabel,
    className,
    ...props
}: ColumnChartProps) => {
    // animate 를 안 주면 문서 설정을 따른다(chart-reveal.tsx) — 보고서는 스크롤해서 보일 때, 그 밖에는 바로 움직인다.
    const revealAnimate = useChartAnimation()
    const animate = animateProp ?? revealAnimate
    const isHydrated = useIsHydrated()
    const fractionDigits = Math.min(6, Math.max(0, valueFractionDigits))
    const normalizedBarWidth = Math.min(120, Math.max(16, barWidth))
    const valueFormatter = new Intl.NumberFormat('ko-KR', {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
    })
    const config = {
        value: {label: '값', color},
    } satisfies ChartConfig
    const isCells = variant === 'cells'
    // plain — 축 · 눈금 없이 막대와 이름만(값 글자는 showValueLabels 로 켜고 끈다). 막대 높이 기준은 cells 와 같다.
    const isPlain = variant === 'plain'
    const isBare = isCells || isPlain
    // recharts 는 자료의 남는 값을 막대 요소의 속성으로 그대로 내보낸다 — id 를 그대로 넘기면 한 화면에
    // 같은 id 가 여러 번 생겨 마크업 오류가 된다[8.1.1]. 그림에 필요한 값만 넘기고 색은 Cell 이 정한다.
    // missingValueText 를 주면 값이 없는 항목은 0 으로 자리만 만들고(막대는 투명) 값 글자 자리에 그 글자를 적는다.
    const hasMissingText = missingValueText !== undefined
    const isMissingAt = (index: number) => hasMissingText && !Number.isFinite(data[index]?.value)
    const chartData = data.map(({label, value}, index) => ({label, value: isMissingAt(index) ? 0 : value}))
    const finiteValues = data.map(({value}) => value).filter((value) => !hasMissingText || Number.isFinite(value))
    const maximumValue = Math.max(0, ...finiteValues.map((value) => Math.max(0, value)))
    const minimumValue = Math.min(0, ...finiteValues.map((value) => Math.min(0, value)))
    const formatItemValue = (value: number, index: number) =>
        isMissingAt(index) && missingValueText !== undefined ? missingValueText : valueFormatter.format(value)
    const normalizedStep = yAxisStep && yAxisStep > 0 ? yAxisStep : undefined
    const yAxisMaximum = normalizedStep
        ? Math.max(normalizedStep, Math.ceil(maximumValue / normalizedStep) * normalizedStep)
        : undefined
    const yAxisTicks = normalizedStep
        ? Array.from({length: yAxisMaximum! / normalizedStep + 1}, (_, index) => index * normalizedStep)
        : undefined

    // 서버에서 그린 HTML 에는 막대가 없다(그림 크기를 브라우저에서 재야 한다) — 그 사이 빈칸 대신 스켈레톤을 둔다.
    if (isLoading || !isHydrated) {
        // 모양마다 짜임이 달라 스켈레톤도 같은 모양을 쓴다.
        const skeletonType = isPlain ? 'plain-column' : isCells ? 'cells-column' : 'bar'

        return <ChartSkeleton {...props} type={skeletonType} label={loadingLabel} className={cn('w-full', className)} />
    }

    return (
        <div {...props} className={cn('w-full', className)}>
            <div className="relative w-full">
                {unit && !isCells ? (
                    <span className="typo-body-s-regular text-foreground absolute top-0 left-3 z-10" aria-hidden="true">
                        단위: {unit}
                    </span>
                ) : null}
                <ChartContainer
                    config={config}
                    className={cn(
                        'w-full min-w-0',
                        showTooltip && '[&_.recharts-rectangle]:cursor-pointer',
                        // cells: 칸 200 + 항목 이름 자리 26 = 226. plain: 막대 자리 200(이름은 그림 밖에 둔다).
                        isCells ? 'h-56.5' : isPlain ? 'h-50' : 'h-80',
                    )}
                    role="img"
                    aria-label={ariaLabel}
                >
                    {/* recharts 키보드 탐색 층은 끈다 — 값은 숨김 표가 읽어 주고, role="img" 안의 svg 에 tabindex 가 들어가면 마크업 경고다[8.1.1]. */}
                    <BarChart
                        accessibilityLayer={false}
                        data={chartData}
                        margin={
                            isBare ? {top: 0, right: 1, bottom: 0, left: 1} : {top: 40, right: 12, bottom: 8, left: 8}
                        }
                        // cells: 막대는 칸 폭의 80% 까지만 — 항목이 많아 칸이 barWidth 보다 좁아져도 옆 막대와 붙지 않는다.
                        barCategoryGap={isBare ? '20%' : '46%'}
                    >
                        {isBare ? (
                            // 칸 테두리 — 바닥선 · 양 끝 세로선은 실선, 항목 사이 세로선은 점선(위 선 없음).
                            <CartesianGrid
                                key="cells-solid"
                                stroke={CELLS_GRID_STROKE}
                                horizontalCoordinatesGenerator={cellsBottomLine}
                                verticalCoordinatesGenerator={cellsEdgeLines}
                            />
                        ) : null}
                        {isBare ? (
                            <CartesianGrid
                                key="cells-dashed"
                                stroke={CELLS_GRID_STROKE}
                                strokeDasharray={CELLS_DIVIDER_DASH}
                                horizontal={false}
                                verticalCoordinatesGenerator={cellsDividerLines(data.length)}
                            />
                        ) : (
                            <CartesianGrid
                                key="grid"
                                vertical={false}
                                stroke="var(--ds-subtle-2)"
                                strokeDasharray="4 4"
                                horizontalCoordinatesGenerator={({yAxis}) =>
                                    yAxisTicks
                                        ?.map((value) => yAxis?.scale?.map(value))
                                        .filter((coordinate): coordinate is number => typeof coordinate === 'number') ??
                                    []
                                }
                            />
                        )}
                        {isPlain ? null : isCells ? (
                            <XAxis
                                key="x-axis"
                                dataKey="label"
                                tickLine={false}
                                axisLine={false}
                                tick={CELLS_X_TICK}
                                tickMargin={CELLS_X_TICK_MARGIN}
                                height={CELLS_X_AXIS_HEIGHT}
                                interval={0}
                            />
                        ) : (
                            <XAxis
                                key="x-axis"
                                dataKey="label"
                                tickLine={false}
                                axisLine={{stroke: 'var(--ds-foreground-subtle)', strokeWidth: 1.2}}
                                tick={{fill: 'var(--ds-foreground)', fontSize: 12}}
                                tickMargin={10}
                                interval={0}
                            />
                        )}
                        {isBare ? (
                            <YAxis
                                key="y-axis"
                                hide
                                domain={cellsBarDomain(
                                    minimumValue,
                                    Math.max(maximumValue, Number.isFinite(scaleMax) ? (scaleMax ?? 0) : 0),
                                    maxValueRatio,
                                )}
                            />
                        ) : (
                            <YAxis
                                key="y-axis"
                                domain={[0, yAxisMaximum ?? (maximumValue === 0 ? 1 : 'auto')]}
                                ticks={yAxisTicks}
                                tickLine={false}
                                axisLine={{stroke: 'var(--ds-foreground-subtle)', strokeWidth: 1.2}}
                                tick={{fill: 'var(--ds-foreground)', fontSize: 12}}
                                tickMargin={8}
                                tickFormatter={(value: number) => numberFormatter.format(value)}
                                width={72}
                            />
                        )}
                        {isCells && minimumValue < 0 ? (
                            // 음수가 있으면 0 기준선을 긋는다 — 막대가 위아래로 갈리는 자리.
                            <ReferenceLine key="zero" y={0} stroke="var(--ds-foreground-subtle)" />
                        ) : null}
                        {showTooltip ? (
                            <ChartTooltip
                                key="tooltip"
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        className={chartTooltipClassName}
                                        labelClassName={chartTooltipTitleClassName}
                                        hideIndicator
                                        labelKey="label"
                                        formatter={(value, _name, item) => {
                                            const itemColor =
                                                typeof item.payload?.color === 'string' ? item.payload.color : color

                                            return (
                                                <ChartTooltipRow
                                                    color={itemColor}
                                                    value={`${valueFormatter.format(Number(value))}${unit ? ` ${unit}` : ''}`}
                                                />
                                            )
                                        }}
                                    />
                                }
                            />
                        ) : null}
                        <Bar
                            key="bar"
                            dataKey="value"
                            name="value"
                            isAnimationActive={animate}
                            animationDuration={CHART_ANIMATION_MS}
                            fill="var(--color-value)"
                            // 위 두 모서리만 둥글린다 — plain 2 · cells 8 · default 12.
                            radius={
                                isPlain
                                    ? [PLAIN_BAR_RADIUS, PLAIN_BAR_RADIUS, 0, 0]
                                    : isCells
                                      ? [CELLS_BAR_RADIUS, CELLS_BAR_RADIUS, 0, 0]
                                      : [12, 12, 0, 0]
                            }
                            barSize={isCells ? undefined : normalizedBarWidth}
                            maxBarSize={isCells ? normalizedBarWidth : undefined}
                            // cells · plain: 0 · 아주 작은 값도 막대 자리(와 값 글자)를 남긴다(chart-cells).
                            minPointSize={isBare ? cellsMinPointSize : undefined}
                            activeBar={showTooltip && {filter: 'brightness(0.82)'}}
                        >
                            {data.map((item, index) => (
                                // 값이 없는 항목(missingValueText)은 막대를 그리지 않는다 — 자리만 남기고 투명.
                                <Cell key={item.id} fill={isMissingAt(index) ? 'transparent' : (item.color ?? color)} />
                            ))}
                            {showValueLabels && isCells ? (
                                <LabelList
                                    dataKey="value"
                                    content={(labelProps) =>
                                        renderCellsBarValueLabel(
                                            labelProps,
                                            (value) => formatItemValue(value, labelProps.index ?? 0),
                                            {count: data.length, values: finiteValues, isCompact: compactValueLabels},
                                        )
                                    }
                                />
                            ) : null}
                            {showValueLabels && !isCells ? (
                                <LabelList
                                    dataKey="value"
                                    position="top"
                                    fill="var(--ds-foreground)"
                                    fontSize={11}
                                    fontWeight={600}
                                    formatter={(value) => valueFormatter.format(Number(value ?? 0))}
                                />
                            ) : null}
                        </Bar>
                    </BarChart>
                </ChartContainer>
                {/* plain — 항목 이름은 그림 밖에 글자로 둔다. 줄바꿈(\n)이 그대로 두 줄로 서고, 칸 폭이 막대 자리와 같다. */}
                {isPlain ? (
                    <ul className="flex list-none pt-2">
                        {data.map((item) => (
                            <li
                                key={item.id}
                                className="typo-caption-regular text-label-foreground min-w-0 flex-1 text-center break-keep whitespace-pre-line"
                            >
                                {item.label}
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>

            {/* 감추는 상자를 따로 둔다 — 표에 직접 sr-only 를 걸면 표가 제 폭만큼 자리를 차지해 문서가 가로로 넓어진다. */}
            <div className="sr-only">
                <table>
                    <caption>{ariaLabel}</caption>
                    <thead>
                        <tr>
                            <th scope="col">항목</th>
                            <th scope="col">값{unit ? ` (${unit})` : ''}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id}>
                                <th scope="row">{item.label}</th>
                                <td>{formatItemValue(item.value, index)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export {ColumnChart}
export type {ColumnChartItem, ColumnChartProps}
