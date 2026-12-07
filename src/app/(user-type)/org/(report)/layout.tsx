import type {ReactNode} from 'react'
import {ReportThemeScope} from '@/components/custom/report-theme-scope'
import {NO_INDEX_METADATA} from '@/constants/site'

// 회원만 보는 화면이라 검색 수집을 거부한다(constants/site.ts).
export const metadata = NO_INDEX_METADATA

// 기관 리포트(새 창) 공통 상자. 경로별 테마 범위(라이트 고정 · 화면 테마 따름)는 ReportThemeScope 가 정한다.
export default function ReportLayout({children}: {children: ReactNode}) {
    return <ReportThemeScope>{children}</ReportThemeScope>
}
