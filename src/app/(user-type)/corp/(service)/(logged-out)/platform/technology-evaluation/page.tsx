import type {Metadata} from 'next'
import '@/styles/intro-technology-evaluation.css'
import {IntroTechnologyEvaluation} from '@/components/custom/intro-technology-evaluation'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({
    title: '기술평가 소개',
    path: '/corp/platform/technology-evaluation',
})

// 플랫폼 소개 > 기술평가 — 기사형 서비스 소개 화면(custom/intro-technology-evaluation). 기업 · 기관이 같은 화면을 쓰고 링크만 회원 유형 경로로 바뀐다.
// <main id="main">(SkipNav 도착 대상)은 IntroMain 이 그린다.
const CorpPlatformTechnologyEvaluationPage = () => <IntroTechnologyEvaluation userType="corp" />

export default CorpPlatformTechnologyEvaluationPage
