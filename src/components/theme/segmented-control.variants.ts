import {cva, type VariantProps} from 'class-variance-authority'

// PROJECT-STYLE: 외형(variant)과 크기(size)를 동작(type)과 분리한다.
// subtle 은 항목을 감싸는 작은 회색 트랙, solid 는 트랙 없이 낱개 상자가 나란히 놓이는 필터용 외형이다.
const segmentedControlVariants = cva('group/segmented-control flex w-fit items-center data-vertical:flex-col', {
    variants: {
        variant: {
            subtle: 'bg-segmented-track gap-0.5 rounded-xs p-0.5',
            // PROJECT-STYLE: Figma(평가결과 조회의 조회기간) — 항목을 감싸는 트랙 없이 낱개 상자가
            // 4px 간격으로 놓인다. 흰 카드 위에 그대로 올라가는 필터라 트랙을 두면 면이 겹쳐 보인다.
            solid: 'gap-1',
            // PROJECT-STYLE: 매트 전환 트랙 — 선택 표시(알약)가 고른 칸으로 미끄러진다
            // (segmentedControlMatteThumbClassName — composite 가 넣는다). 트랙(segmented-matte-track)과 평평한 알약
            // (segmented-matte-thumb)만 두고 그림자 · 눌림은 없다.
            // 칸 폭은 균등(auto-cols-fr)이다 — 글자 길이만큼 두려면 className 에 auto-cols-auto 를 준다(알약은 폭까지 따라간다).
            // 트랙은 바탕을 한 단계 누르는 옅은 틴트(라이트 black 5% · 다크 white 10%)라 헤더(page) · 카드(card) 어느 바탕
            // 위에서도 묻히지 않는다. 알약은 다크에서 트랙보다 한 단계 밝아(gray.500) 떠 보인다.
            // 쓰는 곳: 헤더 기업/기관 전환(composite/header). 치수 토큰: segmented-track-inset(3) · segmented-item-x(14).
            matte: 'bg-segmented-matte-track relative isolate inline-grid grid-flow-col auto-cols-fr gap-0 rounded-full p-segmented-track-inset',
        },
        size: {
            sm: '',
            md: '',
            lg: '',
        },
    },
    defaultVariants: {
        variant: 'subtle',
        size: 'sm',
    },
})

// 크기(높이·타이포·폭)는 외형에 따라 다르다 — subtle 은 촘촘한 트랙, solid 는 폭이 고정된 낱개 상자를
// 따르므로 variant×size 조합으로 지정한다. size 변수 자체는 조합을 위한 축으로만 두고 값은 비운다.
const segmentedControlItemVariants = cva(
    'outline-ring focus-visible:outline-ring tracking-control-label relative flex cursor-pointer items-center justify-center whitespace-nowrap border border-transparent focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid',
    {
        variants: {
            variant: {
                subtle: 'text-segmented-foreground flex-none rounded-2xs',
                // PROJECT-STYLE: 낱개 상자는 자기 테두리와 흰 면을 갖는다. 고른 항목은 아래
                // 상태 클래스가 테두리까지 함께 채운다.
                solid: 'border-subtle-3 bg-surface text-segmented-foreground flex-none rounded-sm',
                // 매트 칸 — 높이 32 · 좌우 14 · 14px(크기 축과 관계없이 한 벌). 선택 안 된 칸은 보조색이고
                //   글자색만 0.2초에 바뀐다.
                matte: 'transition-colors duration-200 motion-reduce:transition-none typo-body-l-medium text-segmented-matte-foreground h-8 rounded-full border-0 px-segmented-item-x',
            },
            size: {
                sm: '',
                md: '',
                lg: '',
            },
        },
        compoundVariants: [
            // PROJECT-STYLE: 헤더 토글 디자인 사양(Figma 40006513:19948)은 항목 좌우 여백이 8px 다(41 = 글자 25 + 8×2).
            // md·lg 는 같은 비율로 한 단계씩 올린다 — 트랙 자체가 촘촘한 외형이라 여백이 넓으면 균형이 깨진다.
            {variant: 'subtle', size: 'sm', class: 'h-control-h-2xs typo-body-l-medium px-2'},
            {variant: 'subtle', size: 'md', class: 'h-control-h-sm typo-body-l-medium px-3'},
            {variant: 'subtle', size: 'lg', class: 'h-control-h-md typo-body-xl-medium px-4'},
            // PROJECT-STYLE: 낱개 상자는 글자 길이와 무관하게 폭이 같다(size 별 고정 폭) — 나란히 놓인
            // 기간 선택지가 들쭉날쭉해 보이지 않는다. 높이는 함께 놓이는 날짜 입력과 같은 컨트롤 높이다.
            {variant: 'solid', size: 'sm', class: 'h-control-h-xs w-16 typo-body-l-regular'},
            {variant: 'solid', size: 'md', class: 'h-control-h-sm w-18 typo-body-l-regular'},
            {variant: 'solid', size: 'lg', class: 'h-control-h-md w-20 typo-body-xl-regular'},
        ],
        defaultVariants: {
            variant: 'subtle',
            size: 'sm',
        },
    },
)

const segmentedControlLinkItemStateClassNames = {
    subtle: 'aria-[current=page]:bg-segmented-active aria-[current=page]:shadow-sm',
    solid: 'aria-[current=page]:border-segmented-solid-active aria-[current=page]:bg-segmented-solid-active aria-[current=page]:text-segmented-solid-active-foreground aria-[current=page]:font-bold',
    // 면은 칸이 아니라 미끄러지는 알약이 맡는다 — 칸은 글자색 · 굵기만 바뀐다.
    matte: 'aria-[current=page]:text-segmented-matte-active-foreground aria-[current=page]:font-bold not-aria-[current=page]:hover:text-segmented-matte-active-foreground',
} as const

// disabled 는 두 상태를 구분한다 — 비선택 비활성은 흐린 텍스트만, 선택 비활성은 전용 표면과 테두리로
// "선택됐지만 꺼짐"을 표시한다. focus-visible outline은 실제 조작 요소를 감싼 item에 그린다.
const segmentedControlRadioItemStateClassNames = {
    subtle: 'has-[[data-state=checked]]:bg-segmented-active has-disabled:text-disabled has-disabled:cursor-not-allowed has-disabled:shadow-none has-[[data-disabled][data-state=checked]]:border-disabled-subtle has-[[data-disabled][data-state=checked]]:bg-control-disabled-subtle has-[[data-disabled][data-state=checked]]:shadow-none has-[[data-state=checked]]:shadow-sm',
    // 낱개 상자는 테두리까지 함께 채워야 고른 항목이 한 덩어리로 보인다.
    // 선택+비활성 solid: navy·흰 글자 대신 흐린 표면(control-disabled-subtle)에 disabled 글자를 쓴다.
    // text-disabled 는 checked 의 흰 글자를 이겨야 하므로 [data-disabled][data-state=checked] 두 조건으로 특정성을 높인다.
    // 매트 — 면은 알약이 맡고 칸은 글자색 · 굵기(색만으로 구분하지 않음[5.3.1])만 바뀐다. 비어 있는 칸은 hover 에 글자만 진해진다.
    matte: 'has-[[data-state=checked]]:text-segmented-matte-active-foreground has-[[data-state=checked]]:font-bold not-has-[[data-state=checked]]:hover:text-segmented-matte-active-foreground has-disabled:cursor-not-allowed has-disabled:opacity-50',
    solid: 'has-[[data-state=checked]]:border-segmented-solid-active has-[[data-state=checked]]:bg-segmented-solid-active has-[[data-state=checked]]:text-segmented-solid-active-foreground has-[[data-state=checked]]:font-bold has-disabled:text-disabled has-disabled:cursor-not-allowed has-[[data-disabled][data-state=checked]]:border-disabled-subtle has-[[data-disabled][data-state=checked]]:bg-control-disabled-subtle has-[[data-disabled][data-state=checked]]:text-disabled has-[[data-disabled][data-state=checked]]:font-medium',
} as const

const segmentedControlFocusWithinClassName =
    'has-[:focus-visible]:outline-ring has-[:focus-visible]:z-10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-solid'

const segmentedControlRadioClassName = 'peer absolute inset-0 size-full opacity-0 disabled:opacity-0'

// 매트 트랙의 선택 표시 — 그림자 없는 평평한 알약(segmented-matte-thumb). 위치 · 폭은 composite 가 고른 칸을 재서
// --segmented-thumb-x · -w 로 넣고, left · width 를 함께 0.32초에 옮긴다(globals.css segmented-thumb-motion).
// 칸보다 먼저 그려져 글자 뒤에 깔린다(z-index 없음).
// [SC-01] 예외: left · width 는 composite 가 실행 중에 재서 넣는 CSS 변수다.
const segmentedControlMatteThumbClassName =
    'segmented-thumb-motion bg-segmented-matte-thumb pointer-events-none absolute top-segmented-track-inset bottom-segmented-track-inset left-(--segmented-thumb-x) w-(--segmented-thumb-w) rounded-full'

type SegmentedControlStyleProps = VariantProps<typeof segmentedControlVariants>

export {
    segmentedControlVariants,
    segmentedControlItemVariants,
    segmentedControlLinkItemStateClassNames,
    segmentedControlRadioItemStateClassNames,
    segmentedControlFocusWithinClassName,
    segmentedControlRadioClassName,
    segmentedControlMatteThumbClassName,
}
export type {SegmentedControlStyleProps}
