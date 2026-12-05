import type {ReactNode} from 'react'
import {FormCard, type FormCardProps} from '@/components/composite/form-card'

// 마이페이지 구획 카드 — 시안의 "타이틀 + 리스트" 한 덩어리다. 제목(24) 배치와 카드 면·라운드는
// 공통 FormCard 가 갖고, 이 조각은 마이페이지 폭에 맞춘 안쪽 여백만 정한다.
//
// 여백은 inset="compact"(md 이상 상하좌우 32px).
// 사이드바 옆이라 폭(792)이 좁아, 좌우 기본값(xl 102px)을 쓰면 입력 칸이 너무 좁아진다.
const MypageFormCard = ({
    title,
    titleAs,
    subtitle,
    children,
}: {
    title: ReactNode
    /** 제목 단계 — 기본 h2. 다른 제목 아래 놓일 때만 내린다(FormCard 와 같음). */
    titleAs?: FormCardProps['titleAs']
    subtitle?: ReactNode
    children: ReactNode
}) => (
    <FormCard title={title} titleAs={titleAs} subtitle={subtitle} inset="compact">
        {children}
    </FormCard>
)

export {MypageFormCard}
