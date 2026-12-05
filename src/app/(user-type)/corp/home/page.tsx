import type {Metadata} from 'next'
import MainHomeScreen from '@/components/custom/main-home-screen'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({title: '홈', path: '/corp/home'})

// 기업 홈(메인 랜딩페이지) — 기관 홈과 같은 MainHomeScreen 을 쓴다. 로고를 누르면 시작 페이지(/)로 간다.
const CorpHomePage = () => <MainHomeScreen logoHref="/" userType="corp" />

export default CorpHomePage
