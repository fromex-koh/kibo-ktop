// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ArcGauge} from '@/components/custom/arc-gauge'
import {ARC_GAUGE_TONE_GRADIENTS, type ArcGaugeTone} from '@/components/custom/arc-gauge-shape'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ArcGauge'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const TONES: readonly ArcGaugeTone[] = ['excellent', 'good', 'normal', 'poor', 'weak']

const USAGE_CODE = `import {ArcGauge} from '@/components/custom/arc-gauge'
import {ARC_GAUGE_TONE_GRADIENTS} from '@/components/custom/arc-gauge-shape'

<ArcGauge
  value={72}
  color={ARC_GAUGE_TONE_GRADIENTS.good.from}
  gradientTo={ARC_GAUGE_TONE_GRADIENTS.good.to}
  size="lg"
  ariaLabel="혁신성장역량지수 72점 · 양호"
  overlayClassName="px-12 pb-8"
>
  {/* 그림 속 글자 — 제목이 아니므로 p 대신 div 를 씁니다. */}
  <div className="typo-display-m-bold text-foreground">72점</div>
  <div className="typo-body-xl-bold text-foreground">양호</div>
</ArcGauge>`

const COLOR_CODE = `import {
  ARC_GAUGE_TONE_GRADIENTS, // 상태 5개(excellent · good · normal · poor · weak)의 from · to
  gaugeGradient,            // 그 밖의 단계 — tokens.json 의 gauge-<이름>-from/-to
  creditGaugeGradient,      // 기업신용등급 단계 — credit-gauge-<단계>-from/-to(단계는 getCriGradeBand)
  CREDIT_GAUGE_TRACK,       // 기업신용등급 트랙
} from '@/components/custom/arc-gauge-shape'

const gradient = creditGaugeGradient('good')

<ArcGauge
  value={80}
  color={gradient.from}
  gradientTo={gradient.to}
  trackColor={CREDIT_GAUGE_TRACK}
  size="md"
  ariaLabel="기업신용등급 양호"
>
  …
</ArcGauge>`

const SIZE_COLUMNS = [
    {key: 'size', header: 'size', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양', align: 'start', wrap: true},
    {key: 'where', header: '쓰는 컴포넌트', align: 'start', wrap: true},
] as const

const SIZE_ROWS = [
    {
        key: 'lg',
        cells: [
            <code key="s">&apos;lg&apos;</code>,
            '원 지름 320 · 굵기 46 · 보이는 높이 208',
            <Link key="w" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
        ],
    },
    {
        key: 'md',
        cells: [
            <code key="s">&apos;md&apos;</code>,
            '원 지름 260 · 굵기 37 · 보이는 높이 172',
            <span key="w">
                <Link href="/component-guide/semicircle-rating-gauge" className={LINK_CLASS}>
                    SemicircleRatingGauge
                </Link>{' '}
                ·{' '}
                <Link href="/component-guide/grade-scale-gauge" className={LINK_CLASS}>
                    GradeScaleGauge
                </Link>
            </span>,
        ],
    },
] as const

const VALUE_CASES = [
    {value: 0, description: '0 이하 · 숫자가 아닌 값은 비웁니다.'},
    {value: 1, description: '0 보다 크면 둥근 끝 두 개만큼은 채웁니다.'},
    {value: 100, description: '100 이상은 가득 채웁니다.'},
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'score',
        cells: [
            '0~100 점수',
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            'lg 원호 위에 점수 · 상태를 적습니다.',
        ],
    },
    {
        key: 'semicircle',
        cells: [
            '기업신용등급 + 기준일',
            <Link key="component" href="/component-guide/semicircle-rating-gauge" className={LINK_CLASS}>
                SemicircleRatingGauge
            </Link>,
            'md 원호에 등급 단계별 색을 씁니다.',
        ],
    },
    {
        key: 'grade-scale',
        cells: [
            '등급 + 전체 등급 척도',
            <Link key="component" href="/component-guide/grade-scale-gauge" className={LINK_CLASS}>
                GradeScaleGauge
            </Link>,
            'md 원호 아래에 등급 칸 줄을 둡니다.',
        ],
    },
    {
        key: 'arc',
        cells: [
            '같은 원호에 다른 가운데 글자가 필요한 새 게이지',
            <code key="component">ArcGauge</code>,
            '위 게이지로 표현할 수 없을 때만 직접 씁니다.',
        ],
    },
] as const

const COLOR_ITEMS = [
    <>
        색은 <code>arc-gauge-shape</code> 의 토큰 변수 짝(<code>var(--ds-gauge-*)</code> ·{' '}
        <code>var(--ds-credit-gauge-*)</code>)을 넘깁니다.
        <br />
        다크 값은 토큰이 바꾸므로 사용처에서 분기하지 않습니다[PB-06].
    </>,
    <>
        짝이 없는 색을 넘길 때는 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 단계 변수를 씁니다[PB-20].
        <br />
        <code>--raw-*</code> 는 다크에서 반사되지 않습니다.
    </>,
    <>
        트랙은 기본 <code>gauge-track</code> 입니다. 채움 색이 트랙에 묻히는 게이지만 <code>trackColor</code> 를 줍니다.
    </>,
]

const OVERLAY_ITEMS = [
    <>
        가운데 글자는 제목이 아니므로 <code>p</code> · 헤딩 대신 <code>div</code> 로 둡니다.
    </>,
    <>
        긴 글자는 <code>overlayClassName</code> 의 좌우 여백으로 원호 안쪽 폭에 가둡니다.
        <br />
        lg 는 <code>px-12</code>, md 는 <code>px-10</code> 을 씁니다.
    </>,
    <>
        기본 아래 여백은 <code>pb-3</code>(12px)입니다. 더 올리려면 <code>pb-*</code> 를 줍니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        게이지 전체가 <code>role=&quot;img&quot;</code> 하나로 읽히고 가운데 글자는 읽히지 않습니다(
        <code>aria-hidden</code>).
        <br />값 · 등급을 <code>ariaLabel</code> 한 문장에 모두 담습니다[5.1.1].
    </>,
    <>Recharts 키보드 탐색 층은 꺼 두어 그림 안에 포커스가 들어가지 않습니다[8.1.1].</>,
    <>
        하이드레이션 전 스켈레톤은 <code>role=&quot;status&quot;</code> 와 &apos;ariaLabel — 불러오는 중&apos; 으로
        알립니다.
    </>,
    <>
        움직임은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        설정을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
]

const PROPS_ITEMS = [
    ['ArcGauge', 'value', '0~100 채움 값입니다. 범위 밖 · 숫자가 아닌 값은 0 · 100 으로 맞춥니다.', '-', 'number'],
    [
        'ArcGauge',
        'color',
        '채움 색(토큰 변수)입니다. gradientTo 를 주면 그라데이션의 시작 색(오른쪽 위)입니다.',
        '-',
        'string',
    ],
    [
        'ArcGauge',
        'gradientTo',
        '주면 color → gradientTo 그라데이션(오른쪽 위 → 왼쪽 아래)으로 칠합니다.',
        'undefined',
        'string',
    ],
    [
        'ArcGauge',
        'trackColor',
        '빈 트랙 색(토큰 변수)입니다. 없으면 gauge-track 입니다.',
        'undefined (gauge-track)',
        'string',
    ],
    ['ArcGauge', 'size', '원호 크기입니다(변형 표 참고).', "'lg'", "'lg' | 'md'"],
    ['ArcGauge', 'ariaLabel', '그림 전체를 읽어 줄 이름입니다. 가운데 글자의 내용을 모두 담습니다.', '-', 'string'],
    [
        'ArcGauge',
        'children',
        '원호 위에 겹칠 가운데 글자입니다. 아래를 기준으로 쌓이고 화면 낭독기에는 읽히지 않습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'ArcGauge',
        'overlayClassName',
        '가운데 글자 묶음에 더할 클래스입니다(좌우 px-* · 아래 pb-*).',
        'undefined',
        'string',
    ],
    [
        'ArcGauge',
        'animate',
        '원호가 차오르는 움직임입니다. 안 주면 useChartAnimation() 값을 따릅니다.',
        'undefined',
        'boolean',
    ],
    ['ArcGauge', 'className', '바깥 상자에 더할 클래스입니다.', 'undefined', 'string'],
] as const

const ArcGaugeGuidePage = () => (
    <GuidePageShell
        title="ArcGauge"
        description="위가 열린 굵은 원호(트랙 + 채움)를 그리고 가운데 글자를 겹쳐 놓는 게이지 뼈대입니다. 원호 게이지 컴포넌트들이 함께 씁니다."
        related={[
            '/component-guide/score-gauge',
            '/component-guide/semicircle-rating-gauge',
            '/component-guide/grade-scale-gauge',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    화면에서는 이 뼈대를 감싼 게이지(컴포넌트 선택 참고)를 씁니다.
                    <br />
                    같은 원호에 다른 가운데 글자가 필요한 새 게이지를 만들 때만 <code>ArcGauge</code> 를 직접 씁니다.
                </>
            }
        >
            <ArcGauge
                value={72}
                color={ARC_GAUGE_TONE_GRADIENTS.good.from}
                gradientTo={ARC_GAUGE_TONE_GRADIENTS.good.to}
                size="lg"
                ariaLabel="혁신성장역량지수 예시 72점 · 양호"
                overlayClassName="px-12 pb-8"
            >
                <div className="typo-display-m-bold text-foreground">72점</div>
                <div className="typo-body-xl-bold text-foreground">양호</div>
            </ArcGauge>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="크기 (size)"
                    description="칸이 기준 크기보다 좁으면 원호와 가운데 글자가 같은 비율로 함께 줄어듭니다."
                >
                    <ul className="flex flex-wrap items-end gap-6">
                        <li className="flex w-full max-w-80 flex-col items-center gap-2">
                            <ArcGauge
                                value={72}
                                color={ARC_GAUGE_TONE_GRADIENTS.good.from}
                                gradientTo={ARC_GAUGE_TONE_GRADIENTS.good.to}
                                size="lg"
                                ariaLabel="lg 크기 예시 72점"
                            >
                                <div className="typo-display-m-bold text-foreground">lg</div>
                            </ArcGauge>
                            <code className="typo-body-m-regular text-label-foreground">size=&quot;lg&quot;</code>
                        </li>
                        <li className="flex w-full max-w-65 flex-col items-center gap-2">
                            <ArcGauge
                                value={72}
                                color={ARC_GAUGE_TONE_GRADIENTS.excellent.from}
                                gradientTo={ARC_GAUGE_TONE_GRADIENTS.excellent.to}
                                size="md"
                                ariaLabel="md 크기 예시 72점"
                            >
                                <div className="typo-display-m-bold text-foreground">md</div>
                            </ArcGauge>
                            <code className="typo-body-m-regular text-label-foreground">size=&quot;md&quot;</code>
                        </li>
                    </ul>
                    <Table caption="ArcGauge 크기" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="색 · 그라데이션 · 트랙">
                    <ul className="flex flex-wrap gap-6">
                        {TONES.map((tone) => (
                            <li key={tone} className="flex w-full max-w-50 flex-col items-center gap-2">
                                <ArcGauge
                                    value={60}
                                    color={ARC_GAUGE_TONE_GRADIENTS[tone].from}
                                    gradientTo={ARC_GAUGE_TONE_GRADIENTS[tone].to}
                                    size="md"
                                    ariaLabel={`${tone} 그라데이션 예시`}
                                />
                                <code className="typo-body-m-regular text-label-foreground">{tone}</code>
                            </li>
                        ))}
                    </ul>
                    <GuideBulletList items={COLOR_ITEMS} />
                    <CodeBlock code={COLOR_CODE} language="tsx" copyLabel="색 코드 복사" />
                </GuideSubBlock>
                <GuideSubBlock title="가운데 글자 (children)">
                    <GuideBulletList items={OVERLAY_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    값에 따라 채움 길이가 정해집니다.
                    <br />
                    페이지를 처음 그릴 때(하이드레이션 전)는 같은 크기의 회색 원호 스켈레톤이 잠깐 보입니다.
                </>
            }
        >
            <ul className="flex flex-wrap gap-6">
                {VALUE_CASES.map((item) => (
                    <li key={item.value} className="flex w-full max-w-50 flex-col items-center gap-2">
                        <ArcGauge
                            value={item.value}
                            color={ARC_GAUGE_TONE_GRADIENTS.good.from}
                            gradientTo={ARC_GAUGE_TONE_GRADIENTS.good.to}
                            size="md"
                            ariaLabel={`값 ${item.value} 예시`}
                        >
                            <div className="typo-h4-bold text-foreground">{item.value}</div>
                        </ArcGauge>
                        <p className="typo-body-m-regular text-label-foreground text-center break-keep">
                            {item.description}
                        </p>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="무엇을 보여 주는지로 고릅니다. 모두 ArcGauge 를 감쌉니다.">
            <Table caption="원호 게이지 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>value</code> · <code>color</code> · <code>ariaLabel</code> 이 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="ArcGauge Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ArcGaugeGuidePage
