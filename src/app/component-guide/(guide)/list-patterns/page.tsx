// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: '목록 패턴 (List)'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 요약 — 보여 줄 내용으로 목록 컴포넌트를 고른다.
const CHOICE_COLUMNS = [
    {key: 'case', header: '보여 줄 내용', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'screen',
        cells: [
            '게시판 · 조회 화면의 목록 (필터 · 건수 · 페이지 이동까지)',
            '화면 목록 8종',
            '아래 목록 표에서 화면에 맞는 것을 씁니다.',
        ],
    },
    {
        key: 'history',
        cells: [
            '날짜 · 상태로 시작하는 한 줄 이력',
            <Link key="c" href="/component-guide/history-list" className={LINK_CLASS}>
                HistoryList
            </Link>,
            '줄 구성만 갖는 조각입니다. 필터 · 페이지 상태는 쓰는 화면이 관리합니다.',
        ],
    },
    {
        key: 'review',
        cells: [
            '입력 · 판정된 항목을 번호순으로 확인',
            <Link key="c" href="/component-guide/review-list" className={LINK_CLASS}>
                ReviewList
            </Link>,
            '읽기 전용 <ol> 입니다. 번호가 자동으로 붙고 오른쪽에 상태 배지가 놓입니다.',
        ],
    },
    {
        key: 'summary',
        cells: [
            '라벨 · 값 요약 카드',
            <Link key="c" href="/component-guide/summary-list" className={LINK_CLASS}>
                SummaryList
            </Link>,
            '읽기 전용 <dl> 입니다. 선택이 필요하면 SelectableSummaryList 를 씁니다.',
        ],
    },
    {
        key: 'selectable-summary',
        cells: [
            '요약 카드 중 하나를 고름',
            <Link key="c" href="/component-guide/selectable-summary-list" className={LINK_CLASS}>
                SelectableSummaryList
            </Link>,
            '라디오 그룹과 요약 카드의 조합입니다.',
        ],
    },
    {
        key: 'info-table',
        cells: [
            '항목 : 값 쌍을 표처럼 촘촘히',
            <Link key="c" href="/component-guide/info-table" className={LINK_CLASS}>
                InfoTable
            </Link>,
            '이름 칸과 값 칸이 있는 조회용 표입니다. 카드형이면 SummaryList 입니다.',
        ],
    },
    {
        key: 'title-detail-table',
        cells: [
            '여러 건을 제목 줄 + 상세 줄로',
            <Link key="c" href="/component-guide/title-detail-table" className={LINK_CLASS}>
                TitleDetailTable
            </Link>,
            '한 건을 두 줄로 보이는 목록 표입니다(특허 목록). 한 대상의 항목 : 값이면 InfoTable 입니다.',
        ],
    },
] as const

// 규칙 — 화면 목록 8종의 공통 골격.
const SHAPE_ITEMS = [
    <>
        <strong className="text-foreground">고르는 자리</strong> — 탭(Tabs) 또는 조회 필터(SearchFilterForm). 없는
        목록도 있습니다.
    </>,
    <>
        <strong className="text-foreground">항목</strong> — 한 건이 <code>li</code> 하나입니다.
        <br />
        줄로 나열하는 목록은 Separator, 카드로 세우는 목록은 카드 사이 간격(gap-4)으로 나눕니다.
        <br />
        FAQ 만 <code>ul</code> 대신 Accordion(질문 버튼 + 펼침 답변)입니다.
    </>,
    <>
        <strong className="text-foreground">카드 여백</strong> — 줄 목록 카드(공지사항 · 자료실 · 1:1 문의)와 상세
        카드(NoticeDetail · InquiryDetail)는 세로 32px, 가로 24px(md 이상 32px).
        <br />
        평가결과 카드는 <code>BaseCard padding=&quot;lg&quot;</code>(32px).
    </>,
    <>
        <strong className="text-foreground">건수</strong> — 조회 화면(1:1 문의 · 평가결과 · K-BIGx 보고서 이력 ·
        평가검증 신청)은 목록 위에 “총 N건”을 그립니다.
    </>,
    <>
        <strong className="text-foreground">빈 상태</strong> — 항목이 없으면{' '}
        <Link href="/component-guide/empty-state" className={LINK_CLASS}>
            EmptyState
        </Link>
        가 대신합니다.
    </>,
    <>
        <strong className="text-foreground">페이지 이동</strong> —{' '}
        <Link href="/component-guide/pagination" className={LINK_CLASS}>
            Pagination
        </Link>
        . 모바일에서는 <code>compact</code> 로 그립니다.
    </>,
] as const

const KEEP_ITEMS = [
    <>
        <strong className="text-foreground">건수와 페이지는 거른 결과 기준</strong> — 탭이나 필터로 거르면 페이지 수도
        함께 바뀝니다.
    </>,
    <>
        <strong className="text-foreground">빈 배열이 곧 빈 상태</strong> — 결과 없는 화면을 따로 만들지 않습니다.
        <br />
        목업 배열을 비우면 그대로 확인됩니다.
    </>,
    <>
        <strong className="text-foreground">항목마다 다른 주소는 항목이 든다</strong> — 상세 경로는 각 항목의{' '}
        <code>href</code> 입니다.
        <br />
        목록에 하나뿐인 버튼(문의 등록)만 목록이 받습니다.
    </>,
    <>
        <strong className="text-foreground">공지사항은 중요공지가 첫 페이지 맨 위</strong> — NoticeList 가{' '}
        <code>isImportant</code> 항목을 앞으로 올립니다. 나머지는 받은 순서 그대로입니다.
    </>,
] as const

const A11Y_ITEMS = [
    <>
        항목은 <code>ul</code> / <code>li</code> 로 그려 건수와 순서가 읽힙니다[7.3.1].
    </>,
    <>
        빈 상태(EmptyState)는 <code>role=&quot;status&quot;</code> 로 알립니다[8.2.1].
    </>,
    <>
        탭으로 거르는 목록(FAQ · 평가결과)은 Radix Tabs 가 바뀌는 영역에 <code>role=&quot;tabpanel&quot;</code> 을 두고
        탭과 <code>aria-controls</code> 로 잇습니다[8.2.1].
    </>,
    <>
        페이지를 넘기면 공지사항 · 자료실 · FAQ 는 화면 맨 위로, 조회 화면은 목록 머리(총 N건)로 올라갑니다.
        <br />
        동작 줄이기 설정이면 부드러운 스크롤 없이 바로 옮깁니다[6.3.1].
    </>,
    <>상태는 배지 글자를 함께 두어 색만으로 전하지 않습니다[5.3.1]. 링크 글자는 목적지를 알 수 있어야 합니다[6.4.3].</>,
] as const

const EMPTY_CODE = `{visibleItems.length > 0 ? (
  <ul>…</ul>
) : (
  <EmptyState title="검색내역이 없습니다." />
)}

{items.length > 0 ? <Pagination … /> : null}`

// 목록 — 화면 목록 8종.
const SCREEN_COLUMNS = [
    {key: 'name', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'screen', header: '쓰는 화면', align: 'start', wrap: true},
    {key: 'pick', header: '고르는 자리', align: 'start', wrap: true},
    {key: 'data', header: '데이터', align: 'start', wrap: true},
] as const

const PAGE_MOCK = 'page.tsx 의 MOCK_* 배열'

const SCREEN_ROWS = [
    {key: 'notice', cells: [<code key="n">NoticeList</code>, '알림마당 > 공지사항 (기업 · 기관)', '없음', PAGE_MOCK]},
    {key: 'resource', cells: [<code key="n">ResourceList</code>, '알림마당 > 자료실 (기업 · 기관)', '없음', PAGE_MOCK]},
    {key: 'faq', cells: [<code key="n">FaqList</code>, '알림마당 > FAQ (기업 · 기관)', '분류 탭', PAGE_MOCK]},
    {
        key: 'inquiry',
        cells: [<code key="n">InquiryList</code>, '마이페이지 > 1:1 문의 내역 (기업 · 기관)', '없음', PAGE_MOCK],
    },
    {
        key: 'evaluation-result',
        cells: [
            <code key="n">EvaluationResultList</code>,
            '마이페이지 > 평가결과 조회 (기업)',
            '모형 탭 + 조회 필터',
            <code key="d">content/service/evaluation-results.ts</code>,
        ],
    },
    {
        key: 'org-evaluation-history',
        cells: [
            <code key="n">OrgEvaluationHistoryList</code>,
            '마이페이지 > 평가결과 조회 (기관)',
            '모형 탭 + 평가 방식 + 조회 필터',
            <code key="d">content/service/org-evaluation-history.ts</code>,
        ],
    },
    {
        key: 'k-bigx-report-history',
        cells: [
            <code key="n">KBigxReportHistoryList</code>,
            '마이페이지 > K-BIGx 보고서 이력 (기업 · 기관)',
            '조회 필터 (기업 · 기관 칸이 다름)',
            <code key="d">content/service/(org-)k-bigx-report-history.ts</code>,
        ],
    },
    {
        key: 'org-verification-application',
        cells: [
            <code key="n">OrgVerificationApplicationList</code>,
            '마이페이지 > 평가검증 신청 조회 (기관)',
            '조회 필터',
            <code key="d">content/service/org-verification-applications.ts</code>,
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        '화면 목록 8종 공통',
        'items',
        '목록에 그릴 전체 항목입니다. 페이지 나누기는 목록 안에서 처리합니다.',
        '필수',
        'readonly Item[]',
    ],
    ['화면 목록 8종 공통', 'pageSize', '한 페이지에 보여 줄 건수입니다. 1 미만이면 1 로 처리합니다.', '10', 'number'],
    [
        'FaqList',
        'categories',
        '분류 탭 목록입니다. 첫 항목이 처음 고른 탭이며, 거르지 않고 모든 질문을 보여 줍니다(전체).',
        '필수',
        'readonly FaqCategory[]',
    ],
    [
        'InquiryList',
        'createHref',
        '[문의 등록] 이 가는 화면입니다. 목록에 하나뿐이라 항목이 아니라 목록이 받습니다.',
        '필수',
        'string',
    ],
    [
        'EvaluationResultList · OrgEvaluationHistoryList',
        'modelTabs',
        '모형 탭 목록입니다. 화면이 읽어 내려 줍니다. 첫 항목이 처음 고른 탭입니다.',
        '필수',
        'readonly EvaluationModelTab[]',
    ],
    [
        'EvaluationResultList · OrgEvaluationHistoryList · OrgVerificationApplicationList',
        'defaultPeriod',
        '처음 열어 둘 조회기간입니다.',
        '필수',
        'string',
    ],
    [
        'KBigxReportHistoryList',
        'userType',
        '조회 필터의 칸을 기업 · 기관 중 무엇으로 그릴지입니다.',
        "'corp'",
        "'corp' | 'org'",
    ],
] as const

// 바꾸는 법 — 데이터 연결.
const PAGE_CODE = `// app/(user-type)/corp/(service)/(logged-in)/mypage/evaluation-results/page.tsx
const CorpMypageEvaluationResultsPage = async () => {
  const evaluationResults = await getEvaluationResults()

  return (
    …
    <EvaluationResultList
      items={evaluationResults}
      modelTabs={EVALUATION_MODEL_TABS}
      defaultPeriod={DEFAULT_EVALUATION_PERIOD}
      pageSize={EVALUATION_RESULT_PAGE_SIZE}
    />
  )
}`

const DATA_CODE = `// content/service/evaluation-results.ts — 목업과 API 의 교체 지점
const MOCK_EVALUATION_RESULTS: readonly EvaluationResultItem[] = [ … ]

const getEvaluationResults = (): Promise<readonly EvaluationResultItem[]> => Promise.resolve(MOCK_EVALUATION_RESULTS)`

const CHANGE_ITEMS = [
    <>목록은 받은 것만 그립니다. 연동할 때 목록 컴포넌트는 고치지 않습니다.</>,
    <>
        조회 화면 4종은 <code>content/service/&lt;기능&gt;.ts</code> 의 <code>get…</code> 함수가 교체 지점입니다.
        <br />
        목업 배열 대신 조회 API 응답을 돌려주면 화면도 고치지 않아도 됩니다.
    </>,
    <>
        공지사항 · 자료실 · FAQ · 1:1 문의는 목업이 화면의 <code>page.tsx</code> 에 있습니다(<code>MOCK_*</code>).
        <br />그 배열을 조회 결과로 바꿉니다.
    </>,
] as const

const CHECK_ITEMS = [
    <>목업 배열을 비우면 빈 상태(EmptyState)가 보이고 페이지 이동이 사라지는지 봅니다.</>,
    <>
        항목을 <code>pageSize</code> 보다 많이 넣고 페이지를 넘겨, 스크롤 위치와 건수가 맞는지 봅니다.
    </>,
    <>탭 · 필터를 바꾸면 건수와 페이지 수가 거른 결과를 따르는지 봅니다.</>,
    <>
        767px 이하에서 페이지 이동이 <code>compact</code> 로 바뀌고 가로 스크롤이 없는지 봅니다.
    </>,
] as const

const ListPatternsGuidePage = () => (
    <GuidePageShell
        title="목록 패턴 (List)"
        description="목록 컴포넌트를 고르는 기준과, 화면 목록 8종이 함께 쓰는 골격과 규칙입니다."
        related={[
            '/component-guide/empty-state',
            '/component-guide/pagination',
            '/component-guide/history-list',
            '/component-guide/summary-list',
        ]}
    >
        <GuideSection
            name="요약"
            description={
                <>
                    보여 줄 내용으로 고릅니다.
                    <br />
                    화면 목록 8종은 <code>@/components/custom</code>, 나머지는 <code>@/components/composite</code> 에
                    있습니다.
                </>
            }
        >
            <Table caption="목록 컴포넌트 사용 기준" columns={CHOICE_COLUMNS} rows={CHOICE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="규칙" description="화면 목록 8종은 담기는 값만 다르고 골격이 같습니다.">
            <GuideSubBlockGroup>
                <GuideSubBlock title="공통 골격">
                    <GuideBulletList items={SHAPE_ITEMS} />
                </GuideSubBlock>
                <GuideSubBlock title="지키는 규칙">
                    <GuideBulletList items={KEEP_ITEMS} />
                    <CodeBlock code={EMPTY_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock title="접근성">
                    <GuideBulletList items={A11Y_ITEMS} />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="목록">
            <GuideSubBlockGroup>
                <GuideSubBlock title="화면 목록 8종">
                    <Table
                        caption="화면 목록 8종의 쓰는 화면 · 고르는 자리 · 데이터"
                        columns={SCREEN_COLUMNS}
                        rows={SCREEN_ROWS}
                        size="md"
                    />
                </GuideSubBlock>
                <GuideSubBlock title="Props">
                    <PropsTable items={PROPS_ITEMS} caption="화면 목록 8종 Props 목록" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="바꾸는 법">
            <GuideBulletList items={CHANGE_ITEMS} />
            <CodeBlock code={PAGE_CODE} language="tsx" copyLabel="복사" />
            <CodeBlock code={DATA_CODE} language="ts" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="바꾼 뒤 확인">
            <GuideBulletList items={CHECK_ITEMS} />
        </GuideSection>
    </GuidePageShell>
)

export default ListPatternsGuidePage
