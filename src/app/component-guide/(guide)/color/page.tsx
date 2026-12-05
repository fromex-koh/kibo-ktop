// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {Badge} from '@/components/ui/badge'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '색상 (Color)'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const CODE_CLASS = 'text-foreground font-mono'

// 값은 tokens.json 그대로(hex) 보여준다 — 디자인 원본 · tokens.json 과 같은 표기라 찾기 쉽다.
const display = (value: string): string => (value.startsWith('#') ? value.toUpperCase() : value)

// alpha 스텝(1~99) → rgba 문자열. 완전 투명/불투명 경계값은 common 에서 관리한다.
const alphaRgba = (color: string, step: number): string =>
    `rgba(${color === 'black' ? '0, 0, 0' : '255, 255, 255'}, ${step / 100})`

// 투명 값(common transparent·alpha) 뒤에 깔 체커보드 — --raw-* 는 모드 무관 고정.
const CHECKERBOARD =
    'repeating-conic-gradient(var(--raw-gray-300) 0% 25%, var(--raw-common-white) 0% 50%) 0 0 / 8px 8px'

// hue가 속한 그룹(brand/system) 라벨 — "brand / blue" 표기. 미정의면 hue명으로 대체.
const groupOf = (hue: string): string =>
    Object.entries(tokens.primitiveGroups).find(([, hues]) => hues.includes(hue))?.[0] ?? hue

type SwatchRow = {name: string; cssVar: string; value: string; usage?: string}

const COLOR_TABLE_COLUMNS = [
    {key: 'variable', header: '변수', align: 'start', rowHeader: true},
    {key: 'value', header: '값', align: 'start'},
    {key: 'usage', header: '쓰는 시맨틱 토큰', align: 'start'},
] as const

// 팔레트 하나 = 공용 Table의 sm 크기. 투명 값도 보이도록 스와치 뒤에 체커보드를 둔다.
// 표는 늘 소제목(h3) 아래에 놓이므로 제목은 h4 다.
const ColorTable = ({title, caption, rows}: {title: ReactNode; caption: string; rows: SwatchRow[]}) => {
    return (
        <section className="flex flex-col gap-2">
            <h4 className="typo-body-l-medium">{title}</h4>
            <Table
                size="sm"
                caption={`${caption} 원시 색상 변수와 값`}
                columns={COLOR_TABLE_COLUMNS}
                rows={rows.map((row) => ({
                    key: row.name,
                    // 시맨틱이 참조하는 단계만 옅은 포인트 면으로 표시한다.
                    className: row.usage ? 'bg-primary-subtle/60' : undefined,
                    cells: [
                        <span key="variable" className="text-foreground font-mono">
                            {row.cssVar.slice(4, -1)}
                        </span>,
                        <span key="value" className="flex items-center gap-3">
                            <span
                                aria-hidden="true"
                                className="border-border size-icon-md relative shrink-0 overflow-hidden rounded border"
                                style={{background: CHECKERBOARD}}
                            >
                                <span className="absolute inset-0" style={{background: row.cssVar}} />
                            </span>
                            <span className="text-muted-foreground font-mono whitespace-nowrap">{row.value}</span>
                        </span>,
                        <span key="usage" className="text-muted-foreground">
                            {row.usage}
                        </span>,
                    ],
                }))}
            />
        </section>
    )
}

const primitive: Record<string, Record<string, string>> = tokens.primitive
const primitiveGroups: Record<string, string[]> = tokens.primitiveGroups
// 'blue.500' 같은 팔레트 칸 참조 → 그 칸의 hex
const primitiveHex = (reference: string) => {
    const [hue, step] = reference.split('.')
    return primitive[hue]?.[step] ?? reference
}
const common: Record<string, string> = tokens.common
const extra: Record<string, string> = tokens.extra
const alpha: Record<string, number[]> = tokens.alpha
// PDF 템플릿 역할 색 — 값은 참조('blue.500') 또는 섞은 색({mix, amount, base}).
const kbxColor: Record<string, string | {mix: string; amount: number; base: string}> = tokens.kbigxPrint.color

// 이 색('blue.500' · 'common.white' · 'extra.cyan')을 light · dark 중 하나라도 참조하는 시맨틱 토큰.
// 많으면 앞의 세 개와 개수만 보여준다 — 전체 목록은 시맨틱 색상 가이드에서 본다.
const USERS_PREVIEW_COUNT = 3
const semanticUsersOf = (reference: string) => {
    const users = Object.entries(tokens.semantic)
        .filter(([, modes]) => typeof modes === 'object' && Object.values(modes).includes(reference))
        .map(([semanticName]) => semanticName)
    if (!users.length) return undefined
    const preview = users.slice(0, USERS_PREVIEW_COUNT).join(', ')
    return users.length > USERS_PREVIEW_COUNT ? `${users.length}개 · ${preview} 외` : preview
}

// 유리 재질(tokens.json glass.color) 중 이 색을 참조하는 것 → glass-text 처럼 보인다(값이 {ref, alpha} 일 수 있다).
const glassUsersOf = (reference: string) =>
    Object.entries(tokens.glass.color)
        .filter(([, modes]) =>
            Object.values(modes).some((mode) =>
                typeof mode === 'string' ? mode === reference : mode.ref === reference,
            ),
        )
        .map(([name]) => `glass-${name}`)
// 유리 그림자(glass.shadow) 겹 중 이 색을 쓰는 것 → shadow-glass 로 보인다.
const glassShadowUsersOf = (reference: string) =>
    Object.entries(tokens.glass.shadow)
        .filter(([, modes]) =>
            Object.values(modes).some((layers) => layers.some((layer) => layer.color.ref === reference)),
        )
        .map(([name]) => (name === 'default' ? 'shadow-glass' : `shadow-glass-${name}`))

// 웹 화면용 extra 의 쓰는 곳 — 시맨틱 토큰과 유리 재질을 함께 보여 준다.
const webUsersOf = (reference: string) => {
    const users = [
        semanticUsersOf(reference),
        glassUsersOf(reference).join(', '),
        glassShadowUsersOf(reference).join(', '),
    ].filter(Boolean)
    return users.length ? users.join(' · ') : undefined
}

// K-BIGx PDF 템플릿 역할 색(kbigxPrint.color) 중 이 색을 참조하는 것 → kbx-primary 처럼 보인다.
const kbxUsersOf = (reference: string) => {
    const users = Object.entries(kbxColor)
        .filter(([, value]) => (typeof value === 'string' ? [value] : [value.mix, value.base]).includes(reference))
        .map(([role]) => `kbx-${role}`)
    return users.length ? users.join(', ') : undefined
}

// extra 를 웹 화면용과 K-BIGx PDF 템플릿 전용으로 나눈다 — PDF 템플릿 역할 색만 참조하면 PDF 템플릿 전용이다.
const extraEntries = Object.entries(extra)
const reportExtra = extraEntries.filter(([name]) => kbxUsersOf(`extra.${name}`) && !semanticUsersOf(`extra.${name}`))
const webExtra = extraEntries.filter(([name]) => !reportExtra.some(([reportName]) => reportName === name))

// 적용 방식 — 색이 화면까지 오는 길.
const FLOW_STEPS = [
    {label: 'tokens.json', note: '원본 값'},
    {label: 'Primitive', note: '--raw-*'},
    {label: '시맨틱', note: '--ds-*'},
    {label: '유틸리티', note: 'bg-primary'},
] as const

const COLOR_LAYERS = [
    {
        name: 'Primitive',
        usage: '보조로만 사용',
        isUsable: false,
        summary: '색 이름과 단계로 정한 고정 팔레트입니다. 시맨틱이 가져다 쓰는 재료입니다.',
        variable: '--raw-*',
        example: 'blue.500 · extra.cyan',
    },
    {
        name: '시맨틱 (Semantic)',
        usage: '화면에서 사용',
        isUsable: true,
        summary: '용도에 이름을 붙인 색입니다. 라이트 · 다크 값이 자동으로 바뀝니다.',
        variable: '--ds-*',
        example: 'bg-primary · text-foreground',
    },
] as const

// 사용 규칙
const DO_RULES = [
    <>
        역할이 드러나는 시맨틱 유틸리티를 먼저 씁니다(<code className={CODE_CLASS}>bg-surface</code> ·{' '}
        <code className={CODE_CLASS}>text-foreground</code> · <code className={CODE_CLASS}>border-border</code>).
    </>,
    <>
        맞는 시맨틱이 없을 때만 팔레트 유틸리티를 씁니다(<code className={CODE_CLASS}>bg-blue-500</code>).
        <br />
        아래 팔레트에 있는 색 · 단계만 쓸 수 있습니다.
    </>,
    <>
        차트처럼 색을 값(props)으로 넘길 때는 <code className={CODE_CLASS}>var(--ds-blue-500)</code> 을 씁니다.
        <br />
        다크에서 단계가 뒤집혀(50↔900) 어두운 카드 위에서도 보입니다.
    </>,
    <>
        반투명은 <code className={CODE_CLASS}>alpha</code>(1~99%), 완전 투명 · 불투명은{' '}
        <code className={CODE_CLASS}>common</code> 을 참조합니다.
    </>,
] as const

const DONT_RULES = [
    <>
        hex 값이나 <code className={CODE_CLASS}>--raw-*</code> 변수를 컴포넌트에 직접 넣지 않습니다.
    </>,
    <>
        Tailwind 기본 팔레트(<code className={CODE_CLASS}>slate</code> · <code className={CODE_CLASS}>red</code> ·{' '}
        <code className={CODE_CLASS}>amber</code> 등)는 없습니다.
        <br />
        쓰면 <code className={CODE_CLASS}>yarn check:conventions</code> 에서 막힙니다.
    </>,
    <>
        <code className={CODE_CLASS}>dark:</code> 로 색을 다시 나누지 않습니다. 시맨틱이 모드마다 값을 바꿉니다.
    </>,
    <>
        생성 파일 <code className={CODE_CLASS}>src/app/tokens.css</code> 를 직접 고치지 않습니다.
    </>,
] as const

// 바꾸는 법 — 새 색을 어디에 넣을지 고르는 기준.
const PLACE_COLUMNS = [
    {key: 'case', header: '이런 색이면', align: 'start', rowHeader: true},
    {key: 'where', header: '넣는 곳', align: 'start'},
    {key: 'example', header: '예', align: 'start', wrap: true},
] as const

const PLACE_ROWS = [
    {
        key: 'scale',
        cells: [
            '밝기 단계가 여럿 필요한 색',
            <code key="w">primitive</code>,
            '50~900 단계 팔레트 하나를 만듭니다(blue.50 ~ blue.900).',
        ],
    },
    {
        key: 'extra',
        cells: [
            '단계 없이 한 가지 값만 필요한 색',
            <code key="w">extra</code>,
            '숫자 없는 색 이름으로 둡니다(cyan). 밝기 버전이 더 필요해지면 단계 팔레트로 옮깁니다.',
        ],
    },
    {
        key: 'alpha',
        cells: ['반투명 흰색 · 검정', <code key="w">alpha</code>, 'white.50 = 흰색 50%'],
    },
    {
        key: 'semantic',
        cells: [
            '화면에서 쓸 용도',
            <code key="w">semantic</code>,
            '위 색을 참조해 light · dark 값을 정합니다(primary = blue.500).',
        ],
    },
    {
        key: 'kbx',
        cells: [
            'K-BIGx 보고서 PDF 템플릿의 역할 색',
            <code key="w">kbigxPrint.color</code>,
            '위 색만 참조합니다(kbx-primary = extra.indigo). PDF 템플릿 밖에서는 값이 없습니다.',
        ],
    },
] as const

const CHANGE_STEPS = [
    {command: 'tokens.json', description: '원본 값을 고칩니다.'},
    {command: 'yarn tokens', description: 'CSS 를 다시 만듭니다. 잘못된 참조는 여기서 멈춥니다.'},
    {command: 'yarn verify', description: '전체 검사를 통과시킵니다.'},
] as const

// 단계 팔레트 — brand · system 묶음마다 색 표를 두 열로 놓는다.
const PALETTE_GROUP_TEXT: Record<string, {title: string; description: string}> = {
    brand: {title: 'Brand 팔레트', description: '브랜드 색과 회색(중립 UI) 팔레트입니다.'},
    system: {title: 'System 팔레트', description: '성공 · 경고 · 오류 · 정보 상태 팔레트입니다.'},
}

const ColorGuidePage = () => (
    <GuidePageShell
        title="색상 (Color)"
        description="시맨틱 색상의 재료가 되는 고정 팔레트(Primitive)입니다. 화면에는 시맨틱 색상을 씁니다."
        related={['/component-guide/semantic-color', '/component-guide/contrast-check']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    색은 Primitive(재료)와 시맨틱(용도) 두 층입니다.
                    <br />
                    화면에 쓰는 유틸리티는{' '}
                    <Link href="/component-guide/semantic-color" className={LINK_CLASS}>
                        시맨틱 색상
                    </Link>
                    에서 고릅니다.
                </>
            }
        >
            <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {FLOW_STEPS.map((step, index) => (
                    <li
                        key={step.label}
                        className="border-subtle-3 bg-surface flex items-center gap-3 rounded-sm border px-4 py-3"
                    >
                        <span className="bg-primary text-primary-foreground typo-caption-bold flex size-6 shrink-0 items-center justify-center rounded-full">
                            {index + 1}
                        </span>
                        <span className="flex min-w-0 flex-col">
                            <span className="typo-body-l-bold text-foreground">{step.label}</span>
                            <code className="typo-caption-regular text-foreground-subtle font-mono">{step.note}</code>
                        </span>
                    </li>
                ))}
            </ol>

            <div className="grid gap-4 md:grid-cols-2">
                {COLOR_LAYERS.map((layer) => (
                    <div
                        key={layer.name}
                        className="border-foreground-subtle/30 bg-pastel-neutral/40 flex flex-col gap-3 rounded-sm border p-5"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="typo-title-m-bold text-foreground">{layer.name}</h3>
                            <Badge variant="outline" color={layer.isUsable ? 'info' : 'neutral'} size="sm">
                                {layer.usage}
                            </Badge>
                        </div>
                        <p className="typo-body-l-regular text-label-foreground">{layer.summary}</p>
                        <dl className="border-subtle-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 border-t pt-3">
                            <dt className="typo-body-l-bold text-foreground-subtle">변수</dt>
                            <dd className="text-label-foreground font-mono text-sm">{layer.variable}</dd>
                            <dt className="typo-body-l-bold text-foreground-subtle">예</dt>
                            <dd className="text-label-foreground font-mono text-sm">{layer.example}</dd>
                        </dl>
                    </div>
                ))}
            </div>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    색 이름 · 단계로 정한 팔레트입니다. 칠해진 줄은 시맨틱 토큰이 참조하는 단계입니다.
                    <br />
                    값이 <code>= blue.500</code> 인 칸은 자기 값 없이 그 칸을 따라갑니다. 그 칸을 바꾸면 함께 바뀝니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                {Object.entries(primitiveGroups).map(([group, hues]) => (
                    <GuideSubBlock
                        key={group}
                        title={PALETTE_GROUP_TEXT[group]?.title ?? group}
                        description={PALETTE_GROUP_TEXT[group]?.description}
                    >
                        <div className="grid gap-8 xl:grid-cols-2">
                            {hues.map((hue) => (
                                <ColorTable
                                    key={hue}
                                    caption={`${groupOf(hue)} / ${hue}`}
                                    title={
                                        <>
                                            <span className="text-muted-foreground">{groupOf(hue)} / </span>
                                            <span className="text-foreground font-semibold">{hue}</span>
                                        </>
                                    }
                                    rows={Object.entries(primitive[hue]).map(([step, value]) => ({
                                        name: step,
                                        cssVar: `var(--raw-${hue}-${step})`,
                                        // 다른 칸과 같은 색이면 값을 다시 적지 않고 그 칸을 가리킨다('= blue.500').
                                        value: value.startsWith('#')
                                            ? display(value)
                                            : `= ${value} (${display(primitiveHex(value))})`,
                                        usage: semanticUsersOf(`${hue}.${step}`),
                                    }))}
                                />
                            ))}
                        </div>
                    </GuideSubBlock>
                ))}
                <GuideSubBlock
                    title="Common · Alpha"
                    description={
                        <>
                            Common 은 불투명 · 완전 투명 값입니다.
                            <br />
                            Alpha 는 오버레이 · 그림자용 1~99% 반투명 값입니다.
                        </>
                    }
                >
                    <div className="grid gap-8 xl:grid-cols-2">
                        <ColorTable
                            caption="common"
                            title={<span className="text-foreground font-semibold">common</span>}
                            rows={Object.entries(common).map(([name, value]) => ({
                                name,
                                cssVar: `var(--raw-common-${name})`,
                                value: display(value),
                                usage: semanticUsersOf(`common.${name}`),
                            }))}
                        />
                        <ColorTable
                            caption="alpha"
                            title={<span className="text-foreground font-semibold">alpha</span>}
                            rows={Object.entries(alpha).flatMap(([color, steps]) =>
                                steps.map((step) => ({
                                    name: `${color}${step}`,
                                    cssVar: `var(--raw-${color}-a${step})`,
                                    value: alphaRgba(color, step),
                                })),
                            )}
                        />
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="전용 값"
            description={
                <>
                    단계 팔레트에 없는 단일 색(extra)입니다. 숫자 없이 이름만 붙입니다.
                    <br />
                    오른쪽 칸은 이 색을 참조하는 토큰입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="웹 화면" description="semantic · glass 토큰이 참조합니다.">
                    <ColorTable
                        caption="extra 웹 화면"
                        title={<span className="text-foreground font-semibold">extra</span>}
                        rows={webExtra.map(([name, value]) => ({
                            name,
                            cssVar: `var(--raw-extra-${name})`,
                            value: display(value),
                            usage: webUsersOf(`extra.${name}`),
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="K-BIGx PDF 템플릿 전용"
                    description={
                        <>
                            <code>kbigxPrint.color</code> 만 참조합니다. 쓰는 법은{' '}
                            <Link href="/component-guide/kbigx-pdf-template" className={LINK_CLASS}>
                                K-BIGx PDF 템플릿
                            </Link>
                            에 있습니다.
                        </>
                    }
                >
                    <ColorTable
                        caption="extra K-BIGx PDF 템플릿 전용"
                        title={<span className="text-foreground font-semibold">extra</span>}
                        rows={reportExtra.map(([name, value]) => ({
                            name,
                            cssVar: `var(--raw-extra-${name})`,
                            value: display(value),
                            usage: kbxUsersOf(`extra.${name}`),
                        }))}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideSubBlockGroup>
                <GuideSubBlock title="이렇게 씁니다">
                    <GuideBulletList items={DO_RULES} />
                </GuideSubBlock>
                <GuideSubBlock title="하지 않습니다">
                    <GuideBulletList items={DONT_RULES} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾸는 법" description="넣는 곳을 고르고, 세 단계로 반영합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="넣는 곳 고르기">
                    <Table caption="새 색을 넣는 곳" columns={PLACE_COLUMNS} rows={PLACE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="반영하기">
                    <ol className="grid gap-4 md:grid-cols-3">
                        {CHANGE_STEPS.map((step, index) => (
                            <li
                                key={step.command}
                                className="border-foreground-subtle/30 bg-pastel-neutral/40 flex items-start gap-3 rounded-sm border p-5"
                            >
                                <span className="bg-primary text-primary-foreground typo-caption-bold flex size-6 shrink-0 items-center justify-center rounded-full">
                                    {index + 1}
                                </span>
                                <div className="flex min-w-0 flex-col gap-1">
                                    <code className="typo-body-xl-bold text-foreground font-mono">{step.command}</code>
                                    <p className="typo-body-l-regular text-label-foreground">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>
    </GuidePageShell>
)

export default ColorGuidePage
