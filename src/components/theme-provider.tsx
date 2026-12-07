'use client'

import {ThemeProvider as NextThemesProvider} from 'next-themes'
import {THEME_STORAGE_KEY} from '@/constants/theme'

/**
 * 전역 테마를 html class(.light / .dark)로 적용한다.
 * 모든 화면(메인페이지 포함)이 같은 규칙을 따른다 — 기본은 dark, 사용자가 헤더의 테마 버튼으로 고른
 * light·dark 는 localStorage 에 저장돼 기본값보다 우선한다.
 */
const DEFAULT_THEME = 'dark'

const ThemeProvider = ({children}: {children: React.ReactNode}) => (
    <NextThemesProvider
        attribute="class"
        storageKey={THEME_STORAGE_KEY}
        themes={['light', 'dark']}
        defaultTheme={DEFAULT_THEME}
        enableSystem={false}
        disableTransitionOnChange
    >
        {children}
    </NextThemesProvider>
)

export default ThemeProvider
