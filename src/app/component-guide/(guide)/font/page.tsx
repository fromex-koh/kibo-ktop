// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {Badge} from '@/components/ui/badge'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import {formatFontSizeValue, type TierFontSize} from '@/lib/font-size-token'
import tokens from '@tokens'

export const metadata: Metadata = {title: '폰트 (Font)'}

// 폰트 원시값(크기 · 굵기 · 행간 · 자간) — 화면에 직접 쓰지 않고 typo-* 클래스가 묶어 참조한다.
// 표의 값은 모두 tokens.json 에서 읽으므로 토큰을 바꾸면 이 화면도 함께 바뀐다.
const PREVIEW_SAMPLE = '가나다 Ag 12'
const TYPO_TABLET_BREAKPOINT = tokens.typographyBreakpoints.tablet
const TYPO_PC_BREAKPOINT = tokens.typographyBreakpoints.pc
const BREAKPOINTS: Record<string, number> = tokens.breakpoint
const TYPOGRAPHY = Object.entries(tokens.typography)

// px 입력 → CSS rem 출력. 문자열(이미 단위가 있는 값)은 그대로 둔다.
const formatPx = (value: number | string): string =>
    typeof value === 'number' ? `${value}px → ${Number((value / tokens.remBase).toFixed(4))}rem` : value

// 크기 단계 — typo 이름 <단계>-<굵기> 에서 굵기를 뗀다(생성기와 같은 규칙). 단계마다 크기 변수 한 벌을 공유한다.
const WEIGHT_KEYS = Object.keys(tokens.fontWeight)
const tierOf = (name: string): string => {
    const weight = WEIGHT_KEYS.find((key) => name.endsWith(`-${key}`))
    return weight ? name.slice(0, -(weight.length + 1)) : name
}
// size 가 문자열이면 같은 크기의 다른 단계('body-xl') 또는 범용 크기 이름('fluid-m')을 가리킨다.
type SizeTier = TierFontSize & {tier: string; ref?: string}
type TierSize = TierFontSize
// 범용 크기 이름(tokens.json fontSize) — 여러 단계가 나눠 쓰는 크기. 변수는 이 이름으로만 생긴다.
const FONT_SIZE_NAMES: Record<string, TierSize> = Object.fromEntries(
    Object.entries(tokens.fontSize).filter(([key]) => !key.startsWith('//')),
)
const tierSize = (tier: string): TierSize => {
    if (FONT_SIZE_NAMES[tier]) return FONT_SIZE_NAMES[tier]
    const found = TYPOGRAPHY.find(([name, token]) => tierOf(name) === tier && typeof token.size !== 'string')
    return found && typeof found[1].size !== 'string' ? found[1].size : {mobile: 0, tablet: 0, pc: 0}
}
const SIZE_TIERS: SizeTier[] = TYPOGRAPHY.reduce<SizeTier[]>((tiers, [name, token]) => {
    if (tiers.some((item) => item.tier === tierOf(name))) return tiers
    const size = token.size
    return typeof size === 'string'
        ? [...tiers, {tier: tierOf(name), ...tierSize(size), ref: size}]
        : [...tiers, {tier: tierOf(name), ...size}]
}, [])
// 메인 홈 · 서비스 소개 전용 단계 — 타이포그래피 가이드의 '전용 글자'와 같은 구분이다.
const isScreenTier = (tier: string) => /^(main|intro)-/.test(tier)
const COMMON_TIERS = SIZE_TIERS.filter(({tier}) => !isScreenTier(tier))
// 범용 크기 이름 표 — 같은 크기를 여러 단계가 나눠 쓴다(가리키는 단계는 아래 표에 '= 이름' 으로 보인다).
const NAMED_SIZE_TIERS: SizeTier[] = Object.entries(FONT_SIZE_NAMES).map(([tier, size]) => ({tier, ...size}))
const SCREEN_TIERS = SIZE_TIERS.filter(({tier}) => isScreenTier(tier))

// 이 원시값을 참조하는 typo-* 클래스 수
const countTypo = (key: 'weight' | 'lineHeight' | 'letterSpacing', name: string) =>
    TYPOGRAPHY.filter(([, token]) => token[key] === name).length

// tracking-* 를 붙이는 곳(tokens.json 에 사용처가 없어 여기 적는다)
const TRACKING_USAGE: Record<keyof typeof tokens.tracking, string> = {
    'control-label': 'Header 상단 유틸 링크 · SegmentedControl 항목',
    'main-art': '메인 홈 플랫폼 타일 속 그림 글자',
}
// 표는 tokens.json 순서로 그리므로 문자열 키로 찾는다(위 객체가 누락 검사를 맡는다).
const TRACKING_USAGE_BY_NAME = new Map<string, string>(Object.entries(TRACKING_USAGE))

type PrimitiveRow = {cssVar: string; value: ReactNode; count: number; preview?: ReactNode}

const PRIMITIVE_TABLE_COLUMNS = [
    {key: 'variable', header: '변수', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
    {key: 'count', header: '쓰는 typo-* 수', align: 'start'},
    {key: 'preview', header: '미리보기', align: 'start'},
] as const

const PrimitiveTable = ({caption, rows}: {caption: string; rows: PrimitiveRow[]}) => (
    <Table
        size="md"
        caption={`${caption} 원시 변수, 값, 쓰는 클래스 수`}
        columns={PRIMITIVE_TABLE_COLUMNS}
        rows={rows.map((row) => ({
            key: row.cssVar,
            cells: [
                <span key="variable" className="text-foreground font-mono">
                    {row.cssVar}
                </span>,
                <span key="value" className="text-muted-foreground font-mono whitespace-nowrap">
                    {row.value}
                </span>,
                <span key="count" className="text-muted-foreground font-mono">
                    {row.count || '—'}
                </span>,
                <span key="preview" className="text-foreground whitespace-nowrap">
                    {row.preview ?? '—'}
                </span>,
            ],
        }))}
    />
)

const FONT_SIZE_TABLE_COLUMNS = [
    {key: 'tier', header: '단계', align: 'start', rowHeader: true},
    {key: 'mobile', header: '모바일', align: 'start'},
    {key: 'tablet', header: '태블릿 (md)', align: 'start'},
    {key: 'pc', header: 'PC (xl)', align: 'start'},
    {key: 'preview', header: '미리보기 (모바일)', align: 'start'},
] as const

// 단계마다 --raw-font-size-<단계> · -tablet · -pc 세 변수가 생긴다. 칸에는 px 만 적고 변수 이름 규칙은 위 설명에 둔다.
const FontSizeTable = ({caption, tiers}: {caption: string; tiers: SizeTier[]}) => (
    <Table
        size="md"
        caption={`${caption} 글자 크기 단계와 화면 폭별 값`}
        columns={FONT_SIZE_TABLE_COLUMNS}
        rows={tiers.map(({tier, mobile, tablet, pc, ref}) => ({
            key: tier,
            cells: [
                <span key="tier" className="text-foreground font-mono">
                    {tier}
                    {ref ? <span className="text-muted-foreground"> = {ref}</span> : null}
                </span>,
                ...[mobile, tablet, pc].map((value, index) => (
                    <span key={index} className="text-muted-foreground font-mono whitespace-nowrap">
                        {formatFontSizeValue(value)}
                    </span>
                )),
                <span key="preview" className="text-foreground whitespace-nowrap">
                    <span style={{fontSize: `var(--raw-font-size-${tier})`}}>{PREVIEW_SAMPLE}</span>
                </span>,
            ],
        }))}
    />
)

const TRACKING_COLUMNS = [
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
    {key: 'usage', header: '쓰는 곳', align: 'start'},
] as const

// 두 계층 비교 — 색상 (Primitive) 가이드와 같은 짜임이다.
const FONT_LAYERS = [
    {
        name: 'Primitive',
        usage: '직접 쓰지 않음',
        isUsable: false,
        summary: 'typo-* 의 재료가 되는 크기 · 굵기 · 행간 · 자간 값입니다.',
        pattern: '--raw-font-size-* · --raw-font-weight-* · --raw-line-height-* · --raw-letter-spacing-*',
        example: '--raw-font-weight-bold',
    },
    {
        name: 'typo-*',
        usage: '화면에서 사용',
        isUsable: true,
        summary: '크기 · 굵기 · 행간 · 자간을 한 번에 적용하는 클래스입니다.',
        pattern: 'typo-<단계>-<굵기>',
        example: 'typo-body-xl-regular · typo-h4-bold',
    },
] as const

const FONT_CHANGE_STEPS = [
    {command: 'tokens.json', description: '원본 값을 고칩니다.'},
    {command: 'yarn tokens', description: 'CSS 를 다시 만듭니다. 잘못된 참조는 여기서 멈춥니다.'},
    {command: 'yarn verify', description: '전체 검사를 통과시킵니다.'},
] as const

// 글꼴 — layout.tsx 가 next/font/local 로 불러 --font-pretendard 를 만들고, globals.css 의 --font-sans 가 대체 글꼴과 묶는다.
const FONT_FAMILY_COLUMNS = [
    {key: 'item', header: '항목', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start', wrap: true},
] as const

const FONT_FAMILY_ROWS = [
    {key: 'font', cells: ['글꼴', 'Pretendard Variable (가변 굵기 100~900)']},
    {
        key: 'file',
        cells: ['파일', <code key="value">src/app/fonts/PretendardVariable.woff2 · LICENSE-PRETENDARD.txt</code>],
    },
    {key: 'load', cells: ['불러오는 곳', <code key="value">src/app/layout.tsx — next/font/local, display: swap</code>]},
    {
        key: 'class',
        cells: [
            '클래스',
            <span key="value">
                <code>font-sans</code>(body 기본) · 코드는 <code>font-mono</code>
            </span>,
        ],
    },
    {
        key: 'fallback',
        cells: [
            '대체 글꼴',
            'Apple SD Gothic Neo · Malgun Gothic · system-ui · sans-serif (globals.css 의 --font-sans)',
        ],
    },
] as const

const RULE_ITEMS = [
    <>
        역할에 맞는 <code>typo-*</code> 를 고릅니다.
        <br />
        맞는 조합이 없으면 <code>tokens.json</code> 의 <code>typography</code> 에 추가합니다.
    </>,
    <>
        <code>--raw-*</code> 변수 · px · rem 값을 컴포넌트에 직접 쓰지 않습니다.
    </>,
    <>
        <code>typo-*</code> 와 <code>text-*</code>(크기) · <code>font-*</code> · <code>leading-*</code> ·{' '}
        <code>tracking-*</code> 를 한 요소에 겹쳐 쓰지 않습니다. 색 <code>text-&lt;시맨틱&gt;</code> 은 함께 씁니다.
    </>,
    <>
        크기는 모바일 · 태블릿({TYPO_TABLET_BREAKPOINT} {BREAKPOINTS[TYPO_TABLET_BREAKPOINT]}px↑) · PC(
        {TYPO_PC_BREAKPOINT} {BREAKPOINTS[TYPO_PC_BREAKPOINT]}px↑) 값을 모두 적습니다.
        <br />
        같아도 생략하지 않습니다.
    </>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const FontPrimitiveGuidePage = () => (
    <GuidePageShell
        title="폰트 (Font)"
        description="typo-* 클래스의 재료가 되는 글꼴 · 크기 · 굵기 · 행간 · 자간 원시값입니다. 화면에는 typo-* 를 씁니다."
        related={['/component-guide/typography']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    글자 값은 원시값과 <code>typo-*</code> 두 층입니다. 화면에는 <code>typo-*</code> 만 씁니다.
                    <br />
                    목록과 미리보기는{' '}
                    <Link
                        href="/component-guide/typography"
                        className="text-primary-strong underline underline-offset-4"
                    >
                        타이포그래피
                    </Link>
                    에 있습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="두 층">
                    {/* 두 계층을 같은 자리에 같은 항목(이름 · 예 · 쓰는 곳)으로 나란히 둔다. */}
                    <div className="grid gap-4 md:grid-cols-2">
                        {FONT_LAYERS.map((layer) => (
                            <div
                                key={layer.name}
                                className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h4 className="typo-title-m-bold text-foreground">{layer.name}</h4>
                                    <Badge variant="outline" color={layer.isUsable ? 'info' : 'neutral'} size="sm">
                                        {layer.usage}
                                    </Badge>
                                </div>
                                <p className="typo-body-l-regular text-label-foreground">{layer.summary}</p>
                                <dl className="border-subtle-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border-t pt-3">
                                    <dt className="typo-body-l-bold text-foreground-subtle">이름</dt>
                                    <dd className="text-label-foreground font-mono text-sm">{layer.pattern}</dd>
                                    <dt className="typo-body-l-bold text-foreground-subtle">예</dt>
                                    <dd className="text-label-foreground font-mono text-sm">{layer.example}</dd>
                                </dl>
                            </div>
                        ))}
                    </div>
                    <p className="border-primary/30 bg-primary-subtle text-foreground overflow-x-auto rounded-sm border p-5 text-center font-mono text-sm font-semibold">
                        tokens.json → Primitive (--raw-font-*) → typo-* (typo-body-xl-regular)
                    </p>
                </GuideSubBlock>
                <GuideSubBlock title="글꼴" description="글꼴은 하나입니다. 토큰이 아니라 아래 파일에서 정합니다.">
                    <Table caption="글꼴 설정" columns={FONT_FAMILY_COLUMNS} rows={FONT_FAMILY_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    값은 모두 <code>tokens.json</code> 에서 읽습니다. px 로 적고 CSS 에는 rem 으로 나갑니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`크기 (font-size) · ${COMMON_TIERS.length}개`}
                    description={
                        <>
                            단계마다 <code>--raw-font-size-&lt;단계&gt;</code> · <code>-tablet</code> · <code>-pc</code>{' '}
                            변수 세 개가 생깁니다.
                            <br />
                            <code>= body-xl</code> 처럼 적힌 단계는 그 이름의 크기 변수를 함께 씁니다.
                        </>
                    }
                >
                    <FontSizeTable caption="서비스 화면 공용" tiers={COMMON_TIERS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`범용 크기 이름 · ${NAMED_SIZE_TIERS.length}개`}
                    description={
                        <>
                            여러 단계가 나눠 쓰는 크기입니다(<code>tokens.json</code> 의 <code>fontSize</code>).
                        </>
                    }
                >
                    <FontSizeTable caption="범용 크기 이름" tiers={NAMED_SIZE_TIERS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="굵기 (font-weight)"
                    description="typo-* 이름 끝의 굵기(regular · bold 등)가 이 값을 가리킵니다."
                >
                    <PrimitiveTable
                        caption="굵기 (font-weight)"
                        rows={Object.entries(tokens.fontWeight).map(([name, weight]) => ({
                            cssVar: `--raw-font-weight-${name}`,
                            value: weight,
                            count: countTypo('weight', name),
                            preview: <span style={{fontWeight: weight}}>{PREVIEW_SAMPLE}</span>,
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="행간 (line-height)"
                    description="글자 크기의 배수입니다. 여러 typo-* 가 같은 이름을 나눠 씁니다."
                >
                    <PrimitiveTable
                        caption="행간 (line-height)"
                        rows={Object.entries(tokens.lineHeight).map(([name, value]) => ({
                            cssVar: `--raw-line-height-${name}`,
                            value,
                            count: countTypo('lineHeight', name),
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="자간 (letter-spacing)"
                    description="px 로 적고 rem 으로 나갑니다. 여러 typo-* 가 같은 이름을 나눠 씁니다."
                >
                    <PrimitiveTable
                        caption="자간 (letter-spacing)"
                        rows={Object.entries(tokens.letterSpacing).map(([name, value]) => ({
                            cssVar: `--raw-letter-spacing-${name}`,
                            value: formatPx(value),
                            count: countTypo('letterSpacing', name),
                        }))}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="전용 값">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`메인 홈 · 소개 화면 크기 · ${SCREEN_TIERS.length}개`}
                    description="메인 홈 · 서비스 소개 화면에서만 쓰는 크기 단계입니다."
                >
                    <FontSizeTable caption="메인 홈 · 소개 화면 전용" tiers={SCREEN_TIERS} />
                </GuideSubBlock>
                <GuideSubBlock
                    title="역할별 자간 (tracking-*)"
                    description={
                        <>
                            <code>typo-*</code> 로 표현할 수 없는 자간을 특정 요소에만 덧붙입니다.
                            <br />
                            값은 <code>tokens.json</code> 의 <code>tracking</code> 에서 바꿉니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="tracking-* 유틸리티와 값"
                        columns={TRACKING_COLUMNS}
                        rows={Object.entries(tokens.tracking).map(([name, px]) => ({
                            key: name,
                            cells: [
                                <CopyChip key="class" value={`tracking-${name}`} />,
                                <span key="value" className="text-foreground-subtle font-mono whitespace-nowrap">
                                    {formatPx(px)}
                                </span>,
                                <span key="usage" className="text-label-foreground">
                                    {TRACKING_USAGE_BY_NAME.get(name)}
                                </span>,
                            ],
                        }))}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={FONT_CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default FontPrimitiveGuidePage
