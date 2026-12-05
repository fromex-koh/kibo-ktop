// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {GaugeToneTable} from '@/components/custom/gauge-tone-table'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {ScoreGauge} from '@/components/custom/score-gauge'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ScoreGauge'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {ScoreGauge} from '@/components/custom/score-gauge'

<ScoreGauge
  score={73.8}
  statusLabel="양호"
  tone="good"
  ariaLabel="혁신성장역량지수 73.8점, 양호"
/>`

const COLOR_CODE = `// 상태(tone)가 점수 구간 색을 정합니다.
<ScoreGauge score={55.1} statusLabel="보통" tone="normal" ariaLabel="55.1점, 보통" />

// 상태 색에 없는 색이 필요할 때만 color · gradientTo 로 덮습니다. tone 보다 우선합니다.
// 색 값은 단계 변수(var(--ds-<색>-<단계>))로 넘깁니다 — 다크에서도 보입니다.
<ScoreGauge
  score={55.1}
  statusLabel="보통"
  color="var(--ds-purple-500)"
  gradientTo="var(--ds-purple-200)"
  ariaLabel="55.1점, 보통"
/>`

const LOADING_CODE = `import {ChartSkeleton} from '@/components/composite/chart-skeleton'

{isLoading ? (
  <ChartSkeleton type="score-gauge" label="혁신성장역량지수를 불러오는 중입니다." />
) : (
  <ScoreGauge score={score} statusLabel={grade.label} tone={grade.tone} ariaLabel={…} />
)}`

const DATA_CODE = `import {getTechIndexGrade} from '@/content/service/k-bigx-innovation-report'

// 점수(0~100)만 받고, 상태 이름 · tone 은 점수 구간(TECH_INDEX_GRADES)에서 찾습니다.
// 게이지와 요약 문장이 같은 구간을 쓰므로 어긋나지 않습니다.
const grade = getTechIndexGrade(techIndex.score) // {label: '양호', tone: 'good', …}

// 보고서(Tech-Index 탭)는 평가일자를 caption 대신 원호 아래 dl 로 둡니다.
<div className="flex flex-col items-center gap-2">
  <ScoreGauge
    score={techIndex.score}
    statusLabel={grade.label}
    tone={grade.tone}
    ariaLabel={\`Tech-Index \${techIndex.score}점, \${grade.label}\`}
    className="w-80"
  />
  <dl className="flex items-center gap-x-2">
    <dt>평가일자</dt>
    <dd>{techIndex.evaluationDate}</dd>
  </dl>
</div>`

const TONES = [
    {title: '우수 · excellent', score: 92.5, statusLabel: '우수', tone: 'excellent'},
    {title: '양호 · good', score: 73.8, statusLabel: '양호', tone: 'good'},
    {title: '보통 · normal', score: 55.1, statusLabel: '보통', tone: 'normal'},
    {title: '미흡 · poor', score: 38.4, statusLabel: '미흡', tone: 'poor'},
    {title: '취약 · weak', score: 21.6, statusLabel: '취약', tone: 'weak'},
] as const

// 색 단계표 — 상태 ↔ 점수 구간 ↔ gauge-<상태> 토큰. 구간은 TECH_INDEX_GRADES(k-bigx-innovation-report.ts)와 같다.
const SCORE_TONE_CASES = [
    {label: '우수', detail: '81 ~ 100점', name: 'excellent'},
    {label: '양호', detail: '61 ~ 80점', name: 'good'},
    {label: '보통', detail: '41 ~ 60점', name: 'normal'},
    {label: '미흡', detail: '21 ~ 40점', name: 'poor'},
    {label: '취약', detail: '0 ~ 20점', name: 'weak'},
] as const

// 자릿수 · 범위 · 문구 길이가 달라 배치가 흔들릴 수 있는 경우. 모두 컴포넌트가 처리하므로 받은 값을 그대로 넣는다.
const SPECIAL_CASES = [
    {
        title: '100점 (세 자리)',
        description: '가장 넓은 숫자도 원호 안쪽 폭(224) 안에 들어갑니다.',
        score: 100,
        statusLabel: '우수',
        tone: 'excellent',
    },
    {
        title: '0점',
        description: '채움 없이 트랙만 보이고, 0점과 상태 이름은 그대로 나옵니다.',
        score: 0,
        statusLabel: '취약',
        tone: 'weak',
    },
    {
        title: '범위 밖 (120)',
        description: '0~100 으로 맞춰 채움과 글자가 같은 값(100)을 보입니다. 음수는 0 입니다.',
        score: 120,
        statusLabel: '우수',
        tone: 'excellent',
    },
    {
        title: '점수 없음 (NaN)',
        description: "트랙만 두고 '-' 하나만 보입니다. 단위 · 상태 이름은 숨겨 실제 0점과 구분됩니다.",
        score: Number.NaN,
        statusLabel: '취약',
        tone: 'weak',
    },
    {
        title: '소수가 긴 값 (73.856)',
        description: '소수 첫째 자리까지 반올림해 보입니다(73.9).',
        score: 73.856,
        statusLabel: '양호',
        tone: 'good',
    },
    {
        title: '긴 상태 · 보조 문구',
        description: 'caption 을 주면 상태 아래에 붙습니다. 원호 안쪽 폭에서 어절 단위로 접히니 짧게 씁니다.',
        score: 48.2,
        statusLabel: '보통 (업종 평균 이하)',
        tone: 'normal',
        caption: '기준일자 · 2025-12-04',
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'score-gauge',
        cells: [
            <code key="component">ScoreGauge</code>,
            '0~100 점수 + 상태',
            '위가 열린 큰 원호(lg)입니다. 가운데에 점수 · 단위 · 상태 · 보조 문구를 둡니다.',
        ],
    },
    {
        key: 'score-ring',
        cells: [
            <Link key="component" href="/component-guide/score-ring" className={LINK_CLASS}>
                ScoreRing
            </Link>,
            '0~100 점수 + 등급',
            '한 바퀴 원(지름 160)입니다. 로딩을 isLoading 으로 받습니다.',
        ],
    },
    {
        key: 'semicircle-rating',
        cells: [
            <Link key="component" href="/component-guide/semicircle-rating-gauge" className={LINK_CLASS}>
                SemicircleRatingGauge
            </Link>,
            '등급 + 채움 비율',
            '같은 원호의 작은 크기(md)입니다. 아래에 날짜 목록이 붙습니다.',
        ],
    },
    {
        key: 'score-scale-bar',
        cells: [
            <Link key="component" href="/component-guide/score-scale-bar" className={LINK_CLASS}>
                ScoreScaleBar
            </Link>,
            '점수 + 눈금',
            '점수를 눈금 막대로 보입니다.',
        ],
    },
    {
        key: 'segment-meter',
        cells: [
            <Link key="component" href="/component-guide/segment-meter" className={LINK_CLASS}>
                SegmentMeter
            </Link>,
            '도달 단계(정수)',
            '점수가 아니라 단계를 칸으로 보입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        원호는 <code>role=&quot;img&quot;</code> 이고 <code>ariaLabel</code> 이 이름입니다.
        <br />
        점수와 상태를 한 문장으로 넘깁니다[5.1.1].
    </>,
    <>
        상태가 글자(<code>statusLabel</code>)로도 있어 색만으로 뜻을 전하지 않습니다[5.3.1].
    </>,
    <>
        원호가 차오르는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다.
        <br />
        값은 바깥 <code>role=&quot;img&quot;</code> 의 이름이 읽어 줍니다[8.1.1].
    </>,
]

const PROPS_ITEMS = [
    [
        'ScoreGauge',
        'score',
        "0~100 점수입니다. 범위 밖은 0 · 100 으로 맞추고 소수 첫째 자리까지 보입니다. NaN 이면 '-' 만 보입니다.",
        '필수',
        'number',
    ],
    ['ScoreGauge', 'statusLabel', '점수 아래 상태 이름입니다(예: 양호).', '필수', 'string'],
    ['ScoreGauge', 'ariaLabel', '원호(role="img")의 이름입니다. 점수와 상태를 한 문장으로 넘깁니다.', '필수', 'string'],
    ['ScoreGauge', 'unit', '점수 뒤 단위입니다.', "'점'", 'string'],
    ['ScoreGauge', 'caption', '상태 아래 보조 문구입니다.', 'undefined', 'string'],
    [
        'ScoreGauge',
        'tone',
        '상태입니다. gauge-<상태>-from → -to 그라데이션을 정합니다.',
        "'good'",
        "'excellent' | 'good' | 'normal' | 'poor' | 'weak'",
    ],
    [
        'ScoreGauge',
        'color',
        '그라데이션 시작 색(var(--ds-*))입니다. tone 의 시작 색보다 우선합니다.',
        'undefined',
        'string',
    ],
    [
        'ScoreGauge',
        'gradientTo',
        '그라데이션 끝 색(var(--ds-*))입니다. tone 의 끝 색보다 우선합니다.',
        'undefined',
        'string',
    ],
    [
        'ScoreGauge',
        'className · div props',
        '바깥 div 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
] as const

const ScoreGaugeGuidePage = () => (
    <GuidePageShell
        title="ScoreGauge"
        description="0~100 점수를 위가 열린 굵은 원호로 채우고, 가운데에 점수 · 상태 · 보조 문구를 두는 게이지입니다."
        related={[
            '/component-guide/arc-gauge',
            '/component-guide/score-ring',
            '/component-guide/semicircle-rating-gauge',
            '/component-guide/score-scale-bar',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>score</code> 만큼 원호를 채우고 가운데에 점수 · 상태 · 보조 문구를 아래에서부터 쌓습니다.
                    <br />
                    원호는 ArcGauge(lg · 지름 320)가 그리고, 폭이 320 보다 좁으면 원호와 글자가 같은 비율로 줄어듭니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card max-w-147 rounded-sm border p-6">
                <ScoreGauge score={73.8} statusLabel="양호" tone="good" ariaLabel="혁신성장역량지수 73.8점, 양호" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>tone</code> 다섯 가지가 각각 다른 그라데이션으로 찹니다(채워진 끝의 시작 색 → 원호 시작의 끝
                    색).
                    <br />
                    트랙은 <code>gauge-track</code> 하나입니다.
                </>
            }
        >
            <GaugeToneTable caption="상태별 색" labelHeader="상태" detailHeader="점수 구간" cases={SCORE_TONE_CASES} />
            <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                {TONES.map((tone) => (
                    <li key={tone.title} className="flex flex-col gap-2">
                        <p className="typo-body-xl-bold text-foreground">{tone.title}</p>
                        <ScoreGauge
                            score={tone.score}
                            statusLabel={tone.statusLabel}
                            tone={tone.tone}
                            ariaLabel={`${tone.score}점, ${tone.statusLabel}`}
                        />
                    </li>
                ))}
            </ul>
            <CodeBlock code={COLOR_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description="자릿수 · 범위 · 문구 길이가 달라도 컴포넌트가 처리합니다. 받은 값을 그대로 넣습니다."
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="특이한 값">
                    <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex flex-col gap-2">
                                <p className="typo-body-xl-bold text-foreground">{item.title}</p>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <ScoreGauge
                                    score={item.score}
                                    statusLabel={item.statusLabel}
                                    tone={item.tone}
                                    caption={'caption' in item ? item.caption : undefined}
                                    ariaLabel={
                                        Number.isFinite(item.score)
                                            ? `${item.score}점, ${item.statusLabel}`
                                            : '평가 점수가 없습니다.'
                                    }
                                />
                            </li>
                        ))}
                        <li className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">좁은 폭 (240)</p>
                            <p className="typo-body-m-regular text-label-foreground">
                                원호와 가운데 글자가 같은 비율로 함께 줄어듭니다.
                            </p>
                            <ScoreGauge
                                score={100}
                                statusLabel="우수"
                                tone="excellent"
                                ariaLabel="100점, 우수"
                                className="max-w-60"
                            />
                        </li>
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            로딩 prop 이 없어 같은 자리에 <code>ChartSkeleton type=&quot;score-gauge&quot;</code> 를
                            둡니다.
                            <br />
                            원호와 가운데 줄의 짜임이 같아 불러온 뒤 자리가 흔들리지 않습니다.
                            <br />
                            새로고침 직후(하이드레이션 전)에는 컴포넌트가 같은 스켈레톤을 스스로 보입니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러오는 중</p>
                            <ChartSkeleton type="score-gauge" label="혁신성장역량지수를 불러오는 중입니다." />
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러온 뒤</p>
                            <ScoreGauge
                                score={73.8}
                                statusLabel="양호"
                                tone="good"
                                ariaLabel="혁신성장역량지수 73.8점, 양호"
                            />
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
                    API 는 점수만 줍니다.
                    <br />
                    상태 이름 · <code>tone</code> 은 <code>getTechIndexGrade(score)</code> 로 같은 구간표에서 찾습니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="점수인지 등급 · 단계인지, 어떤 모양으로 보일지로 고릅니다.">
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
            <PropsTable items={PROPS_ITEMS} caption="ScoreGauge Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ScoreGaugeGuidePage
