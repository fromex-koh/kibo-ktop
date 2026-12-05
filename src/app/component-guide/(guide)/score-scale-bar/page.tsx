// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ScoreScaleBarSkeleton} from '@/components/composite/score-scale-bar-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {SCORE_SCALE_BAR_TONE_CLASS, ScoreScaleBar} from '@/components/custom/score-scale-bar'
import {Table} from '@/components/custom/table'
import {getTechIndexGrade} from '@/content/service/k-bigx-innovation-report'

export const metadata: Metadata = {title: 'ScoreScaleBar'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const DEMO_FRAME = 'bg-background border-border flex flex-col gap-8 rounded-xl border p-6'

const USAGE_CODE = `import {SCORE_SCALE_BAR_TONE_CLASS, ScoreScaleBar} from '@/components/custom/score-scale-bar'

<ScoreScaleBar
  score={73.8}
  ariaLabel="혁신성장역량지수"
  valueText="73.8점, 양호"
  fillClassName={SCORE_SCALE_BAR_TONE_CLASS.good}
/>`

const SCALE_CODE = `{/* 최댓값 · 눈금 바꾸기 — 5점 만점 */}
<ScoreScaleBar score={3.6} max={5} ticks={[0, 1, 2, 3, 4, 5]} ariaLabel="만족도" />

{/* 눈금을 띠 위에 */}
<ScoreScaleBar score={64} tickPosition="top" ariaLabel="달성률" />

{/* 눈금 숫자 없이 */}
<ScoreScaleBar score={42} ticks={[]} ariaLabel="달성률" />`

const LOADING_CODE = `import {ScoreScaleBarSkeleton} from '@/components/composite/score-scale-bar-skeleton'

// 띠 높이 · 눈금 글자를 실제 막대와 같게 넘기면 자리가 흔들리지 않습니다.
{isLoading ? (
  <ScoreScaleBarSkeleton label="혁신성장역량지수를 불러오는 중입니다." />
) : (
  <ScoreScaleBar score={score} ariaLabel="혁신성장역량지수" fillClassName={SCORE_SCALE_BAR_TONE_CLASS[tone]} />
)}`

const DATA_CODE = `import {getTechIndexGrade} from '@/content/service/k-bigx-innovation-report'

// API 는 점수만 줍니다. 등급 이름 · tone 은 점수 구간(TECH_INDEX_GRADES)에서 찾습니다.
const grade = getTechIndexGrade(score) // 73.8 → {label: '양호', tone: 'good', …}

<ScoreScaleBar
  score={score}
  ariaLabel="혁신성장역량지수"
  valueText={\`\${score}점, \${grade.label}\`}
  fillClassName={SCORE_SCALE_BAR_TONE_CLASS[grade.tone]}
/>`

const PRINT_CODE = `// K-BIGx PDF 템플릿 — 색 · 크기를 kbx 클래스로 넘깁니다(.kbigx-print 안). kbigx-print-briefing.tsx
<ScoreScaleBar
  score={techIndex.score}
  ariaLabel="혁신성장역량지수"
  valueText={\`\${scoreText}점, \${grade.label}\`}
  tickPosition="top"                                    // 눈금 숫자를 막대 위에
  className="gap-2.5"
  trackClassName="bg-kbx-divider h-10"                  // 막대 높이 40
  // 등급 색을 흰색과 45% 로 미리 섞은 불투명 색 — 'bg-kbx-grade-<등급>-fill'
  // (투명도로 겹치면 Safari PDF 색이 Chrome 과 달라진다)
  fillClassName={GAUGE_FILL_CLASS[grade.tone]}
  markerClassName="bg-kbx-foreground w-kbx-3 -top-1.5 -bottom-1.5"
  tickClassName="kbx-text-22 font-kbx-semibold text-kbx-foreground-subtle"
/>
<KbxGradeTag tone={grade.tone}>{grade.label}</KbxGradeTag>  // 등급 색 바탕 + 흰 글자`

// 등급별 — Tech-Index 점수 구간(TECH_INDEX_GRADES). 구간 끝값(max) 이하이면 그 구간이다(20.5 는 미흡).
const GRADE_SAMPLES = [10, 30, 55, 73.8, 100] as const

const GRADE_COLUMNS = [
    {key: 'score', header: '점수', align: 'start', rowHeader: true},
    {key: 'grade', header: '등급', align: 'start'},
    {key: 'fill', header: '웹 채움 (SCORE_SCALE_BAR_TONE_CLASS)', align: 'start', wrap: true},
    {key: 'tag', header: 'PDF 템플릿 뱃지 바탕 (흰 글자 대비)', align: 'start', wrap: true},
] as const

const GRADE_ROWS = [
    {
        key: 'weak',
        cells: [
            '0 ~ 20',
            '취약',
            <span key="fill">
                <code>bg-label-foreground</code> (gray.700, 다크는 밝은 회색)
            </span>,
            'gray.700 (12.2:1)',
        ],
    },
    {
        key: 'poor',
        cells: ['20 초과 ~ 40', '미흡', <code key="fill">bg-gauge-poor-from</code>, 'error.500 (4.6:1)'],
    },
    {
        key: 'normal',
        cells: ['40 초과 ~ 60', '보통', <code key="fill">bg-gauge-normal-from</code>, 'orange.700 (4.5:1)'],
    },
    {
        key: 'good',
        cells: ['60 초과 ~ 80', '양호', <code key="fill">bg-gauge-good-from</code>, 'mint.700 (3.4:1)'],
    },
    {
        key: 'excellent',
        cells: ['80 초과 ~ 100', '우수', <code key="fill">bg-gauge-excellent-from</code>, 'blue.500 (4.5:1)'],
    },
] as const

// 끝값 · 범위 밖 · 숫자가 아닌 값 · 구간 경계.
const EDGE_CASES = [
    {key: 'zero', title: '0점', note: '채움 없이 표시선만 띠 왼쪽 끝 안에 섭니다.', score: 0},
    {
        key: 'full',
        title: '100점',
        note: '띠를 끝까지 채우고, 표시선은 자기 폭만큼 당겨 띠 오른쪽 끝 안에 섭니다.',
        score: 100,
    },
    {key: 'boundary', title: '구간 경계 20.5', note: '20 은 취약, 20.5 는 미흡입니다(구간 끝값 이하).', score: 20.5},
    {key: 'over', title: '범위 밖 120', note: '최댓값으로 맞춰 그립니다. 음수는 0 입니다.', score: 120},
    {
        key: 'nan',
        title: '숫자가 아닌 값',
        note: 'NaN 은 0 으로 그립니다. 점수 글자는 사용처가 따로 처리합니다.',
        score: Number.NaN,
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'score-scale-bar',
        cells: [
            <code key="component">ScoreScaleBar</code>,
            '점수 + 눈금',
            '눈금 위에 점수만큼 채우고 표시선을 세웁니다. 서버에서 그려 인쇄물에도 씁니다.',
        ],
    },
    {
        key: 'progress-bar',
        cells: [
            <Link key="component" href="/component-guide/progress-bar" className={LINK_CLASS}>
                ProgressBar
            </Link>,
            '진행률(%)',
            '백분율 글자가 위에 붙는 일반 진행률입니다.',
        ],
    },
    {
        key: 'score-gauge',
        cells: [
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            '0~100 점수 + 상태',
            '같은 점수를 위가 열린 원호로 크게 보입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        띠는 <code>role=&quot;meter&quot;</code> 입니다.
        <br />
        <code>ariaLabel</code> 이 이름, <code>aria-valuenow</code> · <code>valueText</code>(<code>aria-valuetext</code>
        )가 값입니다[8.2.1].
    </>,
    <>표시선 · 눈금 숫자는 꾸밈이라 읽지 않습니다(aria-hidden).</>,
    <>점수와 등급은 막대 옆에 글자로도 적어 색만으로 정보를 전하지 않습니다[5.3.1].</>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구로 불러오는 중임을 알립니다.
    </>,
    <>움직임과 마우스 반응이 없습니다.</>,
]

const PROPS_ITEMS = [
    ['ScoreScaleBar', 'score', '점수입니다. 0 ~ max 로 맞춰 그리고, 숫자가 아니면 0 입니다.', '필수', 'number'],
    ['ScoreScaleBar', 'ariaLabel', '띠(role="meter")의 이름입니다.', '필수', 'string'],
    ['ScoreScaleBar', 'max', '최댓값입니다. 0 이하이면 100 으로 봅니다.', '100', 'number'],
    [
        'ScoreScaleBar',
        'ticks',
        '눈금 숫자입니다. 값 자리에 가운데를 맞추고 양 끝은 띠 끝에 맞춥니다. 빈 배열이면 그리지 않습니다.',
        '[0, 25, 50, 75, 100]',
        'readonly number[]',
    ],
    ['ScoreScaleBar', 'tickPosition', '눈금 숫자 자리입니다. 띠 아래 · 위.', "'bottom'", "'top' | 'bottom'"],
    [
        'ScoreScaleBar',
        'valueText',
        "aria-valuetext 로 읽을 값 문구입니다(예: '73.8점, 양호'). 없으면 숫자를 읽습니다.",
        'undefined',
        'string',
    ],
    [
        'ScoreScaleBar',
        'fillClassName',
        '채움 색입니다. 웹은 SCORE_SCALE_BAR_TONE_CLASS[tone] 을 씁니다. 안 주면 bg-primary.',
        'undefined',
        'string',
    ],
    ['ScoreScaleBar', 'trackClassName', '배경 띠의 높이 · 색입니다. 안 주면 bg-muted h-4.', 'undefined', 'string'],
    [
        'ScoreScaleBar',
        'markerClassName',
        '세로 표시선의 폭 · 위아래로 나온 길이 · 색입니다. 안 주면 bg-foreground w-0.5 -top-2 -bottom-2.',
        'undefined',
        'string',
    ],
    [
        'ScoreScaleBar',
        'tickClassName',
        '눈금 숫자의 글자 · 색입니다. 주면 기본 typo-body-m-medium text-foreground-subtle 을 대신합니다.',
        'undefined',
        'string',
    ],
    [
        'ScoreScaleBar',
        'className · div props',
        '바깥 div 에 전달됩니다(띠 ↔ 눈금 간격 등). children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
    ['ScoreScaleBarSkeleton', 'label', '불러오는 중 문구(숨김)입니다.', "'점수를 불러오는 중입니다.'", 'string'],
    ['ScoreScaleBarSkeleton', 'tickCount', '눈금 숫자 수입니다. 0 이면 눈금 줄을 그리지 않습니다.', '5', 'number'],
    [
        'ScoreScaleBarSkeleton',
        'trackClassName · tickClassName',
        '띠 높이 · 눈금 글자입니다. 실제 막대에 넘긴 것과 같게 넘깁니다. 안 주면 h-4 · typo-body-m-medium.',
        'undefined',
        'string',
    ],
] as const

const scoreFormat = new Intl.NumberFormat('ko-KR', {minimumFractionDigits: 1, maximumFractionDigits: 1})

// 등급 색을 붙인 예시 하나 — 점수 · 등급을 글자로도 적는다.
const GradeSample = ({score}: {score: number}) => {
    const grade = getTechIndexGrade(score)
    const scoreText = Number.isFinite(score) ? `${scoreFormat.format(score)}점` : '점수 없음'

    return (
        <div className="flex flex-col gap-3">
            <p className="typo-body-l-bold text-foreground">
                {scoreText} · {grade.label}
            </p>
            <ScoreScaleBar
                score={score}
                ariaLabel="혁신성장역량지수"
                valueText={`${scoreText}, ${grade.label}`}
                fillClassName={SCORE_SCALE_BAR_TONE_CLASS[grade.tone]}
            />
        </div>
    )
}

const ScoreScaleBarGuidePage = () => (
    <GuidePageShell
        title="ScoreScaleBar"
        description="0 ~ 최댓값 눈금 위에 점수만큼 채우고, 점수 자리에 세로 표시선을 세우는 막대입니다."
        related={['/component-guide/score-gauge', '/component-guide/progress-bar']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    채움 색은 사용처가 등급에 맞춰 <code>fillClassName</code> 으로 넘깁니다.
                    <br />웹 화면은 <code>SCORE_SCALE_BAR_TONE_CLASS</code> 로 ScoreGauge 와 같은 등급 색을 씁니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                <GradeSample score={73.8} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="등급별 색"
                    description={
                        <>
                            Tech-Index 점수 구간(<code>TECH_INDEX_GRADES</code>)마다 채움 색이 바뀝니다. 구간 끝값
                            이하이면 그 구간입니다.
                            <br />
                            PDF 템플릿 뱃지는 흰 글자를 올려, 보통(주황)만 한 단계 진한 색을 씁니다(22px 굵은 글씨 기준
                            3:1 이상).
                        </>
                    }
                >
                    <Table
                        caption="Tech-Index 점수 구간별 막대 · 뱃지 색"
                        columns={GRADE_COLUMNS}
                        rows={GRADE_ROWS}
                        size="md"
                    />
                    <div className={DEMO_FRAME}>
                        {GRADE_SAMPLES.map((score) => (
                            <GradeSample key={score} score={score} />
                        ))}
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="최댓값 · 눈금"
                    description={
                        <>
                            <code>max</code> · <code>ticks</code> 로 만점과 눈금을 바꿉니다.
                            <br />
                            <code>tickPosition=&quot;top&quot;</code> 이면 눈금이 띠 위로 갑니다.
                        </>
                    }
                >
                    <div className={DEMO_FRAME}>
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-l-bold text-foreground">5점 만점</p>
                            <ScoreScaleBar score={3.6} max={5} ticks={[0, 1, 2, 3, 4, 5]} ariaLabel="만족도" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-l-bold text-foreground">눈금 위</p>
                            <ScoreScaleBar score={64} tickPosition="top" ariaLabel="달성률" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-l-bold text-foreground">눈금 없음</p>
                            <ScoreScaleBar score={42} ticks={[]} ariaLabel="달성률" />
                        </div>
                    </div>
                    <CodeBlock code={SCALE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="특이한 값"
                    description="끝값 · 구간 경계 · 범위 밖 값에서도 채움과 표시선이 띠 밖으로 나가지 않습니다."
                >
                    <div className={DEMO_FRAME}>
                        {EDGE_CASES.map((item) => (
                            <div key={item.key} className="flex flex-col gap-2">
                                <p className="typo-body-l-regular text-label-foreground">
                                    <strong className="typo-body-l-bold text-foreground">{item.title}</strong> ·{' '}
                                    {item.note}
                                </p>
                                <GradeSample score={item.score} />
                            </div>
                        ))}
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>ScoreScaleBarSkeleton</code> 이 띠 자리와 눈금 숫자 자리를 같은 배치로 그립니다.
                            <br />
                            PDF 템플릿은 데이터를 받은 뒤 서버에서 그려 스켈레톤이 없습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="flex flex-col gap-3">
                            <p className="typo-body-l-bold text-foreground">불러오는 중</p>
                            <ScoreScaleBarSkeleton label="혁신성장역량지수를 불러오는 중입니다." />
                        </div>
                        <div className="flex flex-col gap-3">
                            <p className="typo-body-l-bold text-foreground">불러온 뒤</p>
                            <ScoreScaleBar
                                score={73.8}
                                ariaLabel="혁신성장역량지수"
                                valueText="73.8점, 양호"
                                fillClassName={SCORE_SCALE_BAR_TONE_CLASS.good}
                            />
                        </div>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    K-BIGx PDF 템플릿 진단브리핑의 혁신성장역량지수 막대입니다.
                    <br />
                    kbx 클래스로 템플릿 치수(눈금 위 · 띠 높이 40 · 표시선 폭 3 · 위아래 6 · 눈금 22px)를 넘깁니다.
                </>
            }
        >
            <GuideBulletList
                items={[
                    <>
                        점수는 늘 소수 첫째 자리까지 적습니다(73.8 · 60.0 · 100.0).
                        <br />
                        점수 칸은 최소 420 이고, 길면 넓어지며 그만큼 막대가 짧아집니다.
                    </>,
                    <>
                        등급 뱃지(<code>KbxGradeTag</code>)와 막대 채움이 같은 등급 색을 따릅니다.
                        <br />
                        요약 문장 끝말(취약함 · 미흡함 · 보통 · 양호함 · 우수함)도 같은 구간에서 옵니다.
                    </>,
                    <>
                        확인 화면:{' '}
                        <Link
                            href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=briefing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK_CLASS}
                        >
                            K-BIGx 보고서 PDF 템플릿 진단브리핑
                            <span className="sr-only"> (새 창)</span>
                        </Link>
                    </>,
                ]}
            />
            <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    API 는 점수만 줍니다.
                    <br />
                    등급 이름 · <code>tone</code> 은 <code>getTechIndexGrade(score)</code> 로 찾습니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="눈금이 필요한 점수인지, 진행률인지로 고릅니다.">
            <Table caption="점수 · 진행률 막대 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ScoreScaleBar · ScoreScaleBarSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ScoreScaleBarGuidePage
