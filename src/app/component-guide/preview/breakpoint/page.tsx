import type {Metadata} from 'next'
import GuideBreakpointDemo from '@/components/custom/guide-breakpoint-demo'
import GuideViewportReadout from '@/components/custom/guide-viewport-readout'
import {NO_INDEX_METADATA} from '@/constants/site'

// 컴포넌트 가이드 전용 — 브레이크포인트 미리보기 화면.
// 가이드 본문 카드 안에서는 폭이 좁아 실제 구간을 볼 수 없어, 가이드(/component-guide/breakpoint)가 이 주소를 새 창으로 연다.
export const metadata: Metadata = {...NO_INDEX_METADATA, title: '브레이크포인트 미리보기'}

const BreakpointPreviewPage = () => (
    <main className="bg-background min-h-svh py-8">
        <div className="content-layout flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="typo-h4-bold text-foreground">브레이크포인트 미리보기</h1>
                <p className="typo-body-l-regular text-label-foreground">
                    창 크기를 바꾸면 카드가 1 → 2 → 3열로 바뀌고, 현재 구간 표시도 함께 바뀝니다.
                </p>
            </div>
            <GuideViewportReadout />
            <GuideBreakpointDemo />
        </div>
    </main>
)

export default BreakpointPreviewPage
