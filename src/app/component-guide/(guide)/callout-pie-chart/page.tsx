// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {CalloutPieChartSkeleton} from '@/components/composite/callout-pie-chart-skeleton'
import {CalloutPieChart, type CalloutPieItem} from '@/components/custom/callout-pie-chart'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {CalloutPieScenarioDemo} from './callout-pie-chart-demo'

export const metadata: Metadata = {title: 'CalloutPieChart'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 큰 분류부터 진한 남색 → 옅은 파랑, '기타'는 회색.
const COLORS = [
    'var(--ds-navy-800)',
    'var(--ds-navy-500)',
    'var(--ds-blue-700)',
    'var(--ds-blue-500)',
    'var(--ds-blue-400)',
    'var(--ds-blue-300)',
    'var(--ds-blue-200)',
] as const
const OTHERS_COLOR = 'var(--ds-gray-200)'
const NAMES = [
    '무선 통신·네트워크',
    '이동통신 서비스',
    'IoT 플랫폼',
    '네트워크 보안',
    '위성 통신',
    '광통신 부품',
    '전파 계측',
] as const

// 비중 목록 → 예시 데이터. othersLast 면 마지막을 '기타'(회색)로 둔다. 건수는 비중의 절반으로 어림한다.
const toData = (
    percentages: readonly number[],
    othersLast = true,
    names: readonly string[] = NAMES,
): CalloutPieItem[] =>
    percentages.map((percentage, index) => {
        const isOthers = othersLast && index === percentages.length - 1
        return {
            id: `s${index}`,
            label: isOthers ? '기타' : names[index % names.length],
            percentage,
            count: Math.max(1, Math.round(percentage / 2)),
            color: isOthers ? OTHERS_COLOR : COLORS[index % COLORS.length],
        }
    })

// 예시는 모두 PDF 템플릿과 같은 규칙으로 그린다 — 이름은 2줄까지, 넘치면 말줄임(비중 · 건수 줄은 세지 않음).
const LABEL_MAX_LINES = 2

const STANDARD_DATA = toData([50, 14, 10, 8, 6, 5, 4, 3])

// 지시선 · 엣지 케이스 예시.
const PUSHED_DATA = toData([82, 7, 5, 4, 2])
const ROUNDED_SUM_DATA = toData([33, 33, 33])
const ZERO_DATA = toData([60, 25, 15, 0])
// 한 분류가 아주 커서 작은 조각 7개가 한곳에 몰린 경우(최대 8개) — 원 돌리기 · 세로줄 배치 예시.
const TAIL_DATA = toData([90, 2, 2, 2, 1, 1, 1, 1])
const CROWDED_LONG_DATA = toData([80, 5, 4, 3, 3, 2, 2, 1], true, [
    '무선 통신·네트워크',
    '차세대 이동통신 기반 초고속 전송 기술',
    '사물인터넷 응용서비스 플랫폼 운영 기술',
    '정보보호 및 네트워크 보안 관제 기술',
    '위성 통신 및 광통신 부품 설계 기술',
    '광통신 부품 및 광소자 모듈 제조 기술',
    '전파 계측 및 전자파 환경 시험 기술',
])

// 라벨이 길 때.
const ONE_LONG_DATA = toData([50, 22, 16, 12], true, [
    '무선 통신·네트워크',
    '차세대 이동통신 기반 초고속 전송 및 접속 기술',
    'IoT 플랫폼',
])
const ALL_LONG_DATA = toData([50, 18, 14, 10, 8], false, [
    '무선 통신·네트워크',
    '차세대 이동통신 기반 초고속 전송 기술',
    '사물인터넷 응용서비스 플랫폼 운영 기술',
    '정보보호 및 네트워크 보안 관제 기술',
    '위성 통신 및 광통신 부품 설계 기술',
])
// 표준과 같은 8조각(+ 기타)에 이름이 모두 긴 경우.
// 고른 8개 + 긴 이름 · 한 분류 100% + 긴 이름 · 아주 작은 조각 · 가운뎃점 · 말줄임 예시.
const EVEN_LONG_DATA = toData(
    [13, 13, 13, 13, 12, 12, 12, 12],
    true,
    CROWDED_LONG_DATA.map((item) => item.label),
)
const SINGLE_LONG_DATA = toData([100], false, ['차세대 무선 통신·네트워크 기반 초고속 전송 및 접속 기술'])
const TINY_SLICE_DATA = toData([99, 1], false)
const MIDDLE_DOT_DATA = toData([40, 30, 20, 10], true, [
    '이차전지 소재 · 부품 · 장비 고도화 기술',
    '바이오 의약품 공정 개발 및 품질 관리 기술',
    '광통신 부품 및 광소자 모듈 제조 기술',
])
// 칸 높이가 정해진 자리에서 라벨을 줄이는 예시 — 큰 분류 뒤로 이름이 긴 작은 조각 7개(90%).
const TAIL_LONG_DATA = toData(
    [90, 2, 2, 2, 1, 1, 1, 1],
    true,
    CROWDED_LONG_DATA.map((item) => item.label),
)
const EIGHT_LONG_DATA = toData([50, 14, 10, 8, 6, 5, 4, 3], true, [
    '무선 통신·네트워크',
    '차세대 이동통신 기반 초고속 전송 기술',
    '사물인터넷 응용서비스 플랫폼 운영 기술',
    '정보보호 및 네트워크 보안 관제 기술',
    '위성 통신 및 광통신 부품 설계 기술',
    '광통신 부품 및 광소자 모듈 제조 기술',
    '전파 계측 및 전자파 환경 시험 기술',
])
const NO_SPACE_DATA = toData([50, 30, 20], false, [
    '무선 통신·네트워크',
    'IoTPlatformServiceIntegrationTechnology',
    '이동통신서비스플랫폼운영기술고도화',
])
// 데이터 값이 클 때 — 건수 천 단위 · 소수 비중.
const LARGE_VALUE_DATA: CalloutPieItem[] = [
    {id: 'v1', label: '무선 통신·네트워크', percentage: 48.6, count: 12345, color: COLORS[0]},
    {id: 'v2', label: '이동통신 서비스', percentage: 21.35, count: 5432, color: COLORS[1]},
    {id: 'v3', label: 'IoT 플랫폼', percentage: 17.05, count: 4321, color: COLORS[3]},
    {id: 'v4', label: '기타', percentage: 13, count: 3210, color: OTHERS_COLOR},
]

const USAGE_CODE = `import {CalloutPieChart} from '@/components/custom/callout-pie-chart'

// 비중이 큰 분류부터 넘기면 12시에서 시계 방향으로 이어집니다.
<CalloutPieChart
  ariaLabel="기업 보유기술 소분류별 비중과 건수"
  // 이름 줄 수 상한 — 넘치면 말줄임(생략하면 모두 적음).
  maxLabelLines={2}
  data={[
    {id: 't1', label: '무선 통신·네트워크', percentage: 50, count: 24, color: 'var(--ds-navy-800)'},
    {id: 't2', label: '이동통신 서비스', percentage: 14, count: 7, color: 'var(--ds-navy-500)'},
    // …
  ]}
/>`

const LOADING_CODE = `import {CalloutPieChartSkeleton} from '@/components/composite/callout-pie-chart-skeleton'

{isLoading ? (
  <CalloutPieChartSkeleton label="기업 보유기술을 불러오는 중입니다." />
) : (
  <CalloutPieChart data={technologies} ariaLabel="기업 보유기술 소분류별 비중과 건수" />
)}`

const PRINT_CODE = `// K-BIGx PDF 템플릿 진단브리핑 — 조각 · 글자 · 선 색을 kbx 토큰으로 넘깁니다(kbigx-print-briefing.tsx).
<CalloutPieChart
  ariaLabel="기업 보유기술 세부분야별 비중과 건수"
  data={technologies.map((item, index) => ({...item, color: kbxCategoryColor(item.label, index)}))}
  colors={{
    label: 'var(--kbx-color-foreground)',
    value: 'var(--kbx-color-primary)',
    count: 'var(--kbx-color-chart-label)',
    leader: 'var(--kbx-color-chart-line)',
    inside: 'var(--kbx-color-paper)',
  }}
  // 칸 높이(폭 556 기준) — 원 중심을 칸 세로 가운데에 맞춘다.
  areaHeight={387}
  // 이름은 2줄까지 — 넘치면 말줄임. 비중 · 건수는 옆에 안 들어가면 다음 줄.
  maxLabelLines={2}
  // 높이가 정해진 자리에서는 줄어들 수 있게 한다.
  className="my-auto min-h-0 pt-4"
/>`

// 지시선 배치 규칙.
const LEADER_RULE_COLUMNS = [
    {key: 'case', header: '경우', align: 'start', rowHeader: true},
    {key: 'shape', header: '모양', align: 'start', wrap: true},
] as const

const LEADER_RULE_ROWS = [
    {
        key: 'side',
        cells: [
            '라벨 방향',
            '조각 가운데가 오른쪽 반원(12~6시)이면 오른쪽, 왼쪽 반원이면 왼쪽에 라벨을 둡니다. 원은 데이터 · 라벨 길이와 관계없이 늘 같은 크기로 가운데에 있습니다.',
        ],
    },
    {
        key: 'straight',
        cells: [
            '기본(원 둘레 배치)',
            '조각 가장자리에서 반지름 × 1.21 원 둘레까지 곧은 선을 긋고 그 끝에 라벨을 둡니다.',
        ],
    },
    {
        key: 'pushed',
        cells: [
            '라벨이 겹칠 때(밀어내기)',
            '같은 쪽 라벨이 46 간격이 되도록 위아래로 밀고, 밀린 높이의 원 둘레로 가로 위치를 다시 맞춥니다. 원보다 멀리 밀리면 원 중심에서 40 떨어진 세로줄에 맞춥니다.',
        ],
    },
    {
        key: 'column',
        cells: [
            '선이 엇갈리거나 원을 가로지를 때(세로줄 배치)',
            '작은 조각이 한쪽에 많이 몰리면 그쪽 라벨만 원 바깥 세로줄에 놓습니다. 선은 세로 · 가로로만 꺾여 이웃 선과 엇갈리지 않습니다.',
        ],
    },
    {
        key: 'rotate',
        cells: [
            '라벨이 한쪽에 몰릴 때(원 돌리기)',
            '세로줄 배치가 생기거나 그림 높이가 420 을 넘으면 원을 15° 단위로 돌려, 라벨이 가장 덜 엉키는 각도를 자동으로 고릅니다. 엉키지 않는 데이터는 돌리지 않고 12시에서 시작합니다.',
        ],
    },
    {
        key: 'row',
        cells: [
            '원 위 · 아래가 비어 있을 때(가로줄 배치)',
            '12시 · 6시 근처 조각의 라벨은 원 위 · 아래에 가로로 나란히 놓을 수 있습니다. 그림 폭에 다 들어가지 않으면 이 배치는 쓰지 않습니다.',
        ],
    },
    {
        key: 'wrap',
        cells: [
            '라벨이 길 때(줄바꿈)',
            '라벨 자리에서 그림 가장자리까지 남은 폭에 맞춰 줄을 바꿉니다. 이름은 maxLabelLines 줄까지 적고 넘치면 말줄임합니다. 줄이 늘면 그림 높이도 늘어납니다.',
        ],
    },
    {
        key: 'limit',
        cells: ['최대 개수', "조각은 최대 8개(기타 포함)입니다. 9번째부터는 백엔드에서 '기타'로 합쳐 보냅니다."],
    },
] as const

const DATA_CODE = `// 비중 내림차순 · 최대 8개('기타' 포함, 마지막). 색은 단계 변수(var(--ds-<색>-<단계>))로 넘긴다.
const CATEGORY_COLORS = ['var(--ds-navy-800)', 'var(--ds-navy-500)', 'var(--ds-blue-700)'] as const

const data: CalloutPieItem[] = response.items.map((item, index) => ({
  id: item.code,
  label: item.name,
  percentage: item.ratio,   // 적힌 그대로 보이므로 표시할 자릿수로
  count: item.count,        // 없으면 비중만
  color: item.name === '기타' ? 'var(--ds-gray-200)' : CATEGORY_COLORS[index % CATEGORY_COLORS.length],
}))`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '특징', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'callout-pie',
        cells: [
            '범례 없이 조각마다 이름 · 비중 · 건수를 적을 때',
            <code key="component">CalloutPieChart</code>,
            '꽉 찬 원 + 지시선 라벨입니다. 조각 안에는 글자를 적지 않습니다.',
        ],
    },
    {
        key: 'donut-list',
        cells: [
            '도넛 옆에 줄 목록으로 비중 · 건수를 적을 때',
            <Link key="component" href="/component-guide/donut-list-chart" className={LINK_CLASS}>
                DonutListChart
            </Link>,
            '분류가 많아도 목록이 길어질 뿐 배치가 엉키지 않습니다.',
        ],
    },
    {
        key: 'percentage-donut',
        cells: [
            '웹 화면에서 폭에 따라 범례가 아래로 내려가야 할 때',
            <Link key="component" href="/component-guide/percentage-donut-chart" className={LINK_CLASS}>
                PercentageDonutChart
            </Link>,
            '가운데가 빈 도넛 + 범례 · 툴팁입니다.',
        ],
    },
    {
        key: 'inside-label-pie',
        cells: [
            '분류가 2 ~ 4개이고 조각 안에 이름 · 비중을 적을 때',
            <Link key="component" href="/component-guide/inside-label-pie-chart" className={LINK_CLASS}>
                InsideLabelPieChart
            </Link>,
            '범례 · 지시선이 없습니다.',
        ],
    },
] as const

const DATA_ITEMS = [
    <>
        <code>data</code> 는 비중 내림차순, 최대 8개(&apos;기타&apos; 포함)로 넘깁니다.
        <br />
        9번째부터는 백엔드에서 &apos;기타&apos; 로 합쳐 보냅니다. 12시에서 시계 방향으로 받은 순서대로 이어집니다.
    </>,
    <>
        <code>percentage</code> 는 적힌 그대로 보입니다. 표시할 자릿수로 넘깁니다.
        <br />0 이하는 그리지 않고, 합이 100 이 아니어도 합 기준으로 원을 채웁니다.
    </>,
    <>
        조각 <code>color</code> 는 웹 화면에서 <code>var(--ds-&lt;색&gt;-&lt;단계&gt;)</code> 단계 변수를
        넘깁니다[PB-20].
        <br />
        <code>--raw-*</code> 는 다크에서 반사되지 않아 다크 카드 위에서 묻힐 수 있습니다.
    </>,
    <>
        글자 · 선 색은 <code>colors</code> 로 넘깁니다. 웹 화면은 넘기지 않으면 시맨틱 색(기본값)을 씁니다.
        <br />
        조각 사이 선 <code>colors.inside</code> 는 놓인 바탕과 같게 맞춥니다(기본 <code>var(--ds-card)</code>).
    </>,
]

const FIXED_HEIGHT_ITEMS = [
    '기본은 폭에 맞춰 그리고, 높이는 라벨 수 · 줄 수만큼 늘어납니다.',
    <>
        부모가 높이를 정하면(<code>min-h-0</code> 인 flex 자리) 그림 전체가 같은 비율로 줄어듭니다.
        <br />
        라벨은 모두 보입니다.
    </>,
    <>
        <code>areaHeight</code> 를 주면 원이 칸 세로 가운데에 옵니다.
        <br />
        라벨이 길면 칸 밖으로 나가지 않는 만큼만 비켜납니다.
    </>,
    '원 크기는 반지름 112(지름 224)로 고정입니다.',
]

const A11Y_ITEMS = [
    <>
        그림은 <code>role=&quot;img&quot;</code> 와 <code>ariaLabel</code> 로 이름을 갖습니다[5.1.1].
        <br />
        분류마다 이름 · 비중 · 건수를 화면에 보이지 않는 목록으로도 읽어 줍니다(0% 항목 포함).
    </>,
    <>
        말줄임한 이름도 숨김 목록에는 전체가 남습니다.
        <br />
        비중 · 건수를 글자로 적어 색만으로 정보를 전하지 않습니다[5.3.1].
    </>,
    <>
        스켈레톤은 <code>role=&quot;status&quot;</code> 와 숨김 문구(<code>label</code>)로 불러오는 중임을 알립니다.
    </>,
    '마우스 반응과 움직임이 없습니다.',
]

const PROPS_ITEMS = [
    [
        'CalloutPieChart',
        'data',
        '조각 목록입니다. 비중 내림차순, 최대 8개(기타 포함)로 넘깁니다.',
        '-',
        'readonly CalloutPieItem[]',
    ],
    ['CalloutPieChart', 'ariaLabel', '차트 전체의 이름입니다.', '-', 'string'],
    ['CalloutPieChart', 'countUnit', '건수 단위입니다.', "'개'", 'string'],
    [
        'CalloutPieChart',
        'colors',
        '글자 · 선 색입니다. 넘기지 않은 항목은 기본값을 씁니다.',
        "{label: 'var(--ds-foreground)', value: 'var(--ds-primary-strong)', count: 'var(--ds-foreground-subtle)', leader: 'var(--ds-border)', inside: 'var(--ds-card)'}",
        'Partial<CalloutPieColors>',
    ],
    [
        'CalloutPieChart',
        'emptyText',
        '그릴 조각이 없을 때(빈 목록 · 모두 0%) 보이는 문구입니다.',
        "'표시할 데이터가 없습니다.'",
        'string',
    ],
    [
        'CalloutPieChart',
        'areaHeight',
        '그림 칸 높이(칸 폭 556 기준)입니다. 원 중심을 칸 세로 가운데에 맞춥니다. maxLabelLines 와 함께 주면 칸이 모자랄 때 원 대신 라벨을 줄입니다.',
        'undefined',
        'number',
    ],
    [
        'CalloutPieChart',
        'maxLabelLines',
        '라벨 이름 줄 수 상한입니다(비중 · 건수 줄은 세지 않음). 넘치면 마지막 줄 끝에서 말줄임합니다.',
        'undefined (줄 수 제한 없음)',
        'number',
    ],
    ['CalloutPieChart', 'className', '바깥 상자에 덧붙일 클래스입니다(높이 · 여백 등).', 'undefined', 'string'],
    ['CalloutPieItem', 'id · label', '조각 식별자와 이름입니다.', '-', 'string'],
    ['CalloutPieItem', 'percentage', '비중(%)입니다. 적힌 그대로 보입니다. 0 이하는 그리지 않습니다.', '-', 'number'],
    ['CalloutPieItem', 'count', '건수입니다. 없으면 비중만 적습니다.', 'undefined', 'number'],
    ['CalloutPieItem', 'color', '조각 색(CSS 색 값)입니다.', '-', 'string'],
    ['CalloutPieChartSkeleton', 'label', '불러오는 중 숨김 문구입니다.', "'그래프를 불러오는 중입니다.'", 'string'],
] as const

// 예시 카드 — GuideSubBlock(h3) 안에 놓이므로 제목은 h4.
const Example = ({title, description, children}: {title: string; description: string; children: ReactNode}) => (
    <div className="flex flex-col gap-2">
        <h4 className="typo-body-xl-bold text-foreground">{title}</h4>
        <p className="typo-body-m-regular text-foreground-subtle break-keep">{description}</p>
        <div className="border-subtle-3 bg-card rounded-sm border p-6">{children}</div>
    </div>
)

const CalloutPieChartGuidePage = () => (
    <GuidePageShell
        title="CalloutPieChart"
        description="분류별 비중을 꽉 찬 원형과 지시선 라벨로 보여 주는 차트입니다. 범례 없이 조각마다 이름 · 비중 · 건수를 적습니다."
        related={[
            '/component-guide/donut-list-chart',
            '/component-guide/percentage-donut-chart',
            '/component-guide/inside-label-pie-chart',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    비중과 관계없이 모든 분류를 지시선 끝에 &apos;이름 비중 건수&apos; 로 적습니다.
                    <br />
                    조각 안에는 글자를 적지 않습니다(분류가 하나뿐이어도 지시선 라벨).
                </>
            }
        >
            <div className="max-w-xl">
                <CalloutPieChart
                    maxLabelLines={LABEL_MAX_LINES}
                    data={STANDARD_DATA}
                    ariaLabel="기업 보유기술 소분류별 비중과 건수 예시"
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형" description="라벨 줄 수와 그림 칸 높이를 정할 수 있습니다. 원 크기는 늘 같습니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="라벨 줄 수 (maxLabelLines)"
                    description={
                        <>
                            주면 이름을 그 줄 수까지 적고 넘치면 말줄임합니다. 비중 · 건수 줄은 세지 않습니다.
                            <br />
                            주지 않으면 남은 폭에 맞춰 모두 적고, 그림 높이가 이름 길이만큼 늘어납니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Example title="maxLabelLines={2}" description="이름은 2줄까지, 넘치면 말줄임합니다.">
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={EIGHT_LONG_DATA}
                                ariaLabel="이름 2줄 상한 예시"
                            />
                        </Example>
                        <Example title="maxLabelLines 생략" description="이름을 말줄임하지 않고 모두 적습니다.">
                            <CalloutPieChart data={EIGHT_LONG_DATA} ariaLabel="줄 수 상한 없이 긴 이름 예시" />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="칸 높이 (areaHeight)"
                    description={
                        <>
                            <code>areaHeight</code> 와 <code>maxLabelLines</code> 를 함께 주면, 라벨이 칸보다 길 때 원을
                            줄이지 않고 라벨부터 줄입니다.
                            <br />
                            이름 2줄 → 이름 1줄 → 이름 1줄 + 비중 · 건수를 같은 줄에 순서로, 칸에 들어가는 첫 단계를
                            씁니다.
                            <br />
                            아래는 556 × 387 칸과 같은 비율의 자리입니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Example
                            title="80% + 이름이 긴 작은 조각 7개"
                            description="이름 2줄이면 칸을 넘어 이름을 1줄로 줄입니다."
                        >
                            {/* 칸 비율 556 : 387 — areaHeight 와 같은 비율의 자리를 만든다. */}
                            <div className="aspect-[556/387] w-full">
                                <CalloutPieChart
                                    maxLabelLines={LABEL_MAX_LINES}
                                    areaHeight={387}
                                    data={CROWDED_LONG_DATA}
                                    ariaLabel="칸 높이에 맞춰 이름을 1줄로 줄인 예시"
                                    className="h-full"
                                />
                            </div>
                        </Example>
                        <Example
                            title="90% + 이름이 긴 작은 조각 7개"
                            description="이름 1줄로도 넘쳐 비중 · 건수를 이름 옆에 붙입니다. 원은 줄지 않습니다."
                        >
                            <div className="aspect-[556/387] w-full">
                                <CalloutPieChart
                                    maxLabelLines={LABEL_MAX_LINES}
                                    areaHeight={387}
                                    data={TAIL_LONG_DATA}
                                    ariaLabel="칸 높이에 맞춰 비중 · 건수를 이름 옆에 붙인 예시"
                                    className="h-full"
                                />
                            </div>
                        </Example>
                    </div>
                    <GuideBulletList items={FIXED_HEIGHT_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    라벨 자리와 원 방향은 데이터에 따라 저절로 정해집니다.
                    <br />
                    아래 예시는 모두 <code>maxLabelLines={'{2}'}</code> 로 그립니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="데이터 바꿔 보기" description="버튼으로 분포 · 항목 수를 바꿔 봅니다.">
                    <div className="bg-surface border-border overflow-hidden rounded-xl border p-4 sm:p-6">
                        <CalloutPieScenarioDemo />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="지시선 배치"
                    description="선이 서로 엇갈리거나 원을 가로지르지 않도록 경우에 따라 배치를 바꿉니다."
                >
                    <Table
                        caption="CalloutPieChart 지시선 규칙"
                        columns={LEADER_RULE_COLUMNS}
                        rows={LEADER_RULE_ROWS}
                        size="md"
                    />
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        <Example title="기본" description="원 둘레까지 곧은 선입니다.">
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={STANDARD_DATA}
                                ariaLabel="원 둘레 배치 예시"
                            />
                        </Example>
                        <Example title="밀어내기" description="위로 몰린 라벨을 46 간격으로 밀어 올립니다.">
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={PUSHED_DATA}
                                ariaLabel="라벨 밀어내기 예시"
                            />
                        </Example>
                        <Example
                            title="원 돌리기"
                            description="작은 조각이 12시 근처에 몰리면 원을 돌려 라벨을 원 아래 양옆에 펼칩니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={TAIL_DATA}
                                ariaLabel="원 돌리기 예시"
                            />
                        </Example>
                        <Example
                            title="세로줄 배치 · 꺾은 지시선"
                            description="돌린 뒤에도 선이 엉키면 그쪽 라벨을 세로줄에 놓고 선을 꺾습니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={CROWDED_LONG_DATA}
                                ariaLabel="세로줄 배치 예시"
                            />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="라벨이 길 때"
                    description={
                        <>
                            원 크기는 그대로 두고, 이름은 남은 폭에 맞춰 줄을 바꿉니다.
                            <br />
                            비중 · 건수는 마지막 이름 줄 옆에 들어가지 않으면 다음 줄로 내립니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Example
                            title="한 분류만 긴 경우"
                            description="그 라벨만 2줄로 접고, 이웃 라벨은 늘어난 줄만큼 간격을 벌립니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={ONE_LONG_DATA}
                                ariaLabel="한 분류만 긴 예시"
                            />
                        </Example>
                        <Example
                            title="모든 분류가 긴 경우"
                            description="줄이 늘어난 만큼 그림 높이만 늘고 원 크기는 그대로입니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={ALL_LONG_DATA}
                                ariaLabel="모든 분류가 긴 예시"
                            />
                        </Example>
                        <Example
                            title="고른 8개가 모두 긴 경우"
                            description="큰 분류 없이 고르면 라벨이 원 둘레 양쪽에 나뉩니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={EVEN_LONG_DATA}
                                ariaLabel="고른 8개가 모두 긴 예시"
                            />
                        </Example>
                        <Example title="띄어쓰기 없는 긴 이름" description="끊을 자리가 없으면 글자 단위로 끊습니다.">
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={NO_SPACE_DATA}
                                ariaLabel="띄어쓰기 없는 긴 이름 예시"
                            />
                        </Example>
                        <Example
                            title="가운뎃점 · 말줄임 다듬기"
                            description="띄운 가운뎃점은 앞 말에 붙여 줄이 '·' 로 시작하지 않습니다. 말줄임 앞의 띄어쓰기는 지웁니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={MIDDLE_DOT_DATA}
                                ariaLabel="가운뎃점 · 말줄임 예시"
                            />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock title="값 · 구성에 따라">
                    <div className="grid gap-6 md:grid-cols-2">
                        <Example
                            title="큰 건수 · 소수 비중"
                            description="건수는 천 단위 쉼표(12,345개), 비중은 받은 자릿수 그대로 적습니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={LARGE_VALUE_DATA}
                                ariaLabel="데이터 값이 큰 예시"
                            />
                        </Example>
                        <Example
                            title="비중 합이 100 이 아닌 경우"
                            description="합 기준으로 원을 채우고, 글자는 받은 비중(33%)을 그대로 적습니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={ROUNDED_SUM_DATA}
                                ariaLabel="비중 합이 99 인 예시"
                            />
                        </Example>
                        <Example
                            title="0% 항목이 있는 경우"
                            description="0% 이하는 그리지 않고 숨김 목록에만 남깁니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={ZERO_DATA}
                                ariaLabel="0% 항목이 있는 예시"
                            />
                        </Example>
                        <Example
                            title="데이터가 없는 경우"
                            description="빈 목록이거나 모두 0% 면 emptyText 만 보입니다."
                        >
                            <CalloutPieChart maxLabelLines={LABEL_MAX_LINES} data={[]} ariaLabel="데이터가 없는 예시" />
                        </Example>
                        <Example
                            title="한 분류 100% · 긴 이름"
                            description="원 전체가 한 조각이고 라벨은 3시 방향 오른쪽에 둡니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={SINGLE_LONG_DATA}
                                ariaLabel="한 분류 100% 긴 이름 예시"
                            />
                        </Example>
                        <Example
                            title="아주 작은 조각 (99 : 1)"
                            description="1% 조각도 지시선 라벨로 적습니다. 선은 조각 가운데에서 나갑니다."
                        >
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={TINY_SLICE_DATA}
                                ariaLabel="아주 작은 조각 예시"
                            />
                        </Example>
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중 (CalloutPieChartSkeleton)"
                    description="원 · 지시선 · 라벨 자리를 표준 배치와 같은 범위로 그려, 불러온 뒤 자리가 흔들리지 않습니다."
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Example title="불러오는 중" description="회색 자리 · 깜빡임으로 불러오는 중임을 보입니다.">
                            <CalloutPieChartSkeleton label="기업 보유기술을 불러오는 중입니다." />
                        </Example>
                        <Example title="불러온 뒤" description="같은 자리에 차트가 그려집니다.">
                            <CalloutPieChart
                                maxLabelLines={LABEL_MAX_LINES}
                                data={STANDARD_DATA}
                                ariaLabel="불러온 뒤 예시"
                            />
                        </Example>
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="로딩 코드 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="데이터 연결">
            <GuideSubBlockGroup>
                <GuideSubBlock title="데이터 · 색">
                    <GuideBulletList items={DATA_ITEMS} />
                    <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="K-BIGx PDF 템플릿에서"
                    description={
                        <>
                            <code>colors</code> 에 kbx 토큰을 넘기고 스켈레톤 없이 그립니다.
                            <br />
                            진단브리핑 기업 보유기술(<code>areaHeight</code> 387)과 신용/재무정보 신용/담보 비중(
                            <code>areaHeight</code> 330, 건수 없음)에 씁니다.
                            <br />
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
                            {' · '}
                            <Link
                                href="/corp/k-bigx-report/innovation-growth-report/report-print?sections=credit-finance"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={LINK_CLASS}
                            >
                                K-BIGx 보고서 PDF 템플릿 신용/재무정보
                                <span className="sr-only"> (새 창)</span>
                            </Link>
                        </>
                    }
                >
                    <CodeBlock code={PRINT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="비중을 어디에 어떻게 적는지로 나눕니다.">
            <Table caption="비중 차트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>data</code> · <code>ariaLabel</code> 이 필수입니다. 나머지 div 속성은 바깥 상자로 넘어갑니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="CalloutPieChart · CalloutPieChartSkeleton Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default CalloutPieChartGuidePage
