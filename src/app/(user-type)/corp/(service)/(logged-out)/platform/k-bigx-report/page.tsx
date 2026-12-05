import type {Metadata} from 'next'
import {IntroKBigxReport} from '@/components/custom/intro-k-bigx-report'
import '@/styles/intro-k-bigx-report.css'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({
    title: 'K-BIGx 보고서 소개',
    path: '/corp/platform/k-bigx-report',
})

// 플랫폼 소개 > K-BIGx 보고서 — 서비스 소개 기사형 본문(IntroKBigxReport). 기업 · 기관이 같은 화면을 쓰고 링크만 회원 유형 경로로 바뀐다.
// <main id="main"> 은 IntroKBigxReport(IntroMain)가 그린다(SkipNav 도착 대상). 그림 @keyframes 는 이 화면 전용 CSS 로 싣는다[PB-18].
const CorpPlatformKBigxReportPage = () => <IntroKBigxReport userType="corp" />

export default CorpPlatformKBigxReportPage
