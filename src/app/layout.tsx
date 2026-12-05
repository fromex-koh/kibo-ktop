import type {Metadata, Viewport} from 'next'
import localFont from 'next/font/local'
import ThemeProvider from '@/components/theme-provider'
import {Toaster} from '@/components/ui/sonner'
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

// themeColor는 페이지 배경이 아닌 브라우저 UI 색상이며 OS의 라이트·다크 설정을 따른다.
export const viewport: Viewport = {
    themeColor: [
        {media: '(prefers-color-scheme: light)', color: '#ffffff'},
        {media: '(prefers-color-scheme: dark)', color: '#272a2e'},
    ],
}

const RootLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode
}>) => {
    return (
        <html lang="ko" suppressHydrationWarning className="h-full antialiased">
            <body className={`${pretendard.variable} bg-background text-foreground flex min-h-full flex-col font-sans`}>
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
