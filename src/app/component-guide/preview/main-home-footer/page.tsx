import type {Metadata} from 'next'
import MainHomeFooter from '@/components/custom/main-home-footer'
import MainHomeScrollReveal from '@/components/custom/main-home-scroll-reveal'
import {NO_INDEX_METADATA} from '@/constants/site'

// 컴포넌트 가이드 전용 — 메인 홈 푸터만 단독으로 그리는 미리보기 화면.
// 푸터는 화면 폭 기준으로 배치가 바뀌므로(넓은 그리드 · xl 두 칸 · md 4칸 · 모바일 2칸 사이트맵), 가이드 본문 상자 안에 직접 넣으면 배치가 틀어진다.
// 가이드(/component-guide/footer)는 이 주소를 PC · 태블릿 · 모바일 폭의 iframe 으로 열어 실제 배치 그대로 보여 준다.
export const metadata: Metadata = {...NO_INDEX_METADATA, title: '메인 홈 푸터 미리보기'}

const MainHomeFooterPreviewPage = () => (
    <>
        <MainHomeFooter userType="corp" />
        {/* 태블릿 · 모바일 차례 노출(main-reveal-children)이 실제 화면처럼 나타나도록 같은 관찰기를 건다. */}
        <MainHomeScrollReveal />
    </>
)

export default MainHomeFooterPreviewPage
