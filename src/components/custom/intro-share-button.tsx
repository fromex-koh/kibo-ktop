'use client'

import {Share2} from 'lucide-react'
import {toast} from 'sonner'
import {introTextLinkClassName} from '@/components/theme/intro-layout.variants'

// 서비스 소개 히어로의 '공유하기' — 기기 공유 창(Web Share)을 열고, 지원하지 않으면 주소를 복사한 뒤 알린다.
// [프론트엔드 연동] 공유 문구 · 주소 규칙이 정해지면 title · url 만 바꾼다.
const COPIED_MESSAGE = '주소가 복사되었어요.'
const COPY_FAILED_MESSAGE = '주소를 복사하지 못했어요. 주소창의 주소를 직접 복사해 주세요.'

const IntroShareButton = ({title}: {title: string}) => {
    const share = async () => {
        const url = window.location.href
        if (typeof navigator.share === 'function') {
            await navigator.share({title, url}).catch(() => undefined)
            return
        }
        const isCopied = await navigator.clipboard
            .writeText(url)
            .then(() => true)
            .catch(() => false)
        toast(isCopied ? COPIED_MESSAGE : COPY_FAILED_MESSAGE, {position: 'top-center'})
    }

    return (
        <button type="button" onClick={share} className={introTextLinkClassName}>
            공유하기
            <Share2 aria-hidden="true" />
        </button>
    )
}

export {IntroShareButton}
