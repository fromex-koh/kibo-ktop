// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import CodeBlock from '@/components/custom/code-block'
import {toCreditGaugeData} from '@/components/custom/credit-gauge-data'
import {GaugeToneTable} from '@/components/custom/gauge-tone-table'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {SemicircleRatingGauge, type SemicircleRatingData} from '@/components/custom/semicircle-rating-gauge'
import {Table} from '@/components/custom/table'
import {CRI_GRADES} from '@/content/service/cri-grades'
import {RatingScenarioDemo} from './semicircle-rating-gauge-demo'

export const metadata: Metadata = {title: 'SemicircleRatingGauge'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const DETAILS = [
    {label: '평가일자', value: '2022-06-15'},
    {label: '결산일자', value: '2024-08-04'},
]

// 대표 예시 — A0(양호). 색 · 트랙은 toCreditGaugeData 가 붙인다.
const REPORT_DATA = toCreditGaugeData('A0', DETAILS)
const REPORT_LABEL = `기업신용등급 ${REPORT_DATA.label}, ${REPORT_DATA.description}`

const USAGE_CODE = `import {SemicircleRatingGauge} from '@/components/custom/semicircle-rating-gauge'

// data 를 직접 넘기면 채움은 기본 그라데이션(gauge-excellent), 트랙은 gauge-track 입니다.
// K-BIGx 기업신용등급은 '데이터 연결'의 toCreditGaugeData 로 만듭니다(등급 단계 색).
<SemicircleRatingGauge
  title="기업신용등급"
  ariaLabel="기업신용등급 A0, 양호"
  data={{
    label: 'A0',
    description: '양호',
    percentage: 82,
    details: [
      {label: '평가일자', value: '2022-06-15'},
      {label: '결산일자', value: '2024-08-04'},
    ],
  }}
/>`

const DATA_CODE = `import {toCreditGaugeData} from '@/components/custom/credit-gauge-data'

// API 는 등급 코드와 날짜만 줍니다.
// 등급명 · 채움 비율은 CRI 등급표에서, 색은 등급 단계(credit-gauge-<단계>)에서 찾습니다.
const data = toCreditGaugeData(creditRating.gradeCode, [
  {label: '평가일자', value: creditRating.evaluationDate},
  {label: '결산일자', value: creditRating.settlementDate},
])
// → {label: 'BBB+', description: '양호', percentage: …, details: [...],
//    gradient: {from: 'var(--ds-credit-gauge-good-from)', to: 'var(--ds-credit-gauge-good-to)'},
//    trackColor: 'var(--ds-credit-gauge-track)'}

<SemicircleRatingGauge
  data={data}
  title="기업신용등급"
  ariaLabel={\`기업신용등급 \${data.label}, \${data.description}\`}
/>`

const LOADING_CODE = `import {ChartSkeleton} from '@/components/composite/chart-skeleton'

{isLoading ? (
  <ChartSkeleton type="gauge" label="기업신용등급을 불러오는 중입니다." />
) : (
  <SemicircleRatingGauge data={data} title="기업신용등급" ariaLabel={…} />
)}`

// 색표 — 기업신용등급 색 8단계(credit-gauge-<단계>). 평가제외(NR)는 원호를 채우지 않아 색이 없다.
const TONE_CASES = [
    {label: '우량', detail: 'AAA+ · AA+ · AA0 · AA-', name: 'prime'},
    {label: '양호', detail: 'A+ ~ BBB-', name: 'good'},
    {label: '보통', detail: 'BB+ ~ B-', name: 'fair'},
    {label: '보통이하', detail: 'CCC+ · CCC0 · CCC-', name: 'subfair'},
    {label: '낮음', detail: 'CC+', name: 'low'},
    {label: '매우낮음', detail: 'C+', name: 'verylow'},
    {label: '위험', detail: 'D', name: 'risk'},
    {label: '유보', detail: 'R', name: 'hold'},
] as const

const CRI_COLUMNS = [
    {key: 'grade', header: 'CRI 등급', align: 'start', rowHeader: true},
    {key: 'name', header: '등급명(게이지 설명)', align: 'start'},
    {key: 'percentage', header: '채움 비율', align: 'end'},
    {key: 'definition', header: '등급정의', align: 'start', wrap: true},
] as const

const CRI_ROWS = CRI_GRADES.map((item) => ({
    key: item.grade,
    cells: [item.grade, item.name, `${toCreditGaugeData(item.grade).percentage}%`, item.definition],
}))

// 끝 등급 · 긴 등급명 · 등급이 매겨지지 않은 경우 · 표에 없는 코드 · 빈 값 · 목록 유무.
const SPECIAL_CASES: Array<{title: string; description: string; data: SemicircleRatingData}> = [
    {
        title: '최상위 등급 (AAA+)',
        description: '네 글자 등급 · 등급명 "최우량". 원호 끝까지 찹니다.',
        data: toCreditGaugeData('AAA+', DETAILS),
    },
    {
        title: '최하위 평가 등급 (D)',
        description: '맨 아래 등급도 한 단계(약 5%)만큼 차서 원호 끝이 보입니다.',
        data: toCreditGaugeData('D', DETAILS),
    },
    {
        title: '긴 등급명 (CCC0)',
        description: '가장 긴 등급명 "보통 이하"도 원호 안쪽 폭 안에 들어갑니다.',
        data: toCreditGaugeData('CCC0', DETAILS),
    },
    {
        title: '평가 유보 (R)',
        description: '등급 순위 밖이라 원호를 절반(50%)만 유보 색으로 채웁니다.',
        data: toCreditGaugeData('R', DETAILS),
    },
    {
        title: '평가 제외 (NR)',
        description: '원호를 채우지 않고(트랙만) 등급명 "평가 제외"만 보입니다.',
        data: toCreditGaugeData('NR', DETAILS),
    },
    {
        title: '표에 없는 코드 (예: A)',
        description:
            '채움 없이 받은 코드와 "등급 코드 확인 필요"를 보이고, 개발 모드 콘솔에 올바른 예를 경고합니다. API 값이나 매핑을 확인하세요.',
        data: toCreditGaugeData('A', DETAILS),
    },
    {
        title: '등급 코드가 빈 값',
        description: "등급 자리에 '-' 만 두고 트랙만 그립니다. 빈 날짜 값도 '-' 입니다.",
        data: toCreditGaugeData('', [
            {label: '평가일자', value: ''},
            {label: '결산일자', value: '2024-08-04'},
        ]),
    },
    {
        title: '날짜 목록이 없는 경우',
        description: 'details 가 비면 목록 없이 원호만 둡니다.',
        data: toCreditGaugeData('A0'),
    },
]

const specialCaseLabel = (data: SemicircleRatingData) =>
    data.description ? `기업신용등급 ${data.label}, ${data.description}` : '기업신용등급 정보가 없습니다.'

const CHOICE_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'shows', header: '보여 주는 값', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'semicircle-rating',
        cells: [
            <code key="component">SemicircleRatingGauge</code>,
            '등급 + 채움 비율 + 날짜 목록',
            '채움 비율과 색을 data 로 받습니다. 원호(md) 아래에 기준일 목록이 붙습니다.',
        ],
    },
    {
        key: 'grade-scale',
        cells: [
            <Link key="component" href="/component-guide/grade-scale-gauge" className={LINK_CLASS}>
                GradeScaleGauge
            </Link>,
            '현재 등급 + 전체 등급 척도',
            '채움이 등급 순번에서 계산되고 색은 등급 칸이 정합니다.',
        ],
    },
    {
        key: 'grade-arc',
        cells: [
            <Link key="component" href="/component-guide/grade-arc-gauge" className={LINK_CLASS}>
                GradeArcGauge
            </Link>,
            '등급의 자리',
            '인쇄용 리포트의 작은 반원이며 날짜 목록이 없습니다.',
        ],
    },
    {
        key: 'score-gauge',
        cells: [
            <Link key="component" href="/component-guide/score-gauge" className={LINK_CLASS}>
                ScoreGauge
            </Link>,
            '0~100 점수 + 상태',
            '같은 원호의 큰 크기(lg)이며 상태 색을 씁니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        원호는 <code>role=&quot;img&quot;</code> 이고 <code>ariaLabel</code> 이 이름입니다.
        <br />
        숨김 문단이 <code>title</code> · 등급 · 설명을 한 번 더 읽어 줍니다[5.1.1].
    </>,
    <>
        날짜 목록은 <code>dl</code> 로 이름과 값이 짝지어 읽힙니다[7.3.1].
    </>,
    <>등급이 글자로도 있어 색만으로 뜻을 전하지 않습니다[5.3.1].</>,
    <>
        원호가 차오르는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className={LINK_CLASS}>
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
    <>
        recharts 키보드 탐색 층(<code>accessibilityLayer</code>)은 끕니다[8.1.1].
    </>,
]

const PROPS_ITEMS = [
    [
        'SemicircleRatingGauge',
        'data',
        '등급 · 설명 · 채움 비율 · 날짜 목록 · 색입니다.',
        '필수',
        'SemicircleRatingData',
    ],
    ['SemicircleRatingGauge', 'title', '숨김 문단에서 읽을 게이지 이름입니다(예: 기업신용등급).', '필수', 'string'],
    [
        'SemicircleRatingGauge',
        'ariaLabel',
        '원호(role="img")의 이름입니다. 등급과 설명을 한 문장으로 넘깁니다.',
        '필수',
        'string',
    ],
    [
        'SemicircleRatingGauge',
        'className · div props',
        '바깥 div 에 전달됩니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
    ['SemicircleRatingData', 'label', '가운데에 크게 서는 등급입니다(예: A0 · BBB+).', '필수', 'string'],
    ['SemicircleRatingData', 'description', '등급 아래 설명입니다. 빈 문자열이면 숨깁니다.', '필수', 'string'],
    [
        'SemicircleRatingData',
        'percentage',
        '채움 비율(0~100)입니다. 범위 밖은 끝으로 맞추고, 0 보다 크면 둥근 끝 두 개만큼은 그립니다.',
        '필수',
        'number',
    ],
    [
        'SemicircleRatingData',
        'details',
        '원호 아래 목록입니다. 비우면 목록을 두지 않습니다.',
        '필수',
        'RatingGaugeDetail[]',
    ],
    [
        'SemicircleRatingData',
        'gradient',
        '채움 그라데이션(from · to, var(--ds-*))입니다. 없으면 gauge-excellent-from → -to.',
        'undefined',
        '{from: string; to: string}',
    ],
    ['SemicircleRatingData', 'trackColor', '빈 트랙 색(var(--ds-*))입니다. 없으면 gauge-track.', 'undefined', 'string'],
    ['RatingGaugeDetail', 'label · value', '목록의 이름과 값입니다(예: 평가일자 · 2022-06-15).', '필수', 'string'],
] as const

const SemicircleRatingGaugeGuidePage = () => (
    <GuidePageShell
        title="SemicircleRatingGauge"
        description="등급을 위가 열린 굵은 원호로 채우고, 가운데에 등급 · 설명, 아래에 기준 날짜 목록을 두는 게이지입니다."
        related={[
            '/component-guide/arc-gauge',
            '/component-guide/score-gauge',
            '/component-guide/grade-scale-gauge',
            '/component-guide/grade-arc-gauge',
            '/component-guide/chart-reveal',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    채움은 <code>data.percentage</code>, 색은 <code>data.gradient</code> 가 정합니다.
                    <br />
                    원호는 ArcGauge(md · 지름 260)가 그리고, 폭이 260 보다 좁으면 원호와 글자가 같은 비율로 줄어듭니다.
                    <br />
                    날짜 목록은 원호 아래 8 간격, 가운데 정렬 한 줄씩입니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card max-w-96 rounded-sm border p-6">
                <SemicircleRatingGauge data={REPORT_DATA} title="기업신용등급" ariaLabel={REPORT_LABEL} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    K-BIGx 기업신용등급은 등급 단계(우량 ~ 위험 · 유보)마다 색이 다릅니다.
                    <br />
                    라이트는 시작 색 → 끝 색 그라데이션, 다크는 단계마다 단색입니다. 트랙은{' '}
                    <code>credit-gauge-track</code> 입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="등급 단계 색"
                    description={
                        <>
                            단계는 <code>getCriGradeBand</code>, 색 값은 <code>credit-gauge-*</code> 토큰이 단일
                            소스입니다.
                        </>
                    }
                >
                    <GaugeToneTable
                        caption="기업신용등급 게이지 색"
                        labelHeader="단계"
                        detailHeader="등급"
                        cases={TONE_CASES}
                        tokenPrefix="credit-gauge"
                    />
                </GuideSubBlock>
                <GuideSubBlock
                    title="등급별"
                    description="버튼으로 CRI 24개 등급을 바꿔 채움 비율 · 색 · 등급명 · 등급정의를 확인합니다."
                >
                    <div className="bg-surface border-border overflow-hidden rounded-xl border p-4 sm:p-6">
                        <RatingScenarioDemo />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="CRI 등급표"
                    description={
                        <>
                            등급명 · 채움 비율의 단일 소스는 <code>content/service/cri-grades.ts</code> 입니다.
                            <br />
                            평가 등급 22개(AAA+ ~ D)는 100 → 약 5 로 고르게 나눠 채웁니다. R 은 50%, NR 은 0% 입니다.
                        </>
                    }
                >
                    <Table caption="CRI 등급 정의 및 등급명" columns={CRI_COLUMNS} rows={CRI_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description="비율 · 글자 길이 · 목록 유무 · 폭이 달라도 컴포넌트가 처리합니다. 받은 값을 그대로 넣습니다."
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="특이한 값">
                    <ul className="grid list-none gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {SPECIAL_CASES.map((item) => (
                            <li key={item.title} className="flex flex-col gap-2">
                                <p className="typo-body-xl-bold text-foreground">{item.title}</p>
                                <p className="typo-body-m-regular text-label-foreground">{item.description}</p>
                                <SemicircleRatingGauge
                                    data={item.data}
                                    title="기업신용등급"
                                    ariaLabel={specialCaseLabel(item.data)}
                                />
                            </li>
                        ))}
                        <li className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">좁은 폭 (200)</p>
                            <p className="typo-body-m-regular text-label-foreground">
                                원호와 가운데 글자가 같은 비율로 함께 줄어듭니다.
                            </p>
                            <SemicircleRatingGauge
                                data={toCreditGaugeData('AA0', DETAILS)}
                                title="기업신용등급"
                                ariaLabel="기업신용등급 AA0, 우량"
                                className="max-w-50"
                            />
                        </li>
                    </ul>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            로딩 prop 이 없어 같은 자리에 <code>ChartSkeleton type=&quot;gauge&quot;</code> 를 둡니다.
                            <br />
                            같은 원호 경로와 가운데 · 목록 줄을 써서 불러온 뒤 자리가 흔들리지 않습니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러오는 중</p>
                            <ChartSkeleton type="gauge" label="기업신용등급을 불러오는 중입니다." />
                        </div>
                        <div className="flex flex-col gap-2">
                            <p className="typo-body-xl-bold text-foreground">불러온 뒤</p>
                            <SemicircleRatingGauge data={REPORT_DATA} title="기업신용등급" ariaLabel={REPORT_LABEL} />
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
                    API 는 등급 코드와 날짜만 줍니다.
                    <br />
                    <code>toCreditGaugeData(코드, 날짜 목록)</code> 가 등급명 · 채움 비율 · 단계 색 · 트랙을 붙여 data
                    를 만듭니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="채움을 어떻게 정하는지와 날짜 목록이 필요한지로 고릅니다.">
            <Table caption="등급 · 점수 원호 게이지 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="SemicircleRatingGauge Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SemicircleRatingGaugeGuidePage
