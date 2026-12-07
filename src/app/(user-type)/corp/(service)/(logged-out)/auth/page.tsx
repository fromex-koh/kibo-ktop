import type {Metadata} from 'next'
import {LoginScreen} from '@/components/custom/login-screen'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({title: '로그인', path: '/corp/auth'})

// 로그인 (corp-auth) — 기업회원 · 기관회원을 한 화면에서 탭으로 오간다.
// 화면 구성과 연동 안내는 LoginScreen 머리 주석을 본다.
const CorpLoginPage = () => <LoginScreen />

export default CorpLoginPage
