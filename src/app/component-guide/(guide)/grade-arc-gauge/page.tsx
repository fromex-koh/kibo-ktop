// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GradeArcGauge} from '@/components/custom/grade-arc-gauge'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'GradeArcGauge'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {GradeArcGauge} from '@/components/custom/grade-arc-gauge'

<GradeArcGauge grade="TI3" label="최종등급" stepIndex={2} totalSteps={14} size="lg" />
<GradeArcGauge grade="G3" label="성장등급" stepIndex={2} totalSteps={14} />`

const DATA_CODE = `// investment-model-report.tsx — grades 는 좋은 등급부터, stepIndex 는 받은 등급의 자리(0부터)입니다.
<GradeArcGauge
  grade={row.grades[row.stepIndex] ?? ''}
  label={row.gaugeLabel}
  stepIndex={row.stepIndex}
  totalSteps={row.grades.length}
  size={row.isPrimary ? 'lg' : 'md'}
  isLoading={isLoading}
/>`

const LOADING_CODE = `<GradeArcGauge grade="" label="최종등급" stepIndex={0} totalSteps={14} isLoading />`

const SIZE_CASES = [
    {size: 'lg', title: 'lg', description: '채움 색 var(--ds-primary). 대표 등급(최종등급)에 씁니다.'},
    {
        size: 'md',
        title: 'md (기본)',
        description: '채움 색 var(--ds-purple-500). 곁들이는 등급(성장 · 밸류업)에 씁니다.',
    },
] as const

const TOTAL_STEPS = 14
const STEP_CASES = Array.from({length: TOTAL_STEPS}, (unused, index) => ({
    grade: `TI${index + 1}`,
    stepIndex: index,
}))

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'grade-arc',
        cells: [
            <code key="component">GradeArcGauge</code>,
            '등급의 자리(stepIndex ÷ totalSteps)',
            '가운데 글자가 등급 이름입니다. 1등급이 가장 많이 채워집니다.',
        ],
    },
    {
        key: 'grade-scale',
        cells: [
            <Link key="component" href="/component-guide/grade-scale-gauge" className={LINK_CLASS}>
                GradeScaleGauge
            </Link>,
            '등급과 전체 등급 척도',
            '원호 아래에 모든 등급 칸을 늘어놓아 단계를 함께 보입니다.',
        ],
    },
    {
        key: 'semicircle-rating',
        cells: [
            <Link key="component" href="/component-guide/semicircle-rating-gauge" className={LINK_CLASS}>
                SemicircleRatingGauge
            </Link>,
            '등급 + 채움 비율 + 날짜 목록',
            '채움 비율(percentage)을 직접 넘기고 기준일 목록이 붙습니다.',
        ],
    },
    {
        key: 'score-gauge',
        cells: [
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            '0~100 점수',
            '등급이 아니라 점수를 채움으로 보입니다.',
        ],
    },
] as const

const DATA_ITEMS = [
    <>
        넘기는 값은 등급 이름(<code>grade</code>)과 그 자리(<code>stepIndex</code> · <code>totalSteps</code>)뿐입니다.
        <br />
        채움 길이는 자리에서 계산하므로 따로 넘기지 않습니다.
    </>,
    <>
        색은 <code>size</code> 가 정합니다(lg <code>var(--ds-primary)</code> · md <code>var(--ds-purple-500)</code>).
        <br />둘 다 다크에서 반사되는 값이라 사용처에서 색을 넘기지 않습니다[PB-20].
    </>,
    <>
        불러오는 동안에는 <code>isLoading</code> 을 켭니다. <code>grade</code> 는 빈 문자열로 넘겨도 됩니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        원호는 <code>aria-hidden</code> 그림입니다. 이름과 등급은 값 한 쌍(<code>dl</code>)으로 읽혀 &apos;최종등급
        TI3&apos; 처럼 전달됩니다[5.1.1].
    </>,
    '등급이 글자로도 있어 색만으로 뜻을 전하지 않습니다[5.3.1].',
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 <code>loadingLabel</code> 로 불러오는 중임을 알립니다.
    </>,
    '원호는 움직임 없이 그려집니다[6.3.1].',
]

const PROPS_ITEMS = [
    ['GradeArcGauge', 'grade', '가운데에 크게 서는 등급입니다(예: TI3).', '-', 'string'],
    ['GradeArcGauge', 'label', '원호 아래 이름입니다(예: 최종등급).', '-', 'string'],
    [
        'GradeArcGauge',
        'stepIndex',
        '등급의 자리(0부터)입니다. 0 이 가장 좋은 등급이며 범위를 벗어나면 끝으로 맞춥니다.',
        '-',
        'number',
    ],
    ['GradeArcGauge', 'totalSteps', '등급 단계 수입니다. 1 보다 작으면 1 로 맞춥니다.', '-', 'number'],
    ['GradeArcGauge', 'size', '크기이자 채움 색을 정합니다.', "'md'", "'md' | 'lg'"],
    ['GradeArcGauge', 'isLoading', '같은 크기의 스켈레톤을 대신 보입니다.', 'false', 'boolean'],
    [
        'GradeArcGauge',
        'loadingLabel',
        '불러오는 중에 화면 낭독기가 읽을 말입니다.',
        "'등급을 불러오는 중입니다.'",
        'string',
    ],
    [
        'GradeArcGauge',
        'className · div props',
        '바깥 div 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        'HTMLAttributes',
    ],
] as const

const GradeArcGaugeGuidePage = () => (
    <GuidePageShell
        title="GradeArcGauge"
        description="위가 열린 반원을 등급의 자리만큼 채우고, 가운데에 등급과 이름을 두는 게이지입니다."
        related={[
            '/component-guide/grade-scale-gauge',
            '/component-guide/semicircle-rating-gauge',
            '/component-guide/score-gauge',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    등급 이름(<code>grade</code>)과 그 자리(<code>stepIndex</code> · <code>totalSteps</code>)만
                    넘깁니다.
                    <br />
                    1등급이 가장 많이 채워지고 마지막 등급은 한 칸만 채워집니다.
                </>
            }
        >
            <div className="flex flex-wrap items-end gap-8">
                <GradeArcGauge grade="G3" label="성장등급" stepIndex={2} totalSteps={14} />
                <GradeArcGauge grade="TI3" label="최종등급" stepIndex={2} totalSteps={14} size="lg" />
                <GradeArcGauge grade="V3" label="밸류업등급" stepIndex={2} totalSteps={14} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>size</code> 가 크기와 채움 색을 함께 정합니다. 사용처에서 색을 넘기지 않습니다.
                </>
            }
        >
            <ul className="flex flex-wrap items-end gap-8">
                {SIZE_CASES.map((item) => (
                    <li key={item.size} className="flex max-w-60 min-w-0 flex-col items-center gap-2">
                        <GradeArcGauge grade="TI3" label="최종등급" stepIndex={2} totalSteps={14} size={item.size} />
                        <code className="typo-body-xl-bold text-foreground">{item.title}</code>
                        <p className="typo-body-m-regular text-label-foreground text-center break-keep">
                            {item.description}
                        </p>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="등급 자리 (stepIndex)"
                    description="14단계를 모두 늘어놓았습니다. 한 단계 내려갈 때마다 채움이 같은 길이만큼 줄어듭니다."
                >
                    <ul className="flex flex-wrap gap-6">
                        {STEP_CASES.map((item) => (
                            <li key={item.grade}>
                                <GradeArcGauge
                                    grade={item.grade}
                                    label="최종등급"
                                    stepIndex={item.stepIndex}
                                    totalSteps={TOTAL_STEPS}
                                />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (isLoading)"
                    description={
                        <>
                            같은 크기의 스켈레톤이 대신 서고 화면 낭독기가 <code>loadingLabel</code> 을 읽습니다.
                            <br />
                            하이드레이션 전에도 같은 스켈레톤을 보입니다.
                        </>
                    }
                >
                    <div className="flex flex-wrap items-end gap-8">
                        <GradeArcGauge grade="" label="성장등급" stepIndex={0} totalSteps={14} isLoading />
                        <GradeArcGauge grade="" label="최종등급" stepIndex={0} totalSteps={14} size="lg" isLoading />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideBulletList items={DATA_ITEMS} />
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="데이터 연결 코드 복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="무엇을 채움으로 보이는지로 고릅니다.">
            <Table caption="등급 · 점수 게이지 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>grade</code> · <code>label</code> · <code>stepIndex</code> · <code>totalSteps</code> 가
                    필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="GradeArcGauge Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default GradeArcGaugeGuidePage
