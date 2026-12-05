import {cn} from '@/lib/utils'
import tokens from '@tokens'

// [퍼블리싱 가이드 전용] grid-layout 의 컬럼 칸을 그리는 데모 — 그리드 가이드와 새 창 미리보기가 함께 쓴다.
// 지금 화면 폭의 컬럼 수만큼만 칸이 보인다.

const GRID_MAX_COLUMNS = Math.max(tokens.grid.mobile.columns, tokens.grid.md.columns, tokens.grid.xl.columns)

// 프리픽스는 Tailwind 정적 분석을 위해 리터럴로 고정 — 새 브레이크포인트 추가 시 함께 갱신.
const getGridRevealClass = (index: number) => {
    if (index < tokens.grid.mobile.columns) return 'flex'
    if (index < tokens.grid.md.columns) return 'hidden md:flex'
    return 'hidden xl:flex'
}

type GuideGridColumnsDemoProps = {
    /** 그리드 틀에 더할 클래스(높이 등) */
    className?: string
    /** 칸 높이 클래스. 기본 h-20 */
    columnClassName?: string
}

const GuideGridColumnsDemo = ({className, columnClassName = 'h-20'}: GuideGridColumnsDemoProps) => (
    <div className={cn('grid-layout', className)}>
        {Array.from({length: GRID_MAX_COLUMNS}, (_, i) => i).map((i) => (
            <span
                key={i}
                aria-hidden="true"
                className={cn(
                    getGridRevealClass(i),
                    'bg-destructive/15 border-destructive/40 items-center justify-center rounded-md border',
                    columnClassName,
                )}
            >
                <span className="bg-card border-destructive text-destructive typo-body-l-medium flex size-7 items-center justify-center rounded-full border-2">
                    {i + 1}
                </span>
            </span>
        ))}
    </div>
)

export default GuideGridColumnsDemo
