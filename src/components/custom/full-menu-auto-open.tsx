'use client'

import {useEffect} from 'react'

// 전체메뉴 화면(화면정의서) 전용 — 홈을 그대로 그리고, 로드 뒤 헤더의 메뉴 버튼을 한 번 눌러 전체 메뉴를 열어 둔다.
// Header 는 여닫힘 상태를 밖에서 받지 않는다 — 이 화면 하나를 위해 Header · 레이아웃에 prop 을 늘리지 않으려는 방식이다.
// 하이드레이션 전에는 닫힌 헤더가 잠깐 보인다. 닫으면 아래 홈이 드러난다.
const FullMenuAutoOpen = () => {
    useEffect(() => {
        const trigger = document.querySelector<HTMLButtonElement>('[data-header-menu-trigger]')
        // 이미 열려 있으면(되돌아온 경우 등) 다시 누르지 않는다 — 누르면 닫힌다.
        if (trigger?.getAttribute('aria-expanded') === 'true') return

        trigger?.click()
    }, [])

    return null
}

export default FullMenuAutoOpen
