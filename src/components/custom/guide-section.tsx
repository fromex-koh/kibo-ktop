import type {ReactNode} from 'react'
import {BaseCard} from '@/components/composite/base-card'
import {GUIDE_SECTION_IDS, type GuideSectionName} from '@/constants/guide-sections'

// [퍼블리싱 가이드 전용] 가이드 문서의 섹션 하나 — 카드 + 제목(h2) + 설명 + 본문.
// 제목은 정해진 섹션 이름(constants/guide-sections.ts)만 받아 문서마다 이름이 흩어지지 않게 하고,
// 주소(#id)도 이름에서 정해 문서 안 목차(GuidePageShell)가 같은 주소로 건다.
// 섹션 안에서 더 나눌 때는 h3(typo-title-m-bold)로 소제목을 둔다.
type GuideSectionProps = {
    name: GuideSectionName
    description?: ReactNode
    children: ReactNode
}

// scroll-mt-24 — 목차로 이동했을 때 가이드 상단 바(64px) 아래에 제목이 보이도록 띄운다.
const GuideSection = ({name, description, children}: GuideSectionProps) => {
    const id = GUIDE_SECTION_IDS[name]
    return (
        <BaseCard>
            <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-24 flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h2 id={`${id}-title`} className="typo-h4-bold">
                        {name}
                    </h2>
                    {description ? <p className="typo-body-l-regular text-label-foreground">{description}</p> : null}
                </div>
                {children}
            </section>
        </BaseCard>
    )
}

export default GuideSection
export type {GuideSectionProps}
