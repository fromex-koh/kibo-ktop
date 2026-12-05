import type {Metadata} from 'next'
import {IntroCarbonNeutrality} from '@/components/custom/intro-carbon-neutrality'
import '@/styles/intro-carbon-neutrality.css'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({title: '탄소중립 소개', path: '/corp/platform/carbon-neutrality'})

// 플랫폼 소개 > 탄소중립 — 본문(<main id="main"> 포함)은 IntroCarbonNeutrality, 문구는 content/service/intro-carbon-neutrality.ts.
// 기업 · 기관이 같은 화면을 쓰고 링크만 회원 유형 경로로 바뀐다.
const CorpPlatformCarbonNeutralityPage = () => <IntroCarbonNeutrality userType="corp" />

export default CorpPlatformCarbonNeutralityPage
