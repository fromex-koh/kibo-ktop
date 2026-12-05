import {ExternalLink} from 'lucide-react'
import {NewWindowLink} from '@/components/composite/new-window-link'
import {Button} from '@/components/ui/button'

// [퍼블리싱 가이드 전용] 가이드 카드 폭에 갇힌 데모를 새 창으로 여는 버튼 — 창 크기를 바꿔 가며 볼 수 있다.

// 처음 여는 창 크기 — PC 검수 폭. 화면보다 크면 NewWindowLink 가 화면 크기까지 줄인다.
const PREVIEW_WINDOW_WIDTH = 1440
const PREVIEW_WINDOW_HEIGHT = 900

type GuidePreviewWindowLinkProps = {
    href: string
    /** 같은 이름으로 다시 열면 열려 있는 창을 다시 쓴다. */
    windowName: string
}

const GuidePreviewWindowLink = ({href, windowName}: GuidePreviewWindowLinkProps) => (
    <div className="flex">
        <Button asChild variant="tertiary" size="sm">
            <NewWindowLink
                href={href}
                width={PREVIEW_WINDOW_WIDTH}
                height={PREVIEW_WINDOW_HEIGHT}
                windowName={windowName}
            >
                <ExternalLink aria-hidden="true" />새 창에서 미리보기
            </NewWindowLink>
        </Button>
    </div>
)

export default GuidePreviewWindowLink
