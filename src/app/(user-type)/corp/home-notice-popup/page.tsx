import type {Metadata} from 'next'
import {HomeNoticePopup} from '@/components/custom/home-notice-popup'
import MainHomeScreen from '@/components/custom/main-home-screen'
import {getHomeNotices} from '@/content/service/home-notices'
import {NO_INDEX_METADATA} from '@/constants/site'

// 화면 확인용 미리보기라 검색 수집을 거부한다(constants/site.ts).
export const metadata: Metadata = {title: '메인 공지사항 팝업', ...NO_INDEX_METADATA}

// 메인 공지사항 팝업 — 화면정의서의 독립 화면이라 경로를 따로 둔다. 홈과 같은 화면을 그대로 두고 그 위에
// 공지 팝업만 띄운 모습이며, 닫으면 그 아래 홈이 드러난다.
const CorpHomeNoticePopupPage = async () => {
    const notices = await getHomeNotices()

    return (
        <>
            <MainHomeScreen logoHref="/" userType="corp" />
            <HomeNoticePopup items={notices} />
        </>
    )
}

export default CorpHomeNoticePopupPage
