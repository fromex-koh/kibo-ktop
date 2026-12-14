// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {GuideAssetGroup, summarizeAssets, type GuideAssetItem} from '@/components/custom/guide-asset-group'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
// 로고 파일 이름을 바꾸면 constants/site-logo.ts 와 함께 아래 두 import 도 고친다(정적 import 라 상수를 쓸 수 없다).
import logoKtechon from '@public/images/logo-k-techon.svg'
import logoKtechonWhite from '@public/images/logo-k-techon-white.svg'
import logoKibo from '@public/images/logo-kibo.svg'
import logoKiboWhite from '@public/images/logo-kibo-white.svg'
import logoKiboOnDark from '@public/images/logo-kibo-on-dark.svg'
import speedGauge from '@public/images/option-card/speed-gauge.webp'
import rocketGrowth from '@public/images/option-card/rocket-growth.webp'
import buildingCoins from '@public/images/option-card/building-coins.webp'
import buildingLightbulb from '@public/images/option-card/building-lightbulb.webp'
import documentChartMagnifier from '@public/images/option-card/document-chart-magnifier.webp'
import clipboardCheckChart from '@public/images/option-card/clipboard-check-chart.webp'
import searchWindowGradeBadge from '@public/images/service-intro/search-window-grade-badge.webp'
import aiRobotDonutChart from '@public/images/service-intro/ai-robot-donut-chart.webp'
import serviceStatusIllustration from '@public/images/service-status/service-status-illustration.webp'
import zoomMenuEdge from '@public/images/browser/zoom-menu-edge.webp'
import zoomMenuChrome from '@public/images/browser/zoom-menu-chrome.webp'
import citationStep1 from '@public/images/citation-manual/step-1-kipris-search-menu.webp'
import citationStep2 from '@public/images/citation-manual/step-2-patent-number-search.webp'
import citationStep3 from '@public/images/citation-manual/step-3-citation-count.webp'
import kbigxCover from '@public/images/report/kbigx-cover.webp'
import kbigxToc from '@public/images/report/kbigx-toc.webp'
import kbigxTocStarLarge from '@public/images/report/kbigx-toc-star-large.svg'
import kbigxTocStarSmall from '@public/images/report/kbigx-toc-star-small.svg'
import heroMainPoster from '@public/images/main/hero-main-poster.webp'
import screenTechModelsLight from '@public/images/main/screen-tech-models-light.webp'
import screenTechModelsDark from '@public/images/main/screen-tech-models-dark.webp'
import screenTechCompleteLight from '@public/images/main/screen-tech-complete-light.webp'
import screenTechCompleteDark from '@public/images/main/screen-tech-complete-dark.webp'
import screenBigxListLight from '@public/images/main/screen-bigx-list-light.webp'
import screenBigxListDark from '@public/images/main/screen-bigx-list-dark.webp'
import screenCarbonIntroLight from '@public/images/main/screen-carbon-intro-light.webp'
import screenCarbonIntroDark from '@public/images/main/screen-carbon-intro-dark.webp'
import screenTechModelsLightMobile from '@public/images/main/screen-tech-models-light-m.webp'
import screenTechModelsDarkMobile from '@public/images/main/screen-tech-models-dark-m.webp'
import screenBigxListLightMobile from '@public/images/main/screen-bigx-list-light-m.webp'
import screenBigxListDarkMobile from '@public/images/main/screen-bigx-list-dark-m.webp'
import screenCarbonIntroLightMobile from '@public/images/main/screen-carbon-intro-light-m.webp'
import screenCarbonIntroDarkMobile from '@public/images/main/screen-carbon-intro-dark-m.webp'
import introTeHero from '@public/images/service-intro/technology-evaluation/hero.webp'
import introTeHeroMobile from '@public/images/service-intro/technology-evaluation/hero-mobile.webp'
import introPeHero from '@public/images/service-intro/patent-evaluation/hero.webp'
import introPeHeroMobile from '@public/images/service-intro/patent-evaluation/hero-mobile.webp'
import introKbHero from '@public/images/service-intro/k-bigx-report/hero.webp'
import introKbHeroMobile from '@public/images/service-intro/k-bigx-report/hero-mobile.webp'
import introCnHero from '@public/images/service-intro/carbon-neutrality/hero.webp'
import introCnHeroMobile from '@public/images/service-intro/carbon-neutrality/hero-mobile.webp'
import moreTechnologyEvaluation from '@public/images/service-intro/more/technology-evaluation.webp'
import morePatentEvaluation from '@public/images/service-intro/more/patent-evaluation.webp'
import moreKBigxReport from '@public/images/service-intro/more/k-bigx-report.webp'
import moreCarbonNeutrality from '@public/images/service-intro/more/carbon-neutrality.webp'
import introTeModelLight from '@public/images/service-intro/technology-evaluation/screen-model-light.webp'
import introTeModelDark from '@public/images/service-intro/technology-evaluation/screen-model-dark.webp'
import introTeInfoLight from '@public/images/service-intro/technology-evaluation/screen-info-light.webp'
import introTeInfoDark from '@public/images/service-intro/technology-evaluation/screen-info-dark.webp'
import introTeCompleteLight from '@public/images/service-intro/technology-evaluation/screen-complete-light.webp'
import introTeCompleteDark from '@public/images/service-intro/technology-evaluation/screen-complete-dark.webp'
import introTeResultsLight from '@public/images/service-intro/technology-evaluation/screen-results-light.webp'
import introTeResultsDark from '@public/images/service-intro/technology-evaluation/screen-results-dark.webp'
import introTeUsageCompany from '@public/images/service-intro/technology-evaluation/usage-company.webp'
import introTeUsageInstitution from '@public/images/service-intro/technology-evaluation/usage-institution.webp'

export const metadata: Metadata = {title: '이미지 (Image)'}

// 서비스 화면이 쓰는 public/images 의 이미지 중 아이콘이 아닌 것(로고 · 일러스트 · 스크린샷 · 배경 · 사진)을 정리한다.
// 작은 상징 그림(이미지 아이콘)은 아이콘 가이드(/component-guide/icon)에서 다룬다.
// 이미지를 추가 · 교체 · 삭제하면 아래 IMAGE_SECTIONS 와 UNUSED_ROWS('서비스 화면에서 쓰지 않는 이미지')를 함께 고친다.
// className 은 Tailwind 가 읽도록 리터럴로 적는다(조합하면 스타일이 생성되지 않는다).

// 미리보기 바탕 — 흰 로고처럼 바탕에 따라 안 보이는 그림은 실제로 놓이는 면 위에 보여야 정확하다.
//   card  : 가이드 카드 바탕 그대로(테마를 따라 바뀜).
//   light : 'light' 범위 클래스로 늘 라이트 테마의 카드 면.
//   dark  : 'dark' 범위 클래스로 늘 다크 테마의 카드 면.
//   navy  : 특허 보고서 머리글 바탕(bg-navy-500).
type ImageSurface = 'card' | 'light' | 'dark' | 'navy'
const IMAGE_SURFACE_CLASS: Record<ImageSurface, string> = {
    card: '',
    light: 'light border-subtle-3 bg-card flex items-center justify-center rounded-sm border p-4',
    dark: 'dark border-subtle-3 bg-card flex items-center justify-center rounded-sm border p-4',
    navy: 'flex items-center justify-center rounded-sm bg-navy-500 p-4',
}
// 미리보기 아래에 적는 바탕 이름 — 테마를 바꿔도 어느 바탕용인지 글로 알 수 있게.
const IMAGE_SURFACE_NOTE: Partial<Record<ImageSurface, string>> = {
    light: '라이트 화면 고정',
    dark: '다크 화면 고정',
    navy: '남색 머리글 위',
}

// 목록 칸 폭 — 작은 그림은 여러 칸, 넓은 그림은 두세 칸.
type ImageGridSize = 'narrow' | 'wide'
const IMAGE_GRID_CLASS: Record<ImageGridSize, string> = {
    narrow: 'grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4',
    wide: 'grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3',
}

type ImageItem = Omit<GuideAssetItem, 'surfaceClassName' | 'surfaceNote'> & {surface?: ImageSurface}

type ImageGroup = {
    key: string
    title: string
    description: string
    folder: string
    usedIn: string
    size: string
    grid: ImageGridSize
    items: readonly ImageItem[]
}

type ImageSection = {
    id: string
    title: string
    description: string
    groups: readonly ImageGroup[]
}

const IMAGE_SECTIONS: readonly ImageSection[] = [
    {
        id: 'image-logo',
        title: '로고',
        description: '헤더 · 푸터는 라이트 · 다크 두 장 중 테마에 맞는 한 장만 보입니다.',
        groups: [
            {
                key: 'logo-k-techon',
                title: 'K-TechON 로고 (헤더)',
                description: '테마에 맞는 한 장만 보입니다. 두 장 모두 preload 해 테마를 바꿔도 깜빡이지 않습니다.',
                folder: 'public/images/',
                usedIn: 'composite/header.tsx · constants/site-logo.ts(경로 · 비율)',
                size: 'h-5 w-auto md:h-6 (높이 20 · md 24, 폭은 비율대로 · 최대 180 · md 220)',
                grid: 'wide',
                items: [
                    {
                        file: 'logo-k-techon.svg',
                        label: 'KIBO K-TechON',
                        src: logoKtechon,
                        className: 'h-8 w-auto',
                        dark: {file: 'logo-k-techon-white.svg', src: logoKtechonWhite},
                    },
                ],
            },
            {
                key: 'logo-kibo',
                title: '기술보증기금 로고 (푸터 · 보고서)',
                description: '푸터는 테마에 맞는 한 장, 특허 보고서는 머리글 전용 한 장입니다.',
                folder: 'public/images/',
                usedIn: 'composite/footer.tsx · custom/patent-report-document.tsx · custom/kbigx-print-cover.tsx',
                size: '푸터 w-45 md:w-60 · 보고서 h-8 w-auto',
                grid: 'wide',
                items: [
                    {
                        file: 'logo-kibo.svg',
                        label: '푸터',
                        src: logoKibo,
                        className: 'h-auto w-45',
                        dark: {file: 'logo-kibo-white.svg', src: logoKiboWhite},
                    },
                    {
                        file: 'logo-kibo-on-dark.svg',
                        label: '특허 보고서 머리글',
                        src: logoKiboOnDark,
                        className: 'h-8 w-auto',
                        surface: 'navy',
                    },
                ],
            },
        ],
    },
    {
        id: 'image-illustration',
        title: '일러스트',
        description: '장식이라 alt="" 입니다. K-BIGx 표지 일러스트만 alt 에 내용을 적습니다.',
        groups: [
            {
                key: 'kbigx-print',
                title: 'K-BIGx 보고서 PDF 템플릿',
                description: '표지 일러스트만 alt 에 내용, 목차 그림 · 별은 alt="" 입니다.',
                folder: 'public/images/report/',
                usedIn: 'custom/kbigx-print-cover.tsx',
                size: '표지 1028×771 · 목차 493×349 · 별 28 · 22 (용지 1360 기준)',
                grid: 'narrow',
                items: [
                    {
                        file: 'kbigx-cover.webp',
                        label: '표지 일러스트',
                        src: kbigxCover,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'kbigx-toc.webp',
                        label: '목차 일러스트',
                        src: kbigxToc,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'kbigx-toc-star-large.svg',
                        label: '목차 제목 별 (큰)',
                        src: kbigxTocStarLarge,
                        className: 'size-7',
                    },
                    {
                        file: 'kbigx-toc-star-small.svg',
                        label: '목차 제목 별 (작은)',
                        src: kbigxTocStarSmall,
                        className: 'size-6',
                    },
                ],
            },
            {
                key: 'option-card',
                title: '선택 카드',
                description: '경로 · 크기는 화면별 목록 데이터에 있습니다.',
                folder: 'public/images/option-card/',
                usedIn: 'content/service/evaluation-model-selection.ts(평가모형 선택) · tech-index-model-form.tsx · evaluation-method-form.tsx · batch-evaluation-form.tsx',
                size: '평가모형 선택: 높이 144 자리(예: 225×150) · 그 밖: 148×100 자리(예: 95×92)',
                grid: 'narrow',
                items: [
                    {
                        file: 'speed-gauge.webp',
                        label: '평가모형 선택 · KTRS-FM',
                        src: speedGauge,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'rocket-growth.webp',
                        label: '평가모형 선택 · Tech-Index · Tech-Index 선택 (일반) · 일괄평가 (일반)',
                        src: rocketGrowth,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'building-coins.webp',
                        label: '평가모형 선택 · 투자모형',
                        src: buildingCoins,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'building-lightbulb.webp',
                        label: 'Tech-Index 선택 (창업) · 일괄평가 (창업)',
                        src: buildingLightbulb,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'document-chart-magnifier.webp',
                        label: '평가진행방식 · 평가검증 하기',
                        src: documentChartMagnifier,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'clipboard-check-chart.webp',
                        label: '평가진행방식 · 개별평가 하기',
                        src: clipboardCheckChart,
                        className: 'h-20 w-auto',
                    },
                ],
            },
            {
                key: 'service-intro',
                title: '서비스 소개 띠',
                description: 'ServiceIntroBanner 그림입니다. 1024 미만에서는 숨깁니다.',
                folder: 'public/images/service-intro/',
                usedIn: 'custom/patent-grade-sections.tsx · custom/k-bigx-report-sections.tsx',
                size: 'h-auto w-full (최대 440)',
                grid: 'wide',
                items: [
                    {
                        file: 'search-window-grade-badge.webp',
                        label: '특허 등급조회',
                        src: searchWindowGradeBadge,
                        className: 'h-auto w-full max-w-80',
                    },
                    {
                        file: 'ai-robot-donut-chart.webp',
                        label: 'K-BIGx 보고서',
                        src: aiRobotDonutChart,
                        className: 'h-auto w-full max-w-80',
                    },
                ],
            },
            {
                key: 'service-status',
                title: '서비스 상태 · 인증 흐름',
                description: '두 화면이 같은 그림을 씁니다.',
                folder: 'public/images/service-status/',
                usedIn: 'custom/full-page-service-status.tsx · custom/auth-flow-page.tsx',
                size: 'h-auto w-full max-w-80',
                grid: 'wide',
                items: [
                    {
                        file: 'service-status-illustration.webp',
                        label: '서비스 상태',
                        src: serviceStatusIllustration,
                        className: 'h-auto w-full max-w-80',
                    },
                ],
            },
        ],
    },
    {
        id: 'image-screenshot',
        title: '스크린샷',
        description: '그림이 내용을 전하므로 alt 에 캡처 내용을 적습니다.',
        groups: [
            {
                key: 'zoom-menu',
                title: '브라우저 확대 메뉴',
                description: '이용 안내 화면의 캡처입니다.',
                folder: 'public/images/browser/',
                usedIn: 'custom/service-guide.tsx',
                size: '폭 전체 · 7:8 비율 · object-cover · sizes(xl 588px · md 50vw · 그 밖 100vw)',
                grid: 'wide',
                items: [
                    {
                        file: 'zoom-menu-edge.webp',
                        label: 'Microsoft Edge',
                        src: zoomMenuEdge,
                        className: 'h-48 w-auto',
                    },
                    {
                        file: 'zoom-menu-chrome.webp',
                        label: 'Chrome',
                        src: zoomMenuChrome,
                        className: 'h-48 w-auto',
                    },
                ],
            },
            {
                key: 'citation-manual',
                title: '피인용 확인 방법',
                description: 'CitationManualDialog 단계별 캡처입니다.',
                folder: 'public/images/citation-manual/',
                usedIn: 'composite/citation-manual-dialog.tsx',
                size: 'h-auto w-full (모달 폭 · sizes 508px)',
                grid: 'wide',
                items: [
                    {
                        file: 'step-1-kipris-search-menu.webp',
                        label: '1단계 · KIPRIS 검색 메뉴',
                        src: citationStep1,
                        className: 'h-auto w-full',
                    },
                    {
                        file: 'step-2-patent-number-search.webp',
                        label: '2단계 · 특허번호 검색',
                        src: citationStep2,
                        className: 'h-auto w-full',
                    },
                    {
                        file: 'step-3-citation-count.webp',
                        label: '3단계 · 피인용 횟수',
                        src: citationStep3,
                        className: 'h-auto w-full',
                    },
                ],
            },
        ],
    },
    {
        id: 'image-main-intro',
        title: '메인 홈 · 서비스 소개',
        description: '기업 · 기관이 같은 파일을 씁니다.',
        groups: [
            {
                key: 'main-hero-poster',
                title: '메인 홈 첫 화면 대체 그림',
                description: '영상 첫 장면입니다. 영상 로딩 전 · 실패 · 동작 줄이기 설정일 때 보입니다.',
                folder: 'public/images/main/',
                usedIn: 'custom/main-home-hero.tsx',
                size: 'fill · 화면 전체(sizes 100vw) · 바로 받기(eager)',
                grid: 'wide',
                items: [
                    {
                        file: 'hero-main-poster.webp',
                        label: '첫 장면',
                        src: heroMainPoster,
                        className: 'h-auto w-full',
                    },
                ],
            },
            {
                key: 'main-screens',
                title: '메인 홈 서비스 화면',
                description: '노트북 목업 · 서비스 선택 카드 화면입니다. 쓰는 법은 위 ⑦ 을 봅니다.',
                folder: 'public/images/main/',
                usedIn: 'custom/main-home-service-parts.tsx(SERVICE_SCREENS) · main-home-hero.tsx · main-home-service-select.tsx',
                size: 'PC 2880 · 모바일(1023 이하) 1440 -m · unoptimized',
                grid: 'wide',
                items: [
                    {
                        file: 'screen-tech-models-light.webp',
                        label: '기술평가 · 평가모형',
                        src: screenTechModelsLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-tech-models-dark.webp', src: screenTechModelsDark},
                    },
                    {
                        file: 'screen-tech-models-light-m.webp',
                        label: '기술평가 · 평가모형 · 모바일',
                        src: screenTechModelsLightMobile,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-tech-models-dark-m.webp', src: screenTechModelsDarkMobile},
                    },
                    {
                        file: 'screen-tech-complete-light.webp',
                        label: '기술평가 · 평가완료(두 번째 화면)',
                        src: screenTechCompleteLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-tech-complete-dark.webp', src: screenTechCompleteDark},
                    },
                    {
                        file: 'screen-bigx-list-light.webp',
                        label: 'K-BIGx 보고서 목록(세로로 흐름)',
                        src: screenBigxListLight,
                        className: 'h-24 w-auto',
                        dark: {file: 'screen-bigx-list-dark.webp', src: screenBigxListDark},
                    },
                    {
                        file: 'screen-bigx-list-light-m.webp',
                        label: 'K-BIGx 보고서 목록(세로로 흐름) · 모바일',
                        src: screenBigxListLightMobile,
                        className: 'h-24 w-auto',
                        dark: {file: 'screen-bigx-list-dark-m.webp', src: screenBigxListDarkMobile},
                    },
                    {
                        file: 'screen-carbon-intro-light.webp',
                        label: '탄소중립 소개(세로로 흐름)',
                        src: screenCarbonIntroLight,
                        className: 'h-24 w-auto',
                        dark: {file: 'screen-carbon-intro-dark.webp', src: screenCarbonIntroDark},
                    },
                    {
                        file: 'screen-carbon-intro-light-m.webp',
                        label: '탄소중립 소개(세로로 흐름) · 모바일',
                        src: screenCarbonIntroLightMobile,
                        className: 'h-24 w-auto',
                        dark: {file: 'screen-carbon-intro-dark-m.webp', src: screenCarbonIntroDarkMobile},
                    },
                ],
            },
            {
                key: 'intro-hero',
                title: '서비스 소개 맨 위 사진',
                description: 'PC · 모바일 사진이 따로입니다(쓰는 법 ⑥). alt 에 사진 내용을 적습니다.',
                folder: 'public/images/service-intro/',
                usedIn: 'custom/intro-layout.tsx(IntroHero) · custom/intro-<화면>.tsx',
                size: 'PC 최대 1200 · 모바일(767 이하) 화면 폭 · unoptimized · eager',
                grid: 'narrow',
                items: [
                    {
                        file: 'technology-evaluation/hero.webp',
                        label: '기술평가 · PC',
                        src: introTeHero,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'technology-evaluation/hero-mobile.webp',
                        label: '기술평가 · 모바일',
                        src: introTeHeroMobile,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'patent-evaluation/hero.webp',
                        label: '특허평가 · PC',
                        src: introPeHero,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'patent-evaluation/hero-mobile.webp',
                        label: '특허평가 · 모바일',
                        src: introPeHeroMobile,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'k-bigx-report/hero.webp',
                        label: 'K-BIGx 보고서 · PC',
                        src: introKbHero,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'k-bigx-report/hero-mobile.webp',
                        label: 'K-BIGx 보고서 · 모바일',
                        src: introKbHeroMobile,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'carbon-neutrality/hero.webp',
                        label: '탄소중립 · PC',
                        src: introCnHero,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'carbon-neutrality/hero-mobile.webp',
                        label: '탄소중립 · 모바일',
                        src: introCnHeroMobile,
                        className: 'h-20 w-auto',
                    },
                ],
            },
            {
                key: 'intro-more',
                title: '다른 서비스 소개 보기',
                description: '소개 화면 맨 아래 카드 그림입니다. alt="" 입니다.',
                folder: 'public/images/service-intro/more/',
                usedIn: 'custom/intro-layout.tsx(IntroMore)',
                size: 'h-auto w-full (sizes xl 33vw · md 40vw · 그 밖 100vw)',
                grid: 'narrow',
                items: [
                    {
                        file: 'technology-evaluation.webp',
                        label: '기술평가',
                        src: moreTechnologyEvaluation,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'patent-evaluation.webp',
                        label: '특허평가',
                        src: morePatentEvaluation,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'k-bigx-report.webp',
                        label: 'K-BIGx 보고서',
                        src: moreKBigxReport,
                        className: 'h-20 w-auto',
                    },
                    {
                        file: 'carbon-neutrality.webp',
                        label: '탄소중립',
                        src: moreCarbonNeutrality,
                        className: 'h-20 w-auto',
                    },
                ],
            },
            {
                key: 'intro-te-screens',
                title: '기술평가 소개 · 진행 화면',
                description: '지금 단계 그림만 alt 에 내용을 적습니다. 라이트 · 다크는 dark:hidden 으로 가릅니다.',
                folder: 'public/images/service-intro/technology-evaluation/',
                usedIn: 'custom/intro-technology-evaluation-process.tsx',
                size: 'xl 720 · 그 밖 화면 폭의 80%',
                grid: 'wide',
                items: [
                    {
                        file: 'screen-model-light.webp',
                        label: '1단계 · 평가모형 선택',
                        src: introTeModelLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-model-dark.webp', src: introTeModelDark},
                    },
                    {
                        file: 'screen-info-light.webp',
                        label: '2단계 · 이용 동의 및 기업·기술정보 입력',
                        src: introTeInfoLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-info-dark.webp', src: introTeInfoDark},
                    },
                    {
                        file: 'screen-complete-light.webp',
                        label: '3단계 · 평가모형별 필수 입력 및 제출',
                        src: introTeCompleteLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-complete-dark.webp', src: introTeCompleteDark},
                    },
                    {
                        file: 'screen-results-light.webp',
                        label: '4단계 · 평가 결과 확인',
                        src: introTeResultsLight,
                        className: 'h-20 w-auto',
                        dark: {file: 'screen-results-dark.webp', src: introTeResultsDark},
                    },
                ],
            },
            {
                key: 'intro-te-usage',
                title: '기술평가 소개 · 활용 사진',
                description: '고른 탭의 사진만 받습니다. alt 에 사진 내용을 적습니다.',
                folder: 'public/images/service-intro/technology-evaluation/',
                usedIn: 'custom/intro-technology-evaluation-usage.tsx',
                size: 'lg 화면 폭의 64% · 그 밖 화면 폭',
                grid: 'wide',
                items: [
                    {
                        file: 'usage-company.webp',
                        label: '기업 탭',
                        src: introTeUsageCompany,
                        className: 'h-24 w-auto',
                    },
                    {
                        file: 'usage-institution.webp',
                        label: '기관 탭',
                        src: introTeUsageInstitution,
                        className: 'h-24 w-auto',
                    },
                ],
            },
        ],
    },
]

const {count: IMAGE_COUNT, totalSize: TOTAL_IMAGE_SIZE} = summarizeAssets(
    IMAGE_SECTIONS.flatMap((section) => section.groups),
)

const LINK_CLASS =
    'text-primary-strong focus-visible:ring-ring outline-ring rounded underline underline-offset-4 focus:outline-none focus-visible:ring-2'

// 요약 — 어떤 이미지인가.
const KIND_COLUMNS = [
    {key: 'kind', header: '종류', align: 'start', rowHeader: true},
    {key: 'what', header: '무엇', align: 'start', wrap: true},
    {key: 'alt', header: '대체 텍스트', align: 'start', wrap: true},
] as const

const KIND_ROWS = [
    {
        key: 'logo',
        cells: [
            '로고',
            '헤더 · 푸터 · 보고서 로고',
            '헤더 · 푸터 alt="" (sr-only 글자가 대신) · 보고서는 alt 에 기관 이름',
        ],
    },
    {
        key: 'illustration',
        cells: [
            '일러스트',
            '선택 카드 · 서비스 소개 띠 · 상태 화면 · K-BIGx 보고서 그림',
            'alt="" (장식) · K-BIGx 표지 일러스트만 alt 에 내용',
        ],
    },
    {key: 'screenshot', cells: ['스크린샷', '사용 방법 화면 캡처', 'alt 에 캡처 내용']},
    {
        key: 'main-intro',
        cells: [
            '메인 홈 · 서비스 소개',
            '메인 홈 화면 그림 · 소개 화면 사진 · 진행 화면 캡처',
            '사진 · 진행 화면은 alt 에 내용, 그 밖은 alt=""',
        ],
    },
    {
        key: 'icon',
        cells: [
            '이미지 아이콘',
            '원화 · 브라우저 로고 · 등급 메달 등 작은 상징 그림',
            <Link key="alt" href="/component-guide/icon" className={LINK_CLASS}>
                아이콘 (Icon) 문서
            </Link>,
        ],
    },
    {
        key: 'video',
        cells: [
            '영상',
            '메인 홈 첫 화면 꾸밈 영상(mp4)',
            <Link key="alt" href="/component-guide/video" className={LINK_CLASS}>
                영상 (Video) 문서
            </Link>,
        ],
    },
] as const

// 쓰는 법 — 경우별 코드(실제 서비스와 같은 파일 · 크기).
const USAGE_CODE = `import Image from 'next/image'
import {ThemeImage} from '@/components/custom/theme-image'
import {MainHomeScreenImage, SERVICE_SCREENS} from '@/components/custom/main-home-service-parts'
import {SITE_LOGO_DARK_SRC, SITE_LOGO_HEIGHT, SITE_LOGO_SRC, SITE_LOGO_WIDTH} from '@/constants/site-logo'
import serviceStatusIllustration from '@public/images/service-status/service-status-illustration.webp'
import citationStep1 from '@public/images/citation-manual/step-1-kipris-search-menu.webp'
import questionMark from '@public/images/faq/faq-question-mark.webp'
import questionMarkDark from '@public/images/faq/faq-question-mark-dark.webp'
import hero from '@public/images/service-intro/carbon-neutrality/hero.webp'
import heroMobile from '@public/images/service-intro/carbon-neutrality/hero-mobile.webp'

{/* ① 정적 import — 크기는 자동 */}
<Image src={serviceStatusIllustration} alt="" sizes="320px" className="h-auto w-full max-w-80" />

{/* ② 경로 문자열 — width · height 필수 */}
<Image src="/images/service-intro/search-window-grade-badge.webp" alt="" width={1320} height={720} sizes="440px" className="h-auto w-full" />

{/* ③ 라이트 · 다크 두 장 — 테마에 맞는 한 장만 보인다(로고 경로 · 비율은 constants/site-logo.ts) */}
<Image src={SITE_LOGO_SRC} alt="" width={SITE_LOGO_WIDTH} height={SITE_LOGO_HEIGHT} className="[display:var(--logo-on-light)] h-8 w-auto" />
<Image src={SITE_LOGO_DARK_SRC} alt="" width={SITE_LOGO_WIDTH} height={SITE_LOGO_HEIGHT} className="[display:var(--logo-on-dark)] h-8 w-auto" />

{/* ⑤ 라이트 · 다크 파일이 따로인 꾸밈 그림 — ThemeImage(alt="" 고정) */}
<ThemeImage light={questionMark} dark={questionMarkDark} className="size-icon-lg" />

{/* ⑥ PC · 모바일 사진이 따로 — 화면 폭에 맞는 한 장만 받는다(custom/intro-layout.tsx 의 IntroHero). 원본 그대로 보낸다 */}
<picture className="contents">
    <source media="(max-width: 767px)" srcSet={heroMobile.src} />
    <Image src={hero} alt="농경지 위에 서 있는 네 대의 풍력 터빈" unoptimized loading="eager" className="size-full object-cover" />
</picture>

{/* ⑦ 테마 · 화면 폭에 따라 다른 큰 그림 — 테마를 안 뒤에만 그린다(custom/main-home-service-parts.tsx) */}
<MainHomeScreenImage image={SERVICE_SCREENS.tech} theme={screenTheme} />

{/* 그림이 내용을 전하면 alt 에 그 내용[5.1.1] */}
<Image src={citationStep1} alt="KIPRIS 첫 화면의 지식재산정보 검색 영역. 특허·실용신안 메뉴가 첫 번째에 있다." sizes="508px" className="h-auto w-full" />`

const USAGE_COLUMNS = [
    {key: 'case', header: '경우', align: 'start', rowHeader: true},
    {key: 'how', header: '쓰는 법', align: 'start', wrap: true},
    {key: 'example', header: '예', align: 'start', wrap: true},
] as const

const USAGE_ROWS = [
    {
        key: 'static',
        cells: [
            '① 정적 import',
            <span key="how">
                <code>@public/…</code> 로 import 해 <code>src</code> 에 넘깁니다. 크기는 자동입니다.
            </span>,
            '서비스 상태 그림 · 스크린샷 · 메인 홈 · 소개 화면 사진',
        ],
    },
    {
        key: 'path',
        cells: [
            '② 경로 문자열',
            <span key="how">
                목록 데이터에 경로를 둘 때 씁니다. <code>width</code> · <code>height</code> 가 필수입니다.
            </span>,
            '선택 카드 · 서비스 소개 띠',
        ],
    },
    {
        key: 'theme',
        cells: [
            '③ 라이트 · 다크 두 장',
            <span key="how">
                <code>[display:var(--logo-on-light)]</code> · <code>[display:var(--logo-on-dark)]</code>
            </span>,
            '헤더 · 푸터 로고',
        ],
    },
    {
        key: 'cover',
        cells: [
            '④ 칸을 채우는 사진',
            <span key="how">
                <code>fill</code> 또는 <code>aspect-*</code> + <code>object-cover</code>
            </span>,
            '확대 메뉴 캡처',
        ],
    },
    {
        key: 'theme-image',
        cells: [
            '⑤ 라이트 · 다크 파일이 따로인 꾸밈 그림',
            <span key="how">
                <code>ThemeImage</code> 에 <code>light</code> · <code>dark</code> 를 넘깁니다.
                <br />
                <code>alt=&quot;&quot;</code> 고정이라 장식 그림에만 씁니다.
            </span>,
            'FAQ 질문 · 답변 마크 · 기술평가 소개 진행 화면',
        ],
    },
    {
        key: 'art-direction',
        cells: [
            '⑥ PC · 모바일 사진이 따로',
            <span key="how">
                <code>&lt;picture&gt;</code> 에 모바일 <code>&lt;source&gt;</code> + PC <code>Image</code>.
                <br />
                CSS 로 숨기는 방식은 쓰지 않습니다(숨은 쪽도 받음).
            </span>,
            '서비스 소개 맨 위 사진',
        ],
    },
    {
        key: 'theme-gated',
        cells: [
            '⑦ 테마 · 화면 폭에 따라 다른 큰 그림',
            <span key="how">
                <code>MainHomeScreenImage</code> 에 <code>image</code> · <code>theme</code> 를 넘깁니다.
                <br />
                테마를 안 뒤에 지금 테마 한 장만 그립니다.
                <br />
                모바일은 1440 <code>-m</code> 판을 받습니다(2880 은 아이폰 Safari 메모리 초과 위험).
                <br />새 그림도 <code>-m</code> 판을 함께 만듭니다(원본이 1440 이면 생략).
            </span>,
            '메인 홈 서비스 화면',
        ],
    },
] as const

const RULE_COLUMNS = [
    {key: 'rule', header: '항목', align: 'start', rowHeader: true},
    {key: 'note', header: '규칙', align: 'start', wrap: true},
] as const

const RULE_ROWS = [
    {key: 'where', cells: ['위치 · 이름', 'public/images/<묶음>/ · kebab-case · 그림 모양으로 이름 짓기']},
    {key: 'format', cells: ['형식', '로고는 svg, 그 밖은 webp']},
    {
        key: 'resolution',
        cells: [
            '해상도(webp)',
            '표시 크기의 3배 · 가로 3840 을 넘기지 않기. 화면 전체 배경(영상 첫 장면)은 영상과 같은 1920×1080',
        ],
    },
    {key: 'file-size', cells: ['용량', 'svg · unoptimized 는 원본 그대로 나가므로 작게 유지']},
    {key: 'import', cells: ['불러오기', 'next/image 만 사용(img 금지)[NA-005]']},
    {key: 'sizes', cells: ['sizes', '표시 폭이 정해져 있으면 적기(예: sizes="440px")']},
    {
        key: 'preload',
        cells: ['preload · eager', '첫 화면에 바로 보이는 그림에만 사용(priority 는 Next 16 에서 지원 중단)'],
    },
    {key: 'dark', cells: ['다크 모드', '바탕에 묻히는 그림은 두 장을 두고 테마에 맞는 한 장만 표시']},
    {key: 'a11y', cells: ['대체 텍스트', '옆 글자와 뜻이 같으면 alt="", 그림이 내용을 전하면 그 내용을 적기[5.1.1]']},
] as const

// 서비스 화면에서 쓰지 않는 이미지 — public/images 에 있지만 위 목록에 없는 것.
const UNUSED_COLUMNS = [
    {key: 'file', header: '파일', align: 'start', rowHeader: true},
    {key: 'use', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const UNUSED_ROWS = [
    {
        key: 'home-notice',
        cells: [
            'home-notice/mock-notice-image-*.webp',
            '홈 공지 팝업 목업(실제 그림은 연동 데이터). 3x4 · 4x3 은 home-notices.ts, 나머지는 가이드 데모만',
        ],
    },
    {
        key: 'service-og',
        cells: ['og/service-og-image.png', '링크 공유 이미지(1200×630). 전달본에서 public/og-image.png 로 들어갑니다'],
    },
] as const

// 모니터마다 조금 다르게 보이는 이유 — 고객사 · 유관부서 안내용(모니터 차이로 생기는 정상 현상).
const DISPLAY_DIFF_COLUMNS = [
    {key: 'cause', header: '원인', align: 'start', rowHeader: true},
    {key: 'look', header: '보이는 차이', align: 'start', wrap: true},
] as const

const DISPLAY_DIFF_ROWS = [
    {
        key: 'resolution',
        cells: ['화면 해상도', '고해상도 모니터일수록 더 선명하고, 일반 모니터는 살짝 부드럽게 보입니다.'],
    },
    {key: 'font', cells: ['글자 표현 방식', '운영체제 · 모니터마다 글자 굵기 · 선명도가 조금씩 다릅니다.']},
    {key: 'color', cells: ['색 설정', '모니터마다 색 범위 · 밝기가 달라 같은 색도 조금 다르게 보입니다.']},
] as const

const MONITOR_ITEMS = [
    <>표시 크기의 3배로 만들고, 모니터에 맞는 크기를 골라 보냅니다.</>,
    <>화면 비교는 같은 모니터에서 합니다.</>,
] as const

const RESPONSIVE_ITEMS = [
    <>Next 기본 너비 목록(640 ~ 3840, 작은 그림 32 ~ 384)으로만 만듭니다.</>,
    <>
        브라우저는 <code>sizes</code> × 화면 배율에 맞는 너비를 고릅니다.
        <br />
        <code>sizes</code> 가 없으면 화면 전체 폭으로 여겨 크게 받습니다.
    </>,
    <>최대 3840 입니다. 원본보다 크게 키우지는 않습니다.</>,
    <>
        <code>unoptimized</code> 는 원본을 그대로 보냅니다. 원본을 가장 크게 보이는 폭의 2배로 맞춥니다.
    </>,
] as const

const QUALITY_ITEMS = [
    <>크기별 주소로 받는 그림은 품질 75(기본값)로 다시 압축합니다.</>,
    <>
        이미 많이 압축된 webp 는 뭉개질 수 있어 <code>unoptimized</code> 로 보냅니다(예: 서비스 소개 맨 위 사진).
    </>,
    <>
        품질을 바꾸려면 <code>next.config</code> 의 <code>images.qualities</code> 에 먼저 등록합니다.
    </>,
] as const

const CHANGE_ITEMS = [
    <>
        <strong className="text-foreground">추가</strong> — <code>public/images/&lt;묶음&gt;/</code> 에 넣고 정적 import
        합니다. 이 문서 <code>IMAGE_SECTIONS</code> 에도 더합니다.
    </>,
    <>
        <strong className="text-foreground">교체</strong> — 같은 이름으로 덮어씁니다. 경로 문자열 그림은{' '}
        <code>width</code> · <code>height</code> 도 고칩니다.
    </>,
    <>
        <strong className="text-foreground">헤더 로고</strong> — <code>constants/site-logo.ts</code> 의 경로 · 폭 ·
        높이(viewBox 정수)를 고칩니다.
    </>,
    <>
        <strong className="text-foreground">삭제</strong> — 경로로 검색해 쓰는 곳이 없으면 지우고, 이 문서 목록에서도
        뺍니다.
    </>,
] as const

const CHECK_ITEMS = [
    <>테마를 바꿔 맞는 한 장만 보이는지 봅니다.</>,
    <>
        네트워크 탭에서 숨은 쪽을 받지 않는지, 너비가 <code>sizes</code> 에 맞는지 봅니다.
    </>,
    <>
        <code>alt</code> 가 규칙에 맞는지 봅니다[5.1.1].
    </>,
    <>이 문서의 미리보기 · 크기 · 용량이 바뀌었는지 봅니다.</>,
] as const

const ImageGroupList = ({group}: {group: ImageGroup}) => (
    <div className="py-8 first:pt-0 last:pb-0">
        <GuideAssetGroup
            group={{
                ...group,
                items: group.items.map(({surface, ...item}) => ({
                    ...item,
                    surfaceClassName: surface ? IMAGE_SURFACE_CLASS[surface] : undefined,
                    surfaceNote: surface ? IMAGE_SURFACE_NOTE[surface] : undefined,
                })),
            }}
            gridClassName={IMAGE_GRID_CLASS[group.grid]}
            sizes="320px"
        />
    </div>
)

const ImageGuidePage = () => (
    <GuidePageShell
        title="이미지 (Image)"
        description="로고 · 일러스트 · 스크린샷 · 배경 이미지입니다. 작은 상징 그림은 아이콘 문서에 있습니다."
        related={['/component-guide/icon', '/component-guide/video', '/component-guide/open-graph']}
    >
        <GuideSection
            name="요약"
            description={
                <>
                    {IMAGE_COUNT}개 · 합계 {TOTAL_IMAGE_SIZE}. 모두 <code>next/image</code> 로 그립니다.
                </>
            }
        >
            <Table caption="이미지 종류" columns={KIND_COLUMNS} rows={KIND_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="규칙" description="종류와 관계없이 같은 규칙입니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="파일 · 표시">
                    <Table caption="이미지 규칙" columns={RULE_COLUMNS} rows={RULE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="쓰는 법" description="코드는 실제 서비스와 같은 파일 · 크기입니다.">
                    <Table caption="이미지 쓰는 법" columns={USAGE_COLUMNS} rows={USAGE_ROWS} size="md" />
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="화면에 맞는 크기를 받는 방식"
                    description="next/image 가 크기별 주소를 만들고, 브라우저가 그중 하나를 골라 받습니다."
                >
                    <GuideBulletList items={RESPONSIVE_ITEMS} />
                    <h4 className="typo-body-xl-bold text-foreground">품질</h4>
                    <GuideBulletList items={QUALITY_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="목록" description="미리보기는 줄인 크기이고, 숫자는 원본 픽셀 · 용량입니다.">
            <GuideSubBlockGroup>
                {IMAGE_SECTIONS.map((section) => (
                    <GuideSubBlock key={section.id} title={section.title} description={section.description}>
                        <div className="border-subtle-3 divide-subtle-3 flex flex-col divide-y">
                            {section.groups.map((group) => (
                                <ImageGroupList key={group.key} group={group} />
                            ))}
                        </div>
                    </GuideSubBlock>
                ))}
                <GuideSubBlock title="서비스 화면에서 쓰지 않는 이미지" description="이식할 때 빼도 됩니다.">
                    <Table
                        caption="서비스 화면에서 쓰지 않는 이미지"
                        columns={UNUSED_COLUMNS}
                        rows={UNUSED_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideBulletList items={CHANGE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideSubBlockGroup>
                <GuideSubBlock title="확인할 것">
                    <GuideBulletList items={CHECK_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="모니터마다 조금 다르게 보이는 이유"
                    description="모니터 차이로 생기는 정상 현상이며, 파일이나 화면의 오류가 아닙니다."
                >
                    <Table
                        caption="모니터마다 다르게 보이는 원인"
                        columns={DISPLAY_DIFF_COLUMNS}
                        rows={DISPLAY_DIFF_ROWS}
                        size="md"
                    />
                    <h4 className="typo-body-xl-bold text-foreground">이 프로젝트의 대응</h4>
                    <GuideBulletList items={MONITOR_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>
    </GuidePageShell>
)

export default ImageGuidePage
