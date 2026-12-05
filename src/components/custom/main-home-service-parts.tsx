import type {StaticImageData} from 'next/image'
import MainCtaLink from '@/components/composite/main-cta-link'
import {MAIN_HOME_HERO} from '@/content/main/main-home'
import {toUserTypeHref} from '@/lib/user-type-href'
import type {UserType} from '@/constants/header-navigation'
import screenTechLight from '@public/images/main/screen-tech-models-light.webp'
import screenTechDark from '@public/images/main/screen-tech-models-dark.webp'
import screenTechCompleteLight from '@public/images/main/screen-tech-complete-light.webp'
import screenTechCompleteDark from '@public/images/main/screen-tech-complete-dark.webp'
import screenBigxLight from '@public/images/main/screen-bigx-list-light.webp'
import screenBigxDark from '@public/images/main/screen-bigx-list-dark.webp'
import screenCarbonLight from '@public/images/main/screen-carbon-intro-light.webp'
import screenCarbonDark from '@public/images/main/screen-carbon-intro-dark.webp'

// 메인 홈 서비스 3종 공용 조각 — 히어로 고정 무대 목록(custom/main-home-hero)이 쓴다.
//   · SERVICE_SCREENS — 서비스별 대표 화면 그림(라이트 · 다크, 1440 폭 기준 · 선명하게 2배(2880)로 저장 · 머리글 띠 없음). 키는 콘텐츠의 services.items[].screen.
//     isScrolling — 화면 창(1440 × 888)보다 긴 그림(1440 폭 기준 K-BIGx 1778 · 탄소중립 1826). 그 서비스 구간을 내리는 만큼 아래로 내려간다.
//     next — 구간 절반을 넘기면 넘어가는 두 번째 화면(기술평가 평가완료).
//     reveal — '서비스 선택' 카드가 펼쳐진 뒤 다음 화면이 나타나는 순서(custom/main-home-service-select): 같은 그림을 영역별로 잘라
//       제목 · 설명(title) → 하위 카드(card, 차례로) → 아래 안내(note) 순으로 겹친다. 값 = 그림 위 [x, y, 폭, 높이](px).
//       surface 는 펼친 카드가 바뀌어 가는 다음 화면 바탕색(main-select-next-*). 그림을 다시 찍으면 영역 값도 맞춘다.
//   · MainHomeServiceDescription — 설명 줄(줄마다 span, 줄 사이 공백). 줄바꿈 여부는 lineClassName 으로.
//   · MainHomeServiceCta — 떠 있는 흰 버튼(MainCtaLink float · sm · 화살표). 외부 링크(isExternal)는 새 창 + 화면낭독기에 '(새 창)' 을 알린다.

export type MainHomeService = (typeof MAIN_HOME_HERO.services.items)[number]

type ScreenImage = {light: StaticImageData; dark: StaticImageData}
// 서비스 화면 그림의 테마 — 테마를 알기 전(서버 렌더 · 첫 하이드레이션)에는 undefined 이고, 그동안 그림을 그리지 않는다.
export type ScreenTheme = keyof ScreenImage
export type RevealRole = 'title' | 'card' | 'note'
export type RevealRegion = readonly [RevealRole, number, number, number, number]
type ServiceScreen = ScreenImage & {
    isScrolling: boolean
    next?: ScreenImage
    surface: 'page' | 'background' | 'next-carbon'
    reveal: readonly RevealRegion[]
}

export const SERVICE_SCREENS: Record<MainHomeService['screen'], ServiceScreen> = {
    tech: {
        light: screenTechLight,
        dark: screenTechDark,
        isScrolling: false,
        next: {light: screenTechCompleteLight, dark: screenTechCompleteDark},
        surface: 'page',
        reveal: [
            ['title', 100, 30, 1240, 128],
            ['card', 108, 170, 402, 446],
            ['card', 516, 170, 402, 446],
            ['card', 924, 170, 402, 446],
            ['note', 106, 638, 1220, 216],
        ],
    },
    bigx: {
        light: screenBigxLight,
        dark: screenBigxDark,
        isScrolling: true,
        surface: 'background',
        reveal: [
            ['title', 0, 0, 1440, 420],
            ['card', 110, 420, 1220, 232],
            ['card', 110, 688, 1222, 56],
            ['card', 110, 744, 1222, 32],
        ],
    },
    carbon: {
        light: screenCarbonLight,
        dark: screenCarbonDark,
        isScrolling: true,
        surface: 'next-carbon',
        reveal: [
            ['title', 100, 64, 1240, 220],
            ['card', 100, 288, 1240, 536],
        ],
    },
}

type DescriptionProps = {item: MainHomeService; className: string; lineClassName: string}

export const MainHomeServiceDescription = ({item, className, lineClassName}: DescriptionProps) => (
    <p className={className}>
        {item.description.map((line, index) => (
            <span key={line} className={lineClassName}>
                {index > 0 ? ' ' : null}
                {line}
            </span>
        ))}
    </p>
)

type CtaProps = {item: MainHomeService; userType: UserType; className: string}

export const MainHomeServiceCta = ({item, userType, className}: CtaProps) => (
    <MainCtaLink
        href={toUserTypeHref(item.href, userType)}
        tone="float"
        size="sm"
        hasArrow
        isExternal={'isExternal' in item}
        className={className}
    >
        {item.cta}
    </MainCtaLink>
)
