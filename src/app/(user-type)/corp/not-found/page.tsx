import type {Metadata} from 'next'
import FullPageNotFound from '@/components/custom/full-page-not-found'
import {NO_INDEX_METADATA} from '@/constants/site'

// 화면 확인용 미리보기라 검색 수집을 거부한다(constants/site.ts).
export const metadata: Metadata = {title: '404 에러 화면', ...NO_INDEX_METADATA}

// 퍼블리싱 인덱스 큐레이션용 404 미리보기 화면. 실제 fallback으로 사용할 때는
// 이 파일을 src/app/corp/not-found.tsx로 이동한다.
const CorpNotFoundPreviewPage = () => <FullPageNotFound />

export default CorpNotFoundPreviewPage
