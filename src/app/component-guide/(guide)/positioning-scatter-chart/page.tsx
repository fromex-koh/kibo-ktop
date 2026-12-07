// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {LicenseNotice, type LicenseLink} from '@/components/custom/license-notice'
import {PositioningScatterChart, type PositioningScatterPoint} from '@/components/custom/positioning-scatter-chart'
import PropsTable from '@/components/custom/props-table'

export const metadata: Metadata = {title: 'PositioningScatterChart'}

const RECHARTS_LICENSE: LicenseLink = {
    name: 'Recharts',
    href: 'https://github.com/recharts/recharts/blob/main/LICENSE',
}

const SAMPLE_POINTS: readonly PositioningScatterPoint[] = [
    {id: 'applicant', x: 78, y: 82, isPrimary: true},
    {id: 'peer-1', x: 26, y: 62},
    {id: 'peer-2', x: 41, y: 70},
    {id: 'peer-3', x: 47, y: 55},
    {id: 'peer-4', x: 43, y: 45},
    {id: 'peer-5', x: 29, y: 36},
    {id: 'peer-6', x: 22, y: 30},
    {id: 'peer-7', x: 35, y: 33},
    {id: 'peer-8', x: 50, y: 32},
    {id: 'peer-9', x: 54, y: 24},
    {id: 'peer-10', x: 57, y: 37},
    {id: 'peer-11', x: 62, y: 28},
    {id: 'peer-12', x: 66, y: 43},
    {id: 'peer-13', x: 69, y: 47},
    {id: 'peer-14', x: 58, y: 60},
]

const EDGE_CASES = [
    {
        id: 'corner',
        title: '네 귀퉁이',
        description: '0 과 100 에 붙은 점도 반지름만큼 안쪽으로 당겨져 잘리지 않습니다.',
        points: [
            {id: 'applicant', x: 100, y: 100, isPrimary: true},
            {id: 'peer-1', x: 0, y: 0},
            {id: 'peer-2', x: 0, y: 100},
            {id: 'peer-3', x: 100, y: 0},
        ],
    },
    {
        id: 'out-of-range',
        title: '범위 밖 값',
        description: '범위를 벗어난 값(−20 · 140)은 끝으로 맞춥니다.',
        points: [
            {id: 'applicant', x: 140, y: 140, isPrimary: true},
            {id: 'peer-1', x: -20, y: -20},
            {id: 'peer-2', x: 50, y: 50},
        ],
    },
    {
        id: 'overlap',
        title: '점이 겹칠 때',
        description: '당사 점이 맨 위에 그려져 가려지지 않습니다.',
        points: [
            {id: 'applicant', x: 60, y: 60, isPrimary: true},
            {id: 'peer-1', x: 60, y: 60},
            {id: 'peer-2', x: 61, y: 59},
            {id: 'peer-3', x: 59, y: 61},
        ],
    },
    {
        id: 'quadrant-left-bottom',
        title: '음영 자리 · 왼쪽 아래',
        description: '두 값이 모두 기준선 아래면 왼쪽 아래가 칠해집니다.',
        points: [
            {id: 'applicant', x: 24, y: 22, isPrimary: true},
            {id: 'peer-1', x: 62, y: 58},
            {id: 'peer-2', x: 48, y: 44},
        ],
    },
    {
        id: 'quadrant-right-bottom',
        title: '음영 자리 · 오른쪽 아래',
        description: '가로축만 기준선 이상이면 오른쪽 아래가 칠해집니다.',
        points: [
            {id: 'applicant', x: 82, y: 26, isPrimary: true},
            {id: 'peer-1', x: 38, y: 64},
            {id: 'peer-2', x: 56, y: 48},
        ],
    },
    {
        id: 'peers-only',
        title: '당사 점이 없을 때',
        description: '이름표 없이 표본 점만 그리고, 오른쪽 위 분면을 칠합니다.',
        points: [
            {id: 'peer-1', x: 32, y: 48},
            {id: 'peer-2', x: 55, y: 62},
            {id: 'peer-3', x: 71, y: 38},
        ],
    },
    {
        id: 'long-label',
        title: '이름표가 길 때',
        description: '이름표는 한 줄로 서고, 상자 끝에 닿으면 안쪽으로 당겨 붙습니다.',
        primaryLabel: '당사(스타트업A)',
        points: [
            {id: 'applicant', x: 50, y: 70, isPrimary: true},
            {id: 'peer-1', x: 30, y: 40},
            {id: 'peer-2', x: 68, y: 52},
        ],
    },
] as const

const USAGE_CODE = `import {PositioningScatterChart} from '@/components/custom/positioning-scatter-chart'

<PositioningScatterChart
  ariaLabel="성장성과 밸류업 자리에서 본 당사와 표본 기업들 — 당사는 두 축 모두 높은 오른쪽 위"
  points={[
    {id: 'applicant', x: 78, y: 82, isPrimary: true},
    {id: 'peer-1', x: 41, y: 70},
    {id: 'peer-2', x: 29, y: 36},
  ]}
  yAxisLabel="성장성"
  xAxisLabel="밸류업"
/>`

const THRESHOLD_CODE = `<PositioningScatterChart
  ariaLabel="기준선을 70 으로 둔 포지셔닝"
  points={points}
  yAxisLabel="성장성"
  xAxisLabel="밸류업"
  threshold={70}
/>`

const DATA_CODE = `// 점 하나는 {id, x, y} 이고, 당사 점에만 isPrimary 를 준다.
// 값 범위가 0~100 이 아니면 xDomain · yDomain 으로 알려 주며 미리 환산하지 않아도 된다.
<PositioningScatterChart
  ariaLabel={report.positioning.title}
  points={report.positioning.points}
  yAxisLabel="성장성"
  xAxisLabel="밸류업"
  xDomain={[-50, 50]}
  yDomain={[0, 200]}
/>`

const STRUCTURE_ITEMS = [
    <>
        상자는 좌 · 우 · 아래 테두리만 있습니다. 눈금 · 축선 · 툴팁은 없고 점의 자리만 보여 줍니다.
        <br />
        세로축 이름은 상자 왼쪽 위, 가로축 이름은 오른쪽 아래에 글자로 놓입니다.
    </>,
    <>기준선 점선 십자가 네 구역을 나누고, 당사 점이 든 구역을 옅은 보라로 칠합니다.</>,
    <>
        표본 점은 지름 12 · 남색, 당사 점은 지름 16 · 보라이고 아래에 이름표(<code>primaryLabel</code>)가 붙습니다.
    </>,
    <>색은 컴포넌트 안에 정해져 있고 바꾸는 prop 은 없습니다.</>,
]

const A11Y_ITEMS = [
    <>
        차트는 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 붙입니다. 당사의 위치를 말로
        전하도록 씁니다[5.1.1].
    </>,
    <>숨김 표가 없습니다. 점의 값은 사용처가 표나 글로 따로 제공합니다[5.1.1][7.3.2].</>,
    <>당사 점은 색뿐 아니라 크기와 이름표로도 구분됩니다[5.3.1].</>,
    <>
        루트는 <code>figure</code> 이고, 세로축 이름이 <code>figcaption</code> 으로 들어갑니다.
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다[8.1.1].
    </>,
]

const C = 'PositioningScatterChart'
const P = 'PositioningScatterPoint'

const PROPS_ITEMS = [
    [C, 'points', '점 목록입니다. 당사 점은 하나만 둡니다.', '필수', 'readonly PositioningScatterPoint[]'],
    [C, 'ariaLabel', '그림 이름입니다. 당사의 위치가 드러나게 씁니다.', '필수', 'string'],
    [C, 'yAxisLabel', '세로축 이름입니다. 상자 왼쪽 위에 놓입니다.', '필수', 'string'],
    [C, 'xAxisLabel', '가로축 이름입니다. 상자 오른쪽 아래에 놓입니다.', '필수', 'string'],
    [C, 'primaryLabel', '당사 점 아래 이름표입니다.', "'당사'", 'string'],
    [
        C,
        'xDomain',
        '가로 값 범위입니다. 점수가 아닌 값(금액 · 증감률)을 그대로 넘길 때 바꿉니다.',
        '[0, 100]',
        '[number, number]',
    ],
    [C, 'yDomain', '세로 값 범위입니다.', '[0, 100]', '[number, number]'],
    [C, 'threshold', '기준선 자리입니다. 두 축에 같은 값이 적용됩니다.', 'undefined (각 범위의 가운데)', 'number'],
    [C, 'heightClassName', '칸 높이 클래스입니다.', "'h-70'", 'string'],
    [C, 'isLoading', '스켈레톤을 대신 보입니다. 하이드레이션 전에도 자동으로 보입니다.', 'false', 'boolean'],
    [
        C,
        'loadingLabel',
        '불러오는 중에 스크린리더가 읽을 문구입니다.',
        "'포지셔닝 그래프를 불러오는 중입니다.'",
        'string',
    ],
    [C, 'className', '루트(figure) 클래스입니다. 나머지 속성도 루트에 전달됩니다.', 'undefined', 'string'],
    [P, 'id', '점을 구분하는 고유 값입니다.', '필수', 'string'],
    [P, 'x', '가로 값입니다. 범위를 벗어나면 끝으로 맞춥니다.', '필수', 'number'],
    [P, 'y', '세로 값입니다. 범위를 벗어나면 끝으로 맞춥니다.', '필수', 'number'],
    [P, 'isPrimary', '당사 점입니다. 진한 색 · 큰 점 · 이름표로 그립니다.', 'undefined', 'boolean'],
] as const

// 리포트 폭(max-w-report 794)에서 좌우 여백(px-10)을 뺀 자리다. 좁은 화면에서는 폭에 맞춘다.
const chartBoxClassName = 'w-full max-w-report px-10'

const PositioningScatterChartGuidePage = () => (
    <GuidePageShell
        title="PositioningScatterChart"
        description="가로 · 세로 두 축 위에 당사와 견줄 기업들을 점으로 흩어 놓고, 당사 점이 선 분면을 옅게 칠합니다."
        related={['/component-guide/skeleton']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    점은 <code>{'{id, x, y}'}</code> 이고 당사 점에만 <code>isPrimary</code> 를 줍니다.
                    <br />
                    투자모형 심층분석 리포트의 성장 · 밸류업 포지셔닝에서 씁니다.
                </>
            }
        >
            <div className={chartBoxClassName}>
                <PositioningScatterChart
                    ariaLabel="성장성과 밸류업 자리에서 본 당사와 표본 기업들 — 당사는 두 축 모두 높은 오른쪽 위"
                    points={SAMPLE_POINTS}
                    yAxisLabel="성장성"
                    xAxisLabel="밸류업"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="짜임">
                    <GuideBulletList items={STRUCTURE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>threshold</code> 를 옮기면 기준선과 칠해지는 구역이 함께 움직입니다.
                    <br />
                    아래는 70 입니다. 주지 않으면 각 축 범위의 가운데입니다.
                </>
            }
        >
            <div className={chartBoxClassName}>
                <PositioningScatterChart
                    ariaLabel="기준선을 70 으로 둔 포지셔닝 — 당사는 오른쪽 위"
                    points={SAMPLE_POINTS}
                    yAxisLabel="성장성"
                    xAxisLabel="밸류업"
                    threshold={70}
                />
            </div>
            <CodeBlock code={THRESHOLD_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="상태" description="값이 한쪽으로 쏠리거나 범위를 벗어나도 컴포넌트가 처리합니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="로딩"
                    description={
                        <>
                            <code>isLoading</code> 이거나 하이드레이션 전이면 같은 자리에 스켈레톤이 놓입니다.
                        </>
                    }
                >
                    <div className={chartBoxClassName}>
                        <PositioningScatterChart
                            ariaLabel="성장 · 밸류업 포지셔닝"
                            points={SAMPLE_POINTS}
                            yAxisLabel="성장성"
                            xAxisLabel="밸류업"
                            isLoading
                        />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock title="특이한 값">
                    <ul className="flex list-none flex-col gap-8">
                        {EDGE_CASES.map((item) => (
                            <li key={item.id} className="flex flex-col gap-2">
                                <h4 className="typo-body-l-bold text-foreground">{item.title}</h4>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <div className={chartBoxClassName}>
                                    <PositioningScatterChart
                                        ariaLabel={item.title}
                                        points={item.points}
                                        yAxisLabel="성장성"
                                        xAxisLabel="밸류업"
                                        {...('primaryLabel' in item ? {primaryLabel: item.primaryLabel} : {})}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    API 의 값을 그대로 넘기고 범위만 <code>xDomain</code> · <code>yDomain</code> 으로 알려 줍니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description="점의 자리만 그리므로 정확한 값은 사용처가 글자나 표로 함께 제공합니다."
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="PositioningScatterChart · PositioningScatterPoint Props 목록" />
            <LicenseNotice libraries={[RECHARTS_LICENSE]} />
        </GuideSection>
    </GuidePageShell>
)

export default PositioningScatterChartGuidePage
