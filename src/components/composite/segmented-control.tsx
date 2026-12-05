'use client'

import Link from 'next/link'
import {createContext, useContext, useId, useLayoutEffect, useRef, type ComponentProps, type RefObject} from 'react'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {
    segmentedControlFocusWithinClassName,
    segmentedControlMatteThumbClassName,
    segmentedControlItemVariants,
    segmentedControlLinkItemStateClassNames,
    segmentedControlRadioClassName,
    segmentedControlRadioItemStateClassNames,
    segmentedControlVariants,
    type SegmentedControlStyleProps,
} from '@/components/theme/segmented-control.variants'
import {cn} from '@/lib/utils'

// PROJECT-COMPOSITE: 동일한 세그먼트 외관으로 로컬 단일 선택(RadioGroup)과 화면 이동(Link)을 제공한다.
type ResolvedSegmentedControlStyle = {variant: 'subtle' | 'solid' | 'matte'; size: 'sm' | 'md' | 'lg'}
const SegmentedControlStyleContext = createContext<ResolvedSegmentedControlStyle>({variant: 'subtle', size: 'sm'})

type SegmentedControlRadioProps = ComponentProps<typeof RadioGroup> & SegmentedControlStyleProps & {type: 'radio'}
type SegmentedControlLinkProps = ComponentProps<'nav'> & SegmentedControlStyleProps & {type: 'link'}
type SegmentedControlProps = SegmentedControlRadioProps | SegmentedControlLinkProps
type SegmentedControlRadioItemProps = ComponentProps<typeof RadioGroupItem>
type SegmentedControlLinkItemProps = ComponentProps<typeof Link>
type SegmentedControlItemProps = SegmentedControlRadioItemProps | SegmentedControlLinkItemProps

// 매트(variant="matte") 트랙의 선택 표시 — 고른 칸(라디오 checked · 링크 aria-current)의 자리 · 폭을 재서 알약에 넣는다.
// 값을 밖에서 제어하지 않아도(defaultValue) 따라가도록 칸의 선택 상태 속성 변화를 지켜보고, 글꼴 로딩 · 화면 폭 변화에도 다시 잰다.
const SELECTED_ITEM_SELECTOR =
    '[data-slot="segmented-control-item"]:has([data-state="checked"]), [data-slot="segmented-control-item"][aria-current="page"]'

const useSlidingThumb = (rootRef: RefObject<HTMLElement | null>, isEnabled: boolean) => {
    useLayoutEffect(() => {
        const root = rootRef.current
        if (!isEnabled || !root) return

        const sync = () => {
            const selected = root.querySelector<HTMLElement>(SELECTED_ITEM_SELECTOR)
            if (!selected) return
            root.style.setProperty('--segmented-thumb-x', `${selected.offsetLeft}px`)
            root.style.setProperty('--segmented-thumb-w', `${selected.offsetWidth}px`)
        }
        sync()
        const resizeObserver = new ResizeObserver(sync)
        resizeObserver.observe(root)
        const mutationObserver = new MutationObserver(sync)
        mutationObserver.observe(root, {
            subtree: true,
            attributes: true,
            attributeFilter: ['data-state', 'aria-current'],
        })
        return () => {
            resizeObserver.disconnect()
            mutationObserver.disconnect()
        }
    }, [rootRef, isEnabled])
}

// 매트 트랙의 미끄러지는 선택 알약 — 칸보다 먼저 두어 글자 뒤에 깔린다.
const SLIDING_THUMB_CLASS_NAMES: Partial<Record<ResolvedSegmentedControlStyle['variant'], string>> = {
    matte: segmentedControlMatteThumbClassName,
}
const SlidingThumb = ({variant}: {variant: ResolvedSegmentedControlStyle['variant']}) => {
    const className = SLIDING_THUMB_CLASS_NAMES[variant]
    return className ? <span aria-hidden="true" className={className} /> : null
}

function SegmentedControl(props: SegmentedControlProps) {
    const rootRef = useRef<HTMLElement>(null)
    // nav(HTMLElement) · RadioGroup(HTMLDivElement) 어느 쪽에도 붙도록 callback ref 로 둔다.
    const setRoot = (element: HTMLElement | null) => {
        rootRef.current = element
    }
    useSlidingThumb(rootRef, props.variant === 'matte')

    if (props.type === 'link') {
        const {type, variant = 'subtle', size = 'sm', className, children, ...navProps} = props
        const resolvedVariant = variant ?? 'subtle'
        const resolvedSize = size ?? 'sm'
        return (
            <SegmentedControlStyleContext.Provider value={{variant: resolvedVariant, size: resolvedSize}}>
                <nav
                    {...navProps}
                    ref={setRoot}
                    data-slot="segmented-control"
                    data-type={type}
                    data-variant={resolvedVariant}
                    data-size={resolvedSize}
                    className={cn(segmentedControlVariants({variant: resolvedVariant, size: resolvedSize}), className)}
                >
                    <SlidingThumb variant={resolvedVariant} />
                    {children}
                </nav>
            </SegmentedControlStyleContext.Provider>
        )
    }

    const {
        type,
        variant = 'subtle',
        size = 'sm',
        className,
        orientation = 'horizontal',
        children,
        ...radioProps
    } = props
    const resolvedVariant = variant ?? 'subtle'
    const resolvedSize = size ?? 'sm'
    return (
        <SegmentedControlStyleContext.Provider value={{variant: resolvedVariant, size: resolvedSize}}>
            <RadioGroup
                {...radioProps}
                ref={setRoot}
                orientation={orientation}
                data-slot="segmented-control"
                data-type={type}
                data-variant={resolvedVariant}
                data-size={resolvedSize}
                className={cn(segmentedControlVariants({variant: resolvedVariant, size: resolvedSize}), className)}
            >
                <SlidingThumb variant={resolvedVariant} />
                {children}
            </RadioGroup>
        </SegmentedControlStyleContext.Provider>
    )
}

function SegmentedControlItem(props: SegmentedControlItemProps) {
    const radioLabelId = useId()
    const {variant, size} = useContext(SegmentedControlStyleContext)

    if ('href' in props) {
        const {className, ...linkProps} = props
        return (
            <Link
                {...linkProps}
                data-slot="segmented-control-item"
                className={cn(
                    segmentedControlItemVariants({variant, size}),
                    segmentedControlLinkItemStateClassNames[variant],
                    className,
                )}
            />
        )
    }

    const {className, children, ...radioItemProps} = props
    const accessibleLabelId =
        radioItemProps['aria-labelledby'] ?? (radioItemProps['aria-label'] ? undefined : radioLabelId)

    return (
        <div
            data-slot="segmented-control-item"
            className={cn(
                segmentedControlItemVariants({variant, size}),
                segmentedControlFocusWithinClassName,
                segmentedControlRadioItemStateClassNames[variant],
                className,
            )}
        >
            <RadioGroupItem
                {...radioItemProps}
                aria-labelledby={accessibleLabelId}
                data-slot="segmented-control-radio"
                className={segmentedControlRadioClassName}
            />
            <span id={radioLabelId} className="pointer-events-none">
                {children}
            </span>
        </div>
    )
}

export {SegmentedControl, SegmentedControlItem}
export type {SegmentedControlProps, SegmentedControlItemProps}
