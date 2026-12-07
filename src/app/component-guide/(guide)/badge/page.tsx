// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Badge} from '@/components/ui/badge'
import tokens from '@tokens'

export const metadata: Metadata = {title: 'Badge'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {Badge} from '@/components/ui/badge'

<Badge color="success">활성</Badge>
<Badge color="warning" variant="outline">대기</Badge>
<Badge color="error" variant="solid">정지</Badge>`

const NUMBER_USAGE_CODE = `<Badge type="number" color="primary">2</Badge>
<Badge type="number" color="new">5</Badge>`

const SELECTED_CHIP_CODE = `<Badge variant="outline" color="primary">프롬엑스테크</Badge>`

const VARIANTS = [
    {key: 'solid-pastel', label: 'solid-pastel', desc: '연한 배경 + 진한 글자. 기본형.'},
    {key: 'outline', label: 'outline', desc: '카드 면(bg-card) + 색 테두리 · 글자.'},
    {key: 'solid', label: 'solid', desc: '색 배경 + 밝은 글자. 강조형.'},
] as const

const COLORS = [
    {key: 'info', label: 'info', desc: '정보·기본(blue)'},
    {key: 'success', label: 'success', desc: '성공·활성(green)'},
    {key: 'warning', label: 'warning', desc: '주의·대기(orange)'},
    {key: 'error', label: 'error', desc: '오류·정지(red)'},
    {key: 'neutral', label: 'neutral', desc: '중립·기타(gray)'},
    {key: 'navy', label: 'navy', desc: '브랜드·분류(navy)'},
    {key: 'secondary-green', label: 'secondary-green', desc: '보조·녹색(green)'},
    {key: 'secondary-orange', label: 'secondary-orange', desc: '보조·주황(orange)'},
    {key: 'secondary-purple', label: 'secondary-purple', desc: '보조·보라(purple)'},
] as const

// 매트릭스 각 셀에서 두 shape 를 짝지어 보여준다.
const SHAPES = ['pill', 'round'] as const

const MATRIX_COLUMNS = [
    {key: 'color', header: 'color', align: 'start', rowHeader: true},
    ...VARIANTS.map((v) => ({key: v.key, header: v.label, align: 'start'}) as const),
] as const

const MATRIX_ROWS = COLORS.map((c) => ({
    key: c.key,
    cells: [
        <code key="name" className="text-foreground">
            {c.label}
        </code>,
        ...VARIANTS.map((v) => (
            <div key={v.key} className="flex items-center gap-4">
                {SHAPES.map((s) => (
                    <Badge key={s} color={c.key} variant={v.key} shape={s}>
                        라벨
                    </Badge>
                ))}
            </div>
        )),
    ],
}))

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'badge',
        cells: [
            '상태 · 분류 · 건수를 짧게 표시',
            <code key="component">Badge</code>,
            '클릭하지 않는 정보 표시입니다. 선택 · 필터 같은 조작은 Chip 을 씁니다.',
        ],
    },
    {
        key: 'chip',
        cells: [
            '누르거나 선택하는 태그',
            <Link key="component" href="/component-guide/chip" className={LINK_CLASS}>
                Chip
            </Link>,
            '선택 상태를 가지는 조작 요소입니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Badge', 'type', '상태 · 분류 라벨(label)과 건수 숫자 배지(number)를 고릅니다.', "'label'", "'label' | 'number'"],
    [
        'Badge',
        'variant',
        '배경 · 테두리의 강조 방식입니다. glass 는 메인 홈 데이터 이름표 전용입니다.',
        "'solid-pastel'",
        "'solid-pastel' | 'outline' | 'solid' | 'glass'",
    ],
    [
        'Badge',
        'color',
        'label 은 info · success · warning · error · neutral · navy · secondary-green · secondary-orange · secondary-purple 을 씁니다. number 는 primary · new, 고른 항목 칩은 outline + primary 입니다.',
        "'neutral'",
        "'info' | 'success' | 'warning' | 'error' | 'neutral' | 'navy' | 'secondary-green' | 'secondary-orange' | 'secondary-purple' | 'primary' | 'new'",
    ],
    ['Badge', 'shape', '완전 둥근 pill 과 8px 라운드 round 입니다.', "'pill'", "'pill' | 'round'"],
    [
        'Badge',
        'size',
        'xs 높이 24px · sm 높이 28px(최소 너비 60px) · lg 높이 40px 입니다. 좌우 여백은 xs · sm 이 pill 12px · round 8px, lg 가 16px 입니다. number 는 size 와 무관하게 높이 24px, glass-md 는 glass 전용입니다.',
        "'sm'",
        "'xs' | 'sm' | 'lg' | 'glass-md'",
    ],
    ['Badge', 'asChild', '자식 요소(링크 등)에 Badge 스타일과 속성을 합칩니다.', 'false', 'boolean'],
    [
        'Badge',
        'className · span 속성',
        '추가 클래스와 네이티브 span 속성을 전달합니다.',
        'undefined',
        "ComponentProps<'span'>",
    ],
] as const

const SizeRow = ({size}: {size: 'xs' | 'sm' | 'lg'}) => (
    <div className="flex flex-wrap items-center gap-3">
        <code className="typo-caption-regular text-label-foreground w-16">{size}</code>
        <Badge color="navy" variant="solid" shape="round" size={size}>
            KTRS-FM 평가
        </Badge>
        <Badge color="info" size={size}>
            진행중
        </Badge>
    </div>
)

const ShapeRow = ({shape}: {shape: 'pill' | 'round'}) => (
    <div className="flex flex-wrap items-center gap-3">
        <code className="typo-caption-regular text-label-foreground w-16">{shape}</code>
        <Badge color="info" shape={shape}>
            라벨
        </Badge>
        <Badge color="success" variant="outline" shape={shape}>
            라벨
        </Badge>
        <Badge color="error" variant="solid" shape={shape}>
            라벨
        </Badge>
    </div>
)

// ── 유리(glass) 항목 — 메인 홈 데이터 이름표 ──
// 무대 — 유리는 뒤가 비치므로 바탕과 함께 본다.
const GLASS_PAGE_STAGE_CLASS = 'bg-card border-border flex flex-wrap items-center gap-5 rounded-lg border p-8'
const GLASS_LIST_CLASS = 'flex flex-wrap gap-2'
const GLASS_BADGES = ['기업 현황', '기술혁신정보', 'Tech-Index', '신용/재무정보', '활동성 정보'] as const

// 유리 색 토큰 표 — tokens.json glass.color 에서 바로 만든다(값을 고치면 표도 따라간다).
// 값은 프리미티브 참조 문자열 또는 {ref, alpha}(투명도를 섞은 색)다.
const formatGlassValue = (value: unknown) => {
    if (typeof value === 'string') return value
    if (value && typeof value === 'object' && 'ref' in value && 'alpha' in value) {
        return `${String(value.ref)} ${String(value.alpha)}%`
    }
    return '-'
}
const GLASS_TOKEN_USAGE: Record<string, {utility: string; usage: string}> = {
    fill: {utility: 'bg-glass-fill', usage: '바탕'},
    foreground: {utility: 'text-glass-foreground', usage: '글자'},
}
const GLASS_TOKEN_COLUMNS = [
    {key: 'token', header: '토큰', align: 'start', rowHeader: true},
    {key: 'usage', header: '쓰임', align: 'start'},
    {key: 'light', header: '라이트', align: 'start'},
    {key: 'dark', header: '다크', align: 'start'},
] as const
const GLASS_TOKEN_ROWS = [
    ...Object.entries(tokens.glass.color).map(([name, value]) => ({
        key: name,
        cells: [
            <code key="token" className="text-foreground">
                {GLASS_TOKEN_USAGE[name]?.utility ?? `glass-${name}`}
            </code>,
            GLASS_TOKEN_USAGE[name]?.usage ?? '-',
            <code key="light">{formatGlassValue(value.light)}</code>,
            <code key="dark">{formatGlassValue(value.dark)}</code>,
        ],
    })),
    {
        key: 'shadow',
        cells: [
            <code key="token" className="text-foreground">
                shadow-glass
            </code>,
            '위 반사선 · 얇은 테두리 · 아래 그림자(겹)',
            '그림자 가이드 참고',
            '그림자 가이드 참고',
        ],
    },
]

const GLASS_BADGE_CODE = `import {useRef} from 'react'
import {useGlassRefraction} from '@/components/custom/glass-refraction'
import {Badge} from '@/components/ui/badge'

const listRef = useRef<HTMLUListElement>(null)
const defsRef = useRef<SVGSVGElement>(null)
// 목록 안 유리 배지마다 굴절 필터를 만들어 빈 svg 에 넣는다(id 앞부분은 콜론 없는 고정 문자열).
useGlassRefraction(listRef, defsRef, 'stats-glass')

<svg ref={defsRef} aria-hidden="true" className="pointer-events-none absolute size-0 overflow-hidden" />
<ul ref={listRef} aria-hidden="true" className="flex flex-wrap gap-2">
  <li><Badge variant="glass" size="glass-md">기업 현황</Badge></li>
  <li><Badge variant="glass" size="glass-md">기술혁신정보</Badge></li>
</ul>`

const A11Y_ITEMS = [
    <>상태는 색만으로 전하지 않고 항상 글자를 함께 둡니다[5.3.1].</>,
    <>
        숫자 배지는 숫자만으로 대상이 모호하므로 옆 라벨이나 <code>sr-only</code> 텍스트로 대상을 밝힙니다.
    </>,
    <>
        배지는 정보 표시용이라 포커스를 받지 않습니다.
        <br />
        눌러서 동작하면 Button 을 쓰고, 링크로 감싸야 하면 <code>asChild</code> 로 합칩니다[6.1.1] [8.2.1].
    </>,
    <>
        glass 이름표는 꾸밈이라 목록에 <code>aria-hidden</code> 을 걸고, 같은 내용을 <code>sr-only</code> 목록으로 따로
        둡니다.
    </>,
    <>secondary 계열 색의 글자 대비는 수동으로 검수합니다[5.3.3].</>,
]

const BadgeGuidePage = () => (
    <GuidePageShell
        title="Badge"
        description="상태 · 분류를 알리는 라벨과 건수를 알리는 숫자 배지입니다."
        related={['/component-guide/chip', '/component-guide/sticky-action-bar', '/component-guide/main-home']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>color</code> 로 의미를, <code>variant</code> 로 강조를, <code>shape</code> 로 모양을 정합니다.
                </>
            }
        >
            <div className="flex flex-wrap items-center gap-3">
                <Badge color="success">활성</Badge>
                <Badge color="warning" variant="outline">
                    대기
                </Badge>
                <Badge color="error" variant="solid">
                    정지
                </Badge>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="variant × color"
                    description={
                        <>
                            각 칸은 <code>pill</code>(왼쪽)과 <code>round</code>(오른쪽)를 함께 보여 줍니다.
                        </>
                    }
                >
                    <ul className="typo-body-l-regular text-label-foreground flex list-disc flex-col gap-1 pl-5">
                        {VARIANTS.map((v) => (
                            <li key={v.key}>
                                <code>{v.label}</code> — {v.desc}
                            </li>
                        ))}
                    </ul>
                    <ul className="typo-body-l-regular text-label-foreground flex list-disc flex-col gap-1 pl-5">
                        {COLORS.map((c) => (
                            <li key={c.key}>
                                <code>{c.label}</code> — {c.desc}
                            </li>
                        ))}
                    </ul>
                    <Table
                        size="md"
                        caption="배지 variant · color 조합 미리보기"
                        columns={MATRIX_COLUMNS}
                        rows={MATRIX_ROWS}
                    />
                </GuideSubBlock>

                <GuideSubBlock title="shape">
                    <div className="flex flex-col gap-3">
                        <ShapeRow shape="pill" />
                        <ShapeRow shape="round" />
                    </div>
                </GuideSubBlock>

                <GuideSubBlock
                    title="size"
                    description={
                        <>
                            페이지 타이틀 바처럼 큰 제목 옆에는 <code>lg</code> 를 씁니다.
                        </>
                    }
                >
                    <div className="flex flex-col gap-3">
                        <SizeRow size="xs" />
                        <SizeRow size="sm" />
                        <SizeRow size="lg" />
                    </div>
                </GuideSubBlock>

                <GuideSubBlock
                    title="숫자 배지"
                    description={
                        <>
                            <code>type=&quot;number&quot;</code> 는 <code>primary</code>(일반 건수)와 <code>new</code>
                            (새 소식 · 알림 강조) 두 color 만 씁니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-center gap-4">
                        <Badge type="number" color="primary">
                            2
                        </Badge>
                        <Badge type="number" color="new">
                            5
                        </Badge>
                        <Badge type="number" color="primary">
                            12
                        </Badge>
                        <Badge type="number" color="new">
                            99
                        </Badge>
                    </div>
                    <CodeBlock code={NUMBER_USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="고른 항목 칩"
                    description={
                        <>
                            <code>variant=&quot;outline&quot;</code> · <code>color=&quot;primary&quot;</code> 는 고른
                            것을 다시 보여 주는 칩입니다.
                            <br />
                            primary 테두리 · 연한 면이며, 하단 고정 바(StickyActionBar)의 기업 · 특허 이름에 씁니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-center gap-4">
                        <Badge variant="outline" color="primary">
                            프롬엑스테크
                        </Badge>
                        <Badge variant="outline" color="primary">
                            전력 수요 반응 자동 제어 시스템
                        </Badge>
                    </div>
                    <CodeBlock code={SELECTED_CHIP_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="유리(glass) — 메인 홈 데이터 이름표 전용"
                    description={
                        <>
                            <code>variant=&quot;glass&quot;</code> 는 메인 홈 ③ 데이터 구획의 읽기 전용 이름표에만
                            씁니다.
                            <br />
                            <code>size=&quot;glass-md&quot;</code>(38px, 모바일 34px)와 함께 쓰고 color 는 넣지
                            않습니다. hover · 포커스가 없습니다.
                            <br />
                            사용처는 <code>useGlassRefraction</code>(custom/glass-refraction)으로 굴절을 겁니다. Safari
                            · 미지원 브라우저 · 투명도 줄이기 설정에서는 흐림 유리로 남습니다.
                            <br />
                            아래 미리보기는 굴절 없이 재질만 보여 줍니다.
                        </>
                    }
                >
                    <div className={GLASS_PAGE_STAGE_CLASS}>
                        <ul className={GLASS_LIST_CLASS}>
                            {GLASS_BADGES.map((badge) => (
                                <li key={badge}>
                                    <Badge variant="glass" size="glass-md">
                                        {badge}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <h4 className="typo-body-xl-bold text-foreground">유리 재질 토큰</h4>
                    <Table
                        caption="유리 재질 토큰(tokens.json glass) — 라이트 · 다크"
                        columns={GLASS_TOKEN_COLUMNS}
                        rows={GLASS_TOKEN_ROWS}
                        size="md"
                    />
                    <p className="typo-body-l-regular text-label-foreground">
                        재질은 <code>glass-surface</code> 유틸리티(globals.css)가 한 번에 입힙니다 — 바탕 · 글자 · 흐림
                        · 채도 · 밝기 · 그림자.
                        <br />
                        그림자 겹 값은{' '}
                        <Link href="/component-guide/shadow" className={LINK_CLASS}>
                            그림자
                        </Link>
                        , 흐림은{' '}
                        <Link href="/component-guide/blur" className={LINK_CLASS}>
                            흐림
                        </Link>{' '}
                        가이드에 있습니다. 값은 tokens.json 의 glass 에서 고치고 yarn tokens 를 실행합니다.
                    </p>
                    <CodeBlock code={GLASS_BADGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table caption="Badge 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="Badge Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default BadgeGuidePage
