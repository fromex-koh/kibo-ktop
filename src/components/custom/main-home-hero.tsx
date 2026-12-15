'use client'

import Image from 'next/image'
import {useCallback, useEffect, useRef, useState, useSyncExternalStore} from 'react'
import {useTheme} from 'next-themes'
import {HEADER_HIDE_QUERY} from '@/components/composite/header'
import {clampUnit, useMotionPreferred, useScrollFrame} from '@/hooks/use-scroll-scene'
import {MAIN_HOME_HERO} from '@/content/main/main-home'
import {
    MainHomeServiceCta,
    MainHomeServiceDescription,
    MainHomeScreenImage,
    SERVICE_SCREENS,
    type ScreenTheme,
} from '@/components/custom/main-home-service-parts'
import useHeroAutoScroll from '@/components/custom/main-home-hero-auto'
import {MOBILE_MEDIA_QUERY} from '@/constants/media-query'
import MainHomeServiceSelect, {createServiceSelectDriver} from '@/components/custom/main-home-service-select'
import {
    mainHeroClassName,
    mainHeroCopyClassName,
    mainHeroFrameClassName,
    mainHeroFrameClipClassName,
    mainHeroLapbaseClassName,
    mainHeroPanelClassName,
    mainHeroPanelImageClassName,
    mainHeroPanelNextClassName,
    mainHeroSceneClassName,
    mainHeroServiceBodyClassName,
    mainHeroServiceBodyInnerClassName,
    mainHeroServiceCtaClassName,
    mainHeroServiceDescriptionClassName,
    mainHeroServiceDescriptionLineClassName,
    mainHeroServiceItemClassName,
    mainHeroServiceNameClassName,
    mainHeroServicesClassName,
    mainHeroServicesLeftClassName,
    mainHeroServicesListClassName,
    mainHeroServicesTitleClassName,
    mainHeroServicesTitleLineClassName,
    mainHeroSloganAfterClassName,
    mainHeroSloganBeforeClassName,
    mainHeroSloganClassName,
    mainHeroSloganLineClassName,
    mainHeroSlotClassName,
    mainHeroStickyClassName,
    mainHeroPosterClassName,
    mainHeroShadeClassName,
    mainHeroVideoClassName,
} from '@/components/theme/main-home.variants'
import type {UserType} from '@/constants/header-navigation'
import heroPoster from '@public/images/main/hero-main-poster.webp'

// 메인 홈 ① 히어로 — 고정 무대 스크롤 연출.
// 무대 한 장(화면 높이로 붙음)에서 스크롤 위치에 따라 차례로 바뀐다:
//   ① 영상 구간   영상 카드가 화면 가득 펼쳐지고, 한 칸(VIDEO.step)마다 다음 서비스 영상. 슬로건은 처음부터 영상 위에, 마지막 칸 뒤 하얀 막 위에서 진한 글자.
//   ② 노트북 등장  슬로건이 양옆으로 벌어지고 가운데 선이 노트북 받침이 되며, 뚜껑(화면)이 −90° → 0° 로 열린다.
//                  그동안 영상은 노트북 뒤 작은 카드로 다시 나타나고, 노트북 속 '서비스 선택' 카드 3장이 떠오른다(custom/main-home-service-select).
//   ③ 확대        화면이 화면 폭 가득 커지고 영상 카드는 위로 빠진다.
//   ④ 자리 잡기    화면이 화면 카드 자리로 줄어 들어가고 서비스 목록이 나타난다(lg 이상 · 가로 태블릿: 오른쪽 자리 · 왼쪽 목록,
//                  세로 태블릿 · 모바일: 위 화면 카드 · 아래 제목과 목록 — 자리 배치는 styles/main-home.css main-stage-services).
//   ⑤ 서비스 3종   서비스마다 고르기 구간(가상 커서가 '서비스 선택' 카드를 눌러 펼침) → 대표 화면 구간
//                  (기술평가는 절반을 넘기면 평가완료 화면 · K-BIGx · 탄소중립은 긴 화면이 스크롤만큼 내려감). 목록을 누르면 그 서비스 화면으로 스크롤한다.
// 스크립트는 CSS 변수와 크기 · 위치만 넣는다(모양은 styles/main-home.css). 동작 줄이기면 실행하지 않고 일반 흐름 · 정지 화면이다.

const {video: VIDEO_SOURCE, slogan, services} = MAIN_HOME_HERO
// 영상 내려놓기 — 무대 아래 끝이 화면 위로 한 화면 넘게 지나가면 영상 자원을 놓고(메모리 절약), 반 화면 안으로 돌아오면 다시 받는다.
// 두 자리 사이를 비워 경계에서 받았다 놓았다를 반복하지 않는다. 다시 받는 곳은 서비스 화면 구간이라 영상은 아직 가려져 있다.
// 모바일(767 이하 — 모바일 영상을 받는 폭)에서만 한다. 태블릿 · PC 는 원래대로 영상을 계속 들고 있다.
const VIDEO_RELEASE = {away: 1, back: 0.5, query: MOBILE_MEDIA_QUERY}

// 모바일 배치(화면 카드 아래 목록 · 구간이 짧음) — 1023 이하(globals.css 의 lg 미만).
const MOBILE_MAX_WIDTH = 1023
// 구간 길이(px) — [PC, 모바일]. step: 영상 한 칸 · split: 하얀 막 + 슬로건 · expand: 첫 칸 동안 카드가 화면 가득 펼쳐지는 길이 ·
// rise: 노트북 등장 · zoom: 확대 · dock: 자리 잡기.
const STAGE_LENGTH = {
    step: [420, 300],
    split: [400, 300],
    expand: [520, 360],
    rise: [1100, 780],
    zoom: [1500, 1000],
    dock: [950, 700],
    // 서비스 한 구간 — 고르기(pick: 커서가 카드를 눌러 펼침) + 대표 화면(service — 스크롤한 만큼 재생).
    pick: [240, 200],
    service: [900, 720],
} as const
// 서비스 구간 — 화면이 자리를 잡은 뒤에는 '서비스 선택' 카드 화면이 그대로 머물고, 더 내려 그 서비스 구간에 pickOn(px) 만큼
// 들어서면(기술평가 · K-BIGx · 탄소중립 모두 같다) 카드 고르기가 시간으로 재생된다(pickMs) → 카드 펼침(driver, 1초 — 고르기 끝난 뒤
// unfoldMs 를 기다림) → 대표 화면은 스크롤한 만큼 진행한다(SERVICE_PLAY — 기술평가는 절반에서 평가완료로, 긴 화면은 내린 만큼 내려감).
// 위로 되돌아가면 고르기가 pickBack 배 빠르게 거꾸로 감긴다. 뒤 서비스에서 되돌아오면 고르기 없이 다 고른 상태로 보인다.
const SERVICE_TIME = {
    pickOn: 24,
    pickMs: 1300,
    pickBack: 0.6,
    unfoldMs: 400,
}
// 대표 화면 구간 안에서 재생되는 범위 — 앞 16% 는 첫 장면, 86% 뒤는 끝 장면에서 멈춘다.
const SERVICE_PLAY = {start: 0.16, end: 0.86}
// 프레임 최대 간격(ms) — 탭이 잠시 멈췄다 돌아와도 한 번에 건너뛰지 않게.
const FRAME_MAX_MS = 64
// 목록을 눌러 가는 자리 — 그 서비스 고르기 구간 35%(고르기 시작선 pickOn 을 넘은 곳).
const SERVICE_ARRIVE_AT = 0.35
// 두 번째 서비스부터 고르기 구간 앞 10% 동안 '서비스 선택' 화면이 다시 나타난다 — 그동안 목록 · 화면은 앞 서비스 그대로.
const SERVICE_PICK_IN = 0.1
// 기술평가 두 번째 화면(평가완료)으로 넘어가는 지점(대표 화면 구간 진행).
const SERVICE_NEXT_AT = 0.5
// 화면 사본(서비스 선택)이 그려진 원래 폭(px) — 화면 폭 ÷ 이 값 = 배율.
const SCREEN_WIDTH = 1440
// 노트북 화면 비율(가로 ÷ 세로).
const SCREEN_RATIO = 1.6215
// 영상 카드 처음 여백 — 좌우 · 아래 · 모서리 [PC, 모바일]. 모서리는 메인 홈 무대 단계(globals.css --radius-main-stage: PC 40 · 모바일 24).
// 바꾸면 스크립트 전 첫 모양(styles/main-home.css 의 clip-main-stage-card --card-*)도 같이 바꾼다 — 다르면 로드 순간 모서리가 튄다.
const CARD_START = {x: [16, 12], bottom: [24, 16], radius: [40, 24]} as const
// 카드 펼침이 스크롤을 따라가는 비율 · 멈춤 판정 — 휠 스크롤 자체를 custom/main-home-smooth-scroll 이 부드럽게 하므로
// 여기서는 스크롤을 그대로 따른다(1 = 바로). 여기서 한 번 더 부드럽게 하면 연출이 스크롤보다 늦게 따라온다.
const UNFOLD = {follow: 1, settle: 0.001}
// 카드 윗선이 헤더 아랫선을 따라가는 동안 다시 그리는 시간(ms) — 헤더는 스크롤 방향이 바뀌면 0.3초 동안 미끄러져
// 숨거나 나타나므로(header.tsx), 스크롤이 멈춘 뒤에도 그 움직임이 끝날 때까지 프레임마다 헤더 위치를 다시 읽는다.
const HEADER_FOLLOW_MS = 450
// 자리 잡은 화면 카드 모서리 [PC, 모바일] — PC 20(--radius-xl) · 모바일 16(메인 홈 카드 안 판 단계 --radius-main-inset).
const DOCK_RADIUS = [20, 16] as const
// 노트북 화면이 처음 놓이는 자리: 가로 화면 폭 44%(최대 860) · 세로 화면은 좌우 여백 안.
// stackBottom: 노트북(턱 · 받침 포함) 아래 끝 — 화면 폭 비율.
const LAPTOP = {
    widthRatio: 0.44,
    maxWidth: 860,
    portraitInset: 64,
    portraitRatio: 0.9,
    portraitCenter: 0.64,
    lift: 0.02,
    stackBottom: 0.076,
    // 세로 화면에서 노트북 아래 끝과 슬로건 윗줄 사이 최소 간격(px).
    sloganGap: 24,
    // 세로 화면에서 본체 판(화면 폭의 BEZEL.base 배) 양 끝과 뒤 영상 카드 가장자리 사이 최소 간격(px) — 판이 카드 · 화면 밖으로 잘리지 않게.
    baseGap: 12,
}
// 세로 화면 판정 — 높이가 폭의 1.05 배보다 크면.
const PORTRAIT_RATIO = 1.05
// 노트북 뒤 영상 카드(뚜껑이 열리는 동안 줄어든 카드) — 위: 머리글 아래 + 남은 높이 7% · 좌우: 9vw(20 ~ 176) ·
// 아래: 노트북 화면 높이 74% 지점 · 모서리 40(무대 단계 PC). 세로 화면은 화면을 거의 채우는 카드(모서리 24 — 무대 단계 모바일).
const BACK_CARD = {top: 0.07, side: 0.09, sideMin: 20, sideMax: 176, bottomAt: 0.74, bottomMin: 24, radius: 40}
const BACK_CARD_PORTRAIT = {top: 12, side: 16, bottom: 24, radius: 24}
// 베젤(검정 테두리 · 아래 경첩 띠) · 받침 크기 — 화면 폭 비율. 맥북 네오 정면처럼 검정 베젤은 두껍게(0.02), 화면 아래는 경첩 띠까지 0.042,
// 본체 판은 뚜껑보다 양옆이 조금 더 넓고(1.17) 두께 0.026.
const BEZEL = {edge: 0.02, chin: 0.042, glow: 0.35, base: 1.17, baseHeight: 0.026, baseMinHeight: 6}
// 뚜껑 원근 — 화면 폭의 2.6 배(최소 1600).
const LID_PERSPECTIVE = {min: 1600, ratio: 2.6}
// 영상 맨 위 판정(px) · 구간 반복 여유(초).
const VIDEO_TOP_EPSILON = 2
const CLIP_END_MARGIN = 0.05
const CLIP_BACK_MARGIN = 0.6
// 스크롤 위치 표시에서 '서비스'를 누르면 서비스 4종이 막 나온 뒤(자리 잡기 끝 + 20px)로 간다.
const SERVICE_NAV_OFFSET = 20
// ② 노트북 등장 구간 안 비율 — 슬로건이 다 벌어진 뒤(baseStart) 선이 받침이 되어 위로 올라가 경첩 자리에 닿음(baseEnd) ·
// 영상이 어두워짐(landEnd) · 뚜껑이 열리기 시작(openStart) · 영상 카드가 노트북 뒤로 줄어드는 범위(cardStart ~ +cardRange).
const RISE = {baseStart: 0.32, baseEnd: 0.64, landEnd: 0.64, openStart: 0.58, cardStart: 0.5, cardRange: 0.45}
// 슬로건 · 하얀 막 — 슬로건은 첫 화면부터 영상 위 흰 글자로 보인다(처음 열릴 때 등장 애니메이션은 CSS). 영상 구간 끝 하얀 막이 깔리는 만큼
// 진한 글자로 바뀌고, 노트북 등장 구간에 막 들어서면(splitAt — PC 약 30px) 한 번에 양쪽으로 벌어지며 사이 선이 길어짐(CSS 가 0.9초 동안
// 감속하며 따라간다 — main-stage-copy 의 --slogan-split) · 45% 부터 0.14 동안 영상이 다시 보임 =
// 흰 글자(videoBack) · 노트북이 올라오는 36% 부터 0.2 동안 사라짐(out) · 받침에 자리를 넘기는 선(lineHand) ·
// 막 아래 영상 최저 투명도(whiteOut) · 받침이 커지는 동안 영상이 빠지는 속도(baseFade).
const SLOGAN = {
    splitAt: 0.03,
    videoBackStart: 0.45,
    videoBackRange: 0.14,
    outStart: 0.36,
    outRange: 0.2,
    lineHand: 0.01,
    whiteOut: 0.92,
    baseFade: 2.5,
}
// ③ 확대 — 진행 곡선 지수 · 베젤이 사라지기 시작(bezelOut) · 빛이 다 사라짐(glowOut) · 영상 카드가 위로 빠짐(cardOut) ·
// 아래 어둠이 사라짐(shadeOut) · 슬로건 묶음이 사라짐(copyOut) ·
// 받침이 사라지는 구간(baseOut ~ baseGone — 화면보다 넓은 받침이 커지다 화면 밖으로 나가기 전에 다 사라진다).
const ZOOM = {
    ease: 2.1,
    bezelOut: 0.8,
    baseOut: 0.5,
    baseGone: 0.7,
    glowOut: 0.5,
    cardOut: 0.5,
    shadeOut: 0.25,
    copyOut: 0.2,
}
// ④ 자리 잡기 — 구간(dock)을 내린 만큼 전체 화면에서 화면 카드 자리로 줄어든다. 진행 기준으로 영상이 멈춤(videoStop) ·
// 영상 카드가 사라짐(sceneOut) · 서비스 목록이 나타나기 시작(listStart ~ +listRange) · 제목 · 목록 항목이 떠오름(revealAt — 자리를 다 잡은 때).
const DOCK = {videoStop: 0.4, sceneOut: 0.4, listStart: 0.85, listRange: 0.15, revealAt: 0.98}
// 노트북 화면 모서리(자리 잡은 화면 모서리로 커진다) · 슬로건이 사라지며 내려가는 거리.
const LAPTOP_RADIUS = 9
// 노트북 본체 판 위 모서리 반경(판 높이 비율).
const BASE_EDGE = {top: 0.25} as const
const COPY_DROP = 40
// 스크롤 안내 가운데 줄(화면 아래에서 px) · 영상이 이만큼 보이면 어두운 바탕으로 본다.
const CUE_LINE_FROM_BOTTOM = 56
const CUE_VIDEO_OPACITY = 0.5
// 작은 화면 높이(100svh)를 재는 보이지 않는 막대.
const SVH_PROBE_CLASS_NAME = 'pointer-events-none invisible absolute top-0 left-0 h-svh w-px'

const HALF = 0.5
// 화면이 붙었는지(서버 렌더 · 첫 하이드레이션은 false, 그 뒤 true) — useSyncExternalStore 용 구독 · 값.
const subscribeNothing = () => () => undefined
const isClient = () => true
const isServer = () => false
const lerp = (from: number, to: number, t: number) => from + (to - from) * t
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const smooth = (t: number) => t * t * (3 - 2 * t)
const pick = (pair: readonly [number, number], isMobile: boolean) => (isMobile ? pair[1] : pair[0])

type Rect = {x: number; y: number; w: number; h: number}
type StageGeometry = {
    isMobile: boolean
    isPortrait: boolean
    vw: number
    vh: number
    barGap: number
    headerHeight: number
    step: number
    split: number
    expand: number
    intro: number
    rise: number
    zoom: number
    dock: number
    steps: number[]
    picks: number[]
    offsets: number[]
    laptop: Rect
    full: Rect
    slot: Rect
    dropY: number
    frameRadius: number
}

// 한 칸 배치(세로 태블릿 · 모바일)의 글 자리(--svc-text) — 제목 위 끝 ~ 목록 아래 끝 높이에서 지금 펼쳐진 설명 높이를 빼고,
// 가장 긴 설명이 펼쳐진 높이를 더한다(펼침 전환 중에도 같은 값). 화면 카드가 이만큼을 남기고 줄어들어 설명 · 버튼이 잘리지 않는다.
const measureServicesText = (box: HTMLElement) => {
    const title = box.querySelector('h2')
    const list = box.querySelector('ul')
    if (!title || !list) return
    const bodies = Array.from(list.querySelectorAll<HTMLElement>('[data-service-body]'))
    const shown = bodies.reduce((sum, body) => sum + body.getBoundingClientRect().height, 0)
    const tallest = Math.max(0, ...bodies.map((body) => body.firstElementChild?.scrollHeight ?? 0))
    const extent = list.getBoundingClientRect().bottom - title.getBoundingClientRect().top
    box.style.setProperty('--svc-text', `${Math.ceil(extent - shown + tallest)}px`)
}

const measureStage = (sticky: HTMLElement, slot: HTMLElement, copy: HTMLElement | null): StageGeometry => {
    const vw = sticky.clientWidth
    const vh = sticky.clientHeight
    // 툴바 띠 — 무대(큰 화면 높이)에서 툴바가 펴진 화면(작은 화면 높이 100svh)을 뺀 값. PC 0.
    // 작은 화면 높이는 CSS 와 같은 값(100svh)을 직접 잰다 — 문서 뿌리 높이(clientHeight)는 아이패드 사파리에서 큰 화면 높이로 나온다.
    const svhProbe = document.createElement('div')
    svhProbe.className = SVH_PROBE_CLASS_NAME
    sticky.append(svhProbe)
    const barGap = Math.max(0, vh - svhProbe.offsetHeight)
    svhProbe.remove()
    // 배치 높이 — 노트북 자리 · 확대 끝 화면은 툴바가 펴진 화면(보이는 높이)에 맞춘다(영상 카드만 무대 끝까지 채운다).
    const layoutHeight = vh - barGap
    const isMobile = window.innerWidth <= MOBILE_MAX_WIDTH
    const isPortrait = vh > vw * PORTRAIT_RATIO
    const headerHeight = document.querySelector('[data-site-header]')?.getBoundingClientRect().height ?? 0
    const step = pick(STAGE_LENGTH.step, isMobile)
    const split = pick(STAGE_LENGTH.split, isMobile)
    const steps = services.items.map(() => pick(STAGE_LENGTH.service, isMobile))
    const picks = services.items.map(() => pick(STAGE_LENGTH.pick, isMobile))
    const offsets = steps.map((_, index) => steps.slice(0, index).reduce((sum, value, n) => sum + value + picks[n], 0))
    // 노트북 화면이 처음 놓이는 자리 — 가로 화면은 머리글 아래 세로 가운데(받침만큼 살짝 위), 세로 화면은 화면 64% 높이.
    // 세로 화면은 본체 판(화면보다 BEZEL.base 배 넓다)까지 뒤 영상 카드 안에 들어오는 폭을 넘지 않는다.
    const portraitBaseFit = (vw - (BACK_CARD_PORTRAIT.side + LAPTOP.baseGap) * 2) / BEZEL.base
    const laptopWidth = isPortrait
        ? Math.min(vw - LAPTOP.portraitInset, vw * LAPTOP.portraitRatio, portraitBaseFit)
        : Math.min(vw * LAPTOP.widthRatio, LAPTOP.maxWidth)
    const laptopHeight = laptopWidth / SCREEN_RATIO
    // 세로 화면은 화면 64% 높이가 가운데 — 단 노트북(턱 · 받침 포함) 아래 끝이 슬로건 윗줄에 닿지 않게 올린다(태블릿 세로).
    const sloganTop = copy ? copy.offsetTop : vh
    const portraitY = Math.min(
        layoutHeight * LAPTOP.portraitCenter - laptopHeight / 2,
        sloganTop - laptopHeight - laptopWidth * LAPTOP.stackBottom - LAPTOP.sloganGap,
    )
    const laptop = {
        x: (vw - laptopWidth) / 2,
        y: isPortrait
            ? Math.max(headerHeight, portraitY)
            : headerHeight + (layoutHeight - headerHeight - laptopHeight) / 2 - laptopWidth * LAPTOP.lift,
        w: laptopWidth,
        h: laptopHeight,
    }
    // 카드가 줄어드는 동안 카드 + 노트북 묶음을 머리글 아래 세로 가운데로 내리는 거리(가로 화면만).
    const dropY = isPortrait
        ? 0
        : Math.max(
              0,
              headerHeight +
                  (layoutHeight - headerHeight) / 2 -
                  (headerHeight +
                      (layoutHeight - headerHeight) * BACK_CARD.top +
                      laptop.y +
                      laptop.h +
                      laptopWidth * LAPTOP.stackBottom) /
                      2,
          )
    // 확대가 끝난 화면 — 화면 폭 가득, 세로 가운데. 그 뒤 화면 카드 자리로 줄어 들어간다.
    const fullHeight = vw / SCREEN_RATIO
    const stickyRect = sticky.getBoundingClientRect()
    const slotRect = slot.getBoundingClientRect()
    return {
        isMobile,
        isPortrait,
        vw,
        vh,
        barGap,
        headerHeight,
        step,
        split,
        expand: pick(STAGE_LENGTH.expand, isMobile),
        intro: step * VIDEO_SOURCE.clips.length + split,
        rise: pick(STAGE_LENGTH.rise, isMobile),
        zoom: pick(STAGE_LENGTH.zoom, isMobile),
        dock: pick(STAGE_LENGTH.dock, isMobile),
        steps,
        picks,
        offsets,
        laptop,
        full: {x: 0, y: Math.max(0, (layoutHeight - fullHeight) / 2), w: vw, h: fullHeight},
        slot: {
            x: slotRect.left - stickyRect.left,
            y: slotRect.top - stickyRect.top,
            w: slotRect.width,
            h: slotRect.height,
        },
        dropY,
        frameRadius: pick(DOCK_RADIUS, isMobile),
    }
}

// 무대 길이 — 서비스 3종 구간 끝까지.
const stageLength = (g: StageGeometry) =>
    g.intro + g.rise + g.zoom + g.dock + (g.offsets.at(-1) ?? 0) + (g.picks.at(-1) ?? 0) + (g.steps.at(-1) ?? 0)

// 서비스 자리(무대 맨 위에서 거리) — 목록을 눌러 이동이 가는 곳(SERVICE_ARRIVE_AT).
const serviceAnchor = (g: StageGeometry, index: number) =>
    g.intro + g.rise + g.zoom + g.dock + (g.offsets[index] ?? 0) + Math.round((g.picks[index] ?? 0) * SERVICE_ARRIVE_AT)

// 노트북 뒤 영상 카드의 여백(위 · 좌우 · 아래 · 모서리).
const backCard = (g: StageGeometry) => {
    if (g.isPortrait) {
        return {
            top: g.headerHeight + BACK_CARD_PORTRAIT.top,
            side: BACK_CARD_PORTRAIT.side,
            bottom: BACK_CARD_PORTRAIT.bottom,
            radius: BACK_CARD_PORTRAIT.radius,
        }
    }
    return {
        top: g.headerHeight + (g.vh - g.headerHeight) * BACK_CARD.top + g.dropY,
        side: Math.min(BACK_CARD.sideMax, Math.max(BACK_CARD.sideMin, g.vw * BACK_CARD.side)),
        bottom: Math.max(BACK_CARD.bottomMin, g.vh - (g.laptop.y + g.laptop.h * BACK_CARD.bottomAt + g.dropY)),
        radius: BACK_CARD.radius,
    }
}

// 노트북 베젤(맥북 네오 정면) — 두꺼운 검정 베젤 · 화면 아래 짙은 회색 경첩 띠(아래 턱 자리) · 실버 알루미늄 테 2겹(안쪽 밝게 · 바깥 진하게) ·
// 열리는 동안 새는 빛을 그림자로 그린다. 위가 먼저 그려지므로 검정 → 경첩 띠 → 테 순서.
const bezelShadow = (width: number, visible: number, glow: number) => {
    if (visible <= 0) return ''
    const edge = width * BEZEL.edge
    const chinOffset = (width * BEZEL.chin - edge).toFixed(1)
    const ring = (spread: number, color: string, offsetY: string) =>
        `0 ${offsetY}px 0 ${spread.toFixed(1)}px color-mix(in srgb, ${color} ${(visible * 100).toFixed(0)}%, transparent)`
    const rims = [
        [edge + 1.5, 'var(--color-main-lapbase-lower)'],
        [edge + 3, 'var(--color-main-lapbase-groove)'],
    ] as const
    return [
        ring(edge, 'var(--color-main-lapbase-shade)', '0'),
        ring(edge, 'var(--raw-gray-800)', chinOffset),
        ...rims.flatMap(([spread, color]) => [ring(spread, color, '0'), ring(spread, color, chinOffset)]),
        `0 0 ${(width * 0.2).toFixed(0)}px ${(width * 0.02).toFixed(0)}px color-mix(in srgb, var(--raw-blue-300) ${(glow * 100).toFixed(1)}%, transparent)`,
    ].join(',')
}

const MainHomeHero = ({userType}: {userType: UserType}) => {
    const isMotion = useMotionPreferred()
    // 서비스 화면 그림은 테마를 안 뒤에만 그린다 — 서버는 테마를 모르므로 라이트로 먼저 그리면 다크 사용자가
    // 라이트 · 다크 두 벌을 받는다. 화면이 붙기 전에는 undefined(그림 없음)라 서버 · 첫 렌더 결과도 같다(hydration mismatch 없음).
    const isHydrated = useSyncExternalStore(subscribeNothing, isClient, isServer)
    const {resolvedTheme} = useTheme()
    const screenTheme: ScreenTheme | undefined =
        isHydrated && resolvedTheme ? (resolvedTheme === 'dark' ? 'dark' : 'light') : undefined
    const rootRef = useRef<HTMLElement>(null)
    const stickyRef = useRef<HTMLDivElement>(null)
    const sceneRef = useRef<HTMLDivElement>(null)
    const videoRef = useRef<HTMLVideoElement>(null)
    // 영상을 못 불러오면 숨긴다(뒤의 대체 그림이 보인다).
    const handleVideoError = () => {
        videoRef.current?.setAttribute('data-failed', '')
    }
    const copyRef = useRef<HTMLDivElement>(null)
    const lineRef = useRef<HTMLSpanElement>(null)
    const lapbaseRef = useRef<HTMLSpanElement>(null)
    const servicesRef = useRef<HTMLDivElement>(null)
    const slotRef = useRef<HTMLDivElement>(null)
    const frameRef = useRef<HTMLDivElement>(null)
    const listRef = useRef<HTMLUListElement>(null)
    const selectRef = useRef<HTMLDivElement>(null)
    const selectDriverRef = useRef<ReturnType<typeof createServiceSelectDriver> | null>(null)
    const geometryRef = useRef<StageGeometry | null>(null)
    // 지금 서비스 · 영상 칸 · 맨 위 자동 재생 여부 · 구간 반복 프레임.
    const activeRef = useRef(-1)
    const videoStateRef = useRef({isTop: true, clip: -1, loopId: 0})
    // 영상 내려놓음 — 켜지면 source 를 빼고 load() 해 재생기를 놓는다(아이모바일 사파리는 탭 메모리가 작아 연출이 많은 이 화면에서 탭이 다시 열린다).
    const [isVideoReleased, setIsVideoReleased] = useState(false)
    const isVideoReleasedRef = useRef(false)
    // 모바일에서 무대를 지난 끝 모습을 이미 그렸는지(render 가 쉬는 조건).
    const isPastDrawnRef = useRef(false)
    const setActiveService = useCallback((index: number) => {
        if (index === activeRef.current) return
        activeRef.current = index
        listRef.current?.querySelectorAll<HTMLElement>('[data-service]').forEach((item) => {
            const isActive = Number(item.dataset.service) === index
            item.toggleAttribute('data-active', isActive)
            item.querySelector('button')?.setAttribute('aria-expanded', String(isActive))
            // 접힌 서비스의 설명 · CTA 는 Tab 이 들어가지 않게(이름 → 다음 이름). 펼친 서비스만 안으로 들어갈 수 있다.
            item.querySelector('[data-service-body]')?.toggleAttribute('inert', !isActive)
        })
        frameRef.current
            ?.querySelectorAll<HTMLElement>('[data-panel]')
            .forEach((panel) => panel.toggleAttribute('data-active', Number(panel.dataset.panel) === index))
    }, [])

    // 대표 화면 진행(0 ~ 1) — 긴 화면은 그만큼 아래로 내려가고(--shot), 두 번째 화면이 있으면 절반을 넘길 때 넘어간다(data-next).
    const showServiceScreen = useCallback((index: number, play: number) => {
        const panel = frameRef.current?.querySelector<HTMLElement>(`[data-panel="${index}"]`)
        if (!panel) return
        panel.toggleAttribute('data-next', play > SERVICE_NEXT_AT)
        if (panel.hasAttribute('data-scroll')) panel.style.setProperty('--shot', easeInOut(play).toFixed(4))
    }, [])

    const measure = useCallback(() => {
        const root = rootRef.current
        const sticky = stickyRef.current
        const slot = slotRef.current
        if (!root || !sticky || !slot) return null
        if (servicesRef.current) measureServicesText(servicesRef.current)
        const g = measureStage(sticky, slot, copyRef.current)
        geometryRef.current = g
        root.style.setProperty('--main-stage-len', `${stageLength(g)}px`)
        selectDriverRef.current?.measure()
        // 왼쪽 스크롤 위치 표시(main-home-scroll-nav)가 '서비스'로 이동할 자리 — 무대 맨 위에서 서비스 4종이 나오는 거리.
        root.dataset.servicesY = String(g.intro + g.rise + g.zoom + g.dock + SERVICE_NAV_OFFSET)
        // 영상이 화면을 덮는 거리(하얀 막이 절반 깔리기 전까지) — 그동안 왼쪽 스크롤 위치 표시가 흰색으로 바뀐다.
        root.dataset.darkUntil = String(g.intro - g.split * HALF)
        root.toggleAttribute('data-ready', true)
        return g
    }, [])

    // 영상 — 맨 위면 합친 영상 전체를 자동 반복, 내리기 시작하면 칸마다 그 서비스 구간만 반복(다음 칸은 겹침 전환부터).
    // 화면이 자리 잡기 시작하면(d ≥ 0.4) 멈춘다.
    const scrubVideo = useCallback((scrolled: number, dock: number, g: StageGeometry) => {
        const video = videoRef.current
        const state = videoStateRef.current
        if (!video || !Number.isFinite(video.duration)) return
        const play = () => void video.play().catch(() => undefined)
        if (dock >= DOCK.videoStop) {
            if (!video.paused) video.pause()
            return
        }
        if (scrolled <= VIDEO_TOP_EPSILON) {
            if (!state.isTop) {
                state.isTop = true
                state.clip = -1
                window.cancelAnimationFrame(state.loopId)
                state.loopId = 0
            }
            if (video.paused) play()
            return
        }
        state.isTop = false
        const clips = VIDEO_SOURCE.clips
        const index = Math.min(clips.length - 1, Math.floor(scrolled / g.step))
        if (index !== state.clip) {
            const isForward = state.clip >= 0 && index === state.clip + 1
            state.clip = index
            video.currentTime = isForward ? clips[index - 1][1] : clips[index][0]
        }
        if (video.paused) play()
        if (state.loopId) return
        const loop = () => {
            state.loopId = 0
            if (state.isTop || state.clip < 0) return
            const [start, end] = clips[state.clip]
            if (video.currentTime >= end - CLIP_END_MARGIN || video.currentTime < start - CLIP_BACK_MARGIN) {
                video.currentTime = start
            }
            if (!video.paused) state.loopId = window.requestAnimationFrame(loop)
        }
        state.loopId = window.requestAnimationFrame(loop)
    }, [])

    // 카드 펼침의 지금 값(NaN = 아직 그리기 전 → 첫 프레임은 바로 목표값) · 따라가는 프레임 · 최신 render.
    const unfoldRef = useRef({value: Number.NaN, frame: 0, scrolled: -1, headerBottom: -1, followUntil: 0})
    const renderRef = useRef<() => void>(() => undefined)
    // 자리 잡기 진행 — 지금 값(NaN = 아직 그리기 전) · 출발 값 · 목표(0 전체 화면 · 1 화면 카드 자리) · 출발 시각 · 다음 프레임.
    // 서비스 재생 — 지금 서비스 · 고르기 진행(0 ~ 1) · 고르기 끝난 뒤 지난 시간 · 대표 화면 진행 · 지난 프레임 시각 ·
    // 목록을 눌러 처음부터 다시 볼 서비스(-1 = 없음) · 다음 프레임.
    const serviceRef = useRef({
        index: -1,
        pick: 0,
        hold: 0,
        play: 0,
        time: 0,
        replay: -1,
        from: -1,
        isCardOn: false,
        frame: 0,
    })

    const render = useCallback(() => {
        const root = rootRef.current
        const sticky = stickyRef.current
        const scene = sceneRef.current
        const copy = copyRef.current
        const frame = frameRef.current
        const servicesBox = servicesRef.current
        const g = geometryRef.current ?? measure()
        if (!root || !sticky || !scene || !copy || !frame || !servicesBox || !g) return
        const rootRect = root.getBoundingClientRect()
        // 모바일만 — 무대를 한 화면 넘게 지나 끝 모습을 한 번 그린 뒤에는 쉰다(같은 값을 매 프레임 다시 쓰지 않게). 돌아오면 다시 그린다.
        const isPast = rootRect.bottom < -window.innerHeight && window.matchMedia(VIDEO_RELEASE.query).matches
        if (isPast && isPastDrawnRef.current) return
        isPastDrawnRef.current = isPast
        const scrolled = Math.max(0, -rootRect.top)
        const afterIntro = Math.max(0, scrolled - g.intro)
        // ② 노트북 등장 진행(r) — 받침(gg) · 뚜껑(open) · 영상 다시 보임(vr) · 카드 축소(sc).
        const r = clampUnit(afterIntro / g.rise)
        const lap = 1 - Math.pow(1 - clampUnit(r / RISE.landEnd), 3)
        const open = easeInOut(clampUnit((r - RISE.openStart) / (1 - RISE.openStart)))
        const gg = smooth(clampUnit((r - RISE.baseStart) / (RISE.baseEnd - RISE.baseStart)))
        const sc = smooth(clampUnit((r - RISE.cardStart) / RISE.cardRange))
        // ① 슬로건은 처음부터 보임(sin 1) · 영상 구간 끝 하얀 막(wv)이 깔리는 만큼 진한 글자 → 벌어짐(to) · 사라짐(so) ·
        //    노트북 뒤로 영상이 다시 보이면(vr) 다시 흰 글자(tw).
        const wv = smooth(clampUnit((scrolled - (g.intro - g.split)) / g.split))
        const to = r > SLOGAN.splitAt ? 1 : 0
        const vr = smooth(clampUnit((r - SLOGAN.videoBackStart) / SLOGAN.videoBackRange))
        const so = 1 - clampUnit((r - SLOGAN.outStart) / SLOGAN.outRange)
        copy.style.setProperty('--to', String(to))
        copy.style.setProperty('--so', so.toFixed(4))
        copy.style.setProperty('--tw', Math.max(1 - wv, vr).toFixed(4))
        videoRef.current?.style.setProperty('--vdim', lap.toFixed(3))
        // ③ 확대(z) · ④ 자리 잡기(d).
        const y = Math.max(0, afterIntro - g.rise)
        const z = clampUnit(y / g.zoom)
        const ze = Math.pow(z, ZOOM.ease)
        // 자리 잡기 — 구간을 내린 만큼 진행하고(d), 화면 크기 · 자리는 천천히 출발해 천천히 멈춘다(de).
        const d = clampUnit((y - g.zoom) / g.dock)
        const de = easeInOut(d)
        const frameRect = {
            x: lerp(lerp(g.laptop.x, g.full.x, ze), g.slot.x, de),
            y: lerp(lerp(g.laptop.y, g.full.y, ze), g.slot.y, de),
            w: lerp(lerp(g.laptop.w, g.full.w, ze), g.slot.w, de),
            h: lerp(lerp(g.laptop.h, g.full.h, ze), g.slot.h, de),
        }
        frame.style.width = `${frameRect.w}px`
        frame.style.height = `${frameRect.h}px`
        const perspective = Math.max(LID_PERSPECTIVE.min, frameRect.w * LID_PERSPECTIVE.ratio)
        const hinge = frameRect.h + frameRect.w * BEZEL.chin
        const drop = g.dropY * sc * (1 - z)
        frame.style.transformOrigin = `50% ${hinge.toFixed(1)}px`
        frame.style.transform = `translate3d(${frameRect.x}px, ${frameRect.y + drop}px, 0)${
            open < 1 ? ` perspective(${perspective}px) rotateX(${((1 - open) * -90).toFixed(2)}deg)` : ''
        }`
        frame.style.opacity = open > 0 ? '' : '0'
        // 베젤 — 확대가 거의 끝나면(z 0.8 ~ 1) 사라지고, 자리 잡기에 들어가면 기본 그림자(main-stage-frame)로 돌아간다.
        frame.style.boxShadow =
            de <= 0
                ? bezelShadow(
                      frameRect.w,
                      1 - clampUnit((z - ZOOM.bezelOut) / (1 - ZOOM.bezelOut)),
                      open * (1 - clampUnit(z / ZOOM.glowOut)) * BEZEL.glow,
                  )
                : ''
        frame.style.setProperty('--fr', `${lerp(LAPTOP_RADIUS, g.frameRadius, ze).toFixed(2)}px`)
        // 아래 두 모서리 — 실제 노트북처럼 경첩 쪽은 직각(0)에서 시작해, 확대되는 만큼 화면 모서리로 둥글어진다.
        frame.style.setProperty('--fr-b', `${lerp(0, g.frameRadius, ze).toFixed(2)}px`)
        frame.style.setProperty('--dock', de.toFixed(4))
        // 노트북 받침 — 슬로건 선 자리 · 크기에서 경첩 자리로 커진다(배율은 곱셈 보간). 모바일은 선이 없어 받침 자리 가운데 점에서.
        const line = lineRef.current
        const lapbase = lapbaseRef.current
        copy.style.setProperty('--line-vis', gg > SLOGAN.lineHand ? 'hidden' : 'visible')
        if (lapbase) {
            if (gg > SLOGAN.lineHand && z < 1 && de <= 0) {
                const baseWidth = frameRect.w * BEZEL.base
                const baseHeight = Math.max(BEZEL.baseMinHeight, frameRect.w * BEZEL.baseHeight)
                const targetX = frameRect.x + frameRect.w / 2
                const targetY = frameRect.y + hinge - 2 + baseHeight / 2 + drop
                const stickyRect = sticky.getBoundingClientRect()
                const lineRect = line?.getBoundingClientRect()
                const hasLine = Boolean(lineRect && lineRect.width > 0)
                const startWidth = hasLine && lineRect ? lineRect.width : 0
                const startX = hasLine && lineRect ? lineRect.left - stickyRect.left + startWidth / 2 : targetX
                const startY = hasLine && lineRect ? lineRect.top - stickyRect.top + lineRect.height / 2 : targetY
                const width = hasLine ? baseWidth * Math.pow(startWidth / baseWidth, 1 - gg) : baseWidth * gg
                const height = lerp(2, baseHeight, gg)
                const centerX = lerp(startX, targetX, gg)
                const centerY = lerp(startY, targetY, gg)
                // 늘리지(scale) 않고 실제 크기로 그린다 — 가로로만 크게 늘리면 둥근 끝도 같이 늘어나 뾰족해진다.
                lapbase.style.width = `${width.toFixed(1)}px`
                lapbase.style.height = `${height.toFixed(1)}px`
                // 양 끝 — 아래는 판 높이의 절반으로 둥글게(실물처럼 뭉툭한 끝), 위는 작게.
                lapbase.style.borderRadius = `${(height * BASE_EDGE.top).toFixed(1)}px ${(height * BASE_EDGE.top).toFixed(1)}px ${(height / 2).toFixed(1)}px ${(height / 2).toFixed(1)}px`
                lapbase.style.transform = `translate3d(${(centerX - width / 2).toFixed(1)}px, ${(centerY - height / 2).toFixed(1)}px, 0)`
                lapbase.style.opacity = (1 - clampUnit((z - ZOOM.baseOut) / (ZOOM.baseGone - ZOOM.baseOut))).toFixed(3)
            } else {
                lapbase.style.opacity = '0'
            }
        }
        // 영상 카드 — 첫 칸 동안 화면 가득(io) → 뚜껑이 열리며 작은 카드(sc) → 확대가 시작되면 위로 빠짐(cu).
        // 펼침은 스크롤 위치를 바로 쓰지 않고 목표로 조금씩 다가간다 — 남았으면 다음 프레임에 다시 그린다.
        const unfold = unfoldRef.current
        const unfoldTarget = smooth(clampUnit(scrolled / g.expand))
        const unfoldGap = unfoldTarget - unfold.value
        const isUnfolding = Math.abs(unfoldGap) > UNFOLD.settle
        unfold.value =
            Number.isNaN(unfold.value) || !isUnfolding ? unfoldTarget : unfold.value + unfoldGap * UNFOLD.follow
        // 카드 윗선 — 헤더가 스크롤에 숨는 화면(PC)은 늘 헤더 아랫선(지금 보이는 위치)에 붙는다: 헤더가 위로 숨으면 같은 속도로
        // 함께 올라가 화면 가득 열리고, 다시 나타나면 함께 내려온다(둘 사이가 벌어지거나 헤더 밑으로 파고들지 않는다).
        // 헤더가 숨지 않는 화면(태블릿 · 모바일)은 펼침만큼 헤더 뒤로 올라간다. 노트북 뒤 작은 카드로 줄어드는 동안(sc)은 헤더와 무관하다.
        const header = document.querySelector('[data-site-header]')
        // 카드가 헤더 아래에 붙어 있거나 아직 노트북 뒤로 다 줄어들지 않은 동안(sc < 1) — 헤더 아래 선을 끈다(theme/header headerSurfaceClassName).
        header?.toggleAttribute('data-hero-attached', sc < 1)
        const headerBottom = Math.min(
            g.headerHeight,
            Math.max(0, header?.getBoundingClientRect().bottom ?? g.headerHeight),
        )
        const now = performance.now()
        if (scrolled !== unfold.scrolled || headerBottom !== unfold.headerBottom) {
            unfold.followUntil = now + HEADER_FOLLOW_MS
        }
        unfold.scrolled = scrolled
        unfold.headerBottom = headerBottom
        if ((isUnfolding || now < unfold.followUntil) && !unfold.frame) {
            unfold.frame = window.requestAnimationFrame(() => {
                unfold.frame = 0
                renderRef.current()
            })
        }
        const io = unfold.value
        const isHeaderHiding = window.matchMedia(HEADER_HIDE_QUERY).matches
        const cardTop = (isHeaderHiding ? headerBottom : lerp(g.headerHeight, 0, io)) * (1 - sc)
        const cu = smooth(clampUnit(z / ZOOM.cardOut))
        const card = backCard(g)
        scene.style.setProperty('--it', `${cardTop + sc * card.top}px`)
        scene.style.setProperty('--ix', `${lerp(pick(CARD_START.x, g.isMobile), 0, io) + sc * card.side}px`)
        // 첫 화면 카드 아래 여백은 툴바 띠 위에서 잰다(툴바가 펴진 첫 화면에서 카드 아래 끝이 툴바에 가리지 않게) — 펼쳐지면 화면 끝까지.
        const cardBottom = lerp(pick(CARD_START.bottom, g.isMobile) + g.barGap, 0, io) + sc * card.bottom
        scene.style.setProperty('--ib', `${cardBottom}px`)
        scene.style.setProperty('--ir', `${lerp(pick(CARD_START.radius, g.isMobile), 0, io) + sc * card.radius}px`)
        // 확대가 시작되면 영상 카드가 위로 빠지며 같은 만큼 사라진다 — 카드 아래 경계선이 노트북 · 빈 바탕 위로 또렷이 드러나지 않게.
        // 세로 화면(모바일)은 위로 올리지 않고 그 자리에서 사라진다 — 화면이 길어 올라가는 동안 아래 빈 면이 화면 절반까지 커진다.
        const sceneShift = g.isPortrait ? 0 : cu * g.vh
        scene.style.transform = sceneShift > 0 ? `translate3d(0, ${(-sceneShift).toFixed(1)}px, 0)` : ''
        scene.style.setProperty('--shade', String(1 - clampUnit(z / ZOOM.shadeOut)))
        const sceneOpacity = Math.min(
            1 - clampUnit(d / DOCK.sceneOut),
            1 - cu,
            Math.max(Math.min(1 - wv * SLOGAN.whiteOut, 1 - gg * SLOGAN.baseFade), vr, sc),
        )
        scene.style.opacity = String(sceneOpacity)
        // 화면 아래 스크롤 안내 자리에 영상이 깔려 있는지 — 스크롤 안내(main-home-scroll-cue)가 이 표시로 흰 글자로 바뀐다.
        // 노트북 뒤로 영상이 다시 보이는 동안에도 같은 프레임에 알려 검은 글자가 영상에 묻히지 않게 한다.
        const cueY = g.vh - g.barGap - CUE_LINE_FROM_BOTTOM
        const cardTopY = cardTop + sc * card.top - sceneShift
        const cardBottomY = g.vh - cardBottom - sceneShift
        root.toggleAttribute(
            'data-video-under-cue',
            sceneOpacity >= CUE_VIDEO_OPACITY && cueY > cardTopY && cueY < cardBottomY,
        )
        // 슬로건 묶음 — 확대가 시작되면 아래로 내려가며 사라진다.
        const copyVisible = 1 - clampUnit(z / ZOOM.copyOut)
        copy.style.opacity = String(copyVisible)
        copy.style.transform = `translate3d(0, ${(1 - copyVisible) * COPY_DROP}px, 0)`
        copy.style.visibility = copyVisible <= 0 ? 'hidden' : 'visible'
        // 노트북 속 '서비스 선택' — 뚜껑이 열리면 카드가 떠오르고(open), 서비스마다 고르기 구간에서 커서가 카드를 고른다.
        const serviceScroll = y - g.zoom - g.dock
        const active = g.offsets.reduce((found, offset, index) => (serviceScroll >= offset ? index : found), 0)
        const service = serviceRef.current
        const pickWant = serviceScroll - (g.offsets[active] ?? 0) >= SERVICE_TIME.pickOn
        if (active !== service.index) {
            // 뒤 서비스에서 되돌아오면 끝 상태 그대로, 앞에서 들어오거나 목록을 눌러 왔으면 처음부터.
            const isBack = service.index > active && service.replay !== active
            // 목록을 눌러 여러 서비스를 건너갈 때 — 지나온 서비스에서 이미 뜬 카드 화면을 도착할 서비스까지 그대로 둔다(깜빡이지 않게).
            const isPassing = service.replay >= 0 && service.index >= 0 && service.index !== service.replay
            service.isCardOn = !isBack && isPassing && service.pick < 1
            service.pick = isBack && pickWant ? 1 : 0
            service.hold = isBack ? SERVICE_TIME.unfoldMs : 0
            // 목록을 눌러 뒤 서비스에서 첫 서비스로 오면, 다른 서비스처럼 카드 화면이 떠나온 화면 위로 다시 나타난다.
            service.from = !isBack && active === 0 && service.index > 0 ? service.index : -1
            service.index = active
            service.time = 0
        }
        if (service.replay === active) service.replay = -1
        const clock = performance.now()
        const elapsed = service.time ? Math.min(FRAME_MAX_MS, clock - service.time) : 0
        service.time = clock
        service.pick = pickWant
            ? Math.min(1, service.pick + elapsed / SERVICE_TIME.pickMs)
            : Math.max(0, service.pick - elapsed / (SERVICE_TIME.pickMs * SERVICE_TIME.pickBack))
        if (service.pick < 1) service.hold = 0
        else if (service.hold < SERVICE_TIME.unfoldMs)
            service.hold = Math.min(SERVICE_TIME.unfoldMs, service.hold + elapsed)
        // 대표 화면 — 카드가 다 펼쳐진 뒤부터 대표 화면 구간을 내린 만큼(SERVICE_PLAY 범위) 진행한다.
        const playScroll = serviceScroll - (g.offsets[active] ?? 0) - (g.picks[active] ?? 0)
        const isUnfolded = service.pick >= 1 && service.hold >= SERVICE_TIME.unfoldMs
        service.play =
            isUnfolded && playScroll > 0
                ? clampUnit(
                      (playScroll / (g.steps[active] ?? 1) - SERVICE_PLAY.start) /
                          (SERVICE_PLAY.end - SERVICE_PLAY.start),
                  )
                : 0
        const isServicePlaying =
            service.pick !== (pickWant ? 1 : 0) || (service.pick >= 1 && service.hold < SERVICE_TIME.unfoldMs)
        if (!isServicePlaying) service.time = 0
        else if (!service.frame) {
            service.frame = window.requestAnimationFrame(() => {
                service.frame = 0
                renderRef.current()
            })
        }
        // 다 고른 뒤에는 첫 서비스의 보통 상태로 — 되돌아 올라가 고르기를 되감을 때 떠나온 화면이 드러나지 않게.
        if (service.pick >= 1) {
            service.from = -1
            service.isCardOn = false
        }
        // 카드 화면 아래에 남겨 둘 화면 — 두 번째 서비스부터는 앞 서비스, 목록으로 첫 서비스에 왔으면 떠나온 서비스.
        const under = active > 0 ? active - 1 : service.from
        selectDriverRef.current?.render(
            active,
            service.pick,
            frameRect.w / SCREEN_WIDTH,
            open,
            under >= 0 && !service.isCardOn,
        )
        // ⑤ 서비스 목록 — 화면이 화면 카드 자리로 거의 다 간 뒤에 나타난다.
        const isDocked = d > DOCK.listStart
        servicesBox.style.opacity = String(clampUnit((d - DOCK.listStart) / DOCK.listRange))
        servicesBox.style.visibility = isDocked ? 'visible' : 'hidden'
        root.toggleAttribute('data-docked', isDocked)
        // 서비스 제목 · 목록 등장(reveal-*) — PC · 태블릿 · 모바일 모두. 화면 카드가 자리를 다 잡으면(DOCK.revealAt) 차례로 떠오르고,
        // 되돌아가면 바로 숨는다.
        const servicesLeft = servicesBox.firstElementChild
        if (servicesLeft instanceof HTMLElement) servicesLeft.dataset.revealed = String(de >= DOCK.revealAt)
        // 카드 화면이 다시 나타나는 동안(고르기 앞 10%)은 앞(떠나온) 서비스 목록 · 화면을 끝 상태 그대로 → 카드 화면이 덮은 뒤 바꾼다.
        const shown = under >= 0 && service.pick < SERVICE_PICK_IN ? under : active
        setActiveService(shown)
        showServiceScreen(shown, shown !== active || service.pick < SERVICE_PICK_IN ? 1 : service.play)
        scrubVideo(scrolled, d, g)
    }, [measure, scrubVideo, setActiveService, showServiceScreen])

    useScrollFrame(render, isMotion)
    // 무대를 한참 지나면 영상을 내려놓고, 돌아오면 다시 받는다(VIDEO_RELEASE).
    useScrollFrame(() => {
        const root = rootRef.current
        if (!root) return
        const bottom = root.getBoundingClientRect().bottom
        const isPhone = window.matchMedia(VIDEO_RELEASE.query).matches
        const isAway = isPhone && bottom < -window.innerHeight * VIDEO_RELEASE.away
        const isBack = !isPhone || bottom > -window.innerHeight * VIDEO_RELEASE.back
        if (isAway === isVideoReleasedRef.current || (!isAway && !isBack)) return
        isVideoReleasedRef.current = isAway
        setIsVideoReleased(isAway)
    }, isMotion)
    // 한 번 스크롤하면 첫 화면 → 서비스 화면 시작까지 자동 진행(custom/main-home-hero-auto).
    useHeroAutoScroll(rootRef, geometryRef, isMotion)

    useEffect(() => {
        renderRef.current = render
        const unfold = unfoldRef.current
        const service = serviceRef.current
        return () => {
            window.cancelAnimationFrame(unfold.frame)
            unfold.frame = 0
            window.cancelAnimationFrame(service.frame)
            service.frame = 0
        }
    }, [render])

    // 크기가 바뀌면 다시 잰다(화면 · 서비스 화면 자리).
    useEffect(() => {
        const root = rootRef.current
        const sticky = stickyRef.current
        const slot = slotRef.current
        if (!isMotion || !root || !sticky || !slot) {
            root?.removeAttribute('data-services-y')
            root?.removeAttribute('data-dark-until')
            root?.removeAttribute('data-video-under-cue')
            // 동작 줄이기로 바뀌면 스크립트가 넣은 값을 지워 일반 흐름 · 정지 화면으로 돌아간다.
            root?.removeAttribute('data-ready')
            root?.removeAttribute('data-docked')
            servicesRef.current?.firstElementChild?.removeAttribute('data-revealed')
            document.querySelector('[data-site-header]')?.removeAttribute('data-hero-attached')
            root?.style.removeProperty('--main-stage-len')
            ;[sceneRef, copyRef, frameRef, servicesRef, lapbaseRef, selectRef].forEach((ref) =>
                ref.current?.removeAttribute('style'),
            )
            return undefined
        }
        const selectRoot = selectRef.current
        const driver = selectRoot ? createServiceSelectDriver(selectRoot) : null
        selectDriverRef.current = driver
        const observer = new ResizeObserver(() => {
            measure()
            isPastDrawnRef.current = false
            render()
        })
        observer.observe(sticky)
        observer.observe(slot)
        // 글꼴이 늦게 붙어 제목 · 목록 높이가 바뀌면 글 자리를 다시 잰다(글 칸은 최소 높이가 고정이라 펼침 전환에는 반응하지 않는다).
        const servicesLeft = servicesRef.current?.firstElementChild
        if (servicesLeft) observer.observe(servicesLeft)
        return () => {
            observer.disconnect()
            driver?.destroy()
            selectDriverRef.current = null
            // 화면을 떠나면 헤더 아래 선을 다시 켠다.
            document.querySelector('[data-site-header]')?.removeAttribute('data-hero-attached')
        }
    }, [isMotion, measure, render])

    // source 를 빼거나 다시 넣은 뒤 load() — 빼면 재생기를 놓고, 넣으면 다시 받는다. 받고 나면 지금 스크롤 위치대로 맞춘다.
    const appliedReleaseRef = useRef(false)
    useEffect(() => {
        const video = videoRef.current
        if (!video || appliedReleaseRef.current === isVideoReleased) return undefined
        appliedReleaseRef.current = isVideoReleased
        const state = videoStateRef.current
        window.cancelAnimationFrame(state.loopId)
        state.loopId = 0
        state.clip = -1
        state.isTop = false
        video.pause()
        video.load()
        if (isVideoReleased) return undefined
        const sync = () => renderRef.current()
        video.addEventListener('loadedmetadata', sync, {once: true})
        return () => video.removeEventListener('loadedmetadata', sync)
    }, [isVideoReleased])

    // 동작 줄이기면 영상을 멈춘다(첫 장면만).
    useEffect(() => {
        if (!isMotion) videoRef.current?.pause()
    }, [isMotion])

    // 영상은 처음 재생이 시작된 뒤에만 보인다(data-started — 그 전에는 대체 그림, mainHeroVideoClassName).
    // 사파리가 자동 재생을 막으면(저전력 모드 등) 스크롤 중의 play() 는 계속 거절되고, 사용자 동작(누르기 · 키 입력)
    // 안에서 부른 play() 만 허용된다 — 아직 시작 전이면 첫 동작 때 한 번 더 재생한다. 시작되면 듣기를 멈춘다.
    useEffect(() => {
        const video = videoRef.current
        if (!video || !isMotion) return undefined
        const unlock = () => void video.play().catch(() => undefined)
        const stopListening = () => {
            video.removeEventListener('playing', markStarted)
            window.removeEventListener('pointerdown', unlock)
            window.removeEventListener('keydown', unlock)
        }
        const markStarted = () => {
            video.setAttribute('data-started', '')
            stopListening()
        }
        // 화면이 붙기 전에 자동 재생이 먼저 시작됐으면 playing 이벤트를 놓쳤으므로 바로 표시한다.
        if (!video.paused) {
            markStarted()
            return undefined
        }
        video.addEventListener('playing', markStarted)
        window.addEventListener('pointerdown', unlock)
        window.addEventListener('keydown', unlock)
        return stopListening
    }, [isMotion])

    // 목록을 누르면 그 서비스 대표 화면이 움직이기 시작한 곳으로 스크롤한다(고정 무대 안이라 요소 위치로는 알 수 없다).
    const scrollToService = (index: number) => {
        const root = rootRef.current
        const g = geometryRef.current
        if (!root || !g || !isMotion) return
        const top = root.getBoundingClientRect().top + window.scrollY
        // 도착한 서비스는 앞뒤 방향과 상관없이 카드 고르기부터 다시 재생한다(지금 서비스를 다시 눌러도).
        const service = serviceRef.current
        service.replay = index
        if (service.index === index) {
            if (index === 0) service.from = 0
            service.pick = 0
            service.hold = 0
        }
        window.scrollTo({top: top + serviceAnchor(g, index), behavior: 'smooth'})
        // 이미 그 자리면 스크롤이 일어나지 않으므로 직접 다시 그린다.
        renderRef.current()
    }

    return (
        <section
            ref={rootRef}
            id="hero"
            // 머리글 면이 메인 홈 바탕색을 쓰는 표시(theme/header.variants headerSurfaceClassName).
            data-main-home-hero=""
            aria-label={MAIN_HOME_HERO.label}
            data-motion={isMotion || undefined}
            className={mainHeroClassName}
        >
            <div ref={stickyRef} className={mainHeroStickyClassName}>
                <div ref={sceneRef} aria-hidden="true" className={mainHeroSceneClassName}>
                    {/* 대체 그림 — 영상 첫 장면. 영상이 늦거나 못 불러와도(아래 onError) 이 그림이 보인다. */}
                    <Image
                        src={heroPoster}
                        alt=""
                        fill
                        // 첫 화면의 가장 큰 그림(LCP)이라 바로 받는다(loading eager).
                        loading="eager"
                        sizes="100vw"
                        className={mainHeroPosterClassName}
                    />
                    <video
                        ref={videoRef}
                        className={mainHeroVideoClassName}
                        autoPlay={isMotion}
                        muted
                        loop
                        playsInline
                        // 동작 줄이기면 재생하지 않으므로 영상을 미리 받지 않는다(첫 장면 그림만).
                        preload={isMotion ? 'auto' : 'none'}
                        poster={heroPoster.src}
                        tabIndex={-1}
                    >
                        {!isVideoReleased && (
                            <>
                                <source src={VIDEO_SOURCE.mobileSrc} type="video/mp4" media={MOBILE_MEDIA_QUERY} />
                                {/* 마지막 source 의 error = 고를 수 있는 영상을 모두 못 불러옴 → 영상을 숨겨 대체 그림을 보인다. */}
                                <source src={VIDEO_SOURCE.src} type="video/mp4" onError={handleVideoError} />
                            </>
                        )}
                    </video>
                    <span className={mainHeroShadeClassName} />
                </div>

                <div ref={copyRef} className={mainHeroCopyClassName}>
                    <h1 className={mainHeroSloganClassName}>
                        <span className={mainHeroSloganBeforeClassName}>{slogan.before}</span>
                        <span ref={lineRef} aria-hidden="true" className={mainHeroSloganLineClassName} />{' '}
                        <span className={mainHeroSloganAfterClassName}>{slogan.after}</span>
                    </h1>
                </div>

                <div ref={servicesRef} id="services" className={mainHeroServicesClassName}>
                    <div className={mainHeroServicesLeftClassName}>
                        <h2 className={mainHeroServicesTitleClassName}>
                            {services.titleLines.map((line, index) => (
                                <span key={line} className={mainHeroServicesTitleLineClassName}>
                                    {index > 0 ? ' ' : null}
                                    {line}
                                </span>
                            ))}
                        </h2>
                        <ul ref={listRef} className={mainHeroServicesListClassName}>
                            {services.items.map((item, index) => (
                                <li
                                    key={item.name}
                                    data-service={index}
                                    data-active={index === 0 || undefined}
                                    className={mainHeroServiceItemClassName}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={index === 0}
                                        onClick={() => scrollToService(index)}
                                        className={mainHeroServiceNameClassName}
                                    >
                                        {item.name}
                                    </button>
                                    {/* 설명 · CTA — 스크롤 연출 중 접힌 동안은 inert(키보드 초점 제외), 동작 줄이기면 모두 펼쳐져 있어 늘 들어갈 수 있다. */}
                                    <div
                                        data-service-body
                                        inert={isMotion && index !== 0}
                                        className={mainHeroServiceBodyClassName}
                                    >
                                        <div className={mainHeroServiceBodyInnerClassName}>
                                            <MainHomeServiceDescription
                                                item={item}
                                                className={mainHeroServiceDescriptionClassName}
                                                lineClassName={mainHeroServiceDescriptionLineClassName}
                                            />
                                            <MainHomeServiceCta
                                                item={item}
                                                userType={userType}
                                                className={mainHeroServiceCtaClassName}
                                            />
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div ref={slotRef} aria-hidden="true" className={mainHeroSlotClassName} />
                </div>

                <div ref={frameRef} aria-hidden="true" data-stage-frame className={mainHeroFrameClassName}>
                    {/* 화면을 둥근 모서리로 잘라 내는 층 — 틀(frame) 자체는 자르지 않고, 오른쪽 바닥색 막은 틀의 모서리를 직접 따른다. */}
                    <div className={mainHeroFrameClipClassName}>
                        {services.items.map((item, index) => {
                            const screen = SERVICE_SCREENS[item.screen]
                            return (
                                <div
                                    key={item.name}
                                    data-panel={index}
                                    data-active={index === 0 || undefined}
                                    data-scroll={screen.isScrolling || undefined}
                                    className={mainHeroPanelClassName}
                                >
                                    {/* 지금 테마의 그림 한 장만 — 두 장을 두고 하나를 display:none 으로 감추면 감춘 쪽이 크기 0 인
                                    지연 로딩 그림으로 잡혀 브라우저 경고(Lazy-loaded images should have explicit dimensions)가 뜬다.
                                    테마를 알기 전(서버 렌더)에는 그리지 않는다 — 화면 자리는 치수를 잰 뒤 스크롤해야 보여 비어 있는 순간이 보이지 않는다.
                                    받는 방식(원본 그대로 · 바로 받기 · 모바일 1440 판)은 MainHomeScreenImage 에 있다. */}
                                    {screenTheme ? (
                                        <MainHomeScreenImage
                                            key={screenTheme}
                                            image={screen}
                                            theme={screenTheme}
                                            className={mainHeroPanelImageClassName}
                                        />
                                    ) : null}
                                    {screenTheme && screen.next ? (
                                        <MainHomeScreenImage
                                            key={`next-${screenTheme}`}
                                            image={screen.next}
                                            theme={screenTheme}
                                            className={mainHeroPanelNextClassName}
                                        />
                                    ) : null}
                                </div>
                            )
                        })}
                        <MainHomeServiceSelect ref={selectRef} screenTheme={screenTheme} />
                    </div>
                </div>
                {/* 노트북 받침 — 화면 틀 뒤에 두어 화면 아래 테두리를 덮는다(받침이 화면보다 앞). */}
                <span ref={lapbaseRef} aria-hidden="true" className={mainHeroLapbaseClassName} />
            </div>
        </section>
    )
}

export default MainHomeHero
