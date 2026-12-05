// 메인 홈 '어두운 구간' 판정 — 플랫폼(카드 격자)이 어두워지는 지점(진행 0.64)부터 문서 끝(시작하기 · 전용 푸터)까지.
// 이 구간에서는 머리글을 다크 토큰 범위로 바꾸고(custom/main-home-dark-header) 왼쪽 위치 표시를 흰색으로(main-home-scroll-nav) 바꾼다.
// 매 프레임 부르므로 구간의 문서 위치는 문서 크기가 바뀔 때만 다시 재고(캐시), 스크롤 중에는 scrollY 로만 계산한다.
import {MAIN_HOME_GALLERY} from '@/content/main/main-home'

// 플랫폼 구획(600vh) 안 어두워지기 시작하는 거리 — 화면 높이 × 3.2 + 32px.
const DARK_FROM = {viewports: 3.2, offset: 32}
// 플랫폼 구획 아래 어두운 문구 판(theme/main-home-gallery.variants 의 mainGalleryFutureClassName).
const FUTURE_PANEL_SELECTOR = '[data-gallery-future]'

type Zone = {from: number; to: number}
let zone: Zone | null = null
let observer: ResizeObserver | null = null

const measureZone = (): Zone | null => {
    const gallery = document.getElementById(MAIN_HOME_GALLERY.id)
    if (!gallery) return null
    const scrollY = window.scrollY
    // 연출이 꺼진 화면(태블릿 · 모바일 · 동작 줄이기)은 플랫폼 구획 아래의 어두운 문구 판('함께 만드는 기술평가')부터 어둡다.
    const futurePanel = gallery.querySelector(FUTURE_PANEL_SELECTOR)
    const isStatic = gallery.dataset.motion === undefined
    if (isStatic && !futurePanel) return null
    return {
        from:
            isStatic && futurePanel
                ? futurePanel.getBoundingClientRect().top + scrollY
                : gallery.getBoundingClientRect().top +
                  scrollY +
                  window.innerHeight * DARK_FROM.viewports +
                  DARK_FROM.offset,
        // 메인 홈 전용 푸터도 어두운 면이라 문서 끝까지 이어진다.
        to: document.documentElement.scrollHeight,
    }
}

// 기준선(머리글 아래 끝 · 왼쪽 메뉴 가운데 등, 화면 위에서의 px)이 어두운 구간 안에 있는지.
export const isInMainDarkZone = (lineY: number) => {
    if (!observer) {
        observer = new ResizeObserver(() => {
            zone = null
        })
        observer.observe(document.body)
        window.addEventListener('resize', () => {
            zone = null
        })
    }
    zone ??= measureZone()
    if (!zone) return false
    const y = window.scrollY + lineY
    return y >= zone.from && y < zone.to
}
