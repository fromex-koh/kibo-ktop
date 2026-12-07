import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {TriangleAlert} from 'lucide-react'
import {Alert, AlertDescription} from '@/components/ui/alert'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '색상 (Color)'}

// 각 슬롯에서 '실제로 쓰는' 대표 유틸리티 하나만 노출한다 — bg-/text-/border- 를 다 나열하면
// text-background 처럼 안 쓰는 조합까지 보여 헷갈리기 때문. 유형별로:
//   -foreground(텍스트색) → text- · border/-border(테두리) → border- · ring/-ring(포커스링) → ring- ·
//   input/control(폼·선택 컨트롤 테두리) → border- · 그 외(배경 표면) → bg-.
// 다른 접두사(outline-/divide-/fill-/stroke- 등)도 전부 유효하며(설명 참고) 필요하면 직접 붙여 쓴다.
// scroll-thumb/track 은 pseudo-element(::-webkit-scrollbar) 전용이라 Tailwind 유틸리티 자체가
// 없다(build-tokens.mjs 의 NO_UTILITY_SLOTS) — CSS 안에서 var() 로 직접 참조하는 게 유일한 사용법이라
// 복사값도 유틸리티 클래스가 아니라 그 CSS 변수 자체로 보여준다.
// 테두리 전용 색 슬롯 — 이름에 'border' 를 넣으면 유틸이 border-border-* 로 이중접두라, 슬롯명엔 border 를
// 빼고(예: subtle-1) 유틸 표기만 border- 로 강제한다 → border-subtle-1.
const BORDER_TONE_SLOTS = new Set(['subtle-1', 'subtle-2', 'subtle-3', 'secondary-strong', 'tertiary-strong'])
const TEXT_TONE_SLOTS = new Set([
    'disabled',
    'disabled-subtle',
    'placeholder',
    'primary-strong',
    'badge-solid-fg',
    'avatar-foreground',
    'avatar-org-foreground',
    'calendar-sunday',
    'calendar-saturday',
    'select-selected-foreground',
])
// 이름은 -border 지만 테두리가 아니라 1px 면(구분선·진행 레일)으로 그리는 슬롯 — 실제 사용처가 bg- 다.
const LINE_SURFACE_SLOTS = new Set(['menu-overlay-border'])
const utilClasses = (name: string): string[] => {
    if (name === 'scroll-thumb' || name === 'scroll-track') return [`var(--ds-${name})`]
    if (LINE_SURFACE_SLOTS.has(name)) return [`bg-${name}`]
    if (TEXT_TONE_SLOTS.has(name)) return [`text-${name}`]
    if (name === 'foreground' || name.endsWith('-foreground') || name.startsWith('foreground-')) return [`text-${name}`]
    if (name === 'border' || name.endsWith('-border') || BORDER_TONE_SLOTS.has(name)) return [`border-${name}`]
    if (name === 'ring' || name.endsWith('-ring')) return [`ring-${name}`]
    if (name === 'input' || name === 'control') return [`border-${name}`]
    return [`bg-${name}`]
}

// 앱이 실제로 쓰는 시맨틱 토큰(--ds → bg-*/text-* 유틸)을 tokens.json 에서 그대로 문서화한다.
// 인덱싱 타입 오류를 피하려고 Record 로 받는다(값 형태는 build-tokens 검증이 보장).
const primitive: Record<string, Record<string, string>> = tokens.primitive
const common: Record<string, string> = tokens.common
const extra: Record<string, string> = tokens.extra
type SemanticValue = {light: string; dark: string}
const semantic: Record<string, SemanticValue> = tokens.semantic

// 투명 값(alpha) 뒤에 깔 체커보드 (토큰 뷰어 인라인 var 은 PB-12 허용).
// --raw-* 는 모드에 안 뒤집히는 고정 프리미티브라 라이트/다크 어디서든 동일한 '투명 표시' 체커가 된다.
const CHECKERBOARD =
    'repeating-conic-gradient(var(--raw-gray-300) 0% 25%, var(--raw-common-white) 0% 50%) 0 0 / 8px 8px'

// 참조("gray.900"·"common.white"·"extra.cyan"·"black.75") → CSS 색. alpha(black/white)는 rgba, 그 외는 hex.
const rawColor = (ref: string): string => {
    if (ref === 'transparent' || ref === 'currentColor') return ref
    const [hue, step] = ref.split('.')
    if (hue === 'black' || hue === 'white') {
        return `rgba(${hue === 'black' ? '0, 0, 0' : '255, 255, 255'}, ${Number(step) / 100})`
    }
    if (hue === 'common') return common[step]
    if (hue === 'extra') return extra[step]
    // 팔레트 칸이 다른 칸을 가리키면('blue.500') 가리킨 칸의 hex 를 쓴다(한 단계만).
    const cell = primitive[hue][step]
    return cell.startsWith('#') ? cell : rawColor(cell)
}

// tokens.json 에 명시된 테마별 참조를 색상값으로 해석한다.
const resolveModes = (val: SemanticValue): {light: string; dark: string} => {
    return {light: rawColor(val.light), dark: rawColor(val.dark)}
}

// tokens.json 에 명시된 light / dark primitive 참조를 그대로 표기한다.
const refLabel = (val: SemanticValue): string => {
    return `${val.light} / ${val.dark}`
}

// 표기 — hex 는 tokens.json · 디자인 원본과 같게 대문자 hex, 반투명(alpha)은 rgba 그대로.
const colorText = (color: string): string => (color.startsWith('#') ? color.toUpperCase() : color)

// '현재' 칸 배경 유틸리티 클래스 — Tailwind 는 className 에 리터럴로 등장하는 클래스명만 스캔하므로
// `bg-${name}` 처럼 동적으로 조합하면 생성되지 않는다. semantic 슬롯 전부를 리터럴로 나열하며, 키 타입이
// tokens.semantic 이라 슬롯을 추가하고 여기 빠뜨리면 typecheck 가 실패한다(스와치가 빈칸으로 나가지 않게).
// scroll-thumb/track 은 pseudo-element 전용이라 --color-* 유틸이 없어(build-tokens.mjs 의 NO_UTILITY_SLOTS)
// var() 임의값으로 참조한다.
const LIVE_SWATCH_CLASS: Record<keyof typeof tokens.semantic, string> = {
    background: 'bg-background',
    surface: 'bg-surface',
    page: 'bg-page',
    field: 'bg-field',
    foreground: 'bg-foreground',
    'foreground-subtle': 'bg-foreground-subtle',
    'label-foreground': 'bg-label-foreground',
    disabled: 'bg-disabled',
    'disabled-subtle': 'bg-disabled-subtle',
    placeholder: 'bg-placeholder',
    card: 'bg-card',
    'card-foreground': 'bg-card-foreground',
    popover: 'bg-popover',
    'popover-foreground': 'bg-popover-foreground',
    primary: 'bg-primary',
    'primary-strong': 'bg-primary-strong',
    'primary-hover': 'bg-primary-hover',
    'primary-pressed': 'bg-primary-pressed',
    'primary-foreground': 'bg-primary-foreground',
    secondary: 'bg-secondary',
    'secondary-hover': 'bg-secondary-hover',
    'secondary-pressed': 'bg-secondary-pressed',
    'secondary-strong': 'bg-secondary-strong',
    'secondary-foreground': 'bg-secondary-foreground',
    'secondary-foreground-hover': 'bg-secondary-foreground-hover',
    'secondary-foreground-pressed': 'bg-secondary-foreground-pressed',
    tertiary: 'bg-tertiary',
    'tertiary-hover': 'bg-tertiary-hover',
    'tertiary-pressed': 'bg-tertiary-pressed',
    'tertiary-strong': 'bg-tertiary-strong',
    'tertiary-foreground': 'bg-tertiary-foreground',
    muted: 'bg-muted',
    'muted-foreground': 'bg-muted-foreground',
    accent: 'bg-accent',
    'accent-foreground': 'bg-accent-foreground',
    destructive: 'bg-destructive',
    'destructive-foreground': 'bg-destructive-foreground',
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    info: 'bg-info',
    'status-evaluated': 'bg-status-evaluated',
    'primary-subtle': 'bg-primary-subtle',
    'action-check-halo': 'bg-action-check-halo',
    border: 'bg-border',
    'subtle-1': 'bg-subtle-1',
    'subtle-2': 'bg-subtle-2',
    'subtle-3': 'bg-subtle-3',
    input: 'bg-input',
    control: 'bg-control',
    'separator-dot': 'bg-separator-dot',
    ring: 'bg-ring',
    'chart-1': 'bg-chart-1',
    'chart-2': 'bg-chart-2',
    'chart-3': 'bg-chart-3',
    'chart-4': 'bg-chart-4',
    'chart-5': 'bg-chart-5',
    'report-series-1': 'bg-report-series-1',
    'report-series-2': 'bg-report-series-2',
    'report-series-3': 'bg-report-series-3',
    'report-series-4': 'bg-report-series-4',
    'report-series-5': 'bg-report-series-5',
    'report-series-6': 'bg-report-series-6',
    'donut-1': 'bg-donut-1',
    'donut-2': 'bg-donut-2',
    'donut-3': 'bg-donut-3',
    'donut-4': 'bg-donut-4',
    'donut-5': 'bg-donut-5',
    'donut-6': 'bg-donut-6',
    'donut-7': 'bg-donut-7',
    'donut-8': 'bg-donut-8',
    'cash-flow-cf-1': 'bg-cash-flow-cf-1',
    'cash-flow-cf-1-foreground': 'bg-cash-flow-cf-1-foreground',
    'cash-flow-cf-2': 'bg-cash-flow-cf-2',
    'cash-flow-cf-2-foreground': 'bg-cash-flow-cf-2-foreground',
    'cash-flow-cf-3': 'bg-cash-flow-cf-3',
    'cash-flow-cf-3-foreground': 'bg-cash-flow-cf-3-foreground',
    'cash-flow-cf-4': 'bg-cash-flow-cf-4',
    'cash-flow-cf-4-foreground': 'bg-cash-flow-cf-4-foreground',
    'cash-flow-cf-5': 'bg-cash-flow-cf-5',
    'cash-flow-cf-5-foreground': 'bg-cash-flow-cf-5-foreground',
    'cash-flow-cf-6': 'bg-cash-flow-cf-6',
    'cash-flow-cf-6-foreground': 'bg-cash-flow-cf-6-foreground',
    'cash-flow-gauge-cf-1-from': 'bg-cash-flow-gauge-cf-1-from',
    'cash-flow-gauge-cf-1-to': 'bg-cash-flow-gauge-cf-1-to',
    'cash-flow-gauge-cf-2-from': 'bg-cash-flow-gauge-cf-2-from',
    'cash-flow-gauge-cf-2-to': 'bg-cash-flow-gauge-cf-2-to',
    'cash-flow-gauge-cf-3-from': 'bg-cash-flow-gauge-cf-3-from',
    'cash-flow-gauge-cf-3-to': 'bg-cash-flow-gauge-cf-3-to',
    'cash-flow-gauge-cf-4-from': 'bg-cash-flow-gauge-cf-4-from',
    'cash-flow-gauge-cf-4-to': 'bg-cash-flow-gauge-cf-4-to',
    'cash-flow-gauge-cf-5-from': 'bg-cash-flow-gauge-cf-5-from',
    'cash-flow-gauge-cf-5-to': 'bg-cash-flow-gauge-cf-5-to',
    'cash-flow-gauge-cf-6-from': 'bg-cash-flow-gauge-cf-6-from',
    'cash-flow-gauge-cf-6-to': 'bg-cash-flow-gauge-cf-6-to',
    'grade-scale-track': 'bg-grade-scale-track',
    'gauge-excellent-from': 'bg-gauge-excellent-from',
    'gauge-excellent-to': 'bg-gauge-excellent-to',
    'gauge-good-from': 'bg-gauge-good-from',
    'gauge-good-to': 'bg-gauge-good-to',
    'gauge-normal-from': 'bg-gauge-normal-from',
    'gauge-normal-to': 'bg-gauge-normal-to',
    'gauge-poor-from': 'bg-gauge-poor-from',
    'gauge-poor-to': 'bg-gauge-poor-to',
    'gauge-low-from': 'bg-gauge-low-from',
    'gauge-low-to': 'bg-gauge-low-to',
    'gauge-weak-from': 'bg-gauge-weak-from',
    'gauge-weak-to': 'bg-gauge-weak-to',
    'credit-gauge-prime-from': 'bg-credit-gauge-prime-from',
    'credit-gauge-prime-to': 'bg-credit-gauge-prime-to',
    'credit-gauge-good-from': 'bg-credit-gauge-good-from',
    'credit-gauge-good-to': 'bg-credit-gauge-good-to',
    'credit-gauge-fair-from': 'bg-credit-gauge-fair-from',
    'credit-gauge-fair-to': 'bg-credit-gauge-fair-to',
    'credit-gauge-subfair-from': 'bg-credit-gauge-subfair-from',
    'credit-gauge-subfair-to': 'bg-credit-gauge-subfair-to',
    'credit-gauge-low-from': 'bg-credit-gauge-low-from',
    'credit-gauge-low-to': 'bg-credit-gauge-low-to',
    'credit-gauge-verylow-from': 'bg-credit-gauge-verylow-from',
    'credit-gauge-verylow-to': 'bg-credit-gauge-verylow-to',
    'credit-gauge-risk-from': 'bg-credit-gauge-risk-from',
    'credit-gauge-risk-to': 'bg-credit-gauge-risk-to',
    'credit-gauge-hold-from': 'bg-credit-gauge-hold-from',
    'credit-gauge-hold-to': 'bg-credit-gauge-hold-to',
    'credit-gauge-track': 'bg-credit-gauge-track',
    sidebar: 'bg-sidebar',
    'sidebar-foreground': 'bg-sidebar-foreground',
    'sidebar-primary': 'bg-sidebar-primary',
    'sidebar-primary-foreground': 'bg-sidebar-primary-foreground',
    'sidebar-accent': 'bg-sidebar-accent',
    'sidebar-accent-foreground': 'bg-sidebar-accent-foreground',
    'sidebar-border': 'bg-sidebar-border',
    'sidebar-ring': 'bg-sidebar-ring',
    'scroll-thumb': 'bg-[var(--ds-scroll-thumb)]',
    'scroll-track': 'bg-[var(--ds-scroll-track)]',
    'control-disabled': 'bg-control-disabled',
    'control-disabled-subtle': 'bg-control-disabled-subtle',
    'field-disabled': 'bg-field-disabled',
    'field-invalid': 'bg-field-invalid',
    'icon-solid-neutral': 'bg-icon-solid-neutral',
    'icon-solid-neutral-foreground': 'bg-icon-solid-neutral-foreground',
    'icon-solid-subtle': 'bg-icon-solid-subtle',
    'icon-solid-subtle-foreground': 'bg-icon-solid-subtle-foreground',
    'icon-solid-error': 'bg-icon-solid-error',
    'accent-subtle': 'bg-accent-subtle',
    'panel-inset': 'bg-panel-inset',
    'panel-inset-border': 'bg-panel-inset-border',
    'panel-inset-hover': 'bg-panel-inset-hover',
    'surface-subtle': 'bg-surface-subtle',
    'search-glow-start': 'bg-search-glow-start',
    'search-glow-middle': 'bg-search-glow-middle',
    'search-glow-end': 'bg-search-glow-end',
    'service-intro-glow': 'bg-service-intro-glow',
    'service-intro-glow-soft': 'bg-service-intro-glow-soft',
    'field-error-foreground': 'bg-field-error-foreground',
    'icon-interactive-hover': 'bg-icon-interactive-hover',
    'step-progress-inactive': 'bg-step-progress-inactive',
    'number-badge-new': 'bg-number-badge-new',
    'badge-solid-fg': 'bg-badge-solid-fg',
    'segmented-track': 'bg-segmented-track',
    'segmented-foreground': 'bg-segmented-foreground',
    'segmented-active': 'bg-segmented-active',
    'segmented-solid-active': 'bg-segmented-solid-active',
    'segmented-solid-active-foreground': 'bg-segmented-solid-active-foreground',
    'segmented-matte-track': 'bg-segmented-matte-track',
    'segmented-matte-thumb': 'bg-segmented-matte-thumb',
    'segmented-matte-foreground': 'bg-segmented-matte-foreground',
    'segmented-matte-active-foreground': 'bg-segmented-matte-active-foreground',
    'main-feature-success': 'bg-main-feature-success',
    'main-feature-tint': 'bg-main-feature-tint',
    'platform-scroll-highlight': 'bg-platform-scroll-highlight',
    'platform-scroll-ghost': 'bg-platform-scroll-ghost',
    'platform-scroll-gradient-from': 'bg-platform-scroll-gradient-from',
    'platform-scroll-gradient-via': 'bg-platform-scroll-gradient-via',
    'platform-scroll-gradient-to': 'bg-platform-scroll-gradient-to',
    'platform-hero-title': 'bg-platform-hero-title',
    'intro-visual-dark': 'bg-intro-visual-dark',
    'intro-panel': 'bg-intro-panel',
    'intro-panel-raised': 'bg-intro-panel-raised',
    'intro-panel-tile': 'bg-intro-panel-tile',
    'intro-visual-dark-glow': 'bg-intro-visual-dark-glow',
    'intro-visual-dark-foreground': 'bg-intro-visual-dark-foreground',
    'intro-cn-ink': 'bg-intro-cn-ink',
    'intro-cn-ink-2': 'bg-intro-cn-ink-2',
    'intro-cn-sub': 'bg-intro-cn-sub',
    'intro-cn-point': 'bg-intro-cn-point',
    'intro-cn-text': 'bg-intro-cn-text',
    'intro-cn-tint': 'bg-intro-cn-tint',
    'intro-bx-fan-1-from': 'bg-intro-bx-fan-1-from',
    'intro-bx-fan-1-to': 'bg-intro-bx-fan-1-to',
    'intro-bx-fan-2-from': 'bg-intro-bx-fan-2-from',
    'intro-bx-fan-2-to': 'bg-intro-bx-fan-2-to',
    'intro-bx-fan-3-from': 'bg-intro-bx-fan-3-from',
    'intro-bx-fan-3-to': 'bg-intro-bx-fan-3-to',
    'intro-bx-fan-4-from': 'bg-intro-bx-fan-4-from',
    'intro-bx-fan-4-to': 'bg-intro-bx-fan-4-to',
    'intro-bx-fan-5-from': 'bg-intro-bx-fan-5-from',
    'intro-bx-fan-5-to': 'bg-intro-bx-fan-5-to',
    'intro-te-icon-blue': 'bg-intro-te-icon-blue',
    'intro-te-icon-navy': 'bg-intro-te-icon-navy',
    'intro-te-icon-green': 'bg-intro-te-icon-green',
    'intro-te-icon-foreground': 'bg-intro-te-icon-foreground',
    'intro-te-strand-growth': 'bg-intro-te-strand-growth',
    'intro-te-strand-value': 'bg-intro-te-strand-value',
    'intro-te-chart-idle': 'bg-intro-te-chart-idle',
    'intro-bx-badge-from': 'bg-intro-bx-badge-from',
    'intro-bx-badge-to': 'bg-intro-bx-badge-to',
    'intro-bx-badge-foreground': 'bg-intro-bx-badge-foreground',
    'intro-bx-me': 'bg-intro-bx-me',
    'intro-pe-pie-from': 'bg-intro-pe-pie-from',
    'intro-pe-pie-to': 'bg-intro-pe-pie-to',
    'intro-pe-pie-blue-light': 'bg-intro-pe-pie-blue-light',
    'intro-pe-pie-blue': 'bg-intro-pe-pie-blue',
    'intro-pe-pie-blue-deep': 'bg-intro-pe-pie-blue-deep',
    'intro-bx-fan-gauge-from': 'bg-intro-bx-fan-gauge-from',
    'intro-bx-fan-gauge-to': 'bg-intro-bx-fan-gauge-to',
    'intro-bx-doc-gauge-from': 'bg-intro-bx-doc-gauge-from',
    'intro-bx-doc-gauge-to': 'bg-intro-bx-doc-gauge-to',
    'intro-bx-fan-label': 'bg-intro-bx-fan-label',
    'intro-bx-fan-label-ink': 'bg-intro-bx-fan-label-ink',
    'intro-bx-fan-bar': 'bg-intro-bx-fan-bar',
    'pagination-active': 'bg-pagination-active',
    'pagination-active-foreground': 'bg-pagination-active-foreground',
    'tab-pill-active': 'bg-tab-pill-active',
    'tab-pill-active-foreground': 'bg-tab-pill-active-foreground',
    'select-selected-foreground': 'bg-select-selected-foreground',
    'calendar-sunday': 'bg-calendar-sunday',
    'calendar-saturday': 'bg-calendar-saturday',
    'main-gallery-tech-from': 'bg-main-gallery-tech-from',
    'main-gallery-tech-to': 'bg-main-gallery-tech-to',
    'main-gallery-patent-from': 'bg-main-gallery-patent-from',
    'main-gallery-patent-to': 'bg-main-gallery-patent-to',
    'main-gallery-bigx-from': 'bg-main-gallery-bigx-from',
    'main-gallery-bigx-to': 'bg-main-gallery-bigx-to',
    'main-gallery-carbon-from': 'bg-main-gallery-carbon-from',
    'main-gallery-carbon-to': 'bg-main-gallery-carbon-to',
    'main-gallery-tile': 'bg-main-gallery-tile',
    'main-gallery-title-accent': 'bg-main-gallery-title-accent',
    'main-gallery-title-pale': 'bg-main-gallery-title-pale',
    'main-cta-float': 'bg-main-cta-float',
    'main-strong': 'bg-main-strong',
    'main-cta-float-shadow': 'bg-main-cta-float-shadow',
    'main-select-tech': 'bg-main-select-tech',
    'main-select-bigx': 'bg-main-select-bigx',
    'main-select-carbon': 'bg-main-select-carbon',
    'main-select-tech-to': 'bg-main-select-tech-to',
    'main-select-bigx-to': 'bg-main-select-bigx-to',
    'main-select-carbon-to': 'bg-main-select-carbon-to',
    'main-select-go-foreground': 'bg-main-select-go-foreground',
    'main-select-next-carbon': 'bg-main-select-next-carbon',
    'main-select-foreground': 'bg-main-select-foreground',
    'main-night': 'bg-main-night',
    'main-footer': 'bg-main-footer',
    'main-wave-line': 'bg-main-wave-line',
    'main-wave-accent': 'bg-main-wave-accent',
    'main-box-tint': 'bg-main-box-tint',
    'main-feature-page': 'bg-main-feature-page',
    'main-feature-surface': 'bg-main-feature-surface',
    'main-feature-raised': 'bg-main-feature-raised',
    'main-feature-pane': 'bg-main-feature-pane',
    'main-feature-row': 'bg-main-feature-row',
    'main-feature-label': 'bg-main-feature-label',
    'main-feature-line': 'bg-main-feature-line',
    'main-intro-foreground': 'bg-main-intro-foreground',
    'main-service-name-idle': 'bg-main-service-name-idle',
    'main-intro-shadow': 'bg-main-intro-shadow',
    'main-intro-line': 'bg-main-intro-line',
    'main-lapbase-top': 'bg-main-lapbase-top',
    'main-lapbase-upper': 'bg-main-lapbase-upper',
    'main-lapbase-lower': 'bg-main-lapbase-lower',
    'main-lapbase-bottom': 'bg-main-lapbase-bottom',
    'main-lapbase-groove': 'bg-main-lapbase-groove',
    'main-lapbase-groove-glow': 'bg-main-lapbase-groove-glow',
    'main-lapbase-edge': 'bg-main-lapbase-edge',
    'main-lapbase-shade': 'bg-main-lapbase-shade',
    'main-lapbase-foot': 'bg-main-lapbase-foot',
    'menu-overlay': 'bg-menu-overlay',
    'menu-overlay-foreground': 'bg-menu-overlay-foreground',
    'menu-overlay-foreground-subtle': 'bg-menu-overlay-foreground-subtle',
    'menu-overlay-border': 'bg-menu-overlay-border',
    'header-nav-indicator': 'bg-header-nav-indicator',
    'header-border': 'bg-header-border',
    'cta-surface': 'bg-cta-surface',
    'pastel-info': 'bg-pastel-info',
    'pastel-info-foreground': 'bg-pastel-info-foreground',
    'pastel-info-foreground-strong': 'bg-pastel-info-foreground-strong',
    'pastel-success': 'bg-pastel-success',
    'pastel-success-foreground': 'bg-pastel-success-foreground',
    'pastel-success-foreground-strong': 'bg-pastel-success-foreground-strong',
    'pastel-warning': 'bg-pastel-warning',
    'pastel-warning-foreground': 'bg-pastel-warning-foreground',
    'pastel-warning-foreground-strong': 'bg-pastel-warning-foreground-strong',
    'pastel-error': 'bg-pastel-error',
    'pastel-error-foreground': 'bg-pastel-error-foreground',
    'pastel-error-foreground-strong': 'bg-pastel-error-foreground-strong',
    'pastel-neutral': 'bg-pastel-neutral',
    'pastel-neutral-foreground': 'bg-pastel-neutral-foreground',
    'pastel-navy': 'bg-pastel-navy',
    'pastel-navy-foreground': 'bg-pastel-navy-foreground',
    avatar: 'bg-avatar',
    'avatar-foreground': 'bg-avatar-foreground',
    'avatar-org': 'bg-avatar-org',
    'avatar-org-foreground': 'bg-avatar-org-foreground',
    'badge-solid-info': 'bg-badge-solid-info',
    'badge-solid-success': 'bg-badge-solid-success',
    'badge-solid-warning': 'bg-badge-solid-warning',
    'badge-solid-error': 'bg-badge-solid-error',
    'badge-solid-neutral': 'bg-badge-solid-neutral',
    'badge-solid-navy': 'bg-badge-solid-navy',
    'badge-outline-neutral': 'bg-badge-outline-neutral',
    'badge-outline-neutral-foreground': 'bg-badge-outline-neutral-foreground',
    'alert-info-border': 'bg-alert-info-border',
    'alert-success-border': 'bg-alert-success-border',
    'alert-warning-border': 'bg-alert-warning-border',
    'alert-error-border': 'bg-alert-error-border',
    'file-upload-complete': 'bg-file-upload-complete',
    'file-upload-complete-border': 'bg-file-upload-complete-border',
    'gauge-track': 'bg-gauge-track',
    'rating-marker-weak': 'bg-rating-marker-weak',
    'rating-marker-poor': 'bg-rating-marker-poor',
    'rating-marker-normal': 'bg-rating-marker-normal',
    'rating-marker-good': 'bg-rating-marker-good',
    'rating-marker-excellent': 'bg-rating-marker-excellent',
    'rank-bar-left': 'bg-rank-bar-left',
    'rank-bar-right': 'bg-rank-bar-right',
    'rank-bar-average': 'bg-rank-bar-average',
    'rank-bar-subject': 'bg-rank-bar-subject',
    'rank-bar-highlight': 'bg-rank-bar-highlight',
    'grade-scale-chip-foreground': 'bg-grade-scale-chip-foreground',
    'model-card-blue': 'bg-model-card-blue',
    'model-card-blue-foreground': 'bg-model-card-blue-foreground',
    'model-card-blue-border-from': 'bg-model-card-blue-border-from',
    'model-card-blue-border-to': 'bg-model-card-blue-border-to',
    'model-card-mint': 'bg-model-card-mint',
    'model-card-mint-foreground': 'bg-model-card-mint-foreground',
    'model-card-mint-border-from': 'bg-model-card-mint-border-from',
    'model-card-mint-border-to': 'bg-model-card-mint-border-to',
    'model-card-orange': 'bg-model-card-orange',
    'model-card-orange-foreground': 'bg-model-card-orange-foreground',
    'model-card-orange-border-from': 'bg-model-card-orange-border-from',
    'model-card-orange-border-to': 'bg-model-card-orange-border-to',
    toast: 'bg-toast',
    'toast-foreground': 'bg-toast-foreground',
    'toast-icon': 'bg-toast-icon',
}
// 표는 tokens.json 순서로 그리므로 조회는 문자열 키로 한다(위 객체가 누락 검사를 맡는다).
const LIVE_SWATCH_BY_NAME = new Map<string, string>(Object.entries(LIVE_SWATCH_CLASS))

// 맨 앞 '현재' 칸 — 실제 토큰을 현재 테마로 렌더. 다크 토글 시 실제로 바뀐다(파이프라인 검증).
const LiveSwatch = ({name}: {name: string}) => (
    <span
        aria-hidden="true"
        className="border-border size-icon-lg relative block shrink-0 overflow-hidden rounded border"
        style={{background: CHECKERBOARD}}
    >
        <span className={`absolute inset-0 ${LIVE_SWATCH_BY_NAME.get(name) ?? ''}`} />
    </span>
)

// 정적 모드값 칸 — 해석된 색 스와치 + rgba 표기(모드 무관 고정 표시).
const ModeSwatch = ({color}: {color: string}) => (
    <span className="flex items-center gap-3">
        <span
            aria-hidden="true"
            className="border-border size-icon-md relative shrink-0 overflow-hidden rounded border"
            style={{background: CHECKERBOARD}}
        >
            <span className="absolute inset-0" style={{background: color}} />
        </span>
        <span className="text-muted-foreground font-mono whitespace-nowrap">{colorText(color)}</span>
    </span>
)

type SemanticEntry = [string, SemanticValue]
type Group = {name: string; match: (n: string) => boolean}

// shadcn 공식 표준 슬롯 (https://ui.shadcn.com/docs/theming) — 생성기의 SHADCN_SLOTS 와 동일한 32개.
// 이 목록에 있으면 '표준', 없으면 '커스텀'으로 분류한다.
const STANDARD_SLOTS = new Set([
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

// 컴포넌트 전용 레시피 토큰은 일반 색 슬롯이 아니라 특정 컴포넌트 내부에서만 쓰는 값이라
// 표준·커스텀 슬롯 표에서 제외하고 하단의 레시피 표에 모아 노출한다.
const isComponentRecipe = (n: string): boolean =>
    /^(action-check|alert|avatar|button|checkbox|radio|badge|number-badge|chip|file-upload|icon|grade-scale|model-card|rank-bar|rating-marker|selectable-card|step-progress|segmented|round-arrow)-/.test(
        n,
    )

// 슬롯 가족(테이블) 정의 — 표준/커스텀 각각. 각 슬롯은 자기 버킷 안에서 한 가족에만 속한다.
const STANDARD_GROUPS: Group[] = [
    {name: 'background', match: (n) => n === 'background'},
    {name: 'foreground', match: (n) => n === 'foreground'},
    {name: 'card / card-foreground', match: (n) => n === 'card' || n === 'card-foreground'},
    {name: 'popover / popover-foreground', match: (n) => n === 'popover' || n === 'popover-foreground'},
    {
        name: 'primary / primary-foreground',
        match: (n) => n === 'primary' || n === 'primary-foreground',
    },
    {name: 'secondary / secondary-foreground', match: (n) => n === 'secondary' || n === 'secondary-foreground'},
    {name: 'muted / muted-foreground', match: (n) => n === 'muted' || n === 'muted-foreground'},
    {name: 'accent / accent-foreground', match: (n) => n === 'accent' || n === 'accent-foreground'},
    {name: 'destructive / destructive-foreground', match: (n) => n === 'destructive' || n === 'destructive-foreground'},
    {name: 'border', match: (n) => n === 'border'},
    {name: 'input', match: (n) => n === 'input'},
    {name: 'ring', match: (n) => n === 'ring'},
    {name: 'chart-1~5', match: (n) => n.startsWith('chart-')},
    {name: 'sidebar (+ 세부 7)', match: (n) => n.startsWith('sidebar')},
]
const CUSTOM_GROUPS: Group[] = [
    {name: 'surface', match: (n) => n === 'surface'},
    {name: 'page (서비스 페이지 본문 바탕)', match: (n) => n === 'page'},
    {name: 'field (입력 칸 바탕)', match: (n) => n === 'field'},
    // 검사에 걸린 입력 칸 바탕 — Input · Textarea · InputGroup · Select 의 aria-invalid(테두리는 destructive).
    {name: 'field-invalid (오류 입력 칸 바탕)', match: (n) => n === 'field-invalid'},
    // 카드 안에 한 단계 들어간 옅은 면 — 공지 상세의 첨부파일 줄처럼 흰 카드 위 영역을 구분한다.
    {name: 'surface-subtle', match: (n) => n === 'surface-subtle'},
    {
        name: 'panel-inset / -border / -hover (옅은 회색 면 · 그 위 알약 버튼 테두리 · hover 면 — 헤더 계정 메뉴 남은 시간 카드 · 시간연장 · 로그인 버튼)',
        match: (n) => n.startsWith('panel-inset'),
    },
    {name: 'service-intro-glow (K-BIGx 소개 띠 그림 뒤 원)', match: (n) => n.startsWith('service-intro-glow')},
    {name: 'search-glow (검색 카드 테두리 글로우)', match: (n) => n.startsWith('search-glow-')},
    // 토스트 면은 디자인이 테마와 무관하게 한 벌(반투명 검정 + 흰 글자 + 초록 체크 원)이라 라이트 · 다크 값이 같다.
    {
        name: 'toast / toast-foreground / toast-icon',
        match: (n) => n === 'toast' || n === 'toast-foreground' || n === 'toast-icon',
    },
    // 옅은 채움 — 배지 solid-pastel·등급 표가 공유한다. 다크는 중립 표면 위 상태색 글자로 뒤집힌다.
    {name: 'pastel (옅은 채움 배경 / 글자)', match: (n) => n.startsWith('pastel-')},
    {name: 'foreground-subtle', match: (n) => n === 'foreground-subtle'},
    {
        name: 'label-foreground / placeholder',
        match: (n) => n === 'label-foreground' || n === 'placeholder',
    },
    {name: 'control', match: (n) => n === 'control'},
    {
        name: 'primary 확장 (strong / hover / pressed)',
        match: (n) => n === 'primary-strong' || n === 'primary-hover' || n === 'primary-pressed',
    },
    {name: 'primary-subtle', match: (n) => n === 'primary-subtle'},
    {
        name: 'secondary state',
        match: (n) =>
            n === 'secondary-hover' ||
            n === 'secondary-pressed' ||
            n === 'secondary-foreground-hover' ||
            n === 'secondary-foreground-pressed' ||
            n === 'secondary-strong',
    },
    {
        name: 'tertiary / tertiary-foreground / tertiary-strong',
        match: (n) =>
            n === 'tertiary' ||
            n === 'tertiary-hover' ||
            n === 'tertiary-pressed' ||
            n === 'tertiary-foreground' ||
            n === 'tertiary-strong',
    },
    {name: 'subtle-1 / subtle-2 / subtle-3', match: (n) => BORDER_TONE_SLOTS.has(n)},
    {
        name: 'disabled',
        match: (n) =>
            n === 'disabled' ||
            n === 'disabled-subtle' ||
            n === 'control-disabled' ||
            n === 'control-disabled-subtle' ||
            n === 'field-disabled',
    },
    {name: 'separator-dot', match: (n) => n === 'separator-dot'},
    {
        name: '상태 (success / warning / error / info)',
        match: (n) => ['success', 'warning', 'error', 'info'].some((s) => n === s || n === `${s}-foreground`),
    },
    // K-BIGx 보고서 차트 계열 색 — 다른 화면이 쓰는 chart-1~5 와 분리한 보고서 전용 슬롯(다크는 각 색의 400).
    {name: 'report-series-1~6 (K-BIGx 보고서 계열 색)', match: (n) => n.startsWith('report-series-')},
    // 비중 도넛(PercentageDonutChart) 조각 색 — 다크는 어두운 카드 위에서 보이게 밝힌 값.
    {name: 'donut-1~8 (비중 도넛 조각 색)', match: (n) => n.startsWith('donut-')},
    // 기업신용등급 게이지(SemicircleRatingGauge) — 등급 단계별 원호 그라데이션과 트랙.
    {name: 'credit-gauge-* (기업신용등급 게이지)', match: (n) => n.startsWith('credit-gauge-')},
    // 현금흐름등급 게이지(GradeScaleGauge) — 등급 칸 · 원호 색과 칸 글자 색, 원호 트랙.
    {
        name: 'cash-flow-cf-1~6 · cash-flow-gauge-cf-1~6 · grade-scale-track (현금흐름등급 게이지)',
        match: (n) => n.startsWith('cash-flow-cf-') || n.startsWith('cash-flow-gauge-cf-') || n === 'grade-scale-track',
    },
    // 조회 목록의 진행 상태 글자색 — 라이트는 단계 팔레트 밖 값이라 extra.azure, 다크는 blue.300 을 가리킨다.
    {name: 'status-evaluated (평가완료)', match: (n) => n === 'status-evaluated'},
    {name: 'scroll-thumb / scroll-track', match: (n) => n === 'scroll-thumb' || n === 'scroll-track'},
    // 등급 게이지 · 점수 막대(SemicircleRatingGauge · ScoreScaleBar · ArcGauge)의 등급별 그라데이션과 빈 트랙.
    {name: 'gauge-* (등급 게이지 · 점수 막대)', match: (n) => n.startsWith('gauge-')},
    {name: 'menu-overlay (서비스 헤더 전체 메뉴)', match: (n) => n.startsWith('menu-overlay')},
    {name: 'header-nav-indicator (헤더 GNB 현재 위치)', match: (n) => n === 'header-nav-indicator'},
    {name: 'header-border (스크롤한 헤더 아래 선)', match: (n) => n === 'header-border'},
    {name: 'pagination', match: (n) => n.startsWith('pagination-')},
    {name: 'calendar (일요일 / 토요일)', match: (n) => n.startsWith('calendar-')},
    {name: 'select-selected-foreground', match: (n) => n === 'select-selected-foreground'},
    {name: 'accent-subtle', match: (n) => n === 'accent-subtle'},
    {name: 'field-error-foreground', match: (n) => n === 'field-error-foreground'},
    {
        name: 'tab-pill-active / tab-pill-active-foreground',
        match: (n) => n === 'tab-pill-active' || n === 'tab-pill-active-foreground',
    },
    {name: 'cta-surface', match: (n) => n === 'cta-surface'},
    {name: '기타', match: () => true}, // 안전망 — 위에서 안 잡힌 커스텀 슬롯이 있으면 여기로.
]

// 메인 홈 · 소개 화면 전용 — 타이포그래피 · 모서리 가이드의 '전용' 구획과 같은 구분이다(기업 · 기관 같은 화면).
const isScreenToken = (n: string): boolean => /^(main|platform|intro)-/.test(n)
const SCREEN_GROUPS: Group[] = [
    {name: '메인 홈 (main-*)', match: (n) => n.startsWith('main-')},
    {name: '메인 홈 · 서비스 소개 공용 (platform-*)', match: (n) => n.startsWith('platform-')},
    {
        name: '서비스 소개 공용 (intro-visual-* · intro-panel-*)',
        match: (n) => n.startsWith('intro-visual-') || n.startsWith('intro-panel'),
    },
    {name: '기술평가 소개 (intro-te-*)', match: (n) => n.startsWith('intro-te-')},
    {name: '특허평가 소개 (intro-pe-*)', match: (n) => n.startsWith('intro-pe-')},
    {name: 'K-BIGx 보고서 소개 (intro-bx-*)', match: (n) => n.startsWith('intro-bx-')},
    {name: '탄소중립 소개 (intro-cn-*)', match: (n) => n.startsWith('intro-cn-')},
    {name: '기타 소개 화면', match: () => true}, // 안전망 — 새 접두사가 생기면 여기로.
]

// 각 슬롯은 '첫 매칭' 그룹 하나에만 속한다(catch-all 기타가 앞 그룹과 중복 수집하지 않도록).
const groupBy = (groups: Group[], entries: SemanticEntry[]) => {
    const firstMatch = (name: string) => groups.find((group) => group.match(name))?.name
    return groups
        .map((group) => ({name: group.name, tokens: entries.filter(([name]) => firstMatch(name) === group.name)}))
        .filter((group) => group.tokens.length > 0)
}

// 컴포넌트 레시피 토큰 제외 후, 표준/커스텀으로 나눠 각각 가족별 테이블로 묶는다.
const shownEntries: SemanticEntry[] = Object.entries(semantic).filter(([name]) => !isComponentRecipe(name))
const standardEntries = shownEntries.filter(([name]) => STANDARD_SLOTS.has(name))
const screenEntries = shownEntries.filter(([name]) => !STANDARD_SLOTS.has(name) && isScreenToken(name))
const customEntries = shownEntries.filter(([name]) => !STANDARD_SLOTS.has(name) && !isScreenToken(name))
const SCREEN_GROUPED = groupBy(SCREEN_GROUPS, screenEntries)
const SCREEN_COUNT = screenEntries.length
const STANDARD_GROUPED = groupBy(STANDARD_GROUPS, standardEntries)
const CUSTOM_GROUPED = groupBy(CUSTOM_GROUPS, customEntries)
const STANDARD_COUNT = standardEntries.length
const CUSTOM_COUNT = customEntries.length
const recipeEntries = Object.entries(semantic).filter(([name]) => isComponentRecipe(name))
const RECIPE_COUNT = recipeEntries.length
// 레시피 토큰은 쓰는 컴포넌트별로 표를 나눈다 — 표 제목이 컴포넌트 이름이다.
const RECIPE_GROUPS: Group[] = [
    {name: 'Icon', match: (n) => n.startsWith('icon-')},
    {name: 'Badge', match: (n) => n.startsWith('badge-') || n.startsWith('number-badge-')},
    // 헤더 계정 버튼의 이니셜 원 — 회원 유형(기업 · 기관)마다 면 색이 다르다.
    {name: 'Header 계정 아바타', match: (n) => n === 'avatar' || n.startsWith('avatar-')},
    {name: 'Alert', match: (n) => n.startsWith('alert-')},
    {name: 'SegmentedControl', match: (n) => n.startsWith('segmented-')},
    // 원형 화살표 링크의 반투명 면 · 안쪽 테두리(같은 색) — 라이트 black 5% → hover 12% · 다크 white 11% → 22%.
    {name: 'RoundArrowLink (원형 화살표)', match: (n) => n.startsWith('round-arrow-')},
    {name: 'FileUpload', match: (n) => n.startsWith('file-upload-')},
    {name: 'EvaluationModelSelection (평가모형 카드)', match: (n) => n.startsWith('model-card-')},
    {name: 'DivergingRankChart (성장률 막대)', match: (n) => n.startsWith('rank-bar-')},
    {name: 'RatingMatrix (등급 표시 원)', match: (n) => n.startsWith('rating-marker-')},
    {name: 'GradeScaleGauge (등급 칸 글자)', match: (n) => n.startsWith('grade-scale-')},
    {name: 'StepProgress', match: (n) => n.startsWith('step-progress-')},
    {name: 'ActionCheck', match: (n) => n.startsWith('action-check-')},
    {name: '기타 컴포넌트', match: () => true}, // 안전망 — 새 접두사의 레시피 토큰이 생기면 여기로.
]
const RECIPE_GROUPED = groupBy(RECIPE_GROUPS, recipeEntries)

const SEMANTIC_TABLE_COLUMNS = [
    {key: 'current', header: <span className="text-muted-foreground">현재</span>, align: 'start'},
    {
        key: 'class',
        header: <span className="text-muted-foreground">클래스 (클릭 복사)</span>,
        align: 'start',
        rowHeader: true,
    },
    {key: 'light', header: <span className="text-muted-foreground">라이트</span>, align: 'start'},
    {key: 'dark', header: <span className="text-muted-foreground">다크</span>, align: 'start'},
    {
        key: 'primitive',
        header: <span className="text-muted-foreground">참조 primitive</span>,
        align: 'start',
    },
] as const

// 그룹 하나 = 독립 테이블. 현재(라이브)·클래스(클릭 복사)·light·dark·참조 primitive.
// usage: 이 슬롯(그룹)이 화면 어디에 쓰이는 색인지 간결한 사용처 설명(제목 아래 서브텍스트).
// note: 특수 동작 부연(예: scroll 은 유틸리티가 아닌 이유).
const SemanticTable = ({
    title,
    tokens,
    usage,
    note,
}: {
    title: string
    tokens: SemanticEntry[]
    usage?: ReactNode
    note?: ReactNode
}) => (
    <div className="flex flex-col gap-3">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        {usage && <p className="typo-body-l-regular text-muted-foreground">{usage}</p>}
        {note && <p className="typo-body-l-regular text-muted-foreground">{note}</p>}
        <Table
            size="sm"
            caption={`${title} 시맨틱 색상 토큰과 light·dark 매핑`}
            columns={SEMANTIC_TABLE_COLUMNS}
            rows={tokens.map(([name, val]) => {
                const modes = resolveModes(val)
                return {
                    key: name,
                    cells: [
                        <LiveSwatch key="current" name={name} />,
                        <span key="class" className="flex flex-wrap items-center gap-1.5">
                            {utilClasses(name).map((cls) =>
                                // var(--ds-*) 참조는 유틸리티 클래스가 아니라 CSS 변수라 복사 대상이
                                // 아니다 — 칩 대신 변수명만 평문으로 노출한다(scroll-thumb/track).
                                cls.startsWith('var(') ? (
                                    <span key={cls} className="text-foreground font-mono">
                                        {cls.slice(4, -1)}
                                    </span>
                                ) : (
                                    <CopyChip key={cls} value={cls} />
                                ),
                            )}
                        </span>,
                        <ModeSwatch key="light" color={modes.light} />,
                        <ModeSwatch key="dark" color={modes.dark} />,
                        <span key="primitive" className="text-muted-foreground font-mono whitespace-nowrap">
                            {refLabel(val)}
                        </span>,
                    ],
                }
            })}
        />
    </div>
)

// 그룹별 사용처 설명 — 각 시맨틱 슬롯이 화면 어디에 쓰이는 색인지 간결히. 채워진 그룹만 표기한다.
const GROUP_USAGE: Record<string, ReactNode> = {
    'primary 확장 (strong / hover / pressed)': (
        <>진한 강조 텍스트와 Primary Button의 hover·pressed 배경에 사용합니다.</>
    ),
    background: (
        <>
            <code className="font-mono">body</code>와 최상위 레이아웃의 기본 배경입니다.
        </>
    ),
    foreground: <>제목·본문 등 가장 기본적인 텍스트에 사용합니다. 보조 텍스트에는 foreground-subtle을 사용합니다.</>,
    'card / card-foreground': <>페이지 위에 놓이는 Card·Panel의 표면과 내부 텍스트에 사용합니다.</>,
    'muted / muted-foreground': <>보조 표면과 캡션·도움말처럼 우선순위가 낮은 텍스트에 사용합니다.</>,
    'primary / primary-foreground': <>주요 버튼·링크·강조와 Primary 배경 위 텍스트에 사용합니다.</>,
    'accent / accent-foreground': <>메뉴·옵션·Ghost Button의 hover 또는 선택 상태에 사용하는 중립 하이라이트입니다.</>,
    'destructive / destructive-foreground': (
        <>삭제처럼 되돌리기 어려운 액션에 사용합니다. 오류 상태 표시는 error 슬롯을 사용합니다.</>
    ),
    'secondary / secondary-foreground': (
        <>Secondary Button의 기본 배경과 텍스트에 사용합니다. 상태와 테두리는 프로젝트 확장 슬롯을 사용합니다.</>
    ),
    border: <>Card·Table·Separator 등 일반적인 외곽선과 구분선에 사용합니다.</>,
    input: <>shadcn primitive 호환용 입력 테두리입니다. 프로젝트 공통 컨트롤에는 control을 사용합니다.</>,
    ring: <>버튼·입력·링크 등 상호작용 요소의 키보드 포커스 표시에 사용합니다.</>,
    // ── 아래는 shadcn 표준에 없는 프로젝트 커스텀 슬롯 ──
    'foreground-subtle': <>설명·캡션·도움말처럼 기본 본문보다 우선순위가 낮은 텍스트에 사용합니다.</>,
    surface: <>입력 컨트롤·Chip·선택 카드 등 Card보다 넓은 범위의 기본 표면에 사용합니다.</>,
    'label-foreground / placeholder': (
        <>label-foreground는 Label과 입력값, placeholder는 빈 필드의 안내 문구에 사용합니다.</>
    ),
    control: <>Checkbox·Radio·Input·Select 등 프로젝트 입력·선택 컨트롤의 기본 테두리입니다.</>,
    'primary-subtle': <>선택되거나 강조된 영역의 옅은 브랜드 배경에 사용합니다.</>,
    'secondary state': <>Secondary Button의 hover·pressed 배경과 텍스트, 기본 테두리에 사용합니다.</>,
    'tertiary / tertiary-foreground / tertiary-strong': (
        <>Tertiary Button의 기본·hover·pressed 배경과 텍스트·테두리에 사용합니다.</>
    ),
    'subtle-1 / subtle-2 / subtle-3': <>기본 border보다 옅은 경계선입니다. 숫자가 클수록 더 약한 테두리를 뜻합니다.</>,
    disabled: <>비활성 텍스트·테두리와 액션 컨트롤·입력 필드의 비활성 배경을 구분합니다.</>,
    'separator-dot': <>Breadcrumb 경로 사이의 작은 점 구분자에 사용합니다.</>,
    '상태 (success / warning / error / info)': (
        <>Badge·Alert 등에서 성공·경고·오류·정보 상태를 구분합니다. 위험 액션에는 destructive를 사용합니다.</>
    ),
    'scroll-thumb / scroll-track': (
        <>전역 스크롤바의 thumb와 track에 사용합니다. globals.css에서 CSS 변수로 직접 참조합니다.</>
    ),
    '메인 홈 (main-*)': (
        <>
            feature 는 평가 · 분석 구획(page 바탕 · surface 카드 · raised 결과 칸), gallery 는 서비스 카드 4장
            그라데이션, wave 는 데이터 물결 그림(WebGL 이 읽어 씀), box 는 데이터 상자가 줄어들 때 바깥 면, night 는
            시작하기 · 푸터의 밤하늘, intro-foreground 는 어두운 구간의 흰 글자, service-name 은 히어로 서비스 목록의
            접힌 이름(idle)과 마우스 · 키보드 초점(hover) 글자입니다. select 는 히어로 노트북 속 &apos;서비스 선택&apos;
            카드 3장(tech · bigx · carbon 그라데이션 시작 · *-to 끝 · go-foreground 화살표 · 커서) · next-carbon 은
            카드가 펼쳐져 바뀌어 가는 탄소중립 화면 바탕입니다.
        </>
    ),
    '메인 홈 · 서비스 소개 공용 (platform-*)': (
        <>
            scroll 은 강조 · 흐린 글자와 글자 채움 그라데이션, hero-title 은 큰 제목 글자, service 는 메인 홈 평가
            카드의 그림자 · 빛남 색입니다.
        </>
    ),
    '서비스 소개 공용 (intro-visual-* · intro-panel-*)': (
        <>
            서비스 소개 4화면이 함께 쓰는 어두운 그림 판과 그 위 글자 · 번짐, 예시 그림 회색 판(intro-panel)과 그 위에
            떠 있는 흰 칸 · 종이(intro-panel-raised), 그 칸 · 칩 안의 아이콘 원(intro-panel-tile)입니다.
        </>
    ),
    '기술평가 소개 (intro-te-*)': <>모형 아이콘 칸 · 성장 · 가치 곡선 색입니다.</>,
    '특허평가 소개 (intro-pe-*)': (
        <>
            세 조각 원의 회색 조각 그라데이션(위 · 아래)과 파랑 두 조각 색(밝은 · 기본 · 짙은)입니다. 파랑은 다크에서도
            같은 색입니다.
        </>
    ),
    'K-BIGx 보고서 소개 (intro-bx-*)': (
        <>부채꼴 그림(카드 · 이름 글자 · 막대) · 게이지 · 배지 그라데이션 · 보고서 판의 우리 기업 막대입니다.</>
    ),
    '탄소중립 소개 (intro-cn-*)': (
        <>
            탄소중립 그림 무대의 글자 회색(ink · ink-2 · sub — 라이트는 예시 화면 값, 다크는 기존 글자 단계)과 초록
            강조(선 · 점 · 글자) · 옅은 초록 면입니다. 02 뒤 번짐도 intro-cn-point 를 묽게 섞어 씁니다.
        </>
    ),
    'menu-overlay (서비스 헤더 전체 메뉴)': (
        <>헤더 면 · 전체 메뉴 · PC 메가 메뉴가 함께 쓰는 면입니다. Header 컴포넌트 안에서만 씁니다.</>
    ),
    'header-nav-indicator (헤더 GNB 현재 위치)': (
        <>헤더 GNB 에서 현재 화면이 속한 메뉴 아래 강조선입니다. Header 컴포넌트 안에서만 씁니다.</>
    ),
    'header-border (스크롤한 헤더 아래 선)': (
        <>
            스크롤해 맨 위를 벗어난 헤더 아래의 옅은 선입니다. 메인 홈 첫 장면(영상 카드가 헤더에 붙은 동안)과 메가
            메뉴가 열린 동안은 그리지 않습니다. Header 컴포넌트 안에서만 씁니다.
        </>
    ),
    pagination: <>Pagination의 현재 페이지 면(navy)과 그 위 글자입니다. 라이트 · 다크 값이 같습니다.</>,
    'select-selected-foreground': <>Select·드롭다운에서 현재 선택된 옵션의 글자색입니다.</>,
    'popover / popover-foreground': (
        <>Popover·Dropdown·Select 목록처럼 화면 위에 뜨는 면과 그 안의 텍스트에 사용합니다.</>
    ),
    'chart-1~5': <>차트의 계열 색입니다. 계열 순서대로 1부터 사용합니다.</>,
    'page (서비스 페이지 본문 바탕)': (
        <>서비스 페이지 본문(main)과 헤더의 바탕입니다. 다크에서는 카드(card)보다 한 단계 어둡습니다.</>
    ),
    'field (입력 칸 바탕)': (
        <>Input · Textarea · Select · InputGroup · 첨부 파일 칸처럼 값을 입력하거나 고르는 칸의 바탕입니다.</>
    ),
    'report-series-1~6 (K-BIGx 보고서 계열 색)': (
        <>K-BIGx 보고서 차트의 계열 색입니다. 다른 화면의 차트는 chart-1~5 를 씁니다.</>
    ),
    'cash-flow-cf-1~6 · cash-flow-gauge-cf-1~6 · grade-scale-track (현금흐름등급 게이지)': (
        <>
            현금흐름등급 게이지(GradeScaleGauge)의 등급 칸 · 글자(cash-flow-cf-n · -foreground), 원호
            그라데이션(cash-flow-gauge-cf-n-from · -to), 빈 트랙(grade-scale-track)입니다.
        </>
    ),
    'credit-gauge-* (기업신용등급 게이지)': (
        <>
            기업신용등급 게이지(SemicircleRatingGauge)의 등급별 원호 그라데이션(prime ~ hold, from · to)과 빈
            트랙(credit-gauge-track)입니다.
        </>
    ),
    'gauge-* (등급 게이지 · 점수 막대)': (
        <>등급 게이지 · 점수 막대의 등급별 그라데이션(excellent ~ weak, from · to)과 빈 트랙(gauge-track)입니다.</>
    ),
    'donut-1~8 (비중 도넛 조각 색)': (
        <>비중 도넛(PercentageDonutChart)의 조각 · 범례 색입니다. 진한 색부터 1 ~ 8 을 씁니다.</>
    ),
    'sidebar (+ 세부 7)': (
        <>사이드바의 면·텍스트·활성 항목·테두리·포커스 링입니다. 본문과 다른 색 맥락을 갖도록 따로 둡니다.</>
    ),
    'field-invalid (오류 입력 칸 바탕)': (
        <>검사에 걸린 입력 칸의 바탕입니다(aria-invalid). 테두리는 destructive 를 씁니다.</>
    ),
    'surface-subtle': (
        <>카드 안에서 한 단계 들어간 옅은 면입니다. 첨부파일 줄·모달 안내 상자처럼 흰 카드 위 영역을 구분합니다.</>
    ),
    'service-intro-glow (K-BIGx 소개 띠 그림 뒤 원)': (
        <>
            서비스 소개 띠(ServiceIntroBanner hasIllustrationGlow)의 그림 뒤 원형 번짐입니다(<code>bg-radial</code> from
            · via).
        </>
    ),
    'search-glow (검색 카드 테두리 글로우)': (
        <>
            검색 카드(SelectSearchForm hasGlow) 테두리를 도는 그라데이션입니다. styles/select-search-form.css 에서{' '}
            <code>var(--ds-search-glow-*)</code> 로 씁니다.
        </>
    ),
    'toast / toast-foreground / toast-icon': (
        <>토스트의 면·글자·아이콘 원입니다. 테마와 무관하게 한 벌이라 라이트 · 다크 값이 같습니다.</>
    ),
    'pastel (옅은 채움 배경 / 글자)': <>Badge의 solid-pastel과 등급 표가 공유하는 옅은 채움 면과 그 위 글자입니다.</>,
    'status-evaluated (평가완료)': <>조회 목록에서 평가완료 상태를 나타내는 글자색입니다.</>,
    'accent-subtle': <>게이지·비율 막대의 바탕, 옵션의 눌림 상태처럼 accent보다 한 단계 옅은 중립 면에 사용합니다.</>,
    'field-error-foreground': <>입력 필드 아래 오류 메시지의 글자색입니다.</>,
    'tab-pill-active / tab-pill-active-foreground': (
        <>알약 모양 탭(Tabs)의 활성 탭 면과 그 위 글자입니다. 라이트 · 다크 모두 같은 navy 값입니다.</>
    ),
    'cta-surface': <>화면 아래에 고정되는 CTA 줄(StepNavigation)의 반투명 면입니다.</>,
    'calendar (일요일 / 토요일)': (
        <>달력 요일 헤더의 일요일·토요일 글자색입니다. 오류를 뜻하는 error·destructive와 구분해 씁니다.</>
    ),
}

// 적용 방식 — 슬롯 이름 끝이 어떤 클래스 접두사로 붙는지(표의 '클래스' 칸이 이 규칙을 따른다).
const PREFIX_COLUMNS = [
    {key: 'slot', header: '슬롯 이름', align: 'start', rowHeader: true},
    {key: 'class', header: '붙이는 클래스', align: 'start'},
    {key: 'example', header: '예', align: 'start', wrap: true},
] as const

const PREFIX_ROWS = [
    {key: 'fg', cells: ['…-foreground · foreground', 'text-', 'text-foreground · text-primary-foreground']},
    {
        key: 'border',
        cells: ['border · …-border · subtle-1~3 · input · control', 'border-', 'border-subtle-3 · border-control'],
    },
    {key: 'ring', cells: ['ring · …-ring', 'ring-', 'ring-ring']},
    {key: 'bg', cells: ['그 밖의 면', 'bg-', 'bg-card · bg-field · bg-primary']},
    {key: 'var', cells: ['scroll-thumb · scroll-track', 'var(--ds-…)', 'CSS 에서만 씁니다(유틸리티 없음)']},
] as const

const THEME_COLUMNS = [
    {key: 'selector', header: '선택자', align: 'start', rowHeader: true},
    {key: 'description', header: '적용되는 곳', align: 'start', wrap: true},
] as const

const THEME_ROWS = [
    {key: 'light', cells: [<code key="selector">:root · .light</code>, '테마 클래스가 없을 때의 기본값']},
    {key: 'dark', cells: [<code key="selector">.dark</code>, '다크 화면']},
] as const

const RULE_ITEMS = [
    <>
        색 이름이 아니라 역할로 고릅니다. <code>bg-primary</code> · <code>text-error</code> 를 쓰고{' '}
        <code>bg-blue-500</code> 같은 팔레트 클래스는 쓰지 않습니다.
    </>,
    <>
        표준 슬롯으로 표현할 수 있으면 표준 슬롯을 먼저 씁니다.
        <br />
        없을 때만 프로젝트 공용 슬롯을 씁니다.
    </>,
    <>
        배경을 바꾸면 짝이 되는 글자색도 함께 씁니다. 예: <code>bg-primary</code> + <code>text-primary-foreground</code>
    </>,
    <>
        <code>dark:</code> 로 색을 다시 나누지 않습니다. 같은 클래스가 테마에 따라 값을 바꿉니다.
    </>,
    <>
        영역 일부에 <code>.light</code> · <code>.dark</code> 를 붙이지 않습니다.
        <br />
        다른 색이 필요하면 <code>sidebar-*</code> 처럼 전용 슬롯을 만듭니다.
    </>,
    <>
        메인 홈 · 소개 화면 전용 슬롯과 컴포넌트 전용 슬롯은 다른 화면에서 가져다 쓰지 않습니다.
        <br />
        컴포넌트 색은 그 컴포넌트의 variant · prop 으로 바꿉니다.
    </>,
    <>
        차트처럼 색을 값으로 넘길 때는 <code>var(--ds-…)</code> 를 씁니다. <code>var(--raw-…)</code> 는 다크에서 바뀌지
        않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>semantic</code> 에 <code>{'{light, dark}'}</code> 를 둘 다 적습니다. 값이 같아도 생략하지
                않습니다.
            </>
        ),
    },
    {
        command: 'yarn tokens',
        description: <>CSS 를 다시 만듭니다. 표준 슬롯이 빠지거나 다크 대비가 부족하면 여기서 멈춥니다.</>,
    },
    {
        command: '이 문서',
        description: (
            <>
                새 슬롯이면 <code>LIVE_SWATCH_CLASS</code> 에 추가합니다(빠지면 typecheck 실패). 표 묶음 · 설명도 함께
                적습니다.
            </>
        ),
    },
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 라이트 대비는 명도 대비 확인 문서에서 봅니다.</>},
] as const

// 묶음 하나 = 표 하나. 슬롯 가족별로 나눈 표를 차례로 그린다.
const SemanticTableList = ({groups, usage}: {groups: {name: string; tokens: SemanticEntry[]}[]; usage?: boolean}) => (
    <div className="flex flex-col gap-8">
        {groups.map((group) => (
            <SemanticTable
                key={group.name}
                title={group.name}
                tokens={group.tokens}
                usage={usage ? GROUP_USAGE[group.name] : undefined}
            />
        ))}
    </div>
)

const SemanticColorGuidePage = () => (
    <GuidePageShell
        title="색상 (Color)"
        description="화면에 쓰는 역할별 색 클래스입니다. 같은 클래스가 라이트 · 다크에서 값만 바꿉니다."
        related={['/component-guide/color', '/component-guide/contrast-check']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    색 값이 아니라 UI 에서 맡는 역할로 클래스를 고릅니다.
                    <br />
                    원시 색 단계는{' '}
                    <Link href="/component-guide/color" className="text-primary-strong underline underline-offset-4">
                        색상 (Color) 원시값
                    </Link>
                    에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="만들어지는 흐름">
                    <p className="border-primary/30 bg-primary-subtle text-foreground overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        tokens.json semantic {'{light, dark}'} → yarn tokens → --ds-&lt;슬롯&gt; → bg- · text- · border-
                    </p>
                </GuideSubBlock>
                <GuideSubBlock
                    title="테마"
                    description="라이트 · 다크는 이름과 개수가 같은 슬롯을 한 벌씩 갖고, 값만 다릅니다."
                >
                    <Table size="md" caption="테마 선택자" columns={THEME_COLUMNS} rows={THEME_ROWS} />
                    {/* 예외는 목록 끝에 묻히지 않게 따로 떼어 경고 상자로 세운다. */}
                    <Alert variant="outline" color="warning">
                        <TriangleAlert aria-hidden="true" />
                        <AlertDescription>
                            <strong>예외</strong> — 평가결과 · 특허 등급 리포트와 메인 공지 팝업은 늘 라이트라 그 영역
                            뿌리에 <code className="font-mono font-bold">.light</code> 를 한 번 붙입니다.
                        </AlertDescription>
                    </Alert>
                </GuideSubBlock>
                <GuideSubBlock
                    title="클래스 접두사"
                    description="슬롯 이름 끝을 보고 접두사를 붙입니다. 아래 표의 '클래스' 칸은 실제로 쓰는 조합 하나만 보입니다."
                >
                    <Table size="md" caption="슬롯 이름별 클래스 접두사" columns={PREFIX_COLUMNS} rows={PREFIX_ROWS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={<>&lsquo;현재&rsquo; 칸은 지금 테마의 실제 색입니다. 클래스 칩을 누르면 이름이 복사됩니다.</>}
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`shadcn 표준 슬롯 · ${STANDARD_COUNT}개`}
                    description={
                        <>
                            shadcn 컴포넌트가 쓰는 기본 역할입니다. 이름은{' '}
                            <a
                                href="https://ui.shadcn.com/docs/theming"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-strong underline underline-offset-4"
                            >
                                theming 문서
                                <span className="sr-only"> (새 창에서 열림)</span>
                            </a>
                            를 따르고, 바꾸거나 지우지 않습니다.
                        </>
                    }
                >
                    <SemanticTableList groups={STANDARD_GROUPED} usage />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`프로젝트 공용 슬롯 · ${CUSTOM_COUNT}개`}
                    description="표준 슬롯에 없는 역할(보조 글자 · 입력 칸 · 컨트롤 · 상태 · 차트 등)입니다. 여러 서비스 화면이 함께 씁니다."
                >
                    <SemanticTableList groups={CUSTOM_GROUPED} usage />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="전용 값">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`메인 홈 · 소개 화면 · ${SCREEN_COUNT}개`}
                    description="메인 홈 · 서비스 소개(기업 · 기관 같은 화면)의 그림 · 연출 색입니다. 적힌 화면에서만 씁니다."
                >
                    <SemanticTableList groups={SCREEN_GROUPED} usage />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`컴포넌트 전용 · ${RECIPE_COUNT}개`}
                    description="표 제목의 컴포넌트 안에서만 씁니다. 화면에서는 그 컴포넌트의 variant · prop 을 씁니다."
                >
                    <SemanticTableList groups={RECIPE_GROUPED} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default SemanticColorGuidePage
