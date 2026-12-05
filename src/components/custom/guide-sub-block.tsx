import type {ReactNode} from 'react'

// [퍼블리싱 가이드 전용] GuideSection 안의 소제목 블록 — 한 섹션에 내용이 여럿일 때 나눈다.
// 여러 개는 GuideSubBlockGroup 으로 감싸면 블록 사이에 가로선이 들어간다.
type GuideSubBlockProps = {
    title: string
    description?: ReactNode
    children: ReactNode
}

export const GuideSubBlockGroup = ({children}: {children: ReactNode}) => (
    <div className="border-subtle-3 divide-subtle-3 flex flex-col divide-y">{children}</div>
)

const GuideSubBlock = ({title, description, children}: GuideSubBlockProps) => (
    <div className="flex flex-col gap-4 py-8 first:pt-0 last:pb-0">
        <div className="flex flex-col gap-1">
            <h3 className="typo-title-m-bold text-foreground">{title}</h3>
            {description ? <p className="typo-body-l-regular text-label-foreground">{description}</p> : null}
        </div>
        {children}
    </div>
)

export default GuideSubBlock
