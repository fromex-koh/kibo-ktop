// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CopyChip from '@/components/custom/copy-chip'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList, GuideStepList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Table} from '@/components/custom/table'
import MotionPreview, {type MotionPreviewKind} from './motion-preview'
import RevealPreview from './reveal-preview'

export const metadata: Metadata = {title: '모션 (Motion)'}

// 모션 값의 단일 소스는 src/app/globals.css 의 @theme 이다(다른 토큰과 달리 tokens.json 이 다루지 않는다 —
// @keyframes 와 한 몸이라 CSS 에 둔다). 이름 목록이 그 @theme 과 어긋나면 check:conventions 가 빌드를 세운다.
// 값(value)은 @theme 을 읽어 오지 않고 여기 옮겨 적으므로 globals.css 를 고치면 함께 고친다.
// usage 는 한 줄 쓰임, source 는 그 유틸리티를 실제로 붙이는 파일이다.

const EASINGS = [
    {
        name: 'ease-roll',
        value: 'cubic-bezier(0.22, 1, 0.36, 1)',
        points: [0.22, 1, 0.36, 1],
        usage: 'ScrollReveal 떠오름, 메인 홈 · 소개 화면 등장',
        source: 'custom/scroll-reveal.tsx · theme/main-home*.variants.ts 등',
    },
    {
        name: 'ease-pop',
        value: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        points: [0.34, 1.56, 0.64, 1],
        usage: '톡 튀며 커짐(살짝 넘쳤다 돌아옴) — 메인 홈 평가 카드 등장',
        source: 'theme/main-home-features.variants.ts',
    },
    {
        name: 'ease-menu',
        value: 'cubic-bezier(0.44, 0, 0.56, 1)',
        points: [0.44, 0, 0.56, 1],
        usage: '헤더 메가 메뉴의 면 페이드 · 글자가 흐림에서 또렷해지며 차례로 나타남(0.3초)',
        source: 'theme/header.variants.ts',
    },
] as const

const ANIMATIONS = [
    {
        name: 'animate-header-menu-close-enter',
        value: 'header-menu-close-enter 420ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '전체 메뉴 열 때 닫기 아이콘 회전 · 확대',
        source: 'composite/header.tsx',
        preview: 'menu-close',
    },
    {
        name: 'animate-header-menu-trigger-return',
        value: 'header-menu-trigger-return 340ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '전체 메뉴 닫을 때 메뉴 아이콘 복귀',
        source: 'composite/header.tsx',
        preview: 'menu-return',
    },
    {
        name: 'animate-marquee',
        value: 'marquee 60s linear infinite',
        usage: '카드 줄이 끊김 없이 계속 흐름(목록 여러 벌을 이어 붙여 -50% 이동 · 가속 없음) — 동작 줄이기면 멈춤',
        source: 'theme/main-home-features.variants.ts',
        preview: 'marquee',
    },
    {
        name: 'animate-marquee-notice',
        value: 'marquee 12s linear infinite',
        usage: '로고 아래 안내 문구가 짧은 띠 안에서 흐름(marquee 와 같은 키프레임 · 빠른 속도) — 마우스를 올리면 멈춤 · 동작 줄이기면 정지',
        source: 'theme/header.variants.ts',
        preview: 'marquee',
    },
    {
        name: 'animate-chart-wipe-right',
        value: 'chart-wipe-right 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '가로 막대가 왼쪽 → 오른쪽으로 자람',
        source: 'custom/diverging-rank-chart.tsx · custom/butterfly-bar-chart.tsx · custom/ratio-stack-bar.tsx',
        preview: 'wipe-right',
    },
    {
        name: 'animate-chart-wipe-left',
        value: 'chart-wipe-left 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '가로 막대가 오른쪽 → 왼쪽으로 자람(가운데 축 왼쪽)',
        source: 'custom/diverging-rank-chart.tsx · custom/butterfly-bar-chart.tsx',
        preview: 'wipe-left',
    },
    {
        name: 'animate-chart-label',
        value: 'chart-label 300ms ease-out 600ms both',
        usage: '막대가 다 자란 뒤 값 · 이름 글자가 나타남',
        source: 'custom/butterfly-bar-chart.tsx · custom/diverging-rank-chart.tsx 등',
        preview: 'label',
    },
    {
        name: 'animate-chart-pop',
        value: 'chart-pop 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '칸 · 점 표시가 작게 시작해 커짐(조각마다 지연)',
        source: 'custom/segment-meter.tsx · custom/grade-scale-gauge.tsx · custom/rating-matrix.tsx',
        preview: 'pop',
    },
    {
        name: 'animate-chart-rise',
        value: 'chart-rise 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        usage: '순위 피라미드 단 · 워드 클라우드 글자가 떠오름',
        source: 'custom/rank-pyramid-chart.tsx · custom/word-cloud.tsx',
        preview: 'enter',
    },
] as const satisfies readonly {
    name: string
    value: string
    usage: string
    source: string
    preview: MotionPreviewKind
}[]

// 등장(reveal-*) — 묶음이 나타날 차례가 되면 안쪽 조각이 아래에서 떠오른다. 값은 globals.css § 2 의 --reveal-*,
// 유틸리티는 § 4 의 @utility reveal-*. 값을 고치면 여기도 함께 고친다.
const REVEAL_UTILITIES = [
    {
        name: 'reveal-line',
        usage: '제목 줄 — 아래 24 · 흐림 16 에서 제자리 · 선명으로(1초). 줄마다 0.1초씩 늦게',
        value: '--reveal-line-in 1s · --reveal-line-rise 24px · --reveal-line-blur 16px · --reveal-line-step 100ms',
    },
    {
        name: 'reveal-item',
        usage: '목록 항목 · 카드 — 아래 60 에서 제자리로(0.8초). 제목보다 0.3초 늦게, 0.12초 간격',
        value: '--reveal-item-in 800ms · --reveal-item-rise 60px · --reveal-item-delay 300ms · --reveal-item-step 120ms',
    },
    {
        name: 'reveal-stagger',
        usage: '묶음(부모)에 붙여 자식 순서대로 늦게 나타나게 함(8번째 자식까지)',
        value: '자식마다 --reveal-order 0 ~ 7',
    },
] as const

const REVEAL_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'usage', header: '쓰임 · 값', align: 'start', wrap: true},
] as const

const REVEAL_CODE = `{/* 묶음에 신호(data-revealed) — false 면 숨고, true(또는 신호 없음)면 나타난다 */}
<div data-revealed={isRevealed}>
    <h2 className="reveal-stagger">
        <span className="reveal-line block">첫 줄</span>
        <span className="reveal-line block">둘째 줄</span>
    </h2>
    <ul className="reveal-stagger">
        <li className="reveal-item">…</li>
    </ul>
</div>

{/* 화면에 들어올 때 한 번 — ScrollReveal 이 같은 신호를 준다 */}
<ScrollReveal hasRise={false}>…reveal-line · reveal-item…</ScrollReveal>`

// 메인 홈 · 소개 화면 전용 모션 — 서비스 소개는 globals.css 의 @utility, 메인 홈 그림은 styles/ 의 화면 CSS(키프레임과 한 블록). 그 화면의 그림 구조에 맞춰 만든
// 연출이라 다른 화면에서 쓰지 않는다. 미리보기 대신 쓰는 곳만 적는다(실제 화면에서 확인).
const SCREEN_MOTIONS = [
    {
        screen: '메인 홈',
        items: [
            [
                'main-fx-*',
                '평가 · 분석 카드 그림 — 도는 고리 · 차오르는 막대 · 뒤집히는 점수 카드(styles/main-home-features.css)',
            ],
            ['main-gallery-svg', '플랫폼 카드 그림(theme/main-home-gallery · styles/main-home.css)'],
            [
                'main-scroll-cue',
                '스크롤 안내 — 처음 · 스크롤을 멈추고 1초 뒤마다 1.6초 × 3번 내려갔다 옴 · 휠 굴림 · 글자 흐려짐(styles/main-home.css)',
            ],
            ['animate-scrub-flash', '차오르는 글자 앞머리가 키컬러로 잠깐 빛남(ScrubText hasFlash — 메인 홈만)'],
        ],
    },
    {
        screen: '서비스 소개',
        items: [
            [
                'animate-text-fill-wave',
                '스크롤 따라 채워지는 글자(theme/scroll-text · 메인 홈도 씀) — 서비스 소개 구획 제목은 빛남 없이 색만 바뀐다',
            ],
        ],
    },
] as const

const SCREEN_MOTION_COLUMNS = [
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    {key: 'where', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const TOKEN_COLUMNS = [
    {key: 'preview', header: '미리보기', align: 'start'},
    {key: 'class', header: '클래스', align: 'start', rowHeader: true},
    // 값 · 사용 파일은 쓰임 칸 아래에 작게 둔다 — 칸이 늘면 좁은 폭에서 표가 옆으로 넘친다.
    {key: 'usage', header: '쓰임 · 값', align: 'start', wrap: true},
] as const

// 가속도 미리보기 — 곡선 자체를 그린다. 움직이는 데모로 보여주려면 가이드 전용 @keyframes 를 새로
// 만들어야 하는데, 그러면 이 페이지가 큐레이션하는 목록에 실제로 쓰지 않는 값이 끼어든다.
// x=시간, y=진행률. 왼쪽 아래(0,0)에서 오른쪽 위(1,1)로 가며, 가파른 구간이 빠르게 움직이는 구간이다.
const CURVE_SIZE = 44

const EasingCurve = ({points}: {points: readonly [number, number, number, number]}) => {
    const [x1, y1, x2, y2] = points
    const toX = (value: number) => (value * CURVE_SIZE).toFixed(2)
    const toY = (value: number) => ((1 - value) * CURVE_SIZE).toFixed(2)

    return (
        <svg
            aria-hidden="true"
            viewBox={`-4 -12 ${CURVE_SIZE + 8} ${CURVE_SIZE + 24}`}
            className="text-primary size-icon-2xl shrink-0"
        >
            <path
                d={`M0 ${CURVE_SIZE} L${CURVE_SIZE} ${CURVE_SIZE} M0 ${CURVE_SIZE} L0 0`}
                className="stroke-border"
                strokeWidth={1}
                fill="none"
            />
            <path
                d={`M0 ${toY(0)} C${toX(x1)} ${toY(y1)}, ${toX(x2)} ${toY(y2)}, ${toX(1)} ${toY(1)}`}
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    )
}

// 쓰임 칸 — 한 줄 쓰임 아래에 값과 사용 파일을 작게 둔다.
const UsageCell = ({usage, value, source}: {usage: string; value: string; source: string}) => (
    <span className="flex flex-col gap-1">
        <span>{usage}</span>
        <span className="text-foreground-subtle font-mono text-xs">{value}</span>
        <span className="text-foreground-subtle font-mono text-xs">{source}</span>
    </span>
)

const BASIC_CODE = `{/* 가속도 — transition · duration 과 함께 */}
<div className="transition-transform duration-300 ease-roll motion-reduce:transition-none">…</div>

{/* 애니메이션 — 클래스 하나(이름 · 시간 · 가속도가 묶여 있다) */}
<span className="animate-chart-pop motion-reduce:animate-none">…</span>`

const RULE_ITEMS = [
    <>
        아래 목록의 <code>ease-*</code> · <code>animate-*</code> · <code>reveal-*</code> 를 씁니다. 같은 값을 컴포넌트에
        다시 적지 않습니다.
    </>,
    <>
        움직이는 클래스에는 <code>motion-reduce:animate-none</code>(또는 <code>motion-safe:</code>)를 붙여 OS 설정을
        따릅니다. [6.3.1]
    </>,
    <>반복되는 모션에는 정지 버튼을 둡니다. [6.2.2]</>,
    <>
        등장 애니메이션의 <code>duration-*</code>(tw-animate)는 transition 시간도 함께 정합니다.
        <br />탭 전환처럼 바로 감춰야 하는 칸에는 <code>transition-none</code> 을 함께 붙입니다. 붙이지 않으면 이전
        내용이 그 시간만큼 남아 보입니다.
    </>,
    <>메인 홈 · 소개 화면 전용 모션은 그 화면 밖에서 쓰지 않습니다.</>,
] as const

const CHANGE_STEPS = [
    {
        command: 'globals.css',
        description: (
            <>
                <code>@theme</code> 의 <code>--ease-*</code> · <code>--animate-*</code> 와 <code>@keyframes</code> 를
                고칩니다. 등장은 <code>--reveal-*</code> 입니다. tokens.json 대상이 아닙니다.
            </>
        ),
    },
    {command: '이 문서', description: <>목록의 값 · 쓰는 곳을 함께 고칩니다. 값은 자동으로 읽어 오지 않습니다.</>},
    {command: 'yarn verify', description: <>check:conventions 가 이 문서의 이름 목록과 @theme 이 맞는지 확인합니다.</>},
] as const

// 3. 컴포넌트 모션
const COMPONENT_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'how', header: '동작', align: 'start', wrap: true},
    {key: 'where', header: '쓰는 곳', align: 'start', wrap: true},
] as const

const COMPONENT_ROWS = [
    {
        key: 'header',
        cells: [
            <code key="c">Header</code>,
            <ul key="h" className="flex list-disc flex-col gap-1 pl-5">
                <li>GNB 한 메뉴에 마우스 · 키보드 포커스가 가면 나머지 메뉴가 0.2초에 걸쳐 50% 로 흐려집니다.</li>
                <li>
                    메가 메뉴는 처음 열 때 면이 0.3초(ease-menu) 페이드되고, 항목이 흐림에서 또렷해지며 50ms 간격으로
                    나타납니다(묶음이 여럿이면 열마다 동시에). 메뉴 사이를 옮기면 면은 그대로 두고 내용만 바뀝니다.
                </li>
                <li>
                    전체 메뉴(☰)는 0.2초 페이드로 열리고, 안쪽 줄이 위에서 흐림 10px 로 내려오며 40ms 간격으로
                    나타납니다. 하위 메뉴는 0.3초(ease-roll)에 펼쳐지고 화살표가 뒤집힙니다.
                </li>
                <li>
                    기업 ↔ 기관 전환 때 GNB · 전체 메뉴 항목이 들고납니다 — 빠지는 항목은 아래로 흐려지고, 들어오는
                    항목은 위에서 내려오고, 남는 항목은 새 자리로 미끄러집니다(hooks/use-list-swap-motion.ts).
                </li>
                <li>동작 줄이기 설정이면 모두 움직임 없이 바로 바뀝니다.</li>
            </ul>,
            <Link key="w" href="/component-guide/header" className="text-primary-strong underline underline-offset-4">
                모든 서비스 화면 · 메인 홈 헤더(Header 가이드)
            </Link>,
        ],
    },
    {
        key: 'chart-reveal',
        cells: [
            <code key="c">ChartRevealProvider · ChartReveal</code>,
            <ul key="h" className="flex list-disc flex-col gap-1 pl-5">
                <li>차트가 화면에 절반 이상 보이면 한 번 움직입니다.</li>
                <li>여러 장은 문서 순서로 0.12초 간격, 같은 revealGroup 은 동시에.</li>
                <li>이미 본 탭에 다시 들어가면 움직이지 않습니다.</li>
            </ul>,
            <Link
                key="w"
                href="/component-guide/chart-reveal"
                className="text-primary-strong underline underline-offset-4"
            >
                K-BIGx 보고서 · PDF 템플릿(ChartReveal 가이드)
            </Link>,
        ],
    },
    {
        key: 'scroll-reveal',
        cells: [
            <code key="c">ScrollReveal</code>,
            <ul key="h" className="flex list-disc flex-col gap-1 pl-5">
                <li>
                    윗부분이 화면 아래 15% 선을 넘으면 아래에서 떠오르며 나타납니다(0.9초 · ease-roll). 키가 화면보다 큰
                    덩어리도 나타납니다.
                </li>
                <li>한 번만 나타납니다 — 읽는 화면에서 내용이 사라졌다 나타나기를 반복하지 않습니다.</li>
                <li>
                    안쪽은 <code>group-data-[revealed=true]/reveal:</code> 로 나타나는 순간에 맞춰 움직입니다(예: 막대가
                    자람 — animate-chart-wipe-right).
                </li>
                <li>
                    <code>hasRise={'{false}'}</code> 면 래퍼는 움직이지 않고 나타나는 시점만 알립니다 — 안쪽 조각이 따로
                    움직입니다.
                </li>
                <li>동작 줄이기 설정이면 처음부터 제자리에 보입니다.</li>
            </ul>,
            <Link
                key="w"
                href="/corp/platform/technology-evaluation"
                className="text-primary-strong underline underline-offset-4"
            >
                서비스 소개 4화면(custom/scroll-reveal.tsx)
            </Link>,
        ],
    },
    {
        key: 'scrub-text',
        cells: [
            <code key="c">ScrubText</code>,
            <ul key="h" className="flex list-disc flex-col gap-1 pl-5">
                <li>
                    스크롤한 만큼 제목 글자가 앞에서부터 차오릅니다(글자마다 data-on). 기준은 글자 칸 자체 또는 고정
                    구획(track)의 진행입니다.
                </li>
                <li>
                    차오르기 전 글자는 옅은 색(기본 platform-scroll-ghost — 큰 글자 3:1)이고, hasFlash 면 막 채워진
                    글자가 키컬러로 잠깐 빛납니다(메인 홈만).
                </li>
                <li>
                    사용처에서 차오르기 전 색을 바꿀 때는 <code>motion-safe:</code> 를 붙입니다 — 동작 줄이기면 data-on
                    이 붙지 않아 옅은 색에 머무르기 때문입니다.
                </li>
                <li>동작 줄이기 설정이면 처음부터 본문 색입니다. 화면 낭독기는 sr-only 로 문장 전체를 읽습니다.</li>
                <li>
                    ScrubText · SplitText 공통 — <code>lines</code> 한 칸이 한 줄입니다. 함께 넘어가야 할 말(&apos;한
                    곳에서&apos;)은 줄바꿈 없는 공백(<code>\u00A0</code>)으로 잇습니다.
                    <br />
                    조각 묶음은 block · 커닝 끔(<code>scrollTextLinesClassName</code>)이라 Safari · Chrome 줄바꿈이
                    같습니다.
                </li>
            </ul>,
            <Link
                key="w"
                href="/component-guide/main-home"
                className="text-primary-strong underline underline-offset-4"
            >
                메인 홈 구획 제목 · 서비스 소개 구획 제목(custom/scroll-text.tsx)
            </Link>,
        ],
    },
    {
        key: 'split-text',
        cells: [
            <code key="c">SplitText</code>,
            <ul key="h" className="flex list-disc flex-col gap-1 pl-5">
                <li>
                    처음 화면에 들어오면 글자가 하나씩 아래에서 떠오르며 흐림 → 또렷해집니다(글자 사이 22ms · 0.9초).
                </li>
                <li>한 번만 재생합니다(useInViewOnce). 동작 줄이기 설정이면 처음부터 보입니다.</li>
            </ul>,
            <Link
                key="w"
                href="/component-guide/intro-layout"
                className="text-primary-strong underline underline-offset-4"
            >
                서비스 소개 히어로 제목 · 메인 홈 평가 · 분석 제목(custom/scroll-text.tsx)
            </Link>,
        ],
    },
] as const

const MotionGuidePage = () => (
    <GuidePageShell
        title="모션 (Motion)"
        description="프로젝트에서 재사용하는 가속도(ease-*) · 애니메이션(animate-*) · 등장(reveal-*)입니다."
        related={['/component-guide/chart-reveal', '/component-guide/header']}
    >
        <GuideSection
            name="적용 방식"
            description={
                <>
                    클래스 하나로 붙입니다. 값은 <code>src/app/globals.css</code> 의 <code>@theme</code> 에 있습니다(
                    <code>@keyframes</code> 와 한 몸이라 tokens.json 이 다루지 않습니다).
                    <br />새 값을 만들기 전에 아래 목록에서 먼저 찾습니다.
                </>
            }
        >
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="단계 (서비스 화면 공용)"
            description="미리보기는 실제 클래스를 그대로 붙인 것이라 원본과 같은 속도로 움직입니다."
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title={`가속도 (ease-*) · ${EASINGS.length}개`}
                    description="곡선의 가로는 시간, 세로는 진행률입니다. 가파른 구간이 빠르게 움직입니다."
                >
                    <Table
                        caption="ease-* 가속도 목록"
                        columns={TOKEN_COLUMNS}
                        rows={EASINGS.map((easing) => ({
                            key: easing.name,
                            cells: [
                                <EasingCurve key="preview" points={easing.points} />,
                                <CopyChip key="class" value={easing.name} />,
                                <UsageCell
                                    key="usage"
                                    usage={easing.usage}
                                    value={easing.value}
                                    source={easing.source}
                                />,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock title={`애니메이션 (animate-*) · ${ANIMATIONS.length}개`}>
                    <Table
                        caption="animate-* 애니메이션 목록"
                        columns={TOKEN_COLUMNS}
                        rows={ANIMATIONS.map((animation) => ({
                            key: animation.name,
                            cells: [
                                <MotionPreview
                                    key="preview"
                                    kind={animation.preview}
                                    loop={animation.value.includes('infinite')}
                                    label={animation.name}
                                />,
                                <CopyChip key="class" value={animation.name} />,
                                <UsageCell
                                    key="usage"
                                    usage={animation.usage}
                                    value={animation.value}
                                    source={animation.source}
                                />,
                            ],
                        }))}
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`등장 (reveal-*) · ${REVEAL_UTILITIES.length}개`}
                    description={
                        <>
                            묶음이 나타날 차례가 되면 제목 줄 · 목록 항목이 차례로 떠오릅니다.
                            <br />
                            가장 가까운 조상이 <code>data-revealed=&quot;false&quot;</code> 면 숨고, 바뀌면
                            나타납니다(다시 숨을 때는 0.35초). 신호가 없거나 동작 줄이기 설정이면 처음부터 보입니다.
                        </>
                    }
                >
                    <RevealPreview />
                    <Table
                        caption="reveal-* 등장 유틸리티 목록"
                        columns={REVEAL_COLUMNS}
                        rows={REVEAL_UTILITIES.map((utility) => ({
                            key: utility.name,
                            cells: [
                                <CopyChip key="class" value={utility.name} />,
                                <UsageCell
                                    key="usage"
                                    usage={utility.usage}
                                    value={utility.value}
                                    source="theme/main-home.variants.ts(메인 홈 서비스 제목 · 목록)"
                                />,
                            ],
                        }))}
                    />
                    <CodeBlock code={REVEAL_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title={`컴포넌트 모션 · ${COMPONENT_ROWS.length}개`}
                    description="움직임이 들어 있는 컴포넌트입니다. 감싸거나 그대로 쓰면 됩니다."
                >
                    <Table caption="컴포넌트 모션" columns={COMPONENT_COLUMNS} rows={COMPONENT_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="전용 값"
            description={
                <>
                    메인 홈 · 서비스 소개 그림에 맞춰 만든 연출입니다. 적힌 화면에서만 씁니다.
                    <br />
                    값은 쓰는 곳에 적힌 파일(<code>globals.css</code> 의 <code>@utility</code> 또는 <code>styles/</code>{' '}
                    의 화면 CSS)에서 고칩니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                {SCREEN_MOTIONS.map((group) => (
                    <GuideSubBlock key={group.screen} title={group.screen}>
                        <Table
                            caption={`${group.screen} 전용 애니메이션과 쓰는 곳`}
                            columns={SCREEN_MOTION_COLUMNS}
                            rows={group.items.map(([className, where]) => ({
                                key: className,
                                cells: [
                                    <code key="class" className="text-foreground font-mono">
                                        {className}
                                    </code>,
                                    <span key="where" className="text-label-foreground">
                                        {where}
                                    </span>,
                                ],
                            }))}
                            size="md"
                        />
                    </GuideSubBlock>
                ))}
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

export default MotionGuidePage
