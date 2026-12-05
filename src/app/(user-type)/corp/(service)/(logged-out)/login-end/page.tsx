import type {Metadata} from 'next'
import {LoginEndPage} from '@/components/custom/auth-flow-page'
import {NO_INDEX_METADATA} from '@/constants/site'
import {createPageMetadata} from '@/lib/page-metadata'

// 세션이 끝났을 때만 보이는 상태 화면이라 오류 화면처럼 검색 수집을 거부한다.
export const metadata: Metadata = {
    ...createPageMetadata({title: '로그인 종료', path: '/corp/login-end'}),
    ...NO_INDEX_METADATA,
}

export default LoginEndPage
