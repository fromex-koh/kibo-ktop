// [퍼블리싱 가이드 전용] 브레이크포인트 라이브 데모 — 폭에 따라 카드가 1 → 2 → 3열로 바뀐다.
// 브레이크포인트 가이드와 새 창 미리보기가 함께 쓴다.
// 프리픽스 동작을 그대로 보여 주려고 grid-cols-* 를 직접 조합했다(실제 콘텐츠 그리드는 PB-15 대로 grid-layout).

const DEMO_CARD_COUNT = 6

const GuideBreakpointDemo = () => (
    <div className="flex flex-col gap-4">
        {/* 현재 구간 — CSS 프리픽스만으로 구간별 하나만 보이게 토글(그 자체가 프리픽스 동작 예시). */}
        <div className="border-primary/30 bg-primary-subtle flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-sm border p-5">
            <p className="typo-body-l-regular text-foreground">
                현재 활성 구간:{' '}
                <strong className="typo-body-xl-bold text-primary-strong">
                    <span className="md:hidden">mobile (기본)</span>
                    <span className="hidden md:inline xl:hidden">md (≥768px)</span>
                    <span className="hidden xl:inline">xl (≥1280px)</span>
                </strong>
            </p>
            <code className="text-foreground font-mono text-sm font-semibold">
                grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3
            </code>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({length: DEMO_CARD_COUNT}, (_, i) => i + 1).map((n) => (
                // 레이아웃 그리드 가이드의 컬럼 칸과 같은 스타일(옅은 빨강 칸 + 번호 원)이다.
                <li
                    key={n}
                    className="bg-destructive/15 border-destructive/40 flex h-20 items-center justify-center rounded-md border"
                >
                    <span className="bg-card border-destructive text-destructive typo-body-l-medium flex size-7 items-center justify-center rounded-full border-2">
                        {n}
                    </span>
                </li>
            ))}
        </ul>
    </div>
)

export default GuideBreakpointDemo
