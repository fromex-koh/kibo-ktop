// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {PeerItemBarTable, type PeerItemBarColumn} from '@/components/custom/peer-item-bar-table'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'PeerItemBarTable'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
// 예시 표는 보고서 본문 폭(A4 794 - 좌우 여백 40 × 2 = 714)까지만 늘린다 — 가이드 카드 폭으로 늘리면
// 칸이 넓어져 막대가 왼쪽으로 쏠려 보이고, 실제 화면(칸 약 81)과 모양이 달라진다.
const REPORT_WIDTH_CLASS = 'max-w-[calc(var(--container-report)-var(--spacing)*20)]'

const USAGE_CODE = `import {PeerItemBarTable} from '@/components/custom/peer-item-bar-table'

<PeerItemBarTable
  caption="PEER GROUP(업종) 세부항목비교 — 항목별 신청기업과 PEER 평균"
  columns={[
    {id: 'industry-experience', label: '동업종 경험수준', unit: '년', ticks: [0, 10, 20, 30], applicant: 16.3, average: 10.5, fractionDigits: 1},
    {id: 'executives', label: '경영진수', unit: '명', ticks: [0, 5, 10], applicant: 4, average: 3.2, fractionDigits: 0},
    // …항목 수만큼
  ]}
/>`

const COLUMNS: readonly PeerItemBarColumn[] = [
    {
        id: 'industry-experience',
        label: '동업종 경험수준',
        unit: '년',
        ticks: [0, 10, 20, 30],
        applicant: 16.3,
        average: 10.5,
        fractionDigits: 1,
    },
    {id: 'executives', label: '경영진수', unit: '명', ticks: [0, 5, 10], applicant: 4, average: 3.2, fractionDigits: 0},
    {
        id: 'technical-staff',
        label: '기술인력수',
        unit: '명',
        ticks: [0, 20, 40, 60],
        applicant: 42,
        average: 25.5,
        fractionDigits: 0,
    },
    {
        id: 'patents',
        label: '등록 특허수',
        unit: '건',
        ticks: [0, 5, 10, 15],
        applicant: 6,
        average: 3.5,
        fractionDigits: 0,
    },
    {
        id: 'production-quality',
        label: '생산 및 품질관리',
        unit: '점',
        ticks: [0, 50, 100],
        applicant: 82,
        average: 61.5,
        fractionDigits: 1,
    },
    {
        id: 'market-competition',
        label: '시장경쟁',
        unit: '점',
        ticks: [0, 50, 100],
        applicant: 74,
        average: 58.3,
        fractionDigits: 1,
    },
    {
        id: 'external-funding',
        label: '외부자금',
        unit: '백만원',
        ticks: [0, 1000, 2000, 3000],
        applicant: 1850,
        average: 1120,
        fractionDigits: 0,
    },
    {
        id: 'return-on-investment',
        label: '투자수익률',
        unit: '%',
        ticks: [0, 10, 20, 30],
        applicant: 18.4,
        average: 12.7,
        fractionDigits: 1,
    },
]

const BAR_CELL_ITEMS = [
    <>막대는 칸 바닥선에 붙고, 높이는 그 칸의 마지막 눈금을 100% 로 잡습니다. 넘는 값은 100% 에서 멈춥니다.</>,
    <>
        눈금 숫자는 칸 왼쪽에서 3 띄우고 가장 긴 숫자에 맞춰 오른쪽 정렬합니다.
        <br />0 은 바닥선 위에 앉고, 눈금은 정수로 적습니다.
    </>,
    <>막대는 숫자에서 10 띄우고, 칸이 좁으면 4 까지 줄어듭니다. 막대 두께 12 · 사이 6 입니다.</>,
    <>
        색은 신청기업 <code>bg-primary</code> · PEER 평균 <code>bg-navy-200</code> 입니다.
        <br />
        범례는 포함되지 않아 구획 제목 줄에 따로 둡니다.
    </>,
]

const CHOICE_COLUMNS = [
    {key: 'case', header: '표현할 값', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
] as const

const CHOICE_ROWS = [
    {
        key: 'item',
        cells: ['단위가 서로 다른 항목을 열마다 따로 눈금을 두고 비교', <code key="c">PeerItemBarTable</code>],
    },
    {
        key: 'column',
        cells: [
            '단위가 같은 값을 점수 눈금 하나에 비교',
            <Link key="c" href="/component-guide/peer-column-chart" className={LINK_CLASS}>
                PeerColumnChart
            </Link>,
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        데이터 표라 숨김 <code>caption</code> 과 <code>th scope</code>(열 · 줄)를 씁니다[7.3.2].
    </>,
    <>
        막대와 눈금은 그림이라 <code>aria-hidden</code> 으로 숨기고, 같은 값을 아래 두 줄의 수치로 읽습니다.
        <br />
        색만으로 구분하지 않도록 줄 이름(신청기업 · PEER 평균)을 함께 둡니다[5.3.1].
    </>,
    <>마우스 반응과 움직임이 없습니다.</>,
]

const PROPS_ITEMS = [
    [
        'PeerItemBarTable',
        'columns',
        '항목(열) 목록입니다. 적힌 순서대로 섭니다.',
        '필수',
        'readonly PeerItemBarColumn[]',
    ],
    ['PeerItemBarTable', 'caption', '표 이름입니다. 화면에는 숨기고 스크린리더가 읽습니다.', '필수', 'string'],
    ['PeerItemBarTable', 'applicantLabel', '진한 막대 · 셋째 줄 이름입니다.', "'신청기업'", 'string'],
    ['PeerItemBarTable', 'averageLabel', '옅은 막대 · 넷째 줄 이름입니다.', "'PEER 평균'", 'string'],
    ['PeerItemBarTable', 'isLoading', '불러오는 중입니다. 막대 칸과 수치 칸에 스켈레톤이 섭니다.', 'false', 'boolean'],
    [
        'PeerItemBarTable',
        'className',
        'table 에 덧붙일 클래스입니다. 그 밖의 table 속성도 받습니다.',
        'undefined',
        'string',
    ],
    ['PeerItemBarColumn', 'id', '항목을 구분하는 고유 값입니다.', '필수', 'string'],
    ['PeerItemBarColumn', 'label', '머리 칸 첫 줄 이름입니다.', '필수', 'string'],
    [
        'PeerItemBarColumn',
        'unit',
        "머리 칸 둘째 줄 단위입니다. 괄호는 컴포넌트가 붙입니다('년' → (년)).",
        '필수',
        'string',
    ],
    [
        'PeerItemBarColumn',
        'ticks',
        '그 칸의 눈금입니다. 0 부터 오름차순으로 적고, 마지막 값이 막대 칸 꼭대기(100%)입니다.',
        '필수',
        'readonly number[]',
    ],
    ['PeerItemBarColumn', 'applicant', '신청기업 값입니다.', '필수', 'number'],
    ['PeerItemBarColumn', 'average', 'PEER 평균 값입니다.', '필수', 'number'],
    [
        'PeerItemBarColumn',
        'fractionDigits',
        '수치의 최소 소수 자릿수입니다. 1 이면 82 를 82.0 으로 적습니다. 소수는 최대 한 자리입니다.',
        '필수',
        'number',
    ],
] as const

const PeerItemBarTableGuidePage = () => (
    <GuidePageShell
        title="PeerItemBarTable"
        description="단위가 서로 다른 항목들을 열마다 따로 눈금을 둔 막대와 수치로 견주는 표입니다."
        related={['/component-guide/peer-column-chart']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    투자모형 심층분석의 PEER GROUP(업종) 세부항목비교에 씁니다.
                    <br />
                    줄은 위에서부터 평가항목(이름 · 단위) · 항목별 비교(막대) · 신청기업 · PEER 평균입니다.
                    <br />
                    항목마다 단위와 크기가 달라 눈금(<code>ticks</code>)을 열마다 따로 주고, 가로 구분선 없이 숫자만
                    적습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="예시">
                    <PeerItemBarTable
                        caption="PEER GROUP(업종) 세부항목비교 예시"
                        columns={COLUMNS}
                        className={REPORT_WIDTH_CLASS}
                    />
                    <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="막대 칸">
                    <GuideBulletList items={BAR_CELL_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>isLoading</code> 을 켜면 머리 줄은 그대로 두고 막대 칸과 수치 칸에 스켈레톤이 섭니다.
                </>
            }
        >
            <PeerItemBarTable caption="로딩 예시" columns={COLUMNS} isLoading className={REPORT_WIDTH_CLASS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="견줄 값의 단위로 고릅니다.">
            <Table caption="PEER 비교 차트 선택 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>columns</code> 와 <code>caption</code> 이 필수이고, 열마다 모든 항목이 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="PeerItemBarTable Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PeerItemBarTableGuidePage
