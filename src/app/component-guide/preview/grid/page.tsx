import type {Metadata} from 'next'
import GuideGridColumnsDemo from '@/components/custom/guide-grid-columns-demo'
import GuideViewportReadout from '@/components/custom/guide-viewport-readout'
import {NO_INDEX_METADATA} from '@/constants/site'

// 컴포넌트 가이드 전용 — 레이아웃 그리드 미리보기 화면.
// 가이드 본문 카드 안에서는 폭이 좁아 실제 구간을 볼 수 없어, 가이드(/component-guide/grid)가 이 주소를 새 창으로 연다.
export const metadata: Metadata = {...NO_INDEX_METADATA, title: '레이아웃 그리드 미리보기'}

const GridPreviewPage = () => (
    <main className="bg-background flex min-h-svh flex-col gap-6 py-8">
        <div className="content-layout flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <h1 className="typo-h4-bold text-foreground">레이아웃 그리드 미리보기</h1>
                <p className="typo-body-l-regular text-label-foreground">
                    창 크기를 바꾸면 컬럼 수 · 거터 · 가장자리 여백이 구간에 맞게 바뀝니다.
                </p>
            </div>
            <GuideViewportReadout />
        </div>
        <GuideGridColumnsDemo className="min-h-40 flex-1" columnClassName="" />
    </main>
)

export default GridPreviewPage
