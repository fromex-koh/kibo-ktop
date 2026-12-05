// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import CopyChip from '@/components/custom/copy-chip'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import tokens from '@tokens'

export const metadata: Metadata = {title: '모서리 반경 (Radius)'}

// Tailwind 는 className 에 리터럴로 등장하는 클래스명만 스캔해 CSS 를 만든다. `rounded-${k}` 처럼 조합하면
// 유틸리티가 생성되지 않으므로 리터럴을 Record 로 나열한다. 키 타입이 tokens.radius 라 토큰을 추가하고
// 여기 빠뜨리면 typecheck 가 실패한다.
const ROUNDED_CLASS: Record<keyof typeof tokens.radius, string> = {
    '3xs': 'rounded-3xs',
    '2xs': 'rounded-2xs',
    xs: 'rounded-xs',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    panel: 'rounded-panel',
    '3xl': 'rounded-3xl',
    '4xl': 'rounded-4xl',
    full: 'rounded-full',
}

// tokens.radius 의 숫자는 절대 px 가 아니라 radiusBase 에서 더하는 오프셋이다. 문자열(full)만 절대 값이다.
const resolveRadius = (value: number | string): string =>
    typeof value === 'number' ? `${tokens.radiusBase + value}px` : value
const formatOffset = (value: number | string): string =>
    typeof value === 'number' ? `${tokens.radiusBase} ${value < 0 ? '−' : '+'} ${Math.abs(value)}` : '절대 값'

const BASIC_CODE = `<div className="rounded-lg border">카드</div>
<button className="rounded-md">버튼</button>
<span className="rounded-full">알약</span>`

type RadiusKey = keyof typeof tokens.radius
const radiusPx = (key: RadiusKey): string => resolveRadius(tokens.radius[key])

// 공용 단계와 화면 전용 반경을 나눈다 — 전용은 특정 모양을 위해 따로 만든 값이다.
const SCREEN_RADIUS_USAGE: Partial<Record<RadiusKey, string>> = {
    panel: '서비스 소개의 카드 · 그림 판(메인 홈 card · panel · stage 도 이 값을 참조)',
}
const isRadiusKey = (name: string): name is RadiusKey => name in ROUNDED_CLASS
const RADIUS_ENTRIES = Object.entries(tokens.radius).flatMap(([name, value]) =>
    isRadiusKey(name) ? [{name, value}] : [],
)
const COMMON_RADIUS = RADIUS_ENTRIES.filter((entry) => !SCREEN_RADIUS_USAGE[entry.name])
const SCREEN_RADIUS = RADIUS_ENTRIES.filter((entry) => SCREEN_RADIUS_USAGE[entry.name])

// 메인 홈 모서리 — 요소 크기별 다섯 단계. 화면 폭마다 어느 반경 토큰을 가리키는지 globals.css(§ 2 @theme · § 3 :root)와
// 같게 적고, px 은 그 토큰에서 계산한다(globals.css 를 바꾸면 여기 토큰 이름도 함께 바꾼다).
// 미리보기 클래스는 Tailwind 스캔을 위해 리터럴로 둔다.
const MAIN_RADIUS_ROWS: readonly {
    name: string
    className: string
    mobile: RadiusKey
    tablet: RadiusKey
    pc: RadiusKey
    usage: string
}[] = [
    {
        name: 'control',
        className: 'rounded-main-control',
        mobile: 'md',
        tablet: 'md',
        pc: 'md',
        usage: '버튼 · 말풍선 · 카드 안 작은 값 덩어리',
    },
    {
        name: 'inset',
        className: 'rounded-main-inset',
        mobile: 'lg',
        tablet: 'xl',
        pc: '2xl',
        usage: '카드 안에 든 판(그림 판 · 점수 카드 · 서비스 화면)',
    },
    {
        name: 'card',
        className: 'rounded-main-card',
        mobile: 'xl',
        tablet: 'panel',
        pc: 'panel',
        usage: '낱장 카드 · 타일(플랫폼 타일 · 태블릿/모바일 평가 카드)',
    },
    {
        name: 'panel',
        className: 'rounded-main-panel',
        mobile: 'panel',
        tablet: 'panel',
        pc: '4xl',
        usage: '큰 카드 · 카드 줄(PC 평가 · 분석 카드 줄)',
    },
    {
        name: 'stage',
        className: 'rounded-main-stage',
        mobile: '2xl',
        tablet: 'panel',
        pc: '3xl',
        usage: '화면을 채우는 무대(히어로 영상 카드 · 데이터 상자)',
    },
]

const MAIN_RADIUS_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'mobile', header: '모바일', align: 'start'},
    {key: 'tablet', header: '태블릿 (md)', align: 'start'},
    {key: 'pc', header: 'PC (xl)', align: 'start'},
    {key: 'usage', header: '쓰는 곳', align: 'start'},
] as const

// 공용 단계와 화면 전용 반경의 차이 — 같은 모서리 값이 왜 두 갈래로 있는지 읽는 사람이 알 수 있게 나란히 둔다.
const RADIUS_KIND_COLUMNS = [
    {key: 'item', header: '구분', align: 'start', rowHeader: true},
    {key: 'common', header: '서비스 화면 공용 단계', align: 'start'},
    {key: 'screen', header: '메인 홈 · 소개 화면 전용', align: 'start'},
] as const

const RADIUS_KIND_ROWS = [
    {
        key: 'where',
        cells: ['쓰는 화면', '모든 서비스 화면', '메인 홈 · 서비스 소개(기업 · 기관 같은 화면)'],
    },
    {
        key: 'basis',
        cells: ['값의 기준', 'tokens.json 의 반경 단계', '각 화면 디자인 값(메인 홈은 고객사가 준 참고 사이트 값)'],
    },
    {
        key: 'why',
        cells: [
            '따로 둔 이유',
            '—',
            '카드 · 그림 판 모양 · 화면 폭마다 바뀌는 모서리는 공용 단계로 맞출 수 없어 따로 만들었습니다',
        ],
    },
    {key: 'responsive', cells: ['화면 폭에 따라', '늘 같은 값', '메인 홈 단계는 모바일 · 태블릿 · PC 마다 다른 값']},
    {
        key: 'edit',
        cells: [
            '값을 바꾸는 곳',
            'tokens.json 의 radius',
            '카드 · 판: tokens.json 의 radius · 메인 홈: globals.css 의 --radius-main-*(화면 폭별 :root)',
        ],
    },
    {
        key: 'new',
        cells: ['새 화면을 만들 때', '이 단계에서 먼저 고릅니다', '그 화면 밖에서는 쓰지 않습니다'],
    },
] as const

const MAIN_RADIUS_CODE = `{/* 큰 카드 줄 — 모서리만 단계로(방향형도 생성된다) */}
<div className="rounded-main-panel">…</div>
<article className="xl:first:rounded-l-main-panel xl:last:rounded-r-main-panel">…</article>
{/* 카드 안 판 — 바깥 카드보다 한 단계 작게 */}
<div className="rounded-t-main-inset">…</div>`

const RADIUS_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스 (클릭 복사)', align: 'start', rowHeader: true},
    {key: 'value', header: '실제 반경', align: 'start'},
    {key: 'formula', header: '계산 (base 오프셋)', align: 'start'},
] as const
const SCREEN_RADIUS_COLUMNS = [...RADIUS_COLUMNS, {key: 'usage', header: '쓰는 곳', align: 'start'}] as const

// 미리보기 — 높이 96 상자라 반경 48(높이의 절반)까지 서로 다르게 보인다. full 은 48 로 막혀 알약이 된다.
const PREVIEW_BOX_CLASS = 'bg-destructive/15 border-destructive/40 block h-24 w-32 border'
const radiusCells = ({name, value}: {name: RadiusKey; value: number | string}) => [
    <span key="preview" aria-hidden="true" className={`${PREVIEW_BOX_CLASS} ${ROUNDED_CLASS[name]}`} />,
    <CopyChip key="class" value={`rounded-${name}`} />,
    <span key="value" className="text-foreground-subtle font-mono">
        {resolveRadius(value)}
    </span>,
    <span key="formula" className="text-foreground-subtle font-mono">
        {formatOffset(value)}
    </span>,
]

const RULE_ITEMS = [
    <>
        정의된 단계만 씁니다. <code>rounded-[10px]</code> 같은 임의 값은 쓰지 않습니다.
    </>,
    <>
        카드 안에 든 판은 바깥 카드보다 한 단계 작게 씁니다. 예: <code>rounded-lg</code> 카드 안에{' '}
        <code>rounded-md</code>
    </>,
    <>
        알약 · 원형(버튼 · 칩 · 막대)은 <code>rounded-full</code> 을 씁니다.
    </>,
    <>
        <code>rounded-main-*</code> · <code>rounded-panel</code> 은 메인 홈 · 소개 화면 밖에서 쓰지 않습니다.
    </>,
    <>
        <code>src/app/tokens.css</code> 는 생성 파일이라 직접 고치지 않습니다.
    </>,
] as const

const CHANGE_STEPS = [
    {
        command: 'tokens.json',
        description: (
            <>
                <code>radius</code> 의 오프셋이나 기준값 <code>radiusBase</code> 를 고칩니다. 기준값을 바꾸면{' '}
                <code>full</code> 을 뺀 모든 단계가 함께 움직입니다.
            </>
        ),
    },
    {command: 'yarn tokens', description: <>CSS 를 다시 만듭니다.</>},
    {
        command: 'globals.css',
        description: (
            <>
                메인 홈 단계만 여기서 바꿉니다. <code>--radius-main-*</code> 가 화면 폭마다 가리키는 단계를 고칩니다.
            </>
        ),
    },
    {command: 'yarn verify', description: <>전체 검사를 통과시킵니다. 이 문서의 표는 tokens.json 에서 갱신됩니다.</>},
] as const

const RadiusGuidePage = () => (
    <GuidePageShell
        title="모서리 반경 (Radius)"
        description="컴포넌트 모서리에 쓰는 rounded-* 반경 클래스입니다."
        related={['/component-guide/shadow']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    <code>rounded-*</code> 클래스로 적용합니다. 값은 기준값 <code>radiusBase</code>({tokens.radiusBase}
                    px)에 단계별 오프셋을 더한 것입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="기본 사용">
                    <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="공용 · 전용"
                    description="서비스 화면은 공용 단계를 쓰고, 메인 홈 · 소개 화면만 전용 모서리를 씁니다."
                >
                    <Table
                        size="md"
                        caption="서비스 화면 공용 단계와 메인 홈 · 소개 화면 전용 모서리의 차이"
                        columns={RADIUS_KIND_COLUMNS}
                        rows={RADIUS_KIND_ROWS.map((row) => ({
                            key: row.key,
                            cells: row.cells.map((cell, index) => (
                                <span key={cell} className={index ? 'text-label-foreground' : 'text-foreground'}>
                                    {cell}
                                </span>
                            )),
                        }))}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description={
                <>
                    서비스 화면이 쓰는 단계 {COMMON_RADIUS.length}개입니다. 값은 <code>tokens.json</code> 에서 읽습니다.
                    <br />
                    반경이 요소 높이의 절반을 넘으면 알약 모양이 됩니다.
                </>
            }
        >
            <Table
                size="md"
                caption="서비스 화면 공용 rounded-* 유틸리티, 실제 반경, 계산과 미리보기"
                columns={RADIUS_COLUMNS}
                rows={COMMON_RADIUS.map((entry) => ({key: entry.name, cells: radiusCells(entry)}))}
            />
        </GuideSection>

        <GuideSection name="전용 값">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`메인 홈 (rounded-main-*) · ${MAIN_RADIUS_ROWS.length}개`}
                    description={
                        <>
                            요소가 클수록 모서리가 크고, 화면 폭에 따라 값이 달라집니다.
                            <br />
                            값은 px · 괄호 안은 가리키는 공용 단계입니다. 미리보기는 지금 화면 폭의 값입니다.
                        </>
                    }
                >
                    <Table
                        size="md"
                        caption="메인 홈 전용 모서리 — 클래스, 화면 폭별 반경(px), 쓰는 곳"
                        columns={MAIN_RADIUS_COLUMNS}
                        rows={MAIN_RADIUS_ROWS.map((row) => ({
                            key: row.name,
                            cells: [
                                <span
                                    key="preview"
                                    aria-hidden="true"
                                    className={`${PREVIEW_BOX_CLASS} ${row.className}`}
                                />,
                                <CopyChip key="class" value={row.className} />,
                                ...(['mobile', 'tablet', 'pc'] as const).map((tier) => (
                                    <span key={tier} className="text-foreground-subtle font-mono whitespace-nowrap">
                                        {radiusPx(row[tier])} ({row[tier]})
                                    </span>
                                )),
                                <span key="usage" className="text-label-foreground">
                                    {row.usage}
                                </span>,
                            ],
                        }))}
                    />
                    <GuideBulletList
                        items={[
                            <>카드 안에 든 판은 바깥 카드보다 한 단계 작게 씁니다(panel → inset → control).</>,
                            <>
                                그림 속 작은 칸은 공용 단계(<code>rounded-2xs</code> ~ <code>rounded-md</code>)를 그대로
                                씁니다.
                            </>,
                            <>
                                스크립트가 그리는 모서리(히어로 영상 카드 · 서비스 화면 카드)도 같은 단계 값을 씁니다(
                                <code>custom/main-home-hero.tsx</code>).
                            </>,
                        ]}
                    />
                    <CodeBlock code={MAIN_RADIUS_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="카드 · 그림 판 (rounded-panel)"
                    description="서비스 소개의 카드 · 그림 판 모양을 위해 따로 만든 값입니다. 화면 폭과 관계없이 같습니다."
                >
                    <Table
                        size="md"
                        caption="카드 · 그림 판 전용 rounded-* 유틸리티, 실제 반경, 계산, 쓰는 곳"
                        columns={SCREEN_RADIUS_COLUMNS}
                        rows={SCREEN_RADIUS.map((entry) => ({
                            key: entry.name,
                            cells: [
                                ...radiusCells(entry),
                                <span key="usage" className="text-label-foreground">
                                    {SCREEN_RADIUS_USAGE[entry.name]}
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
            <GuideStepList steps={CHANGE_STEPS} />
        </GuideSection>
    </GuidePageShell>
)

export default RadiusGuidePage
