import type {Metadata} from 'next'
import localFont from 'next/font/local'
import ThemeProvider from '@/components/theme-provider'
import {Toaster} from '@/components/ui/sonner'
import {DEFAULT_THEME, THEME_BROWSER_COLOR, THEME_STORAGE_KEY} from '@/constants/theme'
import {createSiteMetadata} from '@/lib/page-metadata'
import {SITE_STRUCTURED_DATA_JSON} from '@/lib/structured-data'
import './globals.css'

// 로컬 폰트: Pretendard (가변 폰트, weight 100~900)
const pretendard = localFont({
    src: './fonts/PretendardVariable.woff2',
    display: 'swap',
    weight: '100 900',
    variable: '--font-pretendard',
})

// 사이트 전체 메타데이터(제목 틀 · 설명 · 수집 허용 · 공유 카드). 값은 constants/site.ts, 만드는 법은 lib/page-metadata.ts.
export const metadata: Metadata = createSiteMetadata()

// 브라우저 상단 바 색(meta theme-color) — OS 설정이 아니라 사이트 테마를 따른다.
// viewport.themeColor 는 쓰지 않는다: 화면 이동마다 기본값으로 되돌리고, iOS Safari(25 이하)는 content 만 바뀌면 다시 칠하지 않는다.
//   · 첫 화면: 아래 스크립트가 저장된 테마(없으면 DEFAULT_THEME)로 meta 를 만든다.
//   · 테마 변경: ThemeProvider 의 ThemeColorSync 가 meta 를 새로 갈아 끼운다(iOS Safari 26 이상 대응도 그곳에 있다).
const THEME_COLOR_SCRIPT = `try{var c=${JSON.stringify(THEME_BROWSER_COLOR)};var m=document.createElement('meta');m.name='theme-color';m.content=c[localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})]||c[${JSON.stringify(DEFAULT_THEME)}];document.head.appendChild(m)}catch(e){}`

const RootLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode
}>) => {
    return (
        <html lang="ko" suppressHydrationWarning className="h-full antialiased">
            <body className={`${pretendard.variable} bg-background text-foreground flex min-h-full flex-col font-sans`}>
                {/* 상단 바 색 — 본문을 그리기 전에 바로 실행되도록 맨 앞에 둔다(위 THEME_COLOR_SCRIPT). */}
                <script dangerouslySetInnerHTML={{__html: THEME_COLOR_SCRIPT}} />
                {/* 구조화 데이터(JSON-LD) — 사이트 · 운영 기관 정보. 값은 constants/site.ts, 만드는 법은 lib/structured-data.ts. */}
                {SITE_STRUCTURED_DATA_JSON && (
                    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: SITE_STRUCTURED_DATA_JSON}} />
                )}
                <ThemeProvider>
                    {children}
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    )
}

export default RootLayout
