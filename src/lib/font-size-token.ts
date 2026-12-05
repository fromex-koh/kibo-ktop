// tokens.json 글자 크기 값(fontSize · typography 의 size) — 가이드 화면이 값을 글로 보여 줄 때 쓴다.
// 구간 값은 px 숫자, 또는 화면 폭에 따라 커지는 유동 크기 {min?, vw, max?}(min · max 는 px, vw 는 화면 폭 %).
// CSS 로 바꾸는 규칙은 생성기(scripts/build-tokens.mjs 의 sizeCss)와 같다 — 여기는 rem 대신 px 로 적는다.
export type FluidFontSize = {min?: number; vw: number; max?: number}
export type FontSizeValue = number | FluidFontSize
export type TierFontSize = {mobile: FontSizeValue; tablet: FontSizeValue; pc: FontSizeValue}

export const formatFontSizeValue = (value: FontSizeValue): string => {
    if (typeof value === 'number') return `${value}px`
    const vw = `${value.vw}vw`
    if (value.min !== undefined && value.max !== undefined) return `clamp(${value.min}px, ${vw}, ${value.max}px)`
    if (value.max !== undefined) return `min(${vw}, ${value.max}px)`
    if (value.min !== undefined) return `max(${value.min}px, ${vw})`
    return vw
}
