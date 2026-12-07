'use client'

import {type RefObject, useEffect} from 'react'

// 유리 굴절 — 뒤 배경이 유리 가장자리처럼 휘어 보이게 한다. 메인 홈 ③ 데이터의 유리 배지(Badge glass)만 쓴다.
//   · 배지 크기에 맞는 굴절 지도(가장자리 기울기 → R · G 채널)를 캔버스로 그려 SVG 필터(feDisplacementMap)로 만들고,
//     배지의 --glass-refraction 에 url(#id) 를 넣는다 — globals.css glass-surface 의 backdrop-filter 맨 앞에 붙는다.
//   · 빨강 · 초록 · 파랑을 조금씩 다른 세기로 휘어 가장자리에 옅은 무지개 번짐(색수차)이 생기고, 0.3 만큼 흐려 거칠지 않게 한다.
//   · 쓸 수 없는 환경(Safari · backdrop-filter url 미지원 · 투명도 줄이기 설정)에서는 아무것도 넣지 않아 흐림 유리로 남는다.
//   · 크기가 바뀌면(글꼴 로딩 · 화면 폭) 다시 그린다. 지도는 배지 크기마다 한 장이라 스크롤 중 다시 그리지 않는다.

// 굴절 수치 — 모서리 반경(알약이면 높이 절반으로 줄어든다) · 가장자리 휨 폭 12 · 휨 세기 36 · 색수차 3 · 흐림 0.3.
const GLASS_REFRACTION = {radius: 999, bevel: 12, scale: 36, aberration: 3, frost: 0.3} as const
// 기울기를 색으로 옮길 때의 증폭 · 반사광 방향(왼쪽 위에서 비춘다) · 반대편 반사 세기.
const MAP_GAIN = 1.35
const LIGHT_DIRECTION = {x: -0.55, y: -0.85} as const
const BACK_LIGHT_RATIO = 0.35
// 굴절률(유리 1.5) — 가장자리 기울기에서 꺾이는 각을 구할 때 쓴다.
const REFRACTIVE_INDEX = 1.5
const MAX_SLOPE = 8
// 채널 값 — 가운데(휨 없음) 128 · 폭 127 · 최대 255.
const CHANNEL_CENTER = 128
const CHANNEL_RANGE = 127
const CHANNEL_MAX = 255
const RGBA = 4
// 화면 배율은 2 까지만 — 그 이상은 지도만 커지고 차이가 보이지 않는다.
const MAX_DEVICE_PIXEL_RATIO = 2
// 필터 영역 여유 — 휨 세기 + 색수차 + 4px 만큼 배지 밖까지 읽는다.
const FILTER_PAD_EXTRA = 4
// 필터 뒤에 이어지는 흐림 · 채도 · 밝기는 globals.css glass-surface 에 있다.
const REFRACTION_VARIABLE = '--glass-refraction'
const BADGE_SELECTOR = '[data-slot="badge"][data-variant="glass"]'

// 모서리가 둥근 사각형까지의 거리(안쪽은 음수).
const roundedRectDistance = (x: number, y: number, halfWidth: number, halfHeight: number, radius: number) => {
    const a = Math.abs(x) - halfWidth + radius
    const b = Math.abs(y) - halfHeight + radius
    return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - radius
}

// 가장자리에서 안쪽으로 들어갈수록 완만해지는 볼록한 단면의 기울기(0 ~ 1 구간).
const edgeSlope = (edge: number) => {
    const t = 1 - Math.min(1, Math.max(0, edge))
    const height = Math.pow(1 - Math.pow(t, 4), 0.75)
    if (height < 1e-6) return 0
    const angle = Math.atan(Math.min(Math.pow(t, 3) / height, MAX_SLOPE))
    const refracted = Math.sin(angle) / REFRACTIVE_INDEX
    return refracted >= 1 ? Math.sin(angle) : Math.sin(angle - Math.asin(refracted))
}

// 굴절 지도(PNG data URL) — R · G 는 가로 · 세로 휨, B 는 반사광. 바깥은 투명.
// 픽셀 반복은 수만 번 돌아 배열 함수 대신 for 를 쓴다[ST-003 예외: 성능].
const drawRefractionMap = (width: number, height: number, radius: number, bevel: number, ratio: number) => {
    const lightLength = Math.hypot(LIGHT_DIRECTION.x, LIGHT_DIRECTION.y)
    const lightX = LIGHT_DIRECTION.x / lightLength
    const lightY = LIGHT_DIRECTION.y / lightLength
    const mapWidth = Math.max(1, Math.round(width * ratio))
    const mapHeight = Math.max(1, Math.round(height * ratio))
    const centerX = mapWidth / 2
    const centerY = mapHeight / 2
    const cornerRadius = Math.min(radius * ratio, centerX, centerY)
    const bevelPx = Math.max(1, bevel * ratio)
    const steps = Math.max(1, Math.ceil(bevelPx))

    const profile = new Float32Array(steps + 1)
    for (let step = 1; step <= steps; step += 1) profile[step] = profile[step - 1] + edgeSlope(step / steps)
    const profileAt = (t: number) => {
        if (t <= 0) return profile[0]
        if (t >= steps) return profile[steps]
        const index = Math.floor(t)
        const rest = t - index
        return profile[index] * (1 - rest) + profile[index + 1] * rest
    }
    const distanceAt = (x: number, y: number) => roundedRectDistance(x, y, centerX, centerY, cornerRadius)

    const heights = new Float32Array(mapWidth * mapHeight)
    for (let y = 0; y < mapHeight; y += 1) {
        for (let x = 0; x < mapWidth; x += 1) {
            const distance = distanceAt(x - centerX + 0.5, y - centerY + 0.5)
            heights[y * mapWidth + x] = distance > 0 ? 0 : profileAt(Math.min(bevelPx, -distance))
        }
    }

    const pixels = new Uint8ClampedArray(mapWidth * mapHeight * RGBA)
    const toChannel = (value: number) => CHANNEL_CENTER + CHANNEL_RANGE * Math.max(-1, Math.min(1, value * MAP_GAIN))
    for (let y = 0; y < mapHeight; y += 1) {
        for (let x = 0; x < mapWidth; x += 1) {
            const pointX = x - centerX + 0.5
            const pointY = y - centerY + 0.5
            const offset = (y * mapWidth + x) * RGBA
            const distance = distanceAt(pointX, pointY)
            if (distance > 0) {
                pixels.fill(CHANNEL_CENTER, offset, offset + 3)
                pixels[offset + 3] = 0
            } else {
                const left = Math.max(0, x - 1)
                const right = Math.min(mapWidth - 1, x + 1)
                const top = Math.max(0, y - 1)
                const bottom = Math.min(mapHeight - 1, y + 1)
                const gradientX = (heights[y * mapWidth + right] - heights[y * mapWidth + left]) / (right - left || 1)
                const gradientY = (heights[bottom * mapWidth + x] - heights[top * mapWidth + x]) / (bottom - top || 1)
                const isOnBevel = distance >= -bevelPx
                const normalX = distanceAt(pointX + 1, pointY) - distanceAt(pointX - 1, pointY)
                const normalY = distanceAt(pointX, pointY + 1) - distanceAt(pointX, pointY - 1)
                const normalLength = Math.hypot(normalX, normalY) || 1
                const facing = (normalX / normalLength) * lightX + (normalY / normalLength) * lightY
                const shine = isOnBevel
                    ? (Math.max(0, facing) + BACK_LIGHT_RATIO * Math.max(0, -facing)) *
                      (1 - Math.min(1, -distance / bevelPx))
                    : 0
                pixels[offset] = toChannel(gradientX)
                pixels[offset + 1] = toChannel(gradientY)
                pixels[offset + 2] = Math.round(CHANNEL_MAX * shine)
                pixels[offset + 3] = CHANNEL_MAX
            }
        }
    }

    const canvas = document.createElement('canvas')
    canvas.width = mapWidth
    canvas.height = mapHeight
    const context = canvas.getContext('2d')
    if (!context) return ''
    context.putImageData(new ImageData(pixels, mapWidth, mapHeight), 0, 0)
    return canvas.toDataURL('image/png')
}

// 색 채널 하나만 남기는 행렬(빨강 · 초록 · 파랑).
const CHANNEL_MATRICES = [
    '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
    '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
    '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
] as const

const buildFilter = (id: string, mapUrl: string, width: number, height: number) => {
    const {scale, aberration, frost} = GLASS_REFRACTION
    const pad = Math.ceil(scale + aberration + FILTER_PAD_EXTRA)
    const padX = (pad / width) * 100
    const padY = (pad / height) * 100
    const channelScales = [scale + aberration, scale, Math.max(0, scale - aberration)]
    const channels = channelScales
        .map(
            (channelScale, index) =>
                `<feDisplacementMap in="SourceGraphic" in2="map" scale="${channelScale}" xChannelSelector="R" yChannelSelector="G" result="disp${index}"/>` +
                `<feColorMatrix in="disp${index}" type="matrix" values="${CHANNEL_MATRICES[index]}" result="channel${index}"/>`,
        )
        .join('')
    return (
        `<filter id="${id}" color-interpolation-filters="sRGB" x="-${padX.toFixed(3)}%" y="-${padY.toFixed(3)}%" width="${(100 + 2 * padX).toFixed(3)}%" height="${(100 + 2 * padY).toFixed(3)}%">` +
        `<feImage href="${mapUrl}" x="0" y="0" width="${width}" height="${height}" result="map" preserveAspectRatio="none"/>` +
        channels +
        '<feBlend in="channel0" in2="channel1" mode="screen" result="rg"/>' +
        '<feBlend in="rg" in2="channel2" mode="screen" result="rgb"/>' +
        `<feGaussianBlur in="rgb" stdDeviation="${frost}"/>` +
        '</filter>'
    )
}

// Safari 는 backdrop-filter 의 url() 을 받는 척하지만 그리지 않아 따로 뺀다.
const canRefract = () => {
    if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return false
    const userAgent = navigator.userAgent
    const isSafari = /Safari/.test(userAgent) && !/Chrome|Chromium|Edg|OPR/.test(userAgent)
    const isSupported = CSS.supports('backdrop-filter', 'url(#x)') || CSS.supports('-webkit-backdrop-filter', 'url(#x)')
    return !isSafari && isSupported && 'ResizeObserver' in window
}

// rootRef 안의 유리 배지마다 굴절 필터를 만들어 defsRef(빈 svg)에 넣는다.
export const useGlassRefraction = (
    rootRef: RefObject<HTMLElement | null>,
    defsRef: RefObject<SVGSVGElement | null>,
    idPrefix: string,
) => {
    useEffect(() => {
        const root = rootRef.current
        const defs = defsRef.current
        if (!root || !defs || !canRefract()) return

        const ratio = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO)
        const filters = new Map<HTMLElement, string>()
        const render = () => {
            defs.innerHTML = [...filters.values()].join('')
        }
        const badges = [...root.querySelectorAll<HTMLElement>(BADGE_SELECTOR)]
        const observer = new ResizeObserver((entries) => {
            entries.forEach(({target}) => {
                if (!(target instanceof HTMLElement)) return
                const width = Math.round(target.offsetWidth)
                const height = Math.round(target.offsetHeight)
                if (width <= 1 || height <= 1) return
                const mapUrl = drawRefractionMap(
                    width,
                    height,
                    Math.min(GLASS_REFRACTION.radius, width / 2, height / 2),
                    Math.min(GLASS_REFRACTION.bevel, Math.min(width, height) / 2),
                    ratio,
                )
                if (!mapUrl) return
                // 크기를 id 에 넣는다 — 같은 id 의 필터 내용만 바꾸면 브라우저가 이전 지도를 계속 쓸 수 있다.
                const id = `${idPrefix}-${badges.indexOf(target)}-${width}x${height}`
                filters.set(target, buildFilter(id, mapUrl, width, height))
                target.style.setProperty(REFRACTION_VARIABLE, `url(#${id})`)
            })
            render()
        })
        badges.forEach((badge) => observer.observe(badge))

        return () => {
            observer.disconnect()
            badges.forEach((badge) => badge.style.removeProperty(REFRACTION_VARIABLE))
            defs.innerHTML = ''
        }
    }, [rootRef, defsRef, idPrefix])
}
