// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {EmptyState} from '@/components/composite/empty-state'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'

export const metadata: Metadata = {title: 'EmptyState'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {EmptyState} from '@/components/composite/empty-state'

{items.length ? (
  <ul>…</ul>
) : (
  <EmptyState title="검색내역이 없습니다." className="bg-card min-h-52 rounded-lg" />
)}`

const OPTION_CODE = `<EmptyState
  title="등록된 문의가 없습니다."
  description="궁금한 점이 있으면 1:1 문의를 남겨 주세요."
  action={<Button size="md">문의 등록</Button>}
/>`

const NO_ICON_CODE = `{/* icon={null} — 아이콘 없이 문구만 */}
<EmptyState icon={null} title="선택한 기간에 해당하는 내역이 없습니다." className="min-h-0 py-10" />`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'empty-state',
        cells: ['결과가 없음', <code key="component">EmptyState</code>, '안내 문구 · 아이콘 · 선택 액션을 보입니다.'],
    },
    {
        key: 'loading-state',
        cells: [
            '불러오는 중',
            <Link key="component" href="/component-guide/loading-state" className={LINK_CLASS}>
                LoadingState
            </Link>,
            '같은 자리 · 모양이라 로딩이 끝난 뒤 바꿔 끼워도 레이아웃이 흔들리지 않습니다.',
        ],
    },
    {
        key: 'private-content',
        cells: [
            '값은 있지만 보여 줄 수 없음',
            <Link key="component" href="/component-guide/private-content" className={LINK_CLASS}>
                PrivateContent
            </Link>,
            '흐린 자리 표시로 원래 자리의 모양을 남기고 비공개 안내를 띄웁니다.',
        ],
    },
] as const

const REPORT_ITEMS = [
    <>
        <Link href="/component-guide/percentage-donut-chart" className={LINK_CLASS}>
            PercentageDonutChart
        </Link>{' '}
        — 컴포넌트가 스스로 빈 상태를 둡니다(사용처 분기 없음).
    </>,
    <>
        <Link href="/component-guide/word-cloud" className={LINK_CLASS}>
            WordCloud
        </Link>{' '}
        — 사용처에서 분기합니다. 키워드가 0개면 WordCloud 대신 같은 <code>min-h-*</code> 의 <code>EmptyState</code> 를
        둡니다.
    </>,
    <>
        고정 줄 수 표(경영진 · 주주 현황 5줄) — 0건이면 5줄 높이(<code>min-h-56</code>)의 빈 상태입니다.
        <br />
        1건 이상이면 남는 줄을 &apos;-&apos; 로 채웁니다.
    </>,
    <>
        수치 칸(관련 기업 및 특허 현황 · 정부 R&amp;D 사업 현황)은 빈 상태를 쓰지 않습니다.
        <br />
        칸은 두고 값만 &apos;-&apos;(단위 없음)로 둡니다. 실제 0 은 &apos;0건&apos; 으로 구분합니다.
    </>,
    <>
        <Link href="/component-guide/score-gauge" className={LINK_CLASS}>
            ScoreGauge
        </Link>{' '}
        ·{' '}
        <Link href="/component-guide/rank-pyramid-chart" className={LINK_CLASS}>
            RankPyramidChart
        </Link>{' '}
        — 점수 · 순위가 숫자가 아니면 컴포넌트가 &apos;-&apos; 로 그립니다(빈 상태 없이 모양 유지).
        <br />
        요약 문장은 사용처에서 &apos;기술신용평가(TCB) 이력이 없어 산출 불가합니다.&apos; 로 바꿉니다.
    </>,
    <>
        신용/재무 현황 — 기업신용등급 · 부문별 비교 · 최근 3개년 재무 현황은 모두 비면 빈 상태, 일부만 비면 그 칸만
        &apos;-&apos; 입니다.
        <br />
        <Link href="/component-guide/rating-matrix" className={LINK_CLASS}>
            재무비율진단
        </Link>
        은 5줄을 늘 두고 없는 줄은 &apos;-&apos;, 5줄 모두 &apos;-&apos; 면 빈 상태입니다(PDF 템플릿도 같은 규칙).
    </>,
    <>
        Tech-Index — 표준정보 비교는 분포 곡선을 두고 점만 숨기며, 전체 평균은 &apos;-&apos;, 요약 상자는 &apos;표준정보
        비교 결과가 없습니다.&apos; 입니다.
        <br />
        부문별 지표 비교(2장) · 4대 혁신역량(4장) 카드는 제목을 늘 두고, 값이 없는 카드만 그래프 대신 빈 상태(그래프
        높이 그대로)입니다.
        <br />
        막대 일부만 비면 그 자리를 &apos;-&apos; 로 둡니다.
    </>,
]

const A11Y_ITEMS = [
    <>
        <code>role=&quot;status&quot;</code> · <code>aria-live=&quot;polite&quot;</code> 로 조회 결과가 없음을
        알립니다[8.2.1].
    </>,
    <>
        아이콘은 장식이라 <code>aria-hidden</code> 입니다. 뜻은 문구가 전합니다[5.1.1].
    </>,
]

const PROPS_ITEMS = [
    ['EmptyState', 'title', '안내 문구입니다.', "'조회된 데이터가 없습니다.'", 'ReactNode'],
    ['EmptyState', 'description', '문구 아래 설명입니다. 넘길 때만 나옵니다.', 'undefined', 'ReactNode'],
    ['EmptyState', 'icon', '문구 위 아이콘입니다. null 이면 아이콘을 두지 않습니다.', '<CircleAlert />', 'ReactNode'],
    ['EmptyState', 'action', '설명 아래 버튼 자리입니다. 넘길 때만 나옵니다.', 'undefined', 'ReactNode'],
    ['EmptyState', 'className', '카드 면 · 모서리 · 높이처럼 자리에서 정할 클래스입니다.', 'undefined', 'string'],
    [
        'EmptyState',
        '...props',
        '나머지 div 속성을 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'title'>",
    ],
] as const

const EmptyStateGuidePage = () => (
    <GuidePageShell
        title="EmptyState"
        description="목록이나 검색 결과에 보여 줄 데이터가 없을 때 그 자리를 대신하는 안내 영역입니다."
        related={['/component-guide/loading-state', '/component-guide/skeleton', '/component-guide/private-content']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    최소 높이는 <code>min-h-90</code>(360px)입니다.
                    <br />
                    카드 면 · 모서리는 컴포넌트가 갖지 않고 사용처가 <code>className</code> 으로 줍니다.
                </>
            }
        >
            <EmptyState title="검색내역이 없습니다." className="bg-card min-h-52 rounded-lg" />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="설명과 액션"
                    description={
                        <>
                            <code>description</code> 과 <code>action</code> 은 넘길 때만 나옵니다.
                        </>
                    }
                >
                    <EmptyState
                        title="등록된 문의가 없습니다."
                        description="궁금한 점이 있으면 1:1 문의를 남겨 주세요."
                        action={
                            <Button type="button" size="md">
                                문의 등록
                            </Button>
                        }
                        className="bg-card rounded-lg"
                    />
                    <CodeBlock code={OPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="아이콘 없음 · 좁은 자리"
                    description={
                        <>
                            <code>icon={'{null}'}</code> 이면 아이콘을 빼고, 좁은 자리는 <code>min-h-0 py-10</code> 으로
                            높이를 줄입니다.
                        </>
                    }
                >
                    <EmptyState
                        icon={null}
                        title="선택한 기간에 해당하는 내역이 없습니다."
                        className="bg-card min-h-0 rounded-lg py-10"
                    />
                    <CodeBlock code={NO_ICON_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    K-BIGx 웹 보고서의 차트 · 표 자리는 데이터가 없으면 같은 높이의 빈 상태로 둡니다.
                    <br />
                    카드 높이와 옆 카드와의 줄이 흔들리지 않습니다.
                </>
            }
        >
            <GuideBulletList items={REPORT_ITEMS} />
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="EmptyState · LoadingState · PrivateContent 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="모든 속성이 선택입니다.">
            <PropsTable items={PROPS_ITEMS} caption="EmptyState Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default EmptyStateGuidePage
