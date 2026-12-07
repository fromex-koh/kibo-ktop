'use client'

import {useEffect} from 'react'
import {useScrollFrame} from '@/hooks/use-scroll-scene'
import {isInMainDarkZone} from '@/components/custom/main-home-dark-zone'
import {mainHeaderNightClassName} from '@/components/theme/main-home-screen.variants'

// 메인 홈 — 머리글이 어두운 구간(플랫폼 후반 ~ 시작하기) 위에 있는 동안 머리글에 dark 토큰 범위를 씌운다.
// 머리글 색(바탕 · 글자 · 로고)은 모두 토큰이라 범위만 바꾸면 한꺼번에 다크 값으로 바뀐다(이미 다크 테마면 변화 없음).
// 같은 구간에서 머리글 뒤에 밤색 유리 바탕(mainHeaderNightClassName)을 깔아 흰 글자 대비를 지킨다.
// 전체 메뉴가 열린 동안은 씌우지 않는다 — 메뉴 판은 현재 테마 색이라, 다크로 두면 흰 로고 · 링크가 밝은 메뉴 판 위에 묻힌다.
// 판정 기준선은 머리글 아래 끝(머리글이 위로 숨은 동안에도 같은 자리). 그려 내는 것은 없다.

const DARK_SCOPE_CLASS = 'dark'
const HEADER_SELECTOR = '[data-site-header]'
// 전체 메뉴 열림 표시(composite/header 의 메뉴 단추).
const MENU_OPEN_SELECTOR = '[data-header-menu-trigger][data-menu-visible]'

const updateHeaderScope = () => {
    const header = document.querySelector<HTMLElement>(HEADER_SELECTOR)
    if (!header) return
    const isMenuOpen = header.querySelector(MENU_OPEN_SELECTOR) !== null
    const isDark = !isMenuOpen && isInMainDarkZone(header.offsetHeight)
    header.classList.toggle(DARK_SCOPE_CLASS, isDark)
    header.classList.toggle(mainHeaderNightClassName, isDark)
}

const MainHomeDarkHeader = () => {
    useScrollFrame(updateHeaderScope, true)
    // 메뉴는 스크롤 없이 열리고 닫히므로, 메뉴 단추의 열림 표시가 바뀔 때도 다시 판정한다.
    useEffect(() => {
        const header = document.querySelector(HEADER_SELECTOR)
        if (!header) return
        const observer = new MutationObserver(updateHeaderScope)
        observer.observe(header, {subtree: true, attributeFilter: ['data-menu-visible']})
        return () => observer.disconnect()
    }, [])
    return null
}

export default MainHomeDarkHeader
