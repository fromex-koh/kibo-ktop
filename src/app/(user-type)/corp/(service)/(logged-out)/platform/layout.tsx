import type {ReactNode} from 'react'
import SectionKeyboardNav from '@/components/custom/section-keyboard-nav'

// 서비스 소개 화면 묶음(기술평가 · 특허평가 · K-BIGx 보고서 · 탄소중립) — 화면 전체를 스크롤로 읽는 소개 화면이라,
// 키보드 구획 이동(↓ · PageDown · Space 등 — custom/section-keyboard-nav)을 묶음 전체에 한 번 둔다.
const CorpPlatformLayout = ({children}: {children: ReactNode}) => (
    <>
        {children}
        <SectionKeyboardNav />
    </>
)

export default CorpPlatformLayout
