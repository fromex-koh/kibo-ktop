'use client'

import {useEffect} from 'react'
import {ThemeProvider as NextThemesProvider, useTheme} from 'next-themes'
import {DEFAULT_THEME, THEME_BROWSER_COLOR, THEME_STORAGE_KEY} from '@/constants/theme'

// 테마를 바꾼 뒤 스크롤을 잠깐 옮겼다 되돌리는 거리(px).
const TOP_COLOR_NUDGE_PX = 1

// iOS Safari 26 이상은 meta theme-color 를 읽지 않고, 화면 위에 붙은 머리글 색을 상단(상태 표시줄 · 주소창 자리) 색으로 쓴다.
// 그 색은 페이지를 읽을 때와 스크롤할 때만 다시 읽어, 테마를 바꿔도 새로고침 전까지 이전 색이 남는다.
// 그래서 테마가 바뀌면 한 프레임 동안 1px 옮겼다 되돌려 다시 읽게 한다(화면에서는 보이지 않는다).
const nudgeScrollForTopColor = () => {
    const top = window.scrollY
    const nudged = top > 0 ? top - TOP_COLOR_NUDGE_PX : top + TOP_COLOR_NUDGE_PX
    window.requestAnimationFrame(() => {
        window.scrollTo({top: nudged, behavior: 'instant'})
        window.requestAnimationFrame(() => window.scrollTo({top, behavior: 'instant'}))
    })
}

// 브라우저 상단 바 색(meta theme-color)을 테마에 맞춘다. 첫 화면 meta 는 app/layout.tsx 의 스크립트가 만든다.
// content 만 바꾸지 않고 meta 를 새로 넣는다 — iOS Safari(25 이하)는 새 meta 만 다시 읽는다.
// 테마가 바뀐 때(meta 를 갈아 끼운 때)만 위의 스크롤 옮기기를 함께 한다 — 첫 화면에서는 하지 않는다.
const ThemeColorSync = () => {
    const {resolvedTheme} = useTheme()
    useEffect(() => {
        if (!resolvedTheme) return
        const color = resolvedTheme === 'light' ? THEME_BROWSER_COLOR.light : THEME_BROWSER_COLOR.dark
        const current = document.head.querySelector('meta[name="theme-color"]')
        if (current?.getAttribute('content') === color) return
        const meta = document.createElement('meta')
        meta.name = 'theme-color'
        meta.content = color
        document.head.querySelectorAll('meta[name="theme-color"]').forEach((old) => old.remove())
        document.head.append(meta)
        nudgeScrollForTopColor()
    }, [resolvedTheme])
    return null
}

/**
 * 전역 테마를 html class(.light / .dark)로 적용한다.
 * 모든 화면(메인페이지 포함)이 같은 규칙을 따른다 — 기본은 dark, 사용자가 헤더의 테마 버튼으로 고른
 * light·dark 는 localStorage 에 저장돼 기본값보다 우선한다.
 */
const ThemeProvider = ({children}: {children: React.ReactNode}) => (
    <NextThemesProvider
        attribute="class"
        storageKey={THEME_STORAGE_KEY}
        themes={['light', 'dark']}
        defaultTheme={DEFAULT_THEME}
        enableSystem={false}
        disableTransitionOnChange
    >
        <ThemeColorSync />
        {children}
    </NextThemesProvider>
)

export default ThemeProvider
