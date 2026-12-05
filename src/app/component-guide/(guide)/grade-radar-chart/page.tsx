// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GradeRadarChart, type GradeRadarItem} from '@/components/custom/grade-radar-chart'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'GradeRadarChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const TARGET_LABEL = '평가대상특허'
const PEER_LABEL = '동일 특허분야 평균'

const DEMO_DATA: GradeRadarItem[] = [
    {id: 'diversity', label: '기술다양성', targetScore: 58, peerScore: 72},
    {id: 'market', label: '시장확장성', targetScore: 66, peerScore: 78},
    {id: 'value', label: '가치창출가능성', targetScore: 74, peerScore: 70},
]

const withScores = (targetScore: number, peerScore?: number): GradeRadarItem[] =>
    DEMO_DATA.map((item) => ({...item, targetScore, peerScore}))

const EDGE_CASES = [
    {title: '모두 0', description: '두 계열이 가운데 한 점으로 모입니다.', data: withScores(0, 0)},
    {title: '모두 100', description: '꼭짓점이 바깥 고리에 닿습니다.', data: withScores(100, 100)},
    {
        title: '평가대상 100 · 비교 기준 0',
        description: '평가대상만 바깥 고리까지 펼쳐지고 비교 기준 면은 가운데에 모입니다.',
        data: withScores(100, 0),
    },
] as const

const SPECIAL_CASES = [
    {
        title: '평가대상 = 비교 기준',
        description: '두 계열이 겹쳐도 평가대상이 앞에 그려져 보입니다.',
        data: DEMO_DATA.map((item) => ({...item, peerScore: item.targetScore})),
    },
    {
        title: '비교 기준이 없는 경우',
        description: 'peerScore 를 모두 비우면 비교 계열 · 범례 · 숨김 표의 열을 그리지 않습니다.',
        data: DEMO_DATA.map((item) => ({id: item.id, label: item.label, targetScore: item.targetScore})),
    },
    {
        title: '범위 밖',
        description: '0 미만 · 100 초과는 0 · 100 으로 맞춥니다(예: -20 · 130).',
        data: [
            {id: 'diversity', label: '기술다양성', targetScore: 130, peerScore: 72},
            {id: 'market', label: '시장확장성', targetScore: -20, peerScore: 78},
            {id: 'value', label: '가치창출가능성', targetScore: 74, peerScore: 70},
        ],
    },
] as const

const USAGE_CODE = `import {GradeRadarChart} from '@/components/custom/grade-radar-chart'

<GradeRadarChart
  ariaLabel="특허 평가등급 — 평가대상특허와 동일 특허분야 평균 비교"
  targetLabel="평가대상특허"
  peerLabel="동일 특허분야 평균"
  data={[
    {id: 'diversity', label: '기술다양성', targetScore: 58, peerScore: 72},
    {id: 'market', label: '시장확장성', targetScore: 66, peerScore: 78},
    {id: 'value', label: '가치창출가능성', targetScore: 74, peerScore: 70},
  ]}
/>`

const LOADING_CODE = `<GradeRadarChart
  ariaLabel="특허 평가등급"
  data={data}
  isLoading={isLoading}
  loadingLabel="특허 평가등급을 불러오는 중입니다."
/>`

const PRINT_CODE = `// 인쇄용 문서 — 손이 닿지 않으므로 말풍선과 펼치는 움직임을 끈다(patent-report-document.tsx).
<GradeRadarChart showTooltip={false} animate={false} ariaLabel="…" data={data} />`

const DATA_CODE = `// 지표마다 평가대상 · 비교 기준 점수(0~100)를 한 항목으로 바꾼다(patent-grade-report.tsx).
// 비교 기준이 없으면 peerScore 를 비운다.
<GradeRadarChart
  ariaLabel={\`\${PATENT_GRADE_TITLE} — \${PATENT_GRADE_LEGEND.primary}와 \${PATENT_GRADE_LEGEND.comparison} 비교\`}
  targetLabel={PATENT_GRADE_LEGEND.primary}
  peerLabel={PATENT_GRADE_LEGEND.comparison}
  isLoading={isBusy}
  loadingLabel="특허 평가등급을 불러오는 중입니다."
  data={metrics.map((metric) => ({
    id: metric.id,
    label: metric.label, // 예: 기술다양성
    targetScore: metric.score ?? 0,
    peerScore: metric.peerScore,
  }))}
/>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'grade-radar',
        cells: [
            '세 축 점수를 평가대상과 비교 기준으로 견줌',
            <code key="component">GradeRadarChart</code>,
            '반시계 방향 삼각형 · 색 · 격자가 내장되어 점수만 넘깁니다.',
        ],
    },
    {
        key: 'comparison-radar',
        cells: [
            '축 수 · 색 · 격자 · 크기를 직접 정해야 함',
            <Link key="component" href="/component-guide/comparison-radar-chart" className={LINK_CLASS}>
                ComparisonRadarChart
            </Link>,
            'GradeRadarChart 가 내부에서 쓰는 기반 컴포넌트입니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다[5.1.1].
    </>,
    <>
        축별 점수를 담은 숨김 표(<code>caption</code> · <code>th scope</code>)가 함께 그려져 스크린리더가 값을
        읽습니다[7.3.2].
    </>,
    <>두 계열은 색뿐 아니라 실선 · 점선 · 속 빈 점으로도 구분하고 범례 글자를 함께 둡니다[5.3.1].</>,
    <>
        <code>animate</code> 기본값이 <code>true</code> 라 ChartReveal 설정과 관계없이 처음 한 번 펼쳐집니다.
        <br />
        움직임을 끄려면 <code>animate={'{false}'}</code> 를 넘깁니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다. 값은 숨김 표가 읽어 줍니다[8.1.1].
    </>,
]

const PROPS_ITEMS = [
    [
        'GradeRadarChart',
        'data',
        '축마다 한 항목입니다. 세 축 삼각형에 맞춰 설계되었습니다.',
        '필수',
        'GradeRadarItem[]',
    ],
    [
        'GradeRadarChart',
        'ariaLabel',
        '그림(role="img")의 이름입니다. 숨김 표의 caption 으로도 쓰입니다.',
        '필수',
        'string',
    ],
    ['GradeRadarChart', 'targetLabel', '평가대상 계열 이름입니다(범례 · 숨김 표).', "'평가대상'", 'string'],
    ['GradeRadarChart', 'peerLabel', '비교 기준 계열 이름입니다.', "'비교 기준'", 'string'],
    [
        'GradeRadarChart',
        'animate',
        '처음 펼쳐질 때의 움직임입니다. 한 번 그린 뒤에는 폭이 바뀌어도 다시 펼치지 않습니다.',
        'true',
        'boolean',
    ],
    ['GradeRadarChart', 'showTooltip', '값 위에 올렸을 때의 말풍선과 꼭짓점 강조입니다.', 'true', 'boolean'],
    ['GradeRadarChart', 'isLoading', '같은 높이의 삼각 레이더 스켈레톤을 대신 보입니다.', 'false', 'boolean'],
    [
        'GradeRadarChart',
        'loadingLabel',
        '불러오는 중에 스크린리더가 읽을 문구입니다.',
        "'등급 레이더를 불러오는 중입니다.'",
        'string',
    ],
    [
        'GradeRadarChart',
        'className · div props',
        '루트 div 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
    ['GradeRadarItem', 'id', '항목의 고유 값입니다.', '필수', 'string'],
    ['GradeRadarItem', 'label', '축 이름입니다.', '필수', 'string'],
    ['GradeRadarItem', 'targetScore', '평가대상 점수(0~100)입니다. 범위 밖은 0 · 100 으로 맞춥니다.', '필수', 'number'],
    [
        'GradeRadarItem',
        'peerScore',
        '비교 기준 점수(0~100)입니다. 모든 항목에서 비우면 비교 계열을 그리지 않고, 일부만 비우면 그 축은 0 입니다.',
        'undefined',
        'number',
    ],
] as const

type CaseListProps = {
    cases: readonly {title: string; description: string; data: readonly GradeRadarItem[]}[]
}

const CaseList = ({cases}: CaseListProps) => (
    <ul className="grid list-none grid-cols-1 gap-6 md:grid-cols-3">
        {cases.map((radarCase) => (
            <li key={radarCase.title} className="flex min-w-0 flex-col gap-2">
                <h4 className="typo-body-l-bold text-foreground">{radarCase.title}</h4>
                <p className="typo-body-m-regular text-label-foreground">{radarCase.description}</p>
                <GradeRadarChart
                    ariaLabel={`등급 레이더 — ${radarCase.title}`}
                    targetLabel={TARGET_LABEL}
                    peerLabel={PEER_LABEL}
                    data={[...radarCase.data]}
                />
            </li>
        ))}
    </ul>
)

const GradeRadarChartGuidePage = () => (
    <GuidePageShell
        title="GradeRadarChart"
        description="평가대상과 비교 기준의 항목별 점수를 세 축 삼각형으로 겹쳐 보는 레이더 차트입니다. 모양이 내장되어 점수만 넘깁니다."
        related={['/component-guide/comparison-radar-chart', '/component-guide/chart-reveal']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>targetScore</code> 는 평가대상, <code>peerScore</code> 는 비교 기준 점수(0~100)입니다.
                    <br />
                    첫 항목이 위, 두 번째가 왼쪽 아래, 세 번째가 오른쪽 아래에 놓입니다.
                    <br />
                    평가대상은 mint.700 실선과 속 빈 점, 비교 기준은 success.200 점선 테두리와 옅은 면입니다(모두{' '}
                    <code>--ds-*</code> 라 다크를 따릅니다).
                </>
            }
        >
            <div className="max-w-122">
                <GradeRadarChart
                    ariaLabel="특허 평가등급 — 평가대상특허와 동일 특허분야 평균 비교"
                    targetLabel={TARGET_LABEL}
                    peerLabel={PEER_LABEL}
                    data={DEMO_DATA}
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태" description="받은 값을 그대로 넘기면 컴포넌트가 처리합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            <code>isLoading</code> 이면 같은 높이의 삼각 레이더 스켈레톤을 보입니다.
                            <br />
                            새로고침 직후 차트가 폭을 재기 전에도 같은 스켈레톤이 자동으로 보입니다.
                        </>
                    }
                >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <GradeRadarChart
                            ariaLabel="특허 평가등급"
                            targetLabel={TARGET_LABEL}
                            peerLabel={PEER_LABEL}
                            data={DEMO_DATA}
                            isLoading
                            loadingLabel="특허 평가등급을 불러오는 중입니다."
                        />
                        <GradeRadarChart
                            ariaLabel="특허 평가등급 — 불러온 뒤"
                            targetLabel={TARGET_LABEL}
                            peerLabel={PEER_LABEL}
                            data={DEMO_DATA}
                        />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="끝 값">
                    <CaseList cases={EDGE_CASES} />
                </GuideSubBlock>
                <GuideSubBlock title="계열이 겹치거나 빠질 때">
                    <CaseList cases={SPECIAL_CASES} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    지표마다 평가대상 점수와 비교 기준 점수를 한 항목으로 바꿔 넘깁니다.
                    <br />
                    인쇄용 문서는 <code>showTooltip</code> · <code>animate</code> 를 끕니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
            <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="컴포넌트 선택"
            description={
                <>
                    GradeRadarChart 는 <code>ComparisonRadarChart</code> 에 등급 레이더용 모양을 입힌 것입니다.
                </>
            }
        >
            <Table
                caption="GradeRadarChart · ComparisonRadarChart 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="GradeRadarChart Props 목록" />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default GradeRadarChartGuidePage
