import type {Metadata} from 'next'
import ActiveBreakpointTag from '@/components/custom/active-breakpoint-tag'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import GuideBreakpointDemo from '@/components/custom/guide-breakpoint-demo'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuidePreviewWindowLink from '@/components/custom/guide-preview-window-link'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '브레이크포인트 (Breakpoint)'}

// 새 창 미리보기 — 카드 폭에 갇히지 않고 창 크기를 바꿔 가며 본다.
const BREAKPOINT_PREVIEW_HREF = '/component-guide/preview/breakpoint'

const BREAKPOINT_COLUMNS = [
    {key: 'name', header: '구간', align: 'start'},
    {key: 'range', header: '범위', align: 'start'},
    {key: 'prefix', header: '프리픽스', align: 'start'},
    {key: 'device', header: '포함 기기', align: 'start', wrap: true},
] as const

const HEIGHT_VARIANT_COLUMNS = [
    {key: 'prefix', header: '프리픽스', align: 'start'},
    {key: 'condition', header: '조건', align: 'start'},
    {key: 'usage', header: '쓰임', align: 'start', wrap: true},
] as const

// 높이 축 변형 — 조건은 tokens.json 의 breakpointHeight 에서 생성되므로 여기서도 그 값을 읽는다.
const HEIGHT_VARIANTS = [
    {
        prefix: 'short:',
        condition: `높이 < ${tokens.breakpointHeight.short}px`,
        usage: '노트북 · 낮은 데스크톱 창에서 세로 밀도를 한 단계 낮출 때(메인 홈 · 서비스 소개)',
    },
] as const

const BASIC_CODE = `{/* 프리픽스 없는 클래스 = 모든 폭(모바일 기준). md: · xl: 은 그 폭 이상에서 덮어쓴다 */}
<ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">…</ul>`

const RULE_ITEMS = [
    <>
        모바일 스타일을 기본으로 쓰고 <code>md:</code> · <code>xl:</code> 로 넓혀 갑니다.
    </>,
    <>
        주 구간은 <code>md:</code>({tokens.breakpoint.md}) · <code>xl:</code>({tokens.breakpoint.xl})입니다. 레이아웃은
        이 두 구간을 기준으로 잡습니다.
    </>,
    <>
        Tailwind 기본 구간 <code>sm:</code>(640) · <code>lg:</code>(1024) · <code>2xl:</code>(1536)은 두 주 구간으로
        맞추기 어려운 세부 조정에만 씁니다.
    </>,
    <>
        <code>[@media_(min-width:900px)]:</code> 같은 임의 구간은 쓰지 않습니다. 높이 기준은 <code>short:</code> 를
        씁니다.
    </>,
    <>
        스크립트에서 폭을 볼 때(matchMedia)도 같은 값을 씁니다. 예:{' '}
        <code>(min-width: {tokens.breakpoint.md / tokens.remBase}rem)</code>
    </>,
    <>기기 이름이 아니라 CSS 화면 폭으로 판단합니다.</>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                너비는 <code>breakpoint</code>, 높이는 <code>breakpointHeight</code> 를 고칩니다. 타이포그래피 ·
                그리드도 같은 값을 따릅니다.
            </>
        ),
    },
    {
        command: 'yarn tokens',
        description: <>CSS 를 다시 만듭니다. grid 키가 구간과 어긋나면 여기서 멈춥니다.</>,
    },
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 갱신됩니다.</>},
] as const

const BreakpointGuidePage = () => (
    <GuidePageShell
        title="브레이크포인트 (Breakpoint)"
        description={
            <>
                화면 폭에 따라 레이아웃을 바꾸는 기준입니다. 주 구간은 <code>md:</code>(≥{tokens.breakpoint.md}px)와{' '}
                <code>xl:</code>(≥{tokens.breakpoint.xl}px)입니다.
            </>
        }

        related={['/component-guide/grid', '/component-guide/typography']}
    >
        <GuideSection
            name="적용 방식"
            description="프리픽스 없는 클래스가 모든 폭에 적용되고, 프리픽스는 그 폭 이상에서 덮어씁니다(모바일 우선)."
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="기본 사용">
                    <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="라이브 데모"
                    description="폭에 따라 카드가 1 → 2 → 3열로 바뀌고, 현재 구간 표시도 함께 바뀝니다. 새 창에서 창 크기를 바꿔 가며 확인하세요."
                >
                    <GuidePreviewWindowLink href={BREAKPOINT_PREVIEW_HREF} windowName="breakpoint-preview" />
                    <GuideBreakpointDemo />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description="화면 너비 구간입니다. 지금 보고 있는 구간에는 표시가 붙습니다."
        >
            <Table
                size="md"
                caption="브레이크포인트 구간과 프리픽스, 포함 기기"
                columns={BREAKPOINT_COLUMNS}
                rows={(() => {
                    // 구간명은 기기 하나를 가리키지 않으므로(예: md = 태블릿·노트북이 함께 걸치는 폭),
                    // 실제 포함 기기는 여기서 별도 안내한다. 새 브레이크포인트 키 추가 시 함께 갱신.
                    // 키 타입이 tokens.breakpoint(+mobile)라, 구간을 추가하고 여기 빠뜨리면 typecheck 가 실패한다.
                    const DEVICE_HINT: Record<keyof typeof tokens.breakpoint | 'mobile', string> = {
                        mobile: 'Galaxy S24(360px)·iPhone 15(393px)',
                        md: 'iPad 10세대 세로(820px)·가로(1180px)',
                        xl: 'Full HD 1920×1080(스케일 125%→1536px)',
                    }
                    const DEVICE_HINT_BY_KEY = new Map<string, string>(Object.entries(DEVICE_HINT))
                    const entries = Object.entries(tokens.breakpoint).sort((a, b) => a[1] - b[1])
                    const rows = [
                        {
                            key: 'mobile',
                            name: 'mobile (기본)',
                            range: `0 ~ ${entries[0][1] - 1}px`,
                            prefix: null,
                            device: DEVICE_HINT.mobile,
                        },
                        ...entries.map(([k, v], i) => ({
                            key: k,
                            name: k,
                            range: i + 1 < entries.length ? `${v} ~ ${entries[i + 1][1] - 1}px` : `${v}px ~`,
                            prefix: `${k}:`,
                            device: DEVICE_HINT_BY_KEY.get(k) ?? '—',
                        })),
                    ]
                    return rows.map((r) => ({
                        key: r.name,
                        cells: [
                            <span key="name" className="inline-flex items-center gap-2">
                                {r.name}
                                <ActiveBreakpointTag targetKey={r.key} />
                            </span>,
                            <span key="range" className="text-foreground-subtle font-mono">
                                {r.range}
                            </span>,
                            r.prefix ? (
                                <CopyChip key="prefix" value={r.prefix} />
                            ) : (
                                <span key="prefix" className="text-foreground-subtle font-mono">
                                    없음
                                </span>
                            ),
                            r.device,
                        ],
                    }))
                })()}
            />
        </GuideSection>

        <GuideSection
            name="전용 값"
            description={
                <>
                    화면 높이가 낮을 때 세로 간격을 줄여야 하는 화면에서 쓰는 높이 기준 변형입니다.
                    <br />
                    임계값은 <code>tokens.json</code> 의 <code>breakpointHeight</code> 에서 바꿉니다.
                </>
            }
        >
            {/* 코드만 덩그러니 있으면 무엇인지 알 수 없어 이름표(사용 예)를 붙인 포인트 띠로 세운다. */}
            <div className="border-primary/30 bg-primary-subtle flex flex-wrap items-center gap-x-4 gap-y-2 rounded-sm border p-5">
                <strong className="typo-body-l-bold text-foreground">사용 예</strong>
                <code className="text-foreground font-mono text-sm font-semibold">pt-24 short:pt-16</code>
            </div>

            <Table
                size="md"
                caption="높이 기준 반응형 변형과 적용 조건"
                columns={HEIGHT_VARIANT_COLUMNS}
                rows={HEIGHT_VARIANTS.map((variant) => ({
                    key: variant.prefix,
                    cells: [
                        <CopyChip key="prefix" value={variant.prefix} />,
                        <span key="condition" className="text-foreground-subtle font-mono">
                            {variant.condition}
                        </span>,
                        variant.usage,
                    ],
                }))}
            />
        </GuideSection>

        <GuideSection name="사용 규칙">
            <GuideBulletList items={RULE_ITEMS} />
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default BreakpointGuidePage
