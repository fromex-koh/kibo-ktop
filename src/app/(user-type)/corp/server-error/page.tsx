import type {Metadata} from 'next'
import FullPageServerError from '@/components/custom/full-page-server-error'
import {NO_INDEX_METADATA} from '@/constants/site'

// 화면 확인용 미리보기라 검색 수집을 거부한다(constants/site.ts).
export const metadata: Metadata = {title: '500 에러 화면', ...NO_INDEX_METADATA}

// 퍼블리싱 인덱스에서 직접 확인하는 500 에러 화면 미리보기.
// 실제 오류 처리(error.tsx)는 서비스 구현 시 별도로 연결한다.
const CorpServerErrorPreviewPage = () => <FullPageServerError />

export default CorpServerErrorPreviewPage
