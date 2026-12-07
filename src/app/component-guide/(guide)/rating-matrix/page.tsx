// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {ChartSkeleton} from '@/components/composite/chart-skeleton'
import {EmptyState} from '@/components/composite/empty-state'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {RatingMatrix, type RatingMatrixRow} from '@/components/custom/rating-matrix'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'RatingMatrix'}

const REPORT_ROWS: RatingMatrixRow[] = [
    {id: 'sales-growth', label: '매출액증가율', rating: 'poor'},
    {id: 'operating-margin', label: '영업이익률', rating: 'normal'},
    {id: 'equity-ratio', label: '자기자본비율', rating: 'good'},
    {id: 'asset-turnover', label: '총자본회전율', rating: 'excellent'},
    {id: 'cash-flow', label: '현금흐름', rating: 'weak'},
]

const LONG_LABEL_ROWS: RatingMatrixRow[] = [
    {id: 'long-1', label: '매출액 증가율 (전년 대비)', rating: 'poor'},
    {id: 'long-2', label: '총자본회전율', rating: 'excellent'},
    {id: 'long-3', label: '이자보상배율(영업이익 기준)', rating: 'normal'},
]

// 일부 항목만 등급이 없는 경우 — 줄 이름은 두고 단계 칸마다 '-'.
const PARTIAL_ROWS: RatingMatrixRow[] = [
    {id: 'sales-growth', label: '매출액증가율', rating: 'poor'},
    {id: 'operating-margin', label: '영업이익률', rating: 'normal'},
    {id: 'equity-ratio', label: '자기자본비율', rating: 'good'},
    {id: 'asset-turnover', label: '총자본회전율', rating: null},
    {id: 'cash-flow', label: '현금흐름', rating: null},
]

const ALL_LEVEL_ROWS: RatingMatrixRow[] = [
    {id: 'all-weak', label: '취약', rating: 'weak'},
    {id: 'all-poor', label: '미흡', rating: 'poor'},
    {id: 'all-normal', label: '보통', rating: 'normal'},
    {id: 'all-good', label: '양호', rating: 'good'},
    {id: 'all-excellent', label: '우수', rating: 'excellent'},
]

const USAGE_CODE = `import {RatingMatrix, type RatingMatrixRow} from '@/components/custom/rating-matrix'

// rating: weak(취약) · poor(미흡) · normal(보통) · good(양호) · excellent(우수)
const rows: RatingMatrixRow[] = [
  {id: 'sales-growth', label: '매출액증가율', rating: 'poor'},
  {id: 'operating-margin', label: '영업이익률', rating: 'normal'},
]

<RatingMatrix ariaLabel="재무비율진단 — 항목별 수준" rows={rows} />`

const DATA_CODE = `// API 의 등급 이름을 rating 값으로 바꿔 넘긴다.
const RATING_BY_NAME = {취약: 'weak', 미흡: 'poor', 보통: 'normal', 양호: 'good', 우수: 'excellent'} as const

const rows: RatingMatrixRow[] = ratiosFromApi.map((item) => ({
  id: item.code,
  label: item.name,
  rating: RATING_BY_NAME[item.levelName] ?? null,
}))`

const EMPTY_CODE = `import {RATING_LEVELS, RatingMatrix} from '@/components/custom/rating-matrix'
import {EmptyState} from '@/components/composite/empty-state'

// 항목 줄은 고정(재무비율진단 5줄)으로 두고, 등급이 없는 줄은 rating: null — 단계 칸마다 '-'.
const rows = RATIO_INDICATORS.map((item) => ({
  ...item,
  rating: ratios.find((row) => row.label === item.label)?.rating ?? null,
}))
// 다섯 단계 중 하나라도 있는지 — 모든 줄이 '-' 이면 표 대신 같은 높이의 빈 상태(사용처에서 분기).
const hasRatios = rows.some((row) => RATING_LEVELS.some((level) => level.id === row.rating))

{hasRatios ? <RatingMatrix ariaLabel="재무비율진단 — 항목별 수준" rows={rows} /> : <EmptyState className="min-h-61" />}`

const LOADING_CODE = `import {ChartSkeleton} from '@/components/composite/chart-skeleton'

<ChartSkeleton type="matrix" label="재무비율진단을 불러오는 중입니다." />`

// 등급별 표시 원 색 — tokens.json semantic.rating-marker-*.
const LEVEL_COLUMNS = [
    {key: 'level', header: '등급', align: 'start', rowHeader: true},
    {key: 'rating', header: 'rating', align: 'start'},
    {key: 'token', header: '색 클래스', align: 'start'},
    {key: 'light', header: '라이트', align: 'start'},
    {key: 'dark', header: '다크', align: 'start'},
] as const

const LEVEL_ROWS = [
    ['weak', '취약', 'gray.700', 'gray.500'],
    ['poor', '미흡', 'error.500', 'error.500'],
    ['normal', '보통', 'orange.500', 'orange.600'],
    ['good', '양호', 'mint.700', 'mint.700'],
    ['excellent', '우수', 'blue.500', 'blue.500'],
].map(([rating, level, light, dark]) => ({
    key: rating,
    cells: [level, <code key="rating">{rating}</code>, <code key="token">bg-rating-marker-{rating}</code>, light, dark],
}))

const A11Y_ITEMS = [
    <>
        <code>caption</code>(<code>ariaLabel</code>)과 <code>th scope=&quot;col|row&quot;</code> 로 구조화한 데이터
        표입니다[7.3.2].
    </>,
    <>
        색 원은 숨기고, 표시 칸마다 &quot;항목: 등급&quot; 글자를 스크린리더용으로 둡니다.
        <br />
        색만으로 등급을 전하지 않습니다[5.3.1].
    </>,
    <>
        표시 원은 위 줄부터 차례로 커지며 나타납니다(0.6초 · 줄마다 80ms 간격).
        <br />
        움직이는 시점은{' '}
        <Link href="/component-guide/chart-reveal" className="text-primary-strong underline underline-offset-4">
            ChartReveal
        </Link>{' '}
        규칙을 따르고, 동작 줄이기 설정이면 움직이지 않습니다[6.3.1].
    </>,
]

const PROPS_ITEMS = [
    ['RatingMatrix', 'rows', '항목 목록입니다. 넘긴 순서대로 줄이 섭니다.', '필수', 'readonly RatingMatrixRow[]'],
    ['RatingMatrix', 'ariaLabel', '표 이름입니다. 스크린리더용 caption 으로 들어갑니다.', '필수', 'string'],
    [
        'RatingMatrix',
        'className · div props',
        '바깥 div 의 네이티브 속성을 전달합니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
    ['RatingMatrixRow', 'id', '항목 식별자입니다. key 로 쓰이므로 고유해야 합니다.', '필수', 'string'],
    ['RatingMatrixRow', 'label', '항목 이름입니다(줄 머리 칸).', '필수', 'string'],
    [
        'RatingMatrixRow',
        'rating',
        "표시할 등급입니다. null 이면 단계 칸마다 '-' 입니다.",
        '필수',
        "'weak' | 'poor' | 'normal' | 'good' | 'excellent' | null",
    ],
] as const

const RatingMatrixGuidePage = () => (
    <GuidePageShell
        title="RatingMatrix"
        description="지표마다 다섯 단계(취약 · 미흡 · 보통 · 양호 · 우수) 중 한 칸에 색 원 체크를 두는 표입니다."
        related={['/component-guide/chart-reveal', '/component-guide/skeleton', '/component-guide/empty-state']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    항목 칸과 등급 5칸으로 이루어집니다. 항목마다 <code>rating</code> 칸에 원이 표시됩니다.
                    <br />
                    K-BIGx 기업혁신성장 보고서의 &quot;재무비율진단&quot; 카드에서 씁니다.
                </>
            }
        >
            <div className="border-subtle-3 bg-card max-w-96 rounded-sm border p-6">
                <RatingMatrix ariaLabel="재무비율진단 — 항목별 수준" rows={REPORT_ROWS} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형" description="항목명 길이와 폭이 달라도 컴포넌트가 배치를 맞춥니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="긴 항목명"
                    description="항목 칸 안에서 어절 단위로 줄바꿈되고, 같은 줄의 칸 높이도 함께 늘어납니다."
                >
                    <RatingMatrix ariaLabel="긴 항목명" rows={LONG_LABEL_ROWS} className="max-w-96" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="좁은 폭"
                    description={
                        <>
                            항목 칸은 모바일 80px · <code>md</code> 이상 100px 입니다.
                            <br />
                            등급 칸이 나머지 폭을 똑같이 나눕니다.
                        </>
                    }
                >
                    <RatingMatrix ariaLabel="좁은 폭" rows={REPORT_ROWS} className="max-w-70" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="등급별 표시"
                    description={
                        <>
                            원 색은 시맨틱 토큰 <code>rating-marker-*</code> 입니다.
                            <br />흰 체크가 올라가므로 다크에서도 짙은 색을 유지합니다.
                        </>
                    }
                >
                    <RatingMatrix ariaLabel="모든 등급" rows={ALL_LEVEL_ROWS} className="max-w-96" />
                    <Table caption="등급별 표시 원 색" columns={LEVEL_COLUMNS} rows={LEVEL_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="등급이 없을 때"
                    description={
                        <>
                            일부 항목만 없으면 줄 이름은 두고 단계 칸마다 &apos;-&apos; 입니다(<code>rating: null</code>
                            ).
                            <br />
                            모든 줄이 &apos;-&apos; 면 표 대신 같은 높이의 <code>EmptyState</code> 를 둡니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <RatingMatrix ariaLabel="등급이 일부 없는 예" rows={PARTIAL_ROWS} className="max-w-96" />
                        <EmptyState className="border-subtle-3 min-h-61 rounded-sm border" />
                    </div>
                </GuideSubBlock>
                <GuideSubBlock
                    title="불러오는 중"
                    description={
                        <>
                            데이터를 기다리는 동안 같은 자리에 <code>ChartSkeleton type=&quot;matrix&quot;</code> 를
                            둡니다.
                        </>
                    }
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <ChartSkeleton type="matrix" label="재무비율진단을 불러오는 중입니다." />
                        <RatingMatrix ariaLabel="불러온 뒤의 재무비율진단" rows={REPORT_ROWS} />
                    </div>
                    <CodeBlock code={LOADING_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    API 의 등급 이름을 <code>rating</code> 값으로 바꿔 넘깁니다.
                    <br />
                    다섯 단계 밖의 값은 <code>null</code> 로 넘겨 &apos;-&apos; 로 보입니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
            <CodeBlock code={EMPTY_CODE} language="tsx" copyLabel="빈 상태 코드 복사" />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    표 구조와 대체 텍스트는 컴포넌트가 처리합니다. 사용처는 알맞은 <code>ariaLabel</code> 만 넘기면
                    됩니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="RatingMatrix Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RatingMatrixGuidePage
