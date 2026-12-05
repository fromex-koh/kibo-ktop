import type {Metadata} from 'next'
import {LoginGuidePage} from '@/components/custom/auth-flow-page'
import {createPageMetadata} from '@/lib/page-metadata'

export const metadata: Metadata = createPageMetadata({title: '로그인 안내', path: '/corp/login-guide'})

export default LoginGuidePage
