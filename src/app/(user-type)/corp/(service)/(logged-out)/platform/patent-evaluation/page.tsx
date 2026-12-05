import type {Metadata} from 'next'
import {IntroPatentEvaluation} from '@/components/custom/intro-patent-evaluation'
import '@/styles/intro-patent-evaluation.css'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({title: '특허평가 소개', path: '/corp/platform/patent-evaluation'})

// 플랫폼 소개 > 특허평가 — 히어로 → 01 평가등급 흐름 → 02 특허 안과 밖 → 이용 안내 → 다른 서비스. 기업 · 기관이 같은 화면을 쓰고 링크만 회원 유형 경로로 바뀐다.
// <main id="main">(SkipNav 도착 대상)은 IntroPatentEvaluation 안의 IntroMain 이 그린다.
const CorpPlatformPatentEvaluationPage = () => <IntroPatentEvaluation userType="corp" />

export default CorpPlatformPatentEvaluationPage
