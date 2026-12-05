import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import type {ComponentProps} from 'react'
import {
    roundArrowIconClassName,
    roundArrowIconEnterClassName,
    roundArrowIconLeaveClassName,
    roundArrowLinkClassName,
    roundArrowMarkClassName,
} from '@/components/theme/round-arrow-link.variants'
import {cn} from '@/lib/utils'
import '@/styles/round-arrow.css'

// 원형 화살표 링크 — 글자 없이 화살표만 있는 이동 링크(예: 메인 홈 ② 평가 · 보고서 카드의 오른쪽 아래).
// 반투명 면 + 같은 색 안쪽 테두리 + 뒤 흐림의 원 안에 화살표 둘을 겹쳐 두고, hover · 포커스 때 지금 것이 오른쪽으로 빠지며
// 새 것이 왼쪽에서 들어온다. 보이는 글자가 없으므로 aria-label 로 이동할 곳을 밝힌다[5.1.1 · 6.4.3].
// 크기는 기본 48 — 바꾸려면 className 에 size-* 를 준다.
// 카드 전체가 링크라 원이 꾸밈일 때는 아래 RoundArrowMark 를 쓴다(예: 메인 홈 ② 평가 · 보고서 카드).

// 화살표 두께 — 20 틀에서 두께 2(lucide 기본).
const ARROW_STROKE_WIDTH = 2

type RoundArrowLinkProps = Omit<ComponentProps<typeof Link>, 'children' | 'aria-label'> & {
    'aria-label': string
}

const RoundArrowIcons = () => (
    <>
        <ArrowRight
            aria-hidden="true"
            strokeWidth={ARROW_STROKE_WIDTH}
            className={cn(roundArrowIconClassName, roundArrowIconEnterClassName)}
        />
        <ArrowRight
            aria-hidden="true"
            strokeWidth={ARROW_STROKE_WIDTH}
            className={cn(roundArrowIconClassName, roundArrowIconLeaveClassName)}
        />
    </>
)

const RoundArrowLink = ({className, ...props}: RoundArrowLinkProps) => (
    <Link data-slot="round-arrow-link" {...props} className={cn(roundArrowLinkClassName, className)}>
        <RoundArrowIcons />
    </Link>
)

// 원형 화살표 표시 — 카드 전체가 링크일 때 쓰는 꾸밈 원(링크 아님 · 초점 받지 않음 · 읽지 않음).
// 감싼 링크의 className 에 group/round-arrow 를 주면, 그 링크를 가리키거나 초점이 갈 때 RoundArrowLink 와 똑같이 바뀐다.
export const RoundArrowMark = ({className}: {className?: string}) => (
    <span data-slot="round-arrow-mark" aria-hidden="true" className={cn(roundArrowMarkClassName, className)}>
        <RoundArrowIcons />
    </span>
)

export default RoundArrowLink
