// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {SegmentMeterSkeleton} from '@/components/composite/segment-meter-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {SegmentMeter, type SegmentMeterProps} from '@/components/custom/segment-meter'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'SegmentMeter'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

type CaseProps = Pick<SegmentMeterProps, 'value' | 'total' | 'color'>

// 색은 값으로 넘기므로 단계 변수(var(--ds-<색>-<단계>))를 쓴다 — 다크에서도 보인다[PB-20].
const TONES = [
    {label: '우수', color: 'var(--ds-blue-500)', value: 9},
    {label: '양호', color: 'var(--ds-mint-700)', value: 7},
    {label: '보통', color: 'var(--ds-orange-500)', value: 5},
    {label: '미흡', color: 'var(--ds-error-500)', value: 3},
    {label: '취약', color: 'var(--ds-gray-700)', value: 1},
] as const

const USAGE_CODE = `import {SegmentMeter} from '@/components/custom/segment-meter'

<SegmentMeter value={7} total={10} color="var(--ds-mint-700)" ariaLabel="인프라 10단계 중 7단계" />`

const COLOR_CODE = `// 색은 값으로 넘기므로 단계 변수 var(--ds-<색>-<단계>) 를 씁니다(--raw-* 는 다크에서 바뀌지 않습니다).
<SegmentMeter value={9} color="var(--ds-blue-500)" ariaLabel="우수 10단계 중 9단계" />
<SegmentMeter value={5} color="var(--ds-orange-500)" ariaLabel="보통 10단계 중 5단계" />`

const LOADING_CODE = `import {SegmentMeterSkeleton} from '@/components/composite/segment-meter-skeleton'

// 스켈레톤은 aria-hidden 입니다 — 불러오는 중 안내(role="status")는 감싸는 쪽에 둡니다.
<div role="status">
  <span className="sr-only">역량 단계를 불러오는 중입니다.</span>
  <SegmentMeterSkeleton total={10} />
</div>`

const DATA_CODE = `// value 는 도달 단계(정수)입니다. 점수(63.7)가 아니라 백엔드가 준 단계(level)를 그대로 넘깁니다.
const LEVEL_COLORS = {
  excellent: 'var(--ds-blue-500)',
  good: 'var(--ds-mint-700)',
  normal: 'var(--ds-orange-500)',
  poor: 'var(--ds-error-500)',
  weak: 'var(--ds-gray-700)',
} as const

<SegmentMeter
  value={capability.level}
  total={10}
  color={LEVEL_COLORS[capability.tone]}
  ariaLabel={\`\${capability.label} 10단계 중 \${capability.level}단계\`}
/>`

const SPECIAL_CASES: readonly {title: string; description: string; meter: CaseProps}[] = [
    {title: '0단계', description: '모든 칸을 비웁니다.', meter: {value: 0, color: 'var(--ds-blue-500)'}},
    {title: '가득 참', description: '모든 칸을 채웁니다.', meter: {value: 10, color: 'var(--ds-blue-500)'}},
    {
        title: '소수 단계',
        description: '반올림합니다(6.5 → 7). 칸을 반만 채우지 않습니다.',
        meter: {value: 6.5, color: 'var(--ds-mint-700)'},
    },
    {
        title: '범위 밖',
        description: '0 보다 작으면 0, 전체보다 크면 가득 찬 칸으로 맞춥니다(12 → 10).',
        meter: {value: 12, color: 'var(--ds-error-500)'},
    },
    {
        title: '점수를 잘못 넘겼을 때',
        description: '점수(63.7)를 넘기면 가득 찬 칸으로 보입니다. 단계(정수)를 넘깁니다.',
        meter: {value: 63.7, color: 'var(--ds-orange-500)'},
    },
    {
        title: '단계 수가 다를 때',
        description: '전체 단계 수만큼 칸을 그립니다(5단계 중 3단계).',
        meter: {value: 3, total: 5, color: 'var(--ds-blue-500)'},
    },
    {
        title: '단계 수가 너무 많을 때',
        description: '칸은 20 개까지만 그립니다(total 100 → 20).',
        meter: {value: 70, total: 100, color: 'var(--ds-blue-500)'},
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'segment-meter',
        cells: [
            <code key="component">SegmentMeter</code>,
            '도달 단계(정수)',
            '단계 수만큼 작은 칸을 한 줄로 둡니다. span 이라 제목 줄 옆처럼 글자 자리에도 들어갑니다.',
        ],
    },
    {
        key: 'score-ring',
        cells: [
            <Link key="component" href="/component-guide/score-ring" className={LINK_CLASS}>
                ScoreRing
            </Link>,
            '0~100 점수 + 등급',
            '점수를 한 바퀴 원으로 보입니다.',
        ],
    },
    {
        key: 'score-gauge',
        cells: [
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            '0~100 점수 + 상태',
            '점수를 위가 열린 원호로 보이고 가운데에 점수 · 상태를 둡니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        칸은 <code>aria-hidden</code> 이고 막대 전체가 <code>role=&quot;img&quot;</code> 로 단계를 읽어 줍니다[5.1.1].
        <br />
        이름은 맥락(예: 인프라)을 담아 <code>ariaLabel</code> 로 넘깁니다.
    </>,
    <>단계가 이름으로 전달되므로 색에만 기대지 않습니다[5.3.1].</>,
    <>
        <code>SegmentMeterSkeleton</code> 은 <code>aria-hidden</code> 이라 불러오는 중 안내는 감싸는 쪽에서 둡니다.
    </>,
    <>
        채운 칸이 왼쪽부터 차례로 커지며 나타납니다(<code>animate-chart-pop</code> · 칸마다 40ms 간격).
        <br />
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
]

const PROPS_ITEMS = [
    ['SegmentMeter', 'value', '도달 단계입니다. 소수는 반올림하고 0 ~ total 로 맞춥니다.', '필수', 'number'],
    [
        'SegmentMeter',
        'color',
        '채운 칸 색(var(--ds-<색>-<단계>))입니다. 빈 칸은 bg-surface · border-subtle-3 입니다.',
        '필수',
        'string',
    ],
    ['SegmentMeter', 'total', '전체 단계 수입니다. 정수로 반올림해 1~20 으로 맞춥니다.', '10', 'number'],
    [
        'SegmentMeter',
        'ariaLabel',
        'role="img" 의 이름입니다. 없으면 \'10단계 중 7단계\' 처럼 만듭니다.',
        'undefined',
        'string',
    ],
    [
        'SegmentMeter',
        'className · span props',
        '바깥 span 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'span'>, 'children'>",
    ],
    ['SegmentMeterSkeleton', 'total', '칸 수입니다. SegmentMeter 의 total 과 같게 둡니다(1~20).', '10', 'number'],
    [
        'SegmentMeterSkeleton',
        'className · span props',
        '바깥 span 에 전달됩니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'span'>, 'children'>",
    ],
] as const

const SegmentMeterGuidePage = () => (
    <GuidePageShell
        title="SegmentMeter"
        description="전체 단계 수만큼 작은 칸을 한 줄로 늘어놓고, 도달한 단계까지 색으로 채우는 막대입니다."
        related={['/component-guide/score-ring', '/component-guide/score-gauge', '/component-guide/chart-reveal']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>value</code> 는 점수가 아니라 도달 단계(정수)입니다.
                    <br />칸 12×16 · 간격 4 · 모서리 2 이고, 채운 칸 색은 <code>color</code> 로 넘깁니다.
                </>
            }
        >
            <SegmentMeter value={7} total={10} color="var(--ds-mint-700)" ariaLabel="인프라 10단계 중 7단계" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    상태 색은 <code>color</code> 하나로 바꿉니다.
                    <br />색 값은 단계 변수(<code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code>)로 넘깁니다.
                </>
            }
        >
            <ul className="flex list-none flex-wrap gap-6">
                {TONES.map((tone) => (
                    <li
                        key={tone.label}
                        className="border-subtle-3 bg-card flex flex-col items-center gap-2 rounded-sm border p-6"
                    >
                        <span className="typo-body-xl-bold text-foreground">{tone.label}</span>
                        <SegmentMeter
                            value={tone.value}
                            color={tone.color}
                            ariaLabel={`${tone.label} 10단계 중 ${tone.value}단계`}
                        />
                    </li>
                ))}
            </ul>
            <CodeBlock code={COLOR_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="특이한 값"
                    description="칸 수가 어긋나거나 카드를 넘을 수 있는 값도 컴포넌트가 맞춰 그립니다."
                >
                    <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex min-w-0 flex-col gap-2">
                                <p className="typo-body-xl-bold text-foreground">{item.title}</p>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <SegmentMeter {...item.meter} />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>SegmentMeterSkeleton</code> 은 칸 크기 · 간격 · 칸 수가 같습니다.
                            <br />
                            채움 여부를 모르므로 모든 칸을 같은 회색으로 칠합니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex min-w-0 flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러오는 중</p>
                            <div role="status">
                                <span className="sr-only">역량 단계를 불러오는 중입니다.</span>
                                <SegmentMeterSkeleton />
                            </div>
                        </div>
                        <div className="flex min-w-0 flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러온 뒤</p>
                            <SegmentMeter value={7} color="var(--ds-mint-700)" ariaLabel="인프라 10단계 중 7단계" />
                        </div>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    단계 환산은 백엔드 값을 따릅니다. 점수를 단계로 바꾸지 말고 받은 단계를 넘깁니다.
                    <br />
                    상태 → 색 표는 사용처에 둡니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="값이 점수인지 단계인지로 고릅니다.">
            <Table
                caption="점수 · 단계 표시 컴포넌트 선택 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SegmentMeter · SegmentMeterSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SegmentMeterGuidePage
