import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import type {ComponentProps, ReactNode} from 'react'
import {mainCtaArrowClassName, mainCtaVariants, type MainCtaVariantProps} from '@/components/theme/main-cta.variants'
import {cn} from '@/lib/utils'
import '@/styles/main-cta.css'

// 메인 홈 CTA 버튼(링크) — 예시 화면의 버튼과 같은 모양. 스타일은 theme/main-cta.variants.
//   tone  primary(파란) · line(선 — 어두운 면 위) · float(떠 있는 흰 면)
//   size  md(48) · sm(40)
//   hasArrow  글자 뒤 화살표(가리키면 오른쪽으로 밀린다)
//   isExternal  새 창으로 연다 — 화면 읽기에만 '(새 창)' 을 덧붙인다[6.4.3].
// 사용처: custom/main-home-start(시작하기 버튼 2개) · custom/main-home-service-parts(소개 서비스 목록 버튼).
type MainCtaLinkProps = Omit<ComponentProps<typeof Link>, 'children' | 'target' | 'rel'> &
    MainCtaVariantProps & {
        children: ReactNode
        hasArrow?: boolean
        isExternal?: boolean
    }

const MainCtaLink = ({tone, size, hasArrow, isExternal, className, children, ...props}: MainCtaLinkProps) => (
    <Link
        {...props}
        {...(isExternal ? {target: '_blank', rel: 'noopener noreferrer'} : {})}
        className={cn(mainCtaVariants({tone, size}), className)}
    >
        {children}
        {isExternal ? <span className="sr-only">(새 창)</span> : null}
        {hasArrow ? <ArrowRight aria-hidden="true" strokeWidth={2} className={mainCtaArrowClassName} /> : null}
    </Link>
)

export default MainCtaLink
