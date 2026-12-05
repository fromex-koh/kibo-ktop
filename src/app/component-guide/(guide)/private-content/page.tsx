// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {PRIVATE_SHORT_LABEL, PrivateCell, PrivateContent} from '@/components/composite/private-content'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {Card, ReportTable, WithUnit} from '@/components/custom/innovation-growth-report-parts'
import {PercentageDonutChart} from '@/components/custom/percentage-donut-chart'
import PropsTable from '@/components/custom/props-table'
import {RatioStackBar} from '@/components/custom/ratio-stack-bar'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'PrivateContent'}

// 자리 표시 값 — 모양만 남기는 임의 값이다(실제 값이 아니다).
const PLACEHOLDER_INSTITUTION_ROWS = ['은행업권', '상호금융업권', '저축은행업권', '카드/캐피탈업권', '대부업권'].map(
    (label, index) => ({id: label, cells: {label, y1: '00.0', y2: '00.0', y3: index % 2 ? '-' : '00.0'}}),
)
const PLACEHOLDER_DONUT = [
    {id: 'a', label: '구분 1', percentage: 50, valueLabel: '00%', color: 'var(--ds-donut-2)'},
    {id: 'b', label: '구분 2', percentage: 25, valueLabel: '00%', color: 'var(--ds-donut-4)'},
    {id: 'c', label: '구분 3', percentage: 25, valueLabel: '00%', color: 'var(--ds-donut-6)'},
]

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {PrivateContent} from '@/components/composite/private-content'

<PrivateContent>
  <Card title="기관별 비중" className="gap-0">
    <WithUnit unit="단위: %">
      {/* 실제 값이 아닌, 모양만 비슷한 임의 값의 표 · 그래프 */}
    </WithUnit>
  </Card>
</PrivateContent>`

const COLUMN_CODE = `import {PRIVATE_SHORT_LABEL, PrivateCell} from '@/components/composite/private-content'

// 가릴 열의 머리 · 값 칸마다 PrivateCell 로 감싸고, 안내(label)는 값 칸 한 곳에만 둔다
<ReportTable
  caption="예시 표"
  columns={[
    {key: 'date', label: '일자'},
    {key: 'amount', label: <PrivateCell>금액</PrivateCell>},
  ]}
  rows={[
    {id: 'row', cells: {date: '2023-11-06', amount: <PrivateCell label={PRIVATE_SHORT_LABEL}>000,000</PrivateCell>}},
  ]}
/>`

const NO_CHILDREN_CODE = `{/* 자리 표시 없이 안내만 — 최소 높이 min-h-24(96px) */}
<PrivateContent className="border-subtle-3 rounded-sm border" />

{/* 긴 안내 — 좁은 자리에서 어절 단위로 접힌다 */}
<PrivateContent
  className="max-w-80"
  label="정보 제공 기관의 요청에 따라 이 항목은 보고서에서 비공개 처리되었습니다."
/>`

const DATA_CODE = `import {PRIVATE_PLACEHOLDER, PrivateContent} from '@/components/composite/private-content'

// 비공개 여부는 API 가 준다. 비공개면 실제 값 대신 임의의 자리 표시 값을 넘긴다
// 가짜 값(칸 '0000-00-00' · 금액 '000,000' · 연도 · 비중 · 금액)은 PRIVATE_PLACEHOLDER 한 곳에서 관리한다
// — K-BIGx 웹 보고서 · PDF 템플릿이 함께 쓴다. 이름 · 색은 쓰는 쪽에서 붙인다.
{institution.isPrivate ? (
  <PrivateContent>
    <InstitutionCard data={INSTITUTION_PLACEHOLDER} />
  </PrivateContent>
) : (
  <InstitutionCard data={institution} />
)}`

const CHOICE_COLUMNS = [
    {key: 'case', header: '가리는 범위', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'private-content',
        cells: [
            '카드 · 표 · 그래프 덩어리 전체',
            <code key="component">PrivateContent</code>,
            '카드 제목까지 가리려면 카드째 감쌉니다. 표 제목처럼 보여 줄 부분은 바깥에 둡니다.',
        ],
    },
    {
        key: 'private-cell',
        cells: [
            '표의 열 하나',
            <code key="component">PrivateCell</code>,
            '그 열의 머리 · 값 칸마다 감쌉니다. 가림 면이 칸 여백까지 덮어 열이 한 덩어리로 보입니다.',
        ],
    },
    {
        key: 'empty-state',
        cells: [
            '값이 없거나 조회 결과가 없음',
            <Link key="component" href="/component-guide/empty-state" className={LINK_CLASS}>
                EmptyState
            </Link>,
            '비공개가 아니라 데이터가 없는 경우입니다. 원래 자리의 모양을 남기지 않습니다.',
        ],
    },
] as const

const SERVICE_ITEMS = [
    <>
        K-BIGx 보고서 신용/재무정보 › 차입금 현황의 카드 3장(기관별 비중 · 신용/담보 비중 · 담보 현황)을 열람 케이스에
        따라 카드째 가립니다.
    </>,
    <>
        K-BIGx PDF 템플릿은 같은 모양 · 같은 안내 문구의 <code>KbxPrivateContent</code>(kbigx-print-parts.tsx)를 씁니다.
        <br />
        열람 케이스별 가림 범위는 웹 보고서와 같습니다.
    </>,
    <>
        기업신용정보 표는 이 컴포넌트로 흐리지 않습니다.
        <br />
        가린 표는 값 줄을 “열람불가(제공 대상 외 정보)” 한 줄로 바꾸고 제목 옆 상태를 뺍니다(웹 · PDF 템플릿 공통).
    </>,
]

const A11Y_ITEMS = [
    <>
        자리 표시는 <code>aria-hidden</code> · <code>inert</code> 로 스크린리더와 키보드에서 빠지고 안내 글만
        읽힙니다[8.2.1].
    </>,
    <>
        <code>label</code> 이 없는 <code>PrivateCell</code> 은 “비공개”를 <code>sr-only</code> 로 읽힙니다.
        <br />
        열의 모든 칸에 안내를 보이면 반복되므로 한 칸에만 둡니다.
    </>,
    <>
        안내 글은 <code>text-foreground</code> 로 흰 가림 면(<code>bg-card/80</code>) 위에서 본문 대비를
        지킵니다[5.3.3].
    </>,
]

const PROPS_ITEMS = [
    [
        'PrivateContent',
        'children',
        '흐리게 깔 자리 표시(임의 값)입니다. 비우면 안내만 나옵니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'PrivateContent',
        'label',
        '안내 글입니다. 좁은 자리는 PRIVATE_SHORT_LABEL(“비공개”)을 넘깁니다.',
        "'정책에 따라 비공개 처리된 정보입니다.'",
        'string',
    ],
    [
        'PrivateContent',
        'className',
        '바깥 div 클래스입니다. 기본 최소 높이는 min-h-24(96px)입니다.',
        'undefined',
        'string',
    ],
    [
        'PrivateContent',
        '...props',
        '나머지 div 속성을 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
    ['PrivateCell', 'children', '칸에 흐리게 깔 자리 표시입니다.', 'undefined', 'ReactNode'],
    [
        'PrivateCell',
        'label',
        '칸 가운데에 보일 안내입니다. 열에서 한 칸에만 넘기고, 없으면 “비공개”가 스크린리더에만 읽힙니다.',
        'undefined',
        'string',
    ],
    ['PrivateCell', 'className', '칸 안에 놓이는 바깥 span 에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const PrivateContentGuidePage = () => (
    <GuidePageShell
        title="PrivateContent"
        description="정책상 보여 줄 수 없는 값을 흐린 자리 표시와 흰 가림 면으로 덮고 안내를 띄웁니다. 원래 자리의 모양(표 · 그래프 · 카드)은 남깁니다."
        related={['/component-guide/empty-state', '/component-guide/kbigx-pdf-template']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    가릴 덩어리를 <code>PrivateContent</code> 로 감쌉니다.
                    <br />
                    흐린 자리 표시(<code>blur-sm</code>) 위에 흰 면(<code>bg-card/80</code>)이 덮이고 가운데에 안내가
                    놓입니다.
                    <br />
                    안내 기본값은 “정책에 따라 비공개 처리된 정보입니다.”입니다.
                </>
            }
        >
            <GuideSubBlock title="카드째 가리기">
                <PrivateContent>
                    <Card title="기관별 비중" className="gap-0">
                        <div className="grid gap-6 xl:grid-cols-2">
                            <WithUnit unit="단위: %">
                                <ReportTable
                                    caption="자리 표시"
                                    minWidthClassName="min-w-0"
                                    columns={[
                                        {key: 'label', label: '구분', isRowHeader: true},
                                        {key: 'y1', label: '2022년'},
                                        {key: 'y2', label: '2023년'},
                                        {key: 'y3', label: '2024년'},
                                    ]}
                                    rows={PLACEHOLDER_INSTITUTION_ROWS}
                                />
                            </WithUnit>
                            <PercentageDonutChart
                                animate={false}
                                showTooltip={false}
                                data={PLACEHOLDER_DONUT}
                                ariaLabel="자리 표시"
                            />
                        </div>
                    </Card>
                </PrivateContent>
                <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            </GuideSubBlock>
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    가리는 범위와 자리 크기에 따라 <code>PrivateCell</code> · <code>label</code> ·{' '}
                    <code>className</code> 을 고릅니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="표의 열 하나 (PrivateCell)"
                    description={
                        <>
                            가릴 열의 머리 · 값 칸마다 <code>PrivateCell</code> 을 쓰고 안내는 값 칸 한 곳에만 둡니다.
                            <br />
                            다른 열은 그대로 보입니다.
                        </>
                    }
                >
                    <ReportTable
                        caption="예시 표 — 금액 열 비공개"
                        minWidthClassName="min-w-0"
                        columns={[
                            {key: 'date', label: '일자'},
                            {key: 'amount', label: <PrivateCell>금액</PrivateCell>},
                            {key: 'org', label: '기관'},
                        ]}
                        rows={[
                            {
                                id: 'row',
                                cells: {
                                    date: '2023-11-06',
                                    amount: <PrivateCell label={PRIVATE_SHORT_LABEL}>000,000</PrivateCell>,
                                    org: '부산은행',
                                },
                            },
                        ]}
                    />
                    <CodeBlock code={COLUMN_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="자리 표시 없음 · 긴 안내"
                    description={
                        <>
                            <code>children</code> 이 없으면 최소 높이의 빈 자리에 안내만 놓입니다.
                            <br />
                            좁은 자리에서 긴 안내는 어절 단위로 접혀 가운데 정렬됩니다.
                        </>
                    }
                >
                    <div className="flex flex-col gap-4">
                        <PrivateContent className="border-subtle-3 rounded-sm border" />
                        <PrivateContent
                            className="border-subtle-3 max-w-80 rounded-sm border"
                            label="정보 제공 기관의 요청에 따라 이 항목은 보고서에서 비공개 처리되었습니다."
                        />
                    </div>
                    <CodeBlock code={NO_CHILDREN_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="반쪽 카드"
                    description={
                        <>
                            두 열로 놓인 카드도 카드마다 감쌉니다.
                            <br />
                            격자 칸에서 옆 카드와 높이를 맞추려면 감싼 카드에 <code>h-full</code> 을 줍니다.
                        </>
                    }
                >
                    <PrivateContent className="max-w-147">
                        <Card title="신용/담보 비중" className="gap-0">
                            <div className="flex min-w-0 flex-col gap-6">
                                <WithUnit unit="단위: %">
                                    <div className="bg-surface-subtle h-49 rounded-sm" />
                                </WithUnit>
                                <RatioStackBar
                                    data={[
                                        {id: 'a', label: '신용', value: 50, color: 'var(--ds-blue-500)'},
                                        {id: 'b', label: '담보', value: 50, color: 'var(--ds-mint-700)'},
                                    ]}
                                />
                            </div>
                        </Card>
                    </PrivateContent>
                </GuideSubBlock>
                <GuideSubBlock title="서비스 화면">
                    <GuideBulletList items={SERVICE_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    비공개면 실제 값을 넘기지 말고 임의의 자리 표시 값으로 채웁니다.
                    <br />
                    흐려도 실제 값이 DOM 에 남으면 복사나 개발자 도구로 읽힙니다.
                </>
            }
        >
            <CodeBlock code={DATA_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="가리는 범위와 사유로 고릅니다.">
            <Table
                caption="PrivateContent · PrivateCell · EmptyState 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    상수 <code>PRIVATE_CARD_LABEL</code> · <code>PRIVATE_SHORT_LABEL</code> ·{' '}
                    <code>PRIVATE_PLACEHOLDER</code> 도 함께 내보냅니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="PrivateContent · PrivateCell Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default PrivateContentGuidePage
