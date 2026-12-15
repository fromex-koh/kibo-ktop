// tokens.json → src/app/tokens.css 생성기 (빌드타임)
// 실행: yarn tokens  (predev/prebuild 에서 자동 실행)
import {readFileSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

const ROOT = process.cwd()
const OUT = resolve(ROOT, 'src/app/tokens.css')
const tokens = JSON.parse(readFileSync(resolve(ROOT, 'tokens.json'), 'utf8'))
const {scale, primitive, semantic} = tokens
const common = tokens.common ?? {} // 스케일 밖 경계값 앵커 (불투명색/transparent) → --raw-common-white 등
const extra = tokens.extra ?? {} // 단계 팔레트에 없는 단일 색 → --raw-extra-cyan 등
const alpha = tokens.alpha ?? {} // 실제 반투명 프리미티브 (white/black × 1~99%) → --raw-white-a5 등

// 디자인 토큰 (px 숫자로 입력 → rem 출력)
const remBase = tokens.remBase ?? 16
const spacingBase = tokens.spacingBase ?? 4 // 숫자 spacing = calc(base × N), 무한 스케일
// shadcn 컨벤션(단일 --radius + calc 파생) — radiusBase 가 기준(lg=오프셋 0), radius 의 숫자값은
// 거기서부터의 오프셋(px). 문자열값(예: full)만 오프셋이 안 맞는 절대 리터럴.
const radiusBase = tokens.radiusBase ?? 16
const radius = tokens.radius ?? {}
const size = tokens.size ?? {}
const effect = tokens.effect ?? {}
const overlay = tokens.overlay ?? {} // 반투명 오버레이 (모드별 alpha)
const z = tokens.z ?? {} // z-index 레이어 순서 (정수, rem 변환 안 함) → z-* 유틸
const typography = tokens.typography ?? {}
const fontSize = Object.fromEntries(Object.entries(tokens.fontSize ?? {}).filter(([k]) => !k.startsWith('//')))
// 타이포 공유 하위값 primitive — 45개 typo 토큰이 이름으로 참조(color 의 primitive→semantic 과 동일).
// weight/lineHeight/letterSpacing 는 몇 개의 공유값이라 primitive 로 빼고, size 는 tier 로 공유한다.
const fontWeight = tokens.fontWeight ?? {}
const lineHeight = tokens.lineHeight ?? {}
const letterSpacing = tokens.letterSpacing ?? {}
const tracking = tokens.tracking ?? {} // 역할 기반 자간(px) → tracking-* 유틸
// typo 이름은 <tier>-<weight> 구조 — 굵기 접미사를 떼면 크기 tier(display-xl 등). font-size 는 굵기와
// 무관하므로 tier 로 공유한다(display-xl-bold/medium/regular 3개가 --ds-font-size-display-xl 하나를 참조).
const tierOf = (name) => {
    const w = Object.keys(fontWeight).find((k) => name.endsWith(`-${k}`))
    return w ? name.slice(0, -(w.length + 1)) : name
}
const breakpoint = tokens.breakpoint ?? {} // 반응형 브레이크포인트(px) → grid·typography 티어 생성
const container = tokens.container ?? {} // 콘텐츠 최대 폭(px) → max-w-* 유틸
// 높이 임계값(px) → 높이 기준 @custom-variant 생성. 너비 breakpoint 로는 표현할 수 없는 축이다.
const breakpointHeight = tokens.breakpointHeight ?? {}
const grid = tokens.grid ?? {} // 브레이크포인트별 레이아웃 그리드(columns/gutter/margin) → .grid-layout
// 타이포 3구간 전환점: breakpoint 키 참조 또는 px 숫자. mobile < tablet(md) < pc(xl).
const typoBpRefs = tokens.typographyBreakpoints ?? {tablet: 'md', pc: 'xl'}
const resolveTypoBp = (ref, fallback) => (typeof ref === 'number' ? ref : (breakpoint[ref] ?? fallback))
const typoTabletBp = resolveTypoBp(typoBpRefs.tablet, 768)
const typoPcBp = resolveTypoBp(typoBpRefs.pc, 1280)

// px 숫자 → rem. 문자열(%, em, 특수값 등)은 그대로, 0은 무단위.
const toRem = (v) => (typeof v === 'string' ? v : v === 0 ? '0' : `${+(v / remBase).toFixed(4)}rem`)

const errors = []
const HEX = /^#[0-9a-fA-F]{6}$/
// 다크 반사 = 위치 기반(스케일 배열에서 대칭 위치): 10↔900·50↔800…300↔500.
// 스케일이 비대칭이라 산술을 못 쓴다. 스케일이 홀수(현재 11개)면 가운데 스텝(400)은 자기 자신에 매핑돼
// 다크=라이트 로 같다(대비 미달은 아래 대비 검증이 잡는다).
const mirror = (s) => scale[scale.length - 1 - scale.indexOf(s)]
const hues = Object.keys(primitive)

// ── 1) 색상 구조 검증 ──
// 팔레트 칸은 hex 이거나, 다른 팔레트의 같은 색 칸을 가리키는 참조('blue.500')다 — 같은 색 값을 두 번 적지 않기 위해서다.
// 참조는 한 단계만(가리킨 칸은 hex 여야 한다). 칸 자체는 남는다 — 모든 팔레트가 10 ~ 900 을 다 가져야 다크 반사가 짝을 찾는다.
const PRIMITIVE_REF = /^([a-z]+)\.(\d+)$/
const primitiveHex = (hue, s) => {
    const v = primitive[hue]?.[String(s)]
    const m = PRIMITIVE_REF.exec(v ?? '')
    return m ? primitive[m[1]]?.[m[2]] : v
}
for (const hue of hues) {
    for (const s of scale) {
        const v = primitive[hue][String(s)]
        const ref = PRIMITIVE_REF.exec(v ?? '')
        if (!v) errors.push(`primitive.${hue}.${s} 누락`)
        else if (ref && !HEX.test(primitive[ref[1]]?.[ref[2]] ?? ''))
            errors.push(`primitive.${hue}.${s}="${v}" — 가리킨 칸이 없거나 hex 가 아님(참조는 한 단계만)`)
        else if (!ref && !HEX.test(v))
            errors.push(`primitive.${hue}.${s}="${v}" 는 #RRGGBB 또는 'hue.단계' 참조여야 함`)
    }
}
// common: 스케일 밖 단일값(앵커) — hex 만 검증. semantic 의 각 테마 명시값에서 참조한다.
for (const [k, v] of Object.entries(common))
    if (!HEX.test(v) && v !== 'transparent' && v !== 'currentColor')
        errors.push(`common.${k}="${v}" 는 #RRGGBB 또는 transparent/currentColor 여야 함`)
// extra: 단계 팔레트에 없는 단일 색 — hex 만 허용한다.
for (const [k, v] of Object.entries(extra)) if (!HEX.test(v)) errors.push(`extra.${k}="${v}" 는 #RRGGBB 형식 아님`)
// 참조 파싱: primitive("gray.900") 는 [hue, 숫자스텝], common("common.white") · extra("extra.cyan") 는 [그룹, 문자키].
const parseRef = (ref) => {
    // 구조 키워드(투명/현재색) — 팔레트 밖 리터럴이라 검증/참조 대상이 아니다(예: 고스트 버튼 fill).
    if (ref === 'transparent' || ref === 'currentColor') return [ref, null]
    const [hue, step] = String(ref).split('.')
    if (hue === 'common') {
        if (!common[step]) errors.push(`참조 "${ref}" — common '${step}' 없음`)
        return [hue, step]
    }
    if (hue === 'extra') {
        if (!extra[step]) errors.push(`참조 "${ref}" — extra '${step}' 없음`)
        return [hue, step]
    }
    // alpha 참조("black.75"·"white.50") — 반투명 시맨틱(스크림 등)에서 primitive 대신 alpha 를 가리킨다.
    if (hue === 'black' || hue === 'white') {
        if (!Array.isArray(alpha[hue]) || !alpha[hue].includes(Number(step)))
            errors.push(`참조 "${ref}" — alpha ${hue}.${step} 없음 (tokens.json alpha 에 스텝 추가 필요)`)
        return [hue, step]
    }
    if (!primitive[hue]) errors.push(`참조 "${ref}" — 색상 '${hue}' 없음`)
    else if (!scale.includes(Number(step))) errors.push(`참조 "${ref}" — 스케일 '${step}' 없음`)
    return [hue, Number(step)]
}
for (const [name, val] of Object.entries(semantic)) {
    if (!val || typeof val !== 'object') {
        errors.push(`semantic.${name} 는 {light,dark} 객체여야 함`)
        continue
    }
    for (const theme of ['light', 'dark']) {
        if (typeof val[theme] !== 'string') errors.push(`semantic.${name}.${theme} 누락`)
        else parseRef(val[theme])
    }
}

// ── 1.5) 디자인 토큰 검증 ──
const numOrStr = (v) => typeof v === 'number' || typeof v === 'string'
if (typeof spacingBase !== 'number') errors.push('spacingBase 는 숫자(px)여야 함')
if (typeof radiusBase !== 'number') errors.push('radiusBase 는 숫자(px)여야 함')
for (const [k, v] of Object.entries(radius))
    if (!numOrStr(v)) errors.push(`radius.${k} 는 숫자(px) 또는 문자열이어야 함`)
// size: 숫자(px) · 다른 size 키를 가리키는 참조(문자열) · 단위가 붙은 CSS 리터럴(문자열) 셋 중 하나.
// 예: "header-top": "header-h" → 두 유틸이 같은 실제 값 하나를 공유(하나만 바꿔도 동기화).
// 예: "modal-max-h": "80dvh" → px 로 환산할 수 없는 뷰포트 기준 값. 단위가 있는 문자열은 그대로 내보낸다
//     ([PB-03] "단위 변환 대상이 아닌 값만 문자열"). 단위 없는 문자열은 여전히 참조로만 해석한다.
const isCssLiteral = (v) => /^-?(\d+\.?\d*|\.\d+)[a-z%]+$/i.test(v)
for (const [k, v] of Object.entries(size)) {
    if (typeof v === 'number') continue
    if (typeof v !== 'string') {
        errors.push(`size.${k} 는 숫자(px) · 다른 size 키 참조 · 단위 붙은 CSS 리터럴 중 하나여야 함`)
    } else if (isCssLiteral(v)) {
        continue
    } else if (!(v in size)) {
        errors.push(`size.${k}="${v}" — size 에 없는 키를 참조`)
    } else if (v === k) {
        errors.push(`size.${k} 는 자기 자신을 참조할 수 없음`)
    } else if (typeof size[v] !== 'number') {
        errors.push(`size.${k}="${v}" — 참조 대상은 실제 값(숫자) 키여야 함(다단 참조 불가)`)
    }
}
for (const [k, v] of Object.entries(effect.blur ?? {}))
    if (!numOrStr(v)) errors.push(`effect.blur.${k} 는 숫자(px) 또는 문자열이어야 함`)
// z-index: 정수(레이어 순서). 값이 아니라 순서라 음수 허용(예: 배경 뒤로 보내기).
for (const [k, v] of Object.entries(z)) if (!Number.isInteger(v)) errors.push(`z.${k} 는 정수(z-index)여야 함`)
// breakpoint·container: px 숫자. typographyBreakpoints 는 breakpoint 키(또는 px 숫자)
for (const [group, obj] of Object.entries({breakpoint, container})) {
    for (const [k, v] of Object.entries(obj)) if (typeof v !== 'number') errors.push(`${group}.${k} 는 숫자(px)여야 함`)
}
for (const mode of ['tablet', 'pc']) {
    const ref = typoBpRefs[mode]
    if (typeof ref === 'string' && breakpoint[ref] === undefined)
        errors.push(`typographyBreakpoints.${mode}="${ref}" — breakpoint 에 해당 키 없음`)
    else if (typeof ref !== 'string' && typeof ref !== 'number')
        errors.push(`typographyBreakpoints.${mode} 는 breakpoint 키 또는 px 숫자여야 함`)
}
if (typoTabletBp >= typoPcBp) errors.push(`typographyBreakpoints 는 tablet(${typoTabletBp}) < pc(${typoPcBp}) 여야 함`)
// grid: 키가 'mobile' + breakpoint 키와 정확히 1:1 대응해야 함 (브레이크포인트 리네임 시 함께 갱신 강제)
if (Object.keys(grid).length) {
    const gridExpectedKeys = ['mobile', ...Object.keys(breakpoint)]
    for (const k of gridExpectedKeys) if (!(k in grid)) errors.push(`grid.${k} 누락 — breakpoint 와 1:1 대응 필요`)
    for (const k of Object.keys(grid))
        if (!gridExpectedKeys.includes(k)) errors.push(`grid.${k} — breakpoint 에 없는 키`)
    for (const [k, v] of Object.entries(grid)) {
        if (!v || typeof v !== 'object') {
            errors.push(`grid.${k} 는 { columns, gutter, margin } 객체여야 함`)
            continue
        }
        if (!Number.isInteger(v.columns) || v.columns < 1) errors.push(`grid.${k}.columns 는 1 이상의 정수여야 함`)
        if (!numOrStr(v.gutter)) errors.push(`grid.${k}.gutter 는 숫자(px) 또는 문자열이어야 함`)
        if (!numOrStr(v.margin)) errors.push(`grid.${k}.margin 는 숫자(px) 또는 문자열이어야 함`)
        // container: px 숫자 / CSS 길이 문자열("100%") / container 토큰 키 참조(예: "content").
        if (!numOrStr(v.container)) {
            errors.push(`grid.${k}.container 는 숫자(px)·CSS 길이·container 키여야 함`)
        } else if (typeof v.container === 'string' && !(v.container in container) && !/[%\d]/.test(v.container)) {
            // %·숫자 없는 순수 식별자인데 container 키에 없으면 오타로 보고 실패시킨다.
            errors.push(
                `grid.${k}.container="${v.container}" — container 토큰 키 아님(현재: ${Object.keys(container).join('/')})`,
            )
        }
    }
}
// alpha 프리미티브: white/black 만, 경계값(0/100)을 제외한 1~99 고유 정수 배열.
// 0은 common.transparent, 100은 common의 불투명 색으로 관리해 같은 색의 중복 토큰 생성을 막는다.
for (const [name, steps] of Object.entries(alpha)) {
    if (name !== 'white' && name !== 'black') errors.push(`alpha.${name} — white/black 만 지원`)
    if (!Array.isArray(steps) || steps.some((s) => !Number.isInteger(s) || s <= 0 || s >= 100))
        errors.push(`alpha.${name} 는 경계값을 제외한 1~99 정수 배열이어야 함`)
    else if (new Set(steps).size !== steps.length) errors.push(`alpha.${name} 에 중복 스텝이 있음`)
}
// overlay: {light,dark} 각각 alpha 프리미티브 참조("black.5" → --raw-black-a5)
const alphaHas = (ref) => {
    const [name, step] = String(ref).split('.')
    return Array.isArray(alpha[name]) && alpha[name].includes(Number(step))
}
for (const [k, v] of Object.entries(overlay)) {
    if (!v || typeof v.light !== 'string' || typeof v.dark !== 'string') {
        errors.push(`overlay.${k} 는 {light,dark} 참조여야 함 (예: {"light":"black.5","dark":"white.5"})`)
        continue
    }
    for (const mode of ['light', 'dark'])
        if (!alphaHas(v[mode])) errors.push(`overlay.${k}.${mode}="${v[mode]}" — alpha 프리미티브 없음`)
}
// shadow: { x,y,blur,spread(px 숫자) + color:{light,dark} alpha 참조 } → 생성기가 rem 변환·조립
for (const [k, v] of Object.entries(effect.shadow ?? {})) {
    if (!v || typeof v !== 'object') {
        errors.push(`effect.shadow.${k} 는 { x,y,blur,spread,color } 객체여야 함`)
        continue
    }
    for (const f of ['x', 'y', 'blur', 'spread'])
        if (v[f] !== undefined && typeof v[f] !== 'number') errors.push(`effect.shadow.${k}.${f} 는 숫자(px)여야 함`)
    if (v.y === undefined || v.blur === undefined) errors.push(`effect.shadow.${k} 는 y·blur(px) 필요`)
    if (!v.color || typeof v.color.light !== 'string' || typeof v.color.dark !== 'string')
        errors.push(`effect.shadow.${k}.color 는 {light,dark} 참조 필요`)
    else
        for (const mode of ['light', 'dark'])
            if (!alphaHas(v.color[mode]))
                errors.push(`effect.shadow.${k}.color.${mode}="${v.color[mode]}" — alpha 프리미티브 없음`)
}
// 글자 크기 — {mobile, tablet, pc} 숫자이거나, 같은 크기의 이름이다. 이름은 다른 단계('body-xl') 또는
// 범용 크기(tokens.json fontSize 의 'fluid-m' 등). 같은 크기를 두 번 적지 않고, 크기 변수도 그 이름 하나만 만든다.
const tierSizeOf = (tier) => {
    const found = Object.entries(typography).find(([name, t]) => tierOf(name) === tier && typeof t.size === 'object')
    return found?.[1].size
}
const namedSizeOf = (sizeName) => fontSize[sizeName] ?? tierSizeOf(sizeName)
// 구간 크기 하나 — px 숫자, 또는 화면 폭에 따라 커지는 유동 크기 {min?, vw, max?}(min · max 는 px, vw 는 화면 폭 %).
// 유동 크기 → min 만: max(min, vw) · max 만: min(vw, max) · 둘 다: clamp(min, vw, max). px 는 rem 으로 바꾼다.
const isFluidSize = (v) => typeof v === 'object' && v !== null && typeof v.vw === 'number'
const sizeCss = (v) => {
    if (!isFluidSize(v)) return toRem(v)
    const vw = `${v.vw}vw`
    if (v.min !== undefined && v.max !== undefined) return `clamp(${toRem(v.min)}, ${vw}, ${toRem(v.max)})`
    if (v.max !== undefined) return `min(${vw}, ${toRem(v.max)})`
    if (v.min !== undefined) return `max(${toRem(v.min)}, ${vw})`
    return vw
}
const sizeErrorOf = (v) => {
    if (typeof v === 'number') return null
    if (!isFluidSize(v)) return 'px 숫자 또는 {min?, vw, max?} 여야 함'
    const extra = Object.keys(v).filter((key) => !['min', 'vw', 'max'].includes(key))
    if (extra.length) return `유동 크기에 모르는 키(${extra.join(', ')})`
    if (['min', 'max'].some((key) => v[key] !== undefined && typeof v[key] !== 'number')) return 'min · max 는 px 숫자'
    return null
}
for (const [sizeName, v] of Object.entries(fontSize)) {
    if (v?.mobile === undefined || v?.tablet === undefined || v?.pc === undefined)
        errors.push(`fontSize.${sizeName}.{mobile,tablet,pc} 누락`)
    for (const bp of ['mobile', 'tablet', 'pc']) {
        const sizeError = v?.[bp] === undefined ? null : sizeErrorOf(v[bp])
        if (sizeError) errors.push(`fontSize.${sizeName}.${bp} — ${sizeError}`)
    }
    if (Object.keys(typography).some((name) => tierOf(name) === sizeName))
        errors.push(`fontSize.${sizeName} — typography 단계 이름과 겹침(변수 이름이 충돌한다)`)
}
for (const [name, t] of Object.entries(typography)) {
    if (typeof t.size === 'string') {
        if (!namedSizeOf(t.size))
            errors.push(`typography.${name}.size="${t.size}" — fontSize 이름도, 숫자 크기를 가진 단계도 아님`)
    } else if (t.size?.mobile === undefined || t.size?.tablet === undefined || t.size?.pc === undefined)
        errors.push(`typography.${name}.size.{mobile,tablet,pc} 누락`)
    // weight/lineHeight/letterSpacing 는 primitive 맵의 키를 이름으로 참조해야 한다(없는 키면 빌드 실패).
    if (!(t.weight in fontWeight)) errors.push(`typography.${name}.weight="${t.weight}" — fontWeight 에 없는 키`)
    if (!(t.lineHeight in lineHeight))
        errors.push(`typography.${name}.lineHeight="${t.lineHeight}" — lineHeight 에 없는 키`)
    if (t.letterSpacing !== undefined && !(t.letterSpacing in letterSpacing))
        errors.push(`typography.${name}.letterSpacing="${t.letterSpacing}" — letterSpacing 에 없는 키`)
}
// tier 크기 일관성 — font-size 를 tier 로 공유하므로, 같은 tier 의 굵기 변형은 크기가 같아야 한다.
// 다르면 조용히 한 값으로 합쳐지지 않도록 빌드를 실패시킨다(굵기별로 크기가 달라야 하면 tier 공유 불가).
const tierSize = {}
for (const [name, t] of Object.entries(typography)) {
    const tier = tierOf(name)
    const key = typeof t.size === 'string' ? `=${t.size}` : JSON.stringify([t.size?.mobile, t.size?.tablet, t.size?.pc])
    if (tierSize[tier] === undefined) tierSize[tier] = key
    else if (tierSize[tier] !== key)
        errors.push(
            `typography tier "${tier}" — 굵기 변형 간 크기 불일치(${tierSize[tier]} vs ${key}), font-size tier 공유 불가`,
        )
}

// breakpointHeight: stack(페이저 최소 높이) > landscape(모바일 가로) 관계가 깨지면 변형 구간이 뒤집힌다.
if (typeof breakpointHeight.short !== 'number') errors.push('breakpointHeight.short 누락 또는 숫자 아님')

// JS 미디어쿼리도 같은 이유로 브레이크포인트와 한 세트다.
// FormTabs: xl 부터 가로 탭, md~xl 은 펼침 목록, md 미만은 고정 한 줄 + 항목 모달.
// 모바일(md 미만) 조건은 공용 상수 MOBILE_MEDIA_QUERY 하나에서 관리한다(FormTabs · 메인 홈 · 서비스 소개가 함께 씀).
const MEDIA_QUERY_SOURCES = [
    ['src/components/composite/form-tabs.tsx', 'FORM_TABS_QUERY', `(min-width: ${breakpoint.xl}px)`, 'breakpoint.xl'],
    ['src/constants/media-query.ts', 'MOBILE_MEDIA_QUERY', `(max-width: ${breakpoint.md - 1}px)`, 'breakpoint.md'],
]
for (const [source, name, expected, token] of MEDIA_QUERY_SOURCES) {
    try {
        const src = readFileSync(resolve(ROOT, source), 'utf8')
        if (!src.includes(`${name} = '${expected}'`))
            errors.push(`${source} 의 ${name} 가 토큰과 다름 — 기대값 "${expected}" (${token} 과 한 세트)`)
    } catch {
        errors.push(`${source} 를 읽을 수 없음 — ${name} 미디어쿼리 동기화 검증 불가`)
    }
}

if (errors.length) {
    console.error('❌ tokens.json 검증 실패:\n' + errors.map((e) => '  - ' + e).join('\n'))
    process.exit(1)
}

// ── 2) 대비(WCAG) 검증 — 텍스트 4.5:1 / 큰텍스트·아이콘·그래픽 3:1 ──
// dark 값(02 Semantic Color Dark 기준)의 핵심 시맨틱 조합만 빌드에서 검증한다(아래 CHECKS · mode 'dark').
// light 는 디자인 원본을 보존하고 별도 접근성 검수로 확인한다. disabled·장식 요소는 대비 예외다.
const ENABLE_CONTRAST_CHECK = true
const rawHex = (hue, step) =>
    hue === 'common' ? common[step] : hue === 'extra' ? extra[step] : primitiveHex(hue, step)
const resolveHex = (name, mode) => {
    const val = semantic[name]
    const [hue, step] = parseRef(val[mode])
    return rawHex(hue, step)
}
const lin = (c) => {
    c /= 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}
const lum = (h) =>
    0.2126 * lin(parseInt(h.slice(1, 3), 16)) +
    0.7152 * lin(parseInt(h.slice(3, 5), 16)) +
    0.0722 * lin(parseInt(h.slice(5, 7), 16))
const ratio = (a, b) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
}
// WCAG: 본문 텍스트 4.5:1 (1.4.3), UI 경계·포커스 표시 3:1 (1.4.11)
const TEXT = 4.5
const UI = 3
// shadcn 슬롯 기준 — 시맨틱 이름이 슬롯 세트로 교체되어 검사 대상도 슬롯으로 맞춘다.
const CHECKS = [
    {fg: 'foreground', bg: 'background', min: TEXT, kind: '본문 텍스트'},
    {fg: 'foreground', bg: 'surface', min: TEXT, kind: '표면 본문 텍스트'},
    {fg: 'muted-foreground', bg: 'background', min: TEXT, kind: '보조 텍스트'},
    {fg: 'muted-foreground', bg: 'surface', min: TEXT, kind: '표면 보조 텍스트'},
    {fg: 'foreground-subtle', bg: 'background', min: TEXT, kind: '부가 텍스트'},
    {fg: 'foreground-subtle', bg: 'surface', min: TEXT, kind: '표면 부가 텍스트'},
    {fg: 'label-foreground', bg: 'background', min: TEXT, kind: '레이블 텍스트'},
    {fg: 'label-foreground', bg: 'surface', min: TEXT, kind: '표면 레이블 텍스트'},
    {fg: 'disabled', bg: 'background', min: TEXT, kind: '비활성 텍스트'},
    {fg: 'disabled', bg: 'surface', min: TEXT, kind: '표면 비활성 텍스트'},
    {fg: 'disabled', bg: 'field-disabled', min: TEXT, kind: '비활성 필드 텍스트'},
    {fg: 'label-foreground', bg: 'field-invalid', min: TEXT, kind: '오류 필드 텍스트'},
    {fg: 'destructive', bg: 'field-invalid', min: UI, kind: '오류 필드 경계'},
    {fg: 'disabled-subtle', bg: 'control-disabled-subtle', min: UI, kind: '비활성 컨트롤 경계'},
    {fg: 'primary', bg: 'background', min: TEXT, kind: '링크 텍스트'},
    {fg: 'primary', bg: 'surface', min: TEXT, kind: '표면 링크 텍스트'},
    {fg: 'primary', bg: 'primary-subtle', min: TEXT, kind: '강조 텍스트'},
    {fg: 'primary-foreground', bg: 'primary', min: TEXT, kind: '버튼 텍스트'},
    {fg: 'destructive-foreground', bg: 'destructive', min: TEXT, kind: '오류 버튼 텍스트'},
    {
        fg: 'icon-solid-neutral-foreground',
        bg: 'icon-solid-neutral',
        min: TEXT,
        kind: '중립 solid 아이콘',
    },
    {fg: 'badge-solid-fg', bg: 'number-badge-new', min: TEXT, kind: '신규 숫자 배지'},
    // 토스트 체크 원 안의 흰 체크(그래픽). 원과 토스트 면의 대비는 면이 반투명(black 75%)이라
    // 아래 단색 비교로 잴 수 없어 여기서 검사하지 않는다.
    {fg: 'toast-foreground', bg: 'toast-icon', min: UI, kind: '토스트 체크 아이콘'},
    {fg: 'success', bg: 'background', min: TEXT, kind: '성공 상태 텍스트'},
    {fg: 'warning', bg: 'background', min: TEXT, kind: '경고 상태 텍스트'},
    {fg: 'error', bg: 'background', min: TEXT, kind: '오류 상태 텍스트'},
    {fg: 'info', bg: 'background', min: TEXT, kind: '정보 상태 텍스트'},
    {fg: 'border', bg: 'background', min: UI, kind: '기본 경계'},
    {fg: 'input', bg: 'background', min: UI, kind: '입력 경계'},
    {fg: 'ring', bg: 'background', min: UI, kind: '포커스 표시'},
]
if (ENABLE_CONTRAST_CHECK) {
    for (const {fg, bg, min, kind} of CHECKS) {
        for (const mode of ['dark']) {
            const r = ratio(resolveHex(fg, mode), resolveHex(bg, mode))
            if (r < min) errors.push(`대비 미달 [${mode}] ${fg} on ${bg} (${kind}): ${r.toFixed(2)}:1 (< ${min})`)
        }
    }
}
if (errors.length) {
    console.error('❌ 대비(WCAG) 검증 실패:\n' + errors.map((e) => '  - ' + e).join('\n'))
    process.exit(1)
}

// ── 3) CSS 생성 ──
const L = []
L.push('/* 자동 생성 파일 — tokens.json 에서 생성됨. 직접 수정 금지. (yarn tokens) */', '')

// 색상 :root — 별도 클래스가 없을 때 적용되는 기본 라이트 테마.
L.push(':root {', '  color-scheme: light;', '')
for (const hue of hues) {
    L.push(`  /* raw ${hue} */`)
    for (const s of scale) {
        const v = primitive[hue][String(s)]
        const ref = PRIMITIVE_REF.exec(v)
        L.push(`  --raw-${hue}-${s}: ${ref ? `var(--raw-${ref[1]}-${ref[2]})` : v};`)
    }
}
// raw alpha 프리미티브 (white/black × 1~99%) → --raw-white-a5: rgba(255,255,255,0.05)
const alphaRgb = {white: '255, 255, 255', black: '0, 0, 0'}
for (const [name, steps] of Object.entries(alpha)) {
    L.push('', `  /* raw ${name} alpha */`)
    for (const s of steps) L.push(`  --raw-${name}-a${s}: rgba(${alphaRgb[name]}, ${s / 100});`)
}
// raw common (스케일 밖 경계값 앵커 — 모드 무관 고정) → --raw-common-white 등
if (Object.keys(common).length) {
    L.push('', '  /* raw common (스케일 밖 불투명색/transparent 앵커) */')
    for (const [k, v] of Object.entries(common)) L.push(`  --raw-common-${k}: ${v};`)
}
// raw extra (단계 팔레트에 없는 단일 색 — 모드 무관 고정) → --raw-extra-cyan 등
if (Object.keys(extra).length) {
    L.push('', '  /* raw extra (단계 팔레트에 없는 단일 색) */')
    for (const [k, v] of Object.entries(extra)) L.push(`  --raw-extra-${k}: ${v};`)
}
// alpha 참조("black.5") → var(--raw-black-a5)
const resolveAlpha = (ref) => {
    const [name, step] = String(ref).split('.')
    return `var(--raw-${name}-a${step})`
}
// semantic {light,dark} 값 → raw var. black/white 는 alpha(반투명), 그 외는 primitive/common/extra.
const rawVarRef = (ref) => {
    if (ref === 'transparent' || ref === 'currentColor') return ref
    const [hue] = String(ref).split('.')
    return hue === 'black' || hue === 'white' ? resolveAlpha(ref) : `var(--raw-${ref.replace('.', '-')})`
}
L.push('', '  /* scale (라이트 = raw identity) */')
for (const hue of hues) for (const s of scale) L.push(`  --ds-${hue}-${s}: var(--raw-${hue}-${s});`)
L.push('', '  /* purpose */')
for (const [name, val] of Object.entries(semantic)) {
    L.push(`  --ds-${name}: ${rawVarRef(val.light)};`)
}
if (Object.keys(overlay).length) {
    L.push('', '  /* overlay (라이트 = 검정 alpha, primitive 참조) */')
    for (const [k, v] of Object.entries(overlay)) L.push(`  --ds-overlay-${k}: ${resolveAlpha(v.light)};`)
}
L.push('}', '')

// 색상 .light — :root 의 라이트 값을 클래스로도 스코프할 수 있게 복제한다(다크처럼 중첩 미리보기 가능).
// raw 팔레트는 모드 무관이라 :root 에서 상속되므로 여기선 scale·purpose·overlay 만 재선언한다.
L.push('/* 라이트(클래스 스코프 — .dark 처럼 중첩 강제용) */', '.light {', '  color-scheme: light;', '')
L.push('  /* scale (라이트 = raw identity) */')
for (const hue of hues) for (const s of scale) L.push(`  --ds-${hue}-${s}: var(--raw-${hue}-${s});`)
L.push('', '  /* purpose */')
for (const [name, val] of Object.entries(semantic)) L.push(`  --ds-${name}: ${rawVarRef(val.light)};`)
if (Object.keys(overlay).length) {
    L.push('', '  /* overlay */')
    for (const [k, v] of Object.entries(overlay)) L.push(`  --ds-overlay-${k}: ${resolveAlpha(v.light)};`)
}
L.push('}', '')

// 색상 .dark — tokens.json 에 명시된 다크 시맨틱 세트를 그대로 생성한다(html 클래스로 적용, theme-provider).
const DARK_BASED_THEMES = [{selector: '.dark', comment: '다크', pick: (v) => v.dark}]
for (const theme of DARK_BASED_THEMES) {
    L.push(`/* ${theme.comment} */`, `${theme.selector} {`, '  color-scheme: dark;', '')
    L.push('  /* scale (다크 = 위치 반사: 50↔900·100↔800…400↔500) */')
    for (const hue of hues) for (const s of scale) L.push(`  --ds-${hue}-${s}: var(--raw-${hue}-${mirror(s)});`)
    L.push('', '  /* purpose override (수동 지정) */')
    for (const [name, val] of Object.entries(semantic)) {
        L.push(`  --ds-${name}: ${rawVarRef(theme.pick(val))};`)
    }
    if (Object.keys(overlay).length) {
        L.push('', '  /* overlay override (다크 = 흰색 alpha, primitive 참조) */')
        for (const [k, v] of Object.entries(overlay)) L.push(`  --ds-overlay-${k}: ${resolveAlpha(v.dark)};`)
    }
    L.push('}', '')
}

// shadcn 공식 템플릿이 제공하는 시맨틱 슬롯 이름(https://ui.shadcn.com/docs/theming) — 고정 목록.
// 이 이름들은 shadcn 컴포넌트(button/input 등)가 그대로 참조하므로 리네임하지 않는다.
const SHADCN_SLOTS = new Set([
    'background',
    'foreground',
    'card',
    'card-foreground',
    'popover',
    'popover-foreground',
    'primary',
    'primary-foreground',
    'secondary',
    'secondary-foreground',
    'muted',
    'muted-foreground',
    'accent',
    'accent-foreground',
    'destructive',
    'destructive-foreground',
    'border',
    'input',
    'ring',
    'chart-1',
    'chart-2',
    'chart-3',
    'chart-4',
    'chart-5',
    'sidebar',
    'sidebar-foreground',
    'sidebar-primary',
    'sidebar-primary-foreground',
    'sidebar-accent',
    'sidebar-accent-foreground',
    'sidebar-border',
    'sidebar-ring',
])

// @theme inline — 색상 브리지 (런타임 --ds 참조)
// Tailwind 기본 색 팔레트(red/slate/… 50~950)를 제거 → 프로젝트 팔레트(tokens.json primitive)·시맨틱만 유효(오사용은 무효 유틸이 되어 드러남).
// breakpoint·container 를 initial 로 지우는 것과 같은 방식. 단 구조 키워드(투명/현재색/상속)는 되살린다.
L.push('@theme inline {')
L.push('  --color-*: initial;')
L.push('  --color-transparent: transparent;')
L.push('  --color-current: currentColor;')
L.push('  --color-inherit: inherit;')
// black/white 는 브랜드 팔레트가 아니라 구조색이라 유지한다(Tailwind 기본과 동일). shadcn 순정 컴포넌트가
// 오버레이(bg-black/10)·file input(text-white 등)에 쓰므로, ui/ 를 순정 그대로 두려면 이 두 색이 필요하다.
L.push('  --color-black: #000;')
L.push('  --color-white: #fff;')
L.push('')

// pseudo-element(::-webkit-scrollbar 등) 전용 — className 을 못 붙이는 대상이라 Tailwind
// 유틸리티가 필요 없다. --ds-* 로만 남기고 @theme inline(--color-*) 에는 노출하지 않는다.
const NO_UTILITY_SLOTS = new Set(['scroll-thumb', 'scroll-track'])

const semanticNames = Object.keys(semantic)
const shadcnSlotNames = semanticNames.filter((name) => SHADCN_SLOTS.has(name))
const customSlotNames = semanticNames.filter((name) => !SHADCN_SLOTS.has(name) && !NO_UTILITY_SLOTS.has(name))

// shadcn 표준 슬롯(SHADCN_SLOTS)이 tokens.json semantic 에 하나라도 빠지면 빌드를 즉시 실패시킨다 —
// 컴포넌트가 bg-<slot>/text-<slot> 로 참조하는데 슬롯이 없으면 그 유틸이 조용히 죽는다(예: card-foreground).
// (errors 배열의 최종 검사는 이 지점보다 앞이라, 여기서 직접 exit 한다.)
const missingShadcnSlots = [...SHADCN_SLOTS].filter((name) => !semanticNames.includes(name))
if (missingShadcnSlots.length) {
    console.error(
        `❌ shadcn 표준 슬롯 누락(${missingShadcnSlots.length}/${SHADCN_SLOTS.size}): ${missingShadcnSlots.join(', ')}\n` +
            '   → tokens.json semantic 에 추가해야 한다(https://ui.shadcn.com/docs/theming). 표준 슬롯은 삭제 금지.',
    )
    process.exit(1)
}

if (shadcnSlotNames.length) {
    // 개수를 주석에 박아 둔다 — 표준 슬롯이 하나라도 사라지면 (n/총)이 어긋나 눈에 바로 띈다. 위 검증이 빌드도 막는다.
    L.push(
        `  /* shadcn 표준 슬롯 (${shadcnSlotNames.length}/${SHADCN_SLOTS.size}개, https://ui.shadcn.com/docs/theming) — 이름 변경/삭제 금지, 값만 tokens.json 에서 매핑. 누락 시 빌드 실패 */`,
    )
    for (const name of shadcnSlotNames) L.push(`  --color-${name}: var(--ds-${name});`)
    L.push('')
}
// 프로젝트 커스텀 슬롯 — shadcn 표준에 없는 이름을 tokens.json semantic 에 추가하면 여기 자동으로 나열된다.
// (지금 비어 있어도 이 주석은 항상 남겨 새 커스텀 슬롯이 생길 위치를 표시한다.)
L.push('  /* 프로젝트 커스텀 슬롯 — shadcn 표준에 없음. 추가하려면 tokens.json semantic 에 새 키만 넣으면 됨 */')
for (const name of customSlotNames) L.push(`  --color-${name}: var(--ds-${name});`)
L.push('')

L.push('  /* 컬러 팔레트 (raw 스케일) — 시맨틱 슬롯의 원재료. 화면 코드에서 직접 사용 지양, 슬롯을 거칠 것(PB-05) */')
for (const hue of hues) for (const s of scale) L.push(`  --color-${hue}-${s}: var(--ds-${hue}-${s});`)
L.push('}', '')

// 디자인 토큰 값 — plain :root (모드 무관·항상 출력, tree-shake 안 됨). px→rem.
const shadow = effect.shadow ?? {}
const blur = effect.blur ?? {}
// box-shadow 조립: 지오메트리(px→rem) + 색(primitive 참조). offset/blur/spread 도 rem 통일. [PB-03]
const shadowCss = (v, mode) =>
    `${toRem(v.x ?? 0)} ${toRem(v.y ?? 0)} ${toRem(v.blur ?? 0)} ${toRem(v.spread ?? 0)} ${resolveAlpha(v.color[mode])}`
L.push(':root {')
if (Object.keys(size).length) {
    L.push('  /* fixed size (명명) → size-* w-* h-* */')
    // 숫자 = px→rem. 문자열은 둘 중 하나 — 단위가 붙었으면 CSS 리터럴이라 그대로, 아니면 다른 size 키
    // 별칭이라 var() 로 참조(값 중복 없이 하나의 실제 값 공유).
    const sizeVal = (v) => (typeof v !== 'string' ? toRem(v) : isCssLiteral(v) ? v : `var(--ds-spacing-${v})`)
    for (const [k, v] of Object.entries(size)) L.push(`  --ds-spacing-${k}: ${sizeVal(v)};`)
}
// radius — 기준값(--ds-radius-base) 하나 + 오프셋(shadcn 컨벤션과 동일한 계산식). spacing 의 "단일
// base 가 전체 스케일을 지배" 원리를 라운드에도 적용한다. radius 의 숫자값 = base 로부터의 오프셋(px,
// 0 이면 base 자체), 문자열값(예: full) = 오프셋이 안 맞는 절대 리터럴.
L.push('  /* radius — base ± 오프셋(shadcn 컨벤션: 단일 --radius + calc 파생) */')
L.push(`  --ds-radius-base: ${toRem(radiusBase)};`)
for (const [k, v] of Object.entries(radius)) {
    if (typeof v === 'string') L.push(`  --ds-radius-${k}: ${toRem(v)};`)
    else if (v === 0) L.push(`  --ds-radius-${k}: var(--ds-radius-base);`)
    else L.push(`  --ds-radius-${k}: calc(var(--ds-radius-base) + ${toRem(v)});`)
}
if (Object.keys(shadow).length) {
    L.push('  /* shadow (라이트) — px 입력 → rem, 색은 primitive 참조 */')
    for (const [k, v] of Object.entries(shadow)) L.push(`  --ds-shadow-${k}: ${shadowCss(v, 'light')};`)
}
if (Object.keys(blur).length) {
    L.push('  /* blur */')
    for (const [k, v] of Object.entries(blur)) L.push(`  --ds-blur-${k}: ${toRem(v)};`)
}
if (Object.keys(z).length) {
    L.push('  /* z-index (레이어 순서) — 정수, rem 변환 안 함 */')
    for (const [k, v] of Object.entries(z)) L.push(`  --ds-z-${k}: ${v};`)
}
// grid.container 값: container 토큰 키(예: "content") 면 그 토큰을 var() 참조해 값 중복을 없앤다
// (pc 그리드 폭 = 콘텐츠 폭이라 1200 을 두 번 쓰지 않음). 아니면 px 숫자·CSS 길이("100%") 그대로.
const gridContainerVal = (v) => (typeof v === 'string' && v in container ? `var(--container-${v})` : toRem(v))
if (grid.mobile) {
    L.push('  /* grid (모바일 기본) — columns/gutter/margin(최소여백)/container(고정폭), 상위 구간은 아래 @media */')
    L.push(`  --ds-grid-columns: ${grid.mobile.columns};`)
    L.push(`  --ds-grid-gutter: ${toRem(grid.mobile.gutter)};`)
    L.push(`  --ds-grid-margin: ${toRem(grid.mobile.margin)};`)
    L.push(`  --ds-grid-container: ${gridContainerVal(grid.mobile.container)};`)
}
L.push('}', '')

// grid 브레이크포인트 오버라이드 (plain media, tree-shake 안 됨). breakpoint 와 같은 rem 단위 사용.
const gridEntries = Object.entries(breakpoint).sort((a, b) => a[1] - b[1])
for (const [key, px] of gridEntries) {
    const g = grid[key]
    if (!g) continue
    L.push(`@media (min-width: ${toRem(px)}) {`, '  :root {')
    L.push(`    --ds-grid-columns: ${g.columns};`)
    L.push(`    --ds-grid-gutter: ${toRem(g.gutter)};`)
    L.push(`    --ds-grid-margin: ${toRem(g.margin)};`)
    L.push(`    --ds-grid-container: ${gridContainerVal(g.container)};`)
    L.push('  }', '}', '')
}

// shadow 다크 오버라이드 — 색만 shadow.<키>.color.dark 로 바꾼다(지오메트리는 동일). plain .dark
// 다크 색은 키마다 tokens.json 이 정한다(예: shadow-1 은 라이트와 같은 black.5, sm·md 는 흰색 alpha).
if (Object.keys(shadow).length) {
    L.push('.dark {', '  /* shadow (다크 = tokens.json color.dark) */')
    for (const [k, v] of Object.entries(shadow)) L.push(`  --ds-shadow-${k}: ${shadowCss(v, 'dark')};`)
    L.push('}', '')
}

// 인쇄 전용 라이트 — .print-light 를 단 영역은 화면 테마(다크 포함)와 관계없이 인쇄할 때만 라이트 값으로 찍힌다.
// 종이에 어두운 면을 찍지 않기 위해서다. .light 와 같은 scale · purpose · overlay 에 라이트 그림자까지 다시 선언한다.
// 사용처: components/custom/report-theme-scope.tsx(K-BIGx 보고서)
L.push('/* 인쇄 전용 라이트(.print-light) */', '@media print {', '  .print-light {', '    color-scheme: light;')
for (const hue of hues) for (const s of scale) L.push(`    --ds-${hue}-${s}: var(--raw-${hue}-${s});`)
for (const [name, val] of Object.entries(semantic)) L.push(`    --ds-${name}: ${rawVarRef(val.light)};`)
for (const [k, v] of Object.entries(overlay)) L.push(`    --ds-overlay-${k}: ${resolveAlpha(v.light)};`)
for (const [k, v] of Object.entries(shadow)) L.push(`    --ds-shadow-${k}: ${shadowCss(v, 'light')};`)
L.push('  }', '}', '')

// @theme — spacing base 하나로 숫자 스케일 전체 지배: p-N = calc(var(--spacing) * N), 무한.
L.push('@theme {', `  --spacing: ${toRem(spacingBase)};`)
// breakpoint — Tailwind 기본(sm/md/lg/xl/2xl)을 그대로 쓴다. 기본을 initial 로 지우면 shadcn 원본·개발자에게
// 익숙한 sm:/md: 가 CSS 없이 조용히 무효(silent no-op)가 돼 디버깅이 어렵기 때문이다. tokens.json 의 breakpoint
// (md·xl)는 grid·typography 티어 생성용 데이터라, 값이 Tailwind 기본과 같으면 CSS 로는 중복 선언하지 않는다.
// 값이 다른 진짜 커스텀 브레이크포인트만 @theme 에 추가로 emit 한다(예: 향후 tokens.json 에 다른 폭을 넣을 때).
const TW_DEFAULT_BREAKPOINT_PX = {sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536}
const customBreakpoints = Object.entries(breakpoint).filter(([k, v]) => TW_DEFAULT_BREAKPOINT_PX[k] !== v)
if (customBreakpoints.length) {
    L.push('', '  /* breakpoint — Tailwind 기본과 다른 커스텀만 추가(기본 sm/md/lg/xl/2xl 은 그대로 사용) */')
    for (const [k, v] of customBreakpoints) L.push(`  --breakpoint-${k}: ${toRem(v)};`)
}
// container — Tailwind 기본 max-w 스케일(max-w-xs~7xl)도 그대로 두고 프로젝트 키(content)를 "추가"만 한다.
// shadcn 이 max-w-xs/max-w-sm 등을 쓰므로 기본을 지우면 그 폭 제한이 조용히 사라진다. content 는 그 위에 얹는다.
if (Object.keys(container).length) {
    L.push('', '  /* container(max-width) — Tailwind 기본 스케일 유지 + 프로젝트 키(content) 추가 */')
    for (const [k, v] of Object.entries(container)) L.push(`  --container-${k}: ${toRem(v)};`)
}
L.push('}', '')

// @theme inline — Tailwind 유틸 브리지 (plain --ds-* 참조). size-* rounded-* shadow-* blur-*
L.push('@theme inline {')
for (const k of Object.keys(size)) L.push(`  --spacing-${k}: var(--ds-spacing-${k});`)
for (const k of Object.keys(radius)) L.push(`  --radius-${k}: var(--ds-radius-${k});`)
for (const k of Object.keys(shadow)) L.push(`  --shadow-${k}: var(--ds-shadow-${k});`)
for (const k of Object.keys(blur)) L.push(`  --blur-${k}: var(--ds-blur-${k});`)
for (const [k, v] of Object.entries(tracking)) L.push(`  --tracking-${k}: ${toRem(v)};`)
L.push('}', '')

// typography — 복합 토큰 → .typo-* (모바일 기본 + 태블릿/PC 미디어쿼리), Tailwind utilities 레이어.
// @theme 의 --text-* 는 font-size+line-height 만 짝지을 수 있고 font-weight·letter-spacing 은 별도
// 네임스페이스라 한 클래스로 못 묶는다(PB-07/08 이 요구하는 "typo-* 하나만" 원칙과 안 맞음) — 그래서
// 커스텀 클래스로 4개 속성 + 반응형을 한 클래스에 담는다.
// @utility(Tailwind 커스텀 유틸리티 API)는 안 쓴다 — @utility 도 결국 JIT 콘텐츠 스캔 대상이라, 이
// 클래스명을 `typo-${name}` 처럼 동적으로 조합해 쓰는 곳(예: typography 가이드 페이지가 tokens.json 의
// 45개 항목을 순회하며 미리보기를 그리는 부분)은 리터럴로 안 잡혀 전부 무효 클래스가 된다. 대신 plain
// `@layer utilities { }` 로 감싼다 — 콘텐츠 스캔과 무관하게 항상 전부 출력되면서도, 이름 그대로 Tailwind
// 의 정식 utilities 레이어에 들어가 레이어 없는(unlayered) 클래스의 "항상 우선" 문제를 피한다.
const typoNames = Object.keys(typography)
if (typoNames.length) {
    // 1) 공유 하위값 primitive — 굵기·행간·자간은 역할이 아니라 원시값(700·1.5·0)이라, 색상 primitive
    //    (--raw-blue-500)와 같은 --raw-* 네임스페이스에 둔다. font-weight/line-height/letter-spacing 은
    //    몇 개의 공유값이라 한 번만 낸다("bold=700" 이 45번 복제되던 걸 모음). .typo-* 가 이 원시를 소비한다.
    L.push(':root {')
    L.push('  /* typography primitive — 원시 하위값(굵기·행간·자간). color 처럼 --raw-*, typo 가 이름 참조 */')
    for (const [k, v] of Object.entries(fontWeight)) L.push(`  --raw-font-weight-${k}: ${v};`)
    for (const [k, v] of Object.entries(lineHeight)) L.push(`  --raw-line-height-${k}: ${v};`)
    for (const [k, v] of Object.entries(letterSpacing)) L.push(`  --raw-letter-spacing-${k}: ${toRem(v)};`)
    L.push('}', '')

    // 2) font-size primitive — 크기도 원시 스케일값이라 --raw-font-size-*(색상 스케일 --raw-blue-* 와 동렬).
    //    굵기·행간·자간은 위 primitive 라 이 변수는 크기만 담는다. 크기는 굵기와 무관해 tier(display-xl
    //    등) 로 공유한다: display-xl-bold/medium/regular 3개가 --raw-font-size-display-xl 하나를 참조 →
    //    변수 1/3. -tablet/-pc 는 각 구간 크기다. 앞 구간과 값이 같으면 변수를 참조해 리터럴 중복을 막는다.
    L.push(':root {')
    L.push('  /* font-size primitive → 기본(모바일) · -tablet · -pc, 굵기 무관·tier 공유 */')
    // 범용 크기 이름(fontSize) — 여러 단계가 나눠 쓰는 크기.
    const pushSize = (sizeName, size) => {
        const [mobileCss, tabletCss, pcCss] = [size.mobile, size.tablet, size.pc].map(sizeCss)
        L.push(`  --raw-font-size-${sizeName}: ${mobileCss};`)
        const tablet = tabletCss === mobileCss ? `var(--raw-font-size-${sizeName})` : tabletCss
        const pc = pcCss === tabletCss ? `var(--raw-font-size-${sizeName}-tablet)` : pcCss
        L.push(`  --raw-font-size-${sizeName}-tablet: ${tablet};`)
        L.push(`  --raw-font-size-${sizeName}-pc: ${pc};`)
    }
    for (const [sizeName, size] of Object.entries(fontSize)) pushSize(sizeName, size)
    const emittedTiers = new Set()
    for (const [name, t] of Object.entries(typography)) {
        const tier = tierOf(name)
        if (emittedTiers.has(tier)) continue
        emittedTiers.add(tier)
        // 이름으로 크기를 가리키는 단계는 자기 크기 변수를 만들지 않는다 — 클래스가 그 이름의 변수를 바로 쓴다.
        if (typeof t.size === 'string') continue
        pushSize(tier, t.size)
    }
    L.push('}', '')

    // 3) .typo-* 클래스 = 타이포의 semantic 층 — 네 원시(primitive)를 한 세트로 묶는다(색상 semantic 이
    //    --raw-* 를 참조하는 것과 동일 구조). font-size 는 tier, 나머지는 공유 primitive.
    L.push(`@layer utilities {`)
    L.push(`  /* typography → .typo-* (모바일 기본, ${typoTabletBp}px↑ 태블릿, ${typoPcBp}px↑ PC) */`)
    for (const [name, t] of Object.entries(typography)) {
        const tier = typeof t.size === 'string' ? t.size : tierOf(name)
        L.push(`  .typo-${name} {`)
        L.push(`    font-size: var(--raw-font-size-${tier});`)
        L.push(`    font-weight: var(--raw-font-weight-${t.weight});`)
        L.push(`    line-height: var(--raw-line-height-${t.lineHeight});`)
        if (t.letterSpacing !== undefined) L.push(`    letter-spacing: var(--raw-letter-spacing-${t.letterSpacing});`)
        L.push(`    @media (min-width: ${typoTabletBp}px) {`)
        L.push(`      font-size: var(--raw-font-size-${tier}-tablet);`)
        L.push('    }')
        L.push(`    @media (min-width: ${typoPcBp}px) {`)
        L.push(`      font-size: var(--raw-font-size-${tier}-pc);`)
        L.push('    }')
        L.push('  }')
    }
    L.push('}', '')
}

// .grid-layout — grid(columns/gutter/margin/container)를 한 클래스로 캡슐화.
// width = min(100% − 2×margin, container) + margin-inline:auto:
//  · 넓은 화면: container 고정폭으로 캡핑되고 남는 공간이 자동 여백(중앙정렬) → 스펙의 큰 여백(204/360)이 자동
//  · 좁은 화면: container 에 못 미치면 최소 margin 만 남기고 폭이 유동으로 줄어듦(컬럼이 과하게 안 좁아짐)
// @layer utilities 로 감싼다 — unlayered 면 모든 layered(Tailwind 유틸·.typo-*)를 무조건 이겨(always-wins)
// 예컨대 gap-8 이 조용히 무시된다. .typo-* 와 동일하게 utilities 레이어에 둬 그 문제를 피한다.
if (Object.keys(grid).length) {
    L.push('@layer utilities {')
    L.push('  /* .grid-layout — tokens.json grid 기반 반응형 컬럼 그리드.')
    L.push('     width = min(100% − 2×margin, container): 넓으면 container 고정폭 중앙정렬(남는 공간=자동 여백),')
    L.push('     좁으면 최소 margin 만 남기고 폭이 줄어든다. margin=가장자리 최소 여백, container=콘텐츠 고정 폭. */')
    L.push('  .grid-layout {')
    L.push('    display: grid;')
    L.push('    grid-template-columns: repeat(var(--ds-grid-columns), minmax(0, 1fr));')
    L.push('    column-gap: var(--ds-grid-gutter);')
    L.push('    width: min(100% - 2 * var(--ds-grid-margin), var(--ds-grid-container));')
    L.push('    margin-inline: auto;')
    L.push('  }')
    L.push('')
    L.push('  /* .content-layout — 컬럼 그리드 없이 콘텐츠 폭 상한(max-w-content)과 그리드 가장자리 여백만')
    L.push('     공유하는 셸. 티어별 container(예: md 792) 대신 항상 콘텐츠 최대 폭으로 캡핑하므로,')
    L.push('     헤더처럼 좁은 티어에서도 한 줄 유지가 필요한 풀블리드 요소에 쓴다. */')
    L.push('  .content-layout {')
    L.push('    width: min(100% - 2 * var(--ds-grid-margin), var(--container-content));')
    L.push('    margin-inline: auto;')
    L.push('  }')
    L.push('}', '')
}

// z-index → z-* 유틸. Tailwind v4 엔 z-index 테마 네임스페이스가 없어 @utility 로 만든다
// (@utility 라 focus:/hover: 등 variant 도 자동 지원). z-[숫자] 하드코딩 대신 z-modal 처럼 쓴다. [CD-002]
if (Object.keys(z).length) {
    L.push('/* z-index → z-* 유틸 (@utility 라 focus: 등 variant 지원) */')
    for (const k of Object.keys(z)) L.push(`@utility z-${k} {`, `  z-index: var(--ds-z-${k});`, '}')
    L.push('')
}

// overlay → bg-overlay-* 유틸 하나만. --color-* 브리지(@theme inline)에 올리면 text-*/border-* 등
// 색을 받는 유틸리티 전부가 같이 생겨버리는데(오사용 위험), 배경 전용 토큰이라 @utility 로 bg- 만
// 콕 집어 만든다. 이것도 JIT 콘텐츠 스캔 대상이라, 실제로 어딘가 리터럴로 써야 CSS 가 생성된다.
if (Object.keys(overlay).length) {
    L.push('/* overlay → bg-overlay-* 유틸 (배경 전용 — text-*, border-* 등은 의도적으로 안 만듦) */')
    for (const k of Object.keys(overlay))
        L.push(`@utility bg-overlay-${k} {`, `  background-color: var(--ds-overlay-${k});`, '}')
    L.push('')
}

// 높이 기준 @custom-variant — 너비만 다루는 Tailwind 기본 브레이크포인트로 표현할 수 없는 축.
// 임계값은 tokens.json 의 breakpointHeight 한 곳에서만 바꾼다.
if (Object.keys(breakpointHeight).length) {
    const short = toRem(breakpointHeight.short)
    L.push(
        '/* 높이 기준 변형 (JSX 프리픽스) — 임계값은 tokens.json 의 breakpointHeight */',
        `/* 세로 ${breakpointHeight.short}px 미만 — 밀도 한 단계 축소 */`,
        '@custom-variant short {',
        `  @media (height < ${short}) {`,
        '    @slot;',
        '  }',
        '}',
        '',
    )
}

// ── K-BIGx 보고서 인쇄본 전용(tokens.json kbigxPrint) ──
// 다른 화면에 섞이지 않게 두 겹으로 막는다.
//   1) 값(--kbx-*)은 .kbigx-print 상자 안에서만 정의한다. 바깥에서 kbx 클래스를 써도 값이 없어 효과가 없다.
//   2) 클래스 이름에 모두 kbx 가 붙어 기존 색 · 간격 · 글자 이름과 겹치지 않는다.
// 글자 크기만 text-kbx-26 이 아니라 kbx-text-26 이다. text- 로 두면 cn(twMerge)이 색(text-kbx-foreground)과
//   같은 종류로 보고 둘 중 하나를 지운다.
// 주의: p-kbx-* · rounded-kbx-* · leading-kbx-* 는 twMerge 에 등록돼 있지 않아 cn() 이 기본 클래스(p-4 등)와
//   겹침을 정리하지 않는다. 한 요소에 같은 속성을 두 번 주지 않는다.
const kbigxPrint = tokens.kbigxPrint
if (kbigxPrint) {
    const scope = kbigxPrint.scope ?? 'kbigx-print'
    const kbxColor = Object.entries(kbigxPrint.color ?? {})
    const kbxFontSize = kbigxPrint.fontSize ?? []
    const kbxSpacing = kbigxPrint.spacing ?? []
    const kbxRadius = kbigxPrint.radius ?? []
    const kbxLineHeight = Object.entries(kbigxPrint.lineHeight ?? {})
    const kbxLetterSpacing = Object.entries(kbigxPrint.letterSpacing ?? {})
    const kbxBorderWidth = Object.entries(kbigxPrint.borderWidth ?? {})
    const kbxFontWeight = Object.entries(kbigxPrint.fontWeight ?? {})

    // 역할 색은 semantic 과 같은 규칙 — primitive("blue.500") 나 extra("extra.indigo")만 참조한다. hex 는 막는다.
    // 섞은 색 — {"mix": "mint.700", "amount": 45, "base": "common.white"} 는 두 색을 미리 섞은 불투명 색이다.
    //   투명도(/45)로 겹치면 Safari 가 PDF 로 만들 때 Chrome 과 다른 색을 칠해서, 인쇄본은 섞은 색을 쓴다.
    const kbxRefValue = (group, step) =>
        group === 'extra' ? `var(--raw-extra-${step})` : `var(--raw-${group}-${step})`
    const kbxColorValue = (name, v) => {
        if (v && typeof v === 'object') {
            const isValidMix =
                typeof v.amount === 'number' &&
                v.amount > 0 &&
                v.amount < 100 &&
                [v.mix, v.base].every((ref) => String(ref).includes('.'))
            if (!isValidMix) {
                errors.push(`kbigxPrint.color.${name}: 섞은 색은 {"mix": 참조, "amount": 1~99, "base": 참조} 로 쓴다`)
                return 'transparent'
            }
            return `color-mix(in srgb, ${kbxRefValue(...parseRef(v.mix))} ${v.amount}%, ${kbxRefValue(...parseRef(v.base))})`
        }
        if (HEX.test(v) || !String(v).includes('.')) {
            errors.push(
                `kbigxPrint.color.${name}: "${v}" — hex 대신 primitive(blue.500) 또는 extra(extra.이름)를 참조한다`,
            )
            return v
        }
        return kbxRefValue(...parseRef(v))
    }
    for (const [list, key] of [
        [kbxFontSize, 'fontSize'],
        [kbxSpacing, 'spacing'],
        [kbxRadius, 'radius'],
    ]) {
        for (const v of list) if (typeof v !== 'number') errors.push(`kbigxPrint.${key}: ${v} 는 px 숫자여야 한다`)
    }
    for (const v of kbxSpacing) {
        if (v % spacingBase === 0)
            errors.push(`kbigxPrint.spacing: ${v} 는 ${spacingBase}의 배수라 기본 간격(p-${v / spacingBase})을 쓴다`)
    }

    L.push(`/* K-BIGx 보고서 인쇄본 전용 — .${scope} 안에서만 값이 있다(tokens.json kbigxPrint) */`)
    L.push(`.${scope} {`)
    for (const [k, v] of kbxColor) L.push(`  --kbx-color-${k}: ${kbxColorValue(k, v)};`)
    for (const v of kbxFontSize) L.push(`  --kbx-text-${v}: ${toRem(v)};`)
    for (const v of kbxSpacing) L.push(`  --kbx-spacing-${v}: ${toRem(v)};`)
    for (const v of kbxRadius) L.push(`  --kbx-radius-${v}: ${toRem(v)};`)
    for (const [k, v] of kbxLineHeight) L.push(`  --kbx-leading-${k}: ${v};`)
    for (const [k, v] of kbxLetterSpacing) L.push(`  --kbx-tracking-${k}: ${typeof v === 'number' ? toRem(v) : v};`)
    for (const [k, v] of kbxBorderWidth) L.push(`  --kbx-border-${k}: ${v}px;`)
    for (const [k, v] of kbxFontWeight) L.push(`  --kbx-font-weight-${k}: ${v};`)
    L.push('}', '')

    L.push('@theme inline {')
    for (const [k] of kbxColor) L.push(`  --color-kbx-${k}: var(--kbx-color-${k});`)
    for (const v of kbxSpacing) L.push(`  --spacing-kbx-${v}: var(--kbx-spacing-${v});`)
    for (const v of kbxRadius) L.push(`  --radius-kbx-${v}: var(--kbx-radius-${v});`)
    for (const [k] of kbxLineHeight) L.push(`  --leading-kbx-${k}: var(--kbx-leading-${k});`)
    for (const [k] of kbxLetterSpacing) L.push(`  --tracking-kbx-${k}: var(--kbx-tracking-${k});`)
    for (const [k] of kbxFontWeight) L.push(`  --font-weight-kbx-${k}: var(--kbx-font-weight-${k});`)
    L.push('}', '')

    L.push('@layer utilities {')
    for (const v of kbxFontSize) L.push(`  .kbx-text-${v} {`, `    font-size: var(--kbx-text-${v});`, '  }')
    // 선 두께 — 기본 border-* 는 정수 px 만 있어 1.5px 같은 두께를 따로 낸다. 선 모양 · 색은 기본 유틸(border-kbx-*)이 맡는다.
    const BORDER_SIDES = {
        '': 'border-width',
        t: 'border-top-width',
        r: 'border-right-width',
        b: 'border-bottom-width',
        l: 'border-left-width',
    }
    for (const [k] of kbxBorderWidth) {
        for (const [side, property] of Object.entries(BORDER_SIDES)) {
            L.push(`  .kbx-border-${side ? `${side}-` : ''}${k} {`, `    ${property}: var(--kbx-border-${k});`, '  }')
        }
    }
    L.push('}', '')
}

// ── 메인페이지 유리 배지 재질(tokens.json glass) — 메인 홈 ③ 데이터의 Badge glass 전용 ──
// 색 · 그림자를 테마(light · dark)마다 --ds-glass-* 로 낸다 — 가장 가까운 .light/.dark 를 따르므로 가이드의 강제 테마
// 미리보기 안에서도 맞다.
//   색: 프리미티브 참조("gray.900" · "common.white") 또는 {"ref": 참조, "alpha": %} — 투명도는 color-mix 로 섞는다.
//   그림자: 겹 배열 [{inset?, x, y, blur, spread, color}] — px → rem.
// 유틸: bg-glass-* · text-glass-* (--color-glass-*), shadow-glass (--shadow-glass).
const glass = tokens.glass
if (glass) {
    const glassColors = Object.entries(glass.color ?? {})
    const glassShadows = Object.entries(glass.shadow ?? {})
    const glassColorValue = (path, v) => {
        if (v && typeof v === 'object') {
            if (typeof v.alpha !== 'number' || v.alpha <= 0 || v.alpha >= 100 || !String(v.ref).includes('.')) {
                errors.push(`glass.${path}: 투명도를 섞은 색은 {"ref": 참조, "alpha": 0~100 사이 %} 로 쓴다`)
                return 'transparent'
            }
            return `color-mix(in srgb, ${rawVarRef(v.ref)} ${v.alpha}%, transparent)`
        }
        if (HEX.test(String(v)) || !String(v).includes('.')) {
            errors.push(`glass.${path}: "${v}" — hex 대신 primitive · common · extra 를 참조한다`)
            return String(v)
        }
        return rawVarRef(v)
    }
    const glassShadowValue = (path, layers) =>
        (Array.isArray(layers) ? layers : [])
            .map(
                (l, i) =>
                    `${l.inset ? 'inset ' : ''}${toRem(l.x ?? 0)} ${toRem(l.y ?? 0)} ${toRem(l.blur ?? 0)} ${toRem(l.spread ?? 0)} ${glassColorValue(`${path}[${i}]`, l.color)}`,
            )
            .join(', ')
    const glassVars = (mode, prefix) => [
        ...glassColors.map(
            ([k, v]) => `  --ds-${prefix}-${k}: ${glassColorValue(`color.${k}.${mode}`, v[mode] ?? v.light)};`,
        ),
        ...glassShadows.map(
            ([k, v]) => `  --ds-${prefix}-shadow-${k}: ${glassShadowValue(`shadow.${k}.${mode}`, v[mode] ?? v.light)};`,
        ),
    ]
    const shadowUtilName = (k) => (k === 'default' ? 'glass' : `glass-${k}`)

    L.push('/* 유리 배지 재질 — 라이트(tokens.json glass) */', ':root, .light {')
    L.push(...glassVars('light', 'glass'))
    L.push('}', '', '/* 유리 배지 재질 — 다크 */', '.dark {')
    L.push(...glassVars('dark', 'glass'))
    L.push('}', '', '@theme inline {')
    for (const [k] of glassColors) L.push(`  --color-glass-${k}: var(--ds-glass-${k});`)
    for (const [k] of glassShadows) L.push(`  --shadow-${shadowUtilName(k)}: var(--ds-glass-shadow-${k});`)
    L.push('}', '')
}

if (errors.length) {
    console.error(`❌ kbigxPrint · glass 토큰 오류:\n  ${errors.join('\n  ')}`)
    process.exit(1)
}

writeFileSync(OUT, L.join('\n'))
console.log(
    `✅ tokens.css 생성 — color(hue ${hues.length}·semantic ${Object.keys(semantic).length}·alpha ${Object.keys(alpha).length}), ` +
        `spacingBase ${spacingBase}px, radiusBase ${radiusBase}px, radius ${Object.keys(radius).length}, ` +
        `size ${Object.keys(size).length}, shadow ${Object.keys(effect.shadow ?? {}).length}, ` +
        `blur ${Object.keys(effect.blur ?? {}).length}, overlay ${Object.keys(overlay).length}, ` +
        `breakpoint ${Object.keys(breakpoint).length}(+높이 ${Object.keys(breakpointHeight).length}), ` +
        `container ${Object.keys(container).length}, ` +
        `grid ${Object.keys(grid).length}, z ${Object.keys(z).length}, typography ${typoNames.length}` +
        (kbigxPrint
            ? `, kbigxPrint(color ${Object.keys(kbigxPrint.color ?? {}).length}·text ${(kbigxPrint.fontSize ?? []).length}` +
              `·spacing ${(kbigxPrint.spacing ?? []).length}·radius ${(kbigxPrint.radius ?? []).length})`
            : ''),
)
