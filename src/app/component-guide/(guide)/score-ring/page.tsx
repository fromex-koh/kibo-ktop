// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {ScoreRing, type ScoreRingTone} from '@/components/custom/score-ring'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ScoreRing'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {ScoreRing} from '@/components/custom/score-ring'

<ScoreRing
  score={73.7}
  caption="Tech-Index Score"
  statusLabel="양호"
  tone="good"
  ariaLabel="Tech-Index 지수 73.7점 · 양호"
/>`

const LOADING_CODE = `<ScoreRing
  score={report.score}
  caption="Tech-Index Score"
  statusLabel={statusLabel}
  isLoading={isLoading}
  loadingLabel="Tech-Index 지수를 불러오는 중입니다."
  ariaLabel={\`Tech-Index 지수 \${report.score}점 · \${statusLabel}\`}
/>`

const DATA_CODE = `// 점수 하나만 넘기면 채움 길이가 따라갑니다.
// 등급 이름과 tone 은 점수가 드는 구간의 자리(낮은 구간 → 높은 구간)에서 찾습니다(tech-index-report.tsx).
const BAND_TONES: readonly ScoreRingTone[] = ['weak', 'poor', 'normal', 'good', 'excellent']

const band = findTechIndexBand(report.score)
const bandIndex = band ? report.bands.indexOf(band) : -1
const statusLabel = band?.label ?? ''

<ScoreRing
  score={report.score}
  caption="Tech-Index Score"
  statusLabel={statusLabel}
  tone={BAND_TONES[bandIndex] ?? 'weak'}
  ariaLabel={\`Tech-Index 지수 \${report.score}점 · \${statusLabel}\`}
  isLoading={isLoading}
/>`

const TONE_CASES: readonly {tone: ScoreRingTone; score: number; label: string; color: string}[] = [
    {tone: 'excellent', score: 100, label: '우수', color: 'blue.500'},
    {tone: 'good', score: 73.7, label: '양호', color: 'mint.700'},
    {tone: 'normal', score: 58.3, label: '보통', color: 'orange.500'},
    {tone: 'poor', score: 35.7, label: '미흡', color: 'error.500'},
    {tone: 'weak', score: 17.9, label: '취약', color: 'gray.700'},
]

const EDGE_CASES: readonly {title: string; description: string; score: number; label: string; tone: ScoreRingTone}[] = [
    {title: '0점', description: '채움 없이 트랙만 보입니다.', score: 0, label: '취약', tone: 'weak'},
    {title: '100점', description: '한 바퀴를 다 채웁니다(100.0).', score: 100, label: '우수', tone: 'excellent'},
    {
        title: '범위 밖 (120)',
        description: '끝(100)으로 맞춰 그립니다. 음수는 0 입니다.',
        score: 120,
        label: '우수',
        tone: 'excellent',
    },
    {
        title: '숫자가 아닌 값 (NaN)',
        description: "0 으로 그려 '0.0' 이 보입니다. 점수 없음은 사용처가 따로 처리합니다.",
        score: Number.NaN,
        label: '취약',
        tone: 'weak',
    },
]

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'score-ring',
        cells: [
            <code key="component">ScoreRing</code>,
            '0~100 점수 + 등급',
            '한 바퀴 원(지름 160)입니다. 고정 좌표 SVG 라 인쇄 리포트에도 같은 모양으로 나갑니다.',
        ],
    },
    {
        key: 'score-gauge',
        cells: [
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            '0~100 점수 + 상태',
            '위가 열린 큰 원호(320)입니다. 단위 · 보조 문구 · 색 덮어쓰기를 받습니다.',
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
        원은 <code>role=&quot;img&quot;</code> 이고 <code>ariaLabel</code> 이 이름입니다.
        <br />
        점수와 등급을 한 문장으로 넘깁니다[5.1.1].
    </>,
    <>
        등급이 글자(<code>statusLabel</code>)로도 있어 색만으로 뜻을 전하지 않습니다[5.3.1].
    </>,
    <>
        <code>isLoading</code> 이면 스켈레톤이 <code>role=&quot;status&quot;</code> 와 <code>loadingLabel</code> 로
        불러오는 중임을 알립니다.
    </>,
    <>움직임과 마우스 반응이 없습니다.</>,
]

const PROPS_ITEMS = [
    [
        'ScoreRing',
        'score',
        '0~100 점수입니다. 범위 밖은 끝으로 맞추고(NaN 은 0), 늘 소수 첫째 자리까지 보입니다.',
        '필수',
        'number',
    ],
    ['ScoreRing', 'caption', '원 안 맨 위의 이름입니다(예: Tech-Index Score).', '필수', 'string'],
    ['ScoreRing', 'statusLabel', '점수 아래 등급 이름입니다(예: 양호).', '필수', 'string'],
    ['ScoreRing', 'ariaLabel', '원(role="img")의 이름입니다.', '필수', 'string'],
    [
        'ScoreRing',
        'tone',
        '등급입니다. 채움 색을 정합니다.',
        "'good'",
        "'excellent' | 'good' | 'normal' | 'poor' | 'weak'",
    ],
    ['ScoreRing', 'isLoading', '같은 크기의 원 스켈레톤을 대신 보입니다.', 'false', 'boolean'],
    [
        'ScoreRing',
        'loadingLabel',
        '불러오는 중에 스크린리더가 읽을 문구입니다.',
        "'지수 점수를 불러오는 중입니다.'",
        'string',
    ],
    [
        'ScoreRing',
        'className · div props',
        '바깥 div 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
] as const

const ScoreRingGuidePage = () => (
    <GuidePageShell
        title="ScoreRing"
        description="0~100 점수를 한 바퀴 원으로 채우고, 가운데에 이름 · 점수 · 등급을 두는 게이지입니다."
        related={['/component-guide/score-gauge', '/component-guide/segment-meter']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    12시에서 시작해 시계 방향으로 <code>score</code> 만큼 채웁니다(지름 160 · 굵기 20).
                    <br />
                    고정 좌표 SVG 라 브라우저가 크기를 재지 않아 인쇄물에도 같은 모양으로 나갑니다.
                </>
            }
        >
            <ScoreRing
                score={73.7}
                caption="Tech-Index Score"
                statusLabel="양호"
                tone="good"
                ariaLabel="Tech-Index 지수 73.7점 · 양호"
            />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>tone</code> 다섯 가지가 각각 다른 색으로 찹니다.
                    <br />
                    색은 점수가 아니라 tone 이 정하므로 점수와 함께 tone 도 넘깁니다.
                </>
            }
        >
            <ul className="flex flex-wrap gap-6">
                {TONE_CASES.map((item) => (
                    <li key={item.tone} className="flex min-w-0 flex-col items-center gap-2">
                        <ScoreRing
                            score={item.score}
                            caption="Tech-Index Score"
                            statusLabel={item.label}
                            tone={item.tone}
                            ariaLabel={`Tech-Index 지수 ${item.score}점 · ${item.label}`}
                        />
                        <p className="typo-body-m-regular text-label-foreground">
                            <code>{item.tone}</code> · {item.color}
                        </p>
                    </li>
                ))}
            </ul>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock title="특이한 값">
                    <ul className="flex flex-wrap gap-6">
                        {EDGE_CASES.map((item) => (
                            <li key={item.title} className="flex max-w-60 min-w-0 flex-col gap-2">
                                <p className="typo-body-xl-bold text-foreground">{item.title}</p>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <ScoreRing
                                    score={item.score}
                                    caption="Tech-Index Score"
                                    statusLabel={item.label}
                                    tone={item.tone}
                                    ariaLabel={`${item.title} 예시`}
                                />
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>isLoading</code> 이면 같은 크기의 원 스켈레톤(<code>ChartSkeleton</code>)이 대신
                            섭니다.
                        </>
                    }
                >
                    <ScoreRing
                        score={0}
                        caption="Tech-Index Score"
                        statusLabel=""
                        isLoading
                        loadingLabel="Tech-Index 지수를 불러오는 중입니다."
                        ariaLabel="Tech-Index 지수"
                    />
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    API 는 점수와 지수 구간표를 줍니다.
                    <br />
                    등급 이름 · <code>tone</code> 은 점수가 드는 구간의 자리에서 찾습니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="원의 모양과 가운데에 둘 정보로 고릅니다.">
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
            <PropsTable items={PROPS_ITEMS} caption="ScoreRing Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ScoreRingGuidePage
