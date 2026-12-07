// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {renderReportEmphasis} from '@/components/custom/report-emphasis'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: '리포트 공통 (Report)'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 화면 구성 — 리포트 새 창 경로와 그 화면이 쓰는 부품. 기업(corp) · 기관(org) 경로가 같은 부품을 쓴다.
const SCREEN_COLUMNS = [
    {key: 'screen', header: '화면 (경로)', align: 'start', rowHeader: true, wrap: true},
    {key: 'parts', header: '쓰는 부품', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'layout',
        cells: ['모든 리포트 새 창 — (report) 레이아웃', 'ReportThemeScope(경로로 라이트 고정 · 테마 따름을 정함)'],
    },
    {
        key: 'patent',
        cells: [
            '특허평가 결과 보고서 (/corp · /org/patent-evaluation/patent-grade-list/patent-grade-result/report)',
            'ReportPrintShell([인쇄하기]) · ReportSheet',
        ],
    },
    {
        key: 'kbigx-print',
        cells: [
            'K-BIGx 기업혁신성장 보고서 인쇄본 (/corp · /org/k-bigx-report/innovation-growth-report/report-print)',
            'KbigxPrintPage → ReportPrintShell([PDF 다운로드] 주된 · [인쇄하기] 보조) · ReportSheet',
        ],
    },
    {
        key: 'evaluation',
        cells: [
            '평가결과 리포트 (/corp/mypage/evaluation-results/general-analysis/<모형> · /org/mypage/evaluation-history/general-analysis · deep-analysis/<모형>)',
            'ReportDocument · ReportSection · LabelValueTable · ReportPageStyle, Tech-Index 요약은 renderReportEmphasis',
        ],
    },
] as const

// 부품이 하는 일 — 미리보기는 실제 리포트 화면에서 본다(인쇄 · 배율 동작이 창 전체를 쓴다).
const PART_COLUMNS = [
    {key: 'part', header: '부품', align: 'start', rowHeader: true},
    {key: 'role', header: '하는 일', align: 'start', wrap: true},
] as const

const PART_ROWS = [
    {
        key: 'shell',
        cells: [
            <code key="p">ReportPrintShell · ReportSheet</code>,
            '도구 막대 + A4 용지. 용지는 1360px 폭으로 그려 화면 폭에 맞춰 줄입니다(최대 1200).',
        ],
    },
    {
        key: 'theme',
        cells: [
            <code key="p">ReportThemeScope</code>,
            '평가결과 · 특허 리포트와 K-BIGx 인쇄본(…/report-print)은 라이트 고정, K-BIGx 보고서 웹 화면은 화면 테마를 따릅니다. 인쇄는 늘 라이트입니다.',
        ],
    },
    {
        key: 'document',
        cells: [
            <code key="p">ReportDocument · ReportSection · LabelValueTable</code>,
            'A4 한 장짜리 평가 리포트 문서의 뼈대 — 문서 머리(h2) · 구획 제목(h3) · 이름값 표(custom/report-document.tsx).',
        ],
    },
    {
        key: 'page-style',
        cells: [
            <code key="p">ReportPageStyle</code>,
            '인쇄 용지를 A4 세로 · 여백 0 으로 맞춥니다. 리포트 화면의 <main> 안에 한 번 둡니다(화면을 떠나면 걷힘).',
        ],
    },
    {
        key: 'emphasis',
        cells: [<code key="p">renderReportEmphasis</code>, '문장 속 **강조** 를 strong 으로 바꿉니다.'],
    },
] as const

const SHELL_CODE = `import {ReportPrintShell, ReportSheet} from '@/components/custom/report-print-shell'
// 용지 규격 · 인쇄 설정(@page) — 리포트 화면에서만 부른다(전역에 넣지 않는다).
import '@/styles/report-print.css'

<ReportPrintShell title="특허평가 결과 보고서">
  {pages.map((page, index) => (
    <ReportSheet key={page.id} page={index + 1} total={pages.length}>
      {page.content}
    </ReportSheet>
  ))}
</ReportPrintShell>`

const THEME_CODE = `// app/(user-type)/corp/(report)/layout.tsx — 기관도 같다
import {ReportThemeScope} from '@/components/custom/report-theme-scope'

export default function ReportLayout({children}: {children: ReactNode}) {
  return <ReportThemeScope>{children}</ReportThemeScope>
}

// 화면 테마를 따를 리포트 경로는 report-theme-scope.tsx 의 THEME_FOLLOWING_REPORT_PREFIXES 에 더한다.`

const EMPHASIS_SAMPLE = '프롬엑스테크의 혁신성장역량지수는 **상위 2.2% 이내** 수준입니다.'

const EMPHASIS_CODE = `import {renderReportEmphasis} from '@/components/custom/report-emphasis'

<p>{renderReportEmphasis('프롬엑스테크의 혁신성장역량지수는 **상위 2.2% 이내** 수준입니다.')}</p>`

const ACTION_CODE = `// K-BIGx 인쇄본 — [PDF 다운로드] 가 주된 버튼, 앞에 [인쇄하기] 보조 버튼
<ReportPrintShell
  title={KBIGX_PRINT_REPORT_TITLE}
  notice={isAutoPrint ? null : KBIGX_PRINT_PDF_NOTICE}
  primaryAction="pdf-download"
  secondaryAction="print"
  pdfFileName={\`\${KBIGX_PRINT_REPORT_TITLE}_\${report.companyName}\`}
>
  …
</ReportPrintShell>`

const DOCUMENT_CODE = `import {LabelValueTable, ReportDocument, ReportSection} from '@/components/custom/report-document'
import {ReportPageStyle} from '@/components/custom/report-page-style'

<main id="main">
  <ReportPageStyle />
  <ReportDocument label="개별평가 일반 결과" title="KTRS-FM" spacing="normal">
    <ReportSection title="기업 개요">
      <LabelValueTable caption="기업 개요" rows={[{label: '기업명', value: '(주)테크놀로지'}]} />
    </ReportSection>
    <ReportSection title="세부 항목" canSplit>…</ReportSection>
  </ReportDocument>
</main>`

const PROPS_ITEMS = [
    ['ReportPrintShell', 'title', '도구 막대 왼쪽 문서 이름입니다. 창 제목과 같은 말을 씁니다.', '-', 'string'],
    ['ReportPrintShell', 'children', '용지들(ReportSheet)입니다.', '-', 'ReactNode'],
    [
        'ReportPrintShell',
        'notice',
        '도구 막대 아래 안내 문구입니다. null 이면 안내 줄을 뺍니다(?print=1 바로 인쇄).',
        '특허평가 결과 보고서 안내 문구',
        'string | null',
    ],
    [
        'ReportPrintShell',
        'primaryAction',
        "주된 버튼입니다. 'print' 는 [인쇄하기](인쇄 대화상자), 'pdf-download' 는 [PDF 다운로드](PDF 파일로 바로 내려받음)입니다.",
        "'print'",
        "'print' | 'pdf-download'",
    ],
    [
        'ReportPrintShell',
        'secondaryAction',
        '주된 버튼 앞에 두는 보조 버튼(secondary)입니다. PDF 를 만드는 동안에는 함께 막힙니다.',
        'undefined',
        "'print' | 'pdf-download'",
    ],
    [
        'ReportPrintShell',
        'pdfFileName',
        'pdf-download 로 받을 파일 이름(확장자 제외)입니다. 없으면 title 을 씁니다.',
        'undefined',
        'string',
    ],
    [
        'ReportSheet',
        'page · total',
        '용지 아래 가운데 쪽수(3 / 5)입니다. 둘 다 있어야 보입니다.',
        'undefined',
        'number',
    ],
    ['ReportSheet', 'children', '용지 한 장의 내용입니다.', '-', 'ReactNode'],
    ['ReportThemeScope', 'children', '리포트 화면 전체입니다.', '-', 'ReactNode'],
    ['ReportDocument', 'label', '문서 머리의 작은 분류 글자입니다.', '-', 'string'],
    ['ReportDocument', 'title', '문서 머리 제목(h2)입니다.', '-', 'string'],
    ['ReportDocument', 'action', '문서 머리 오른쪽에 둘 요소입니다.', 'undefined', 'ReactNode'],
    [
        'ReportDocument',
        'spacing',
        '구획 사이 간격입니다. normal 24(KTRS-FM) · compact 16(Tech-Index) · tight 12(창업용 Tech-Index).',
        "'normal'",
        "'normal' | 'compact' | 'tight'",
    ],
    [
        'ReportDocument',
        'startsNewPage',
        '인쇄할 때 새 장에서 시작합니다. 문서가 이어지는 심층분석의 두 번째 문서부터 줍니다.',
        'false',
        'boolean',
    ],
    ['ReportDocument', 'children', 'ReportSection 들입니다.', '-', 'ReactNode'],
    ['ReportSection', 'title', '구획 제목(h3)입니다.', '-', 'string'],
    ['ReportSection', 'aside', '제목 오른쪽에 둘 요소(단위 · 기준일 등)입니다.', 'undefined', 'ReactNode'],
    [
        'ReportSection',
        'canSplit',
        '쪽 경계에서 나뉘어도 되는 구획입니다. 그래프가 든 구획은 나뉘면 찌그러지므로 긴 표에만 줍니다.',
        'false',
        'boolean',
    ],
    ['ReportSection', 'children', '구획 내용입니다.', '-', 'ReactNode'],
    ['LabelValueTable', 'caption', '표 제목(sr-only caption)입니다.', '-', 'string'],
    ['LabelValueTable', 'rows', '이름(th scope="row") · 값 줄입니다.', '-', 'readonly ReportTableRow[]'],
    [
        'renderReportEmphasis',
        '(text)',
        '**강조** 표기가 섞인 문장입니다. 강조 부분을 strong 으로 감싼 조각 배열을 돌려줍니다.',
        '-',
        'string',
    ],
] as const

const ReportShellGuidePage = () => (
    <GuidePageShell
        title="리포트 공통 (Report)"
        description={
            <>
                새 창으로 여는 리포트 화면들이 함께 쓰는 부품입니다. 인쇄 틀 · 테마 범위 · 문서 뼈대 · 요약 문장 강조를
                다룹니다.
                <br />
                K-BIGx 인쇄본 안의 토큰 · 쪽 부품 · 표시 규칙은 K-BIGx PDF 템플릿 가이드에 있습니다.
            </>
        }
        related={['/component-guide/kbigx-pdf-template', '/component-guide/kbigx-print-output-selection-dialog']}
    >
        <GuideSection
            name="화면 구성"
            description={
                <>
                    인쇄 틀은 창 전체를 쓰므로 실제 화면에서 확인합니다 —{' '}
                    <Link
                        href="/corp/patent-evaluation/patent-grade-list/patent-grade-result/report"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={LINK_CLASS}
                    >
                        특허평가 결과 보고서
                        <span className="sr-only"> (새 창)</span>
                    </Link>
                    .
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="화면별 부품">
                    <Table caption="리포트 화면별 부품" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
                </GuideSubBlock>
                <GuideSubBlock title="부품이 하는 일">
                    <Table caption="리포트 공통 부품" columns={PART_COLUMNS} rows={PART_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="기본 사용" description="ReportPrintShell 안에 용지(ReportSheet)를 장마다 하나씩 넣습니다.">
            <CodeBlock code={SHELL_CODE} language="tsx" copyLabel="복사" />
            <GuideBulletList
                items={[
                    '도구 막대와 안내 줄은 화면에서만 보이고 인쇄물 · PDF 에는 나오지 않습니다(.report-toolbar).',
                    '용지 규격(A4 비율 · 배율)은 styles/report-print.css 가 정하고, 쓰는 쪽은 용지 안 내용만 그립니다.',
                    <>
                        모바일(768 미만)은 [닫기]가 제목 옆 X 아이콘이 되고, 나머지 버튼은 아래 줄에서 폭을 나눠
                        갖습니다.
                    </>,
                    <>
                        K-BIGx [보고서 미리보기]는 고른 장만 담은 보고서 화면을 새 탭으로 엽니다(
                        <code>openReportTab</code> — 자동 인쇄 없음).
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="도구 막대 버튼 (primaryAction · secondaryAction)"
                    description={
                        <>
                            주된 버튼은 [인쇄하기](기본) 또는 [PDF 다운로드]이고, 앞에 보조 버튼을 하나 더 둘 수
                            있습니다.
                            <br />
                            특허평가 결과 보고서는 기본값, K-BIGx 인쇄본은 아래처럼 씁니다.
                        </>
                    }
                >
                    <CodeBlock code={ACTION_CODE} language="tsx" copyLabel="복사" />
                    <GuideBulletList
                        items={[
                            <>
                                [PDF 다운로드]는 브라우저에서 쪽마다 그림(JPEG)으로 떠 A4 PDF 한 파일로 내려받습니다(
                                <code>lib/download-report-pdf.ts</code>).
                                <br />
                                라이브러리(html-to-image · jsPDF, MIT — 고지는 <code>THIRD_PARTY_LICENSES.md</code>)는
                                누를 때 불러옵니다.
                            </>,
                            <>
                                PDF 글자는 그림이라 선택 · 검색이 안 되고, 9쪽 기준 약 3MB · 10초 안팎이 걸립니다.
                                <br />
                                글자가 살아 있는 PDF 가 필요하면 서버 생성으로 바꿉니다(셸의 [프론트엔드 연동] 주석).
                                서버용 HTML 은{' '}
                                <Link href="/component-guide/kbigx-pdf-template" className={LINK_CLASS}>
                                    K-BIGx PDF 템플릿
                                </Link>{' '}
                                가이드를 봅니다.
                            </>,
                        ]}
                    />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="상태">
            <GuideBulletList
                items={[
                    <>
                        <strong>바로 인쇄(?print=1)</strong> — 차트가 다 그려진 뒤(최대 5초) 인쇄 대화상자를 엽니다.
                        특허평가 [결과 보고서 출력]은 숨긴 프레임으로 엽니다.
                    </>,
                    <>
                        <strong>PDF 만드는 중</strong> — 주된 버튼이 스피너 · &lsquo;PDF 만드는 중…&rsquo; 으로 바뀌고,
                        보조 버튼과 함께 눌리지 않습니다.
                    </>,
                    <>
                        <strong>PDF 오류</strong> — 만들지 못하면 도구 막대 아래에 오류 문구가 나옵니다.
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="평가 리포트 문서 (ReportDocument · ReportSection · LabelValueTable)"
                    description={
                        <>
                            KTRS-FM · Tech-Index · 투자모형 리포트가 같은 뼈대를 씁니다.
                            <br />
                            구획 사이 간격은 <code>spacing</code>(normal 24 · compact 16 · tight 12)으로 고릅니다. A4 한
                            장에 맞춘 문서라 간격이 쌓이면 마지막 구획이 다음 장으로 밀립니다.
                            <br />
                            ReportSection 은 기본으로 쪽 경계에서 갈라지지 않고, 긴 표만 <code>canSplit</code> 으로
                            나눕니다. 문서 틀은 <code>wrap-anywhere</code> 로 띄어쓰기 없는 긴 글도 칸 안에서 줄을
                            바꿉니다.
                        </>
                    }
                >
                    <CodeBlock code={DOCUMENT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="테마 범위 (ReportThemeScope)"
                    description={
                        <>
                            리포트 새 창의 바깥 상자입니다. 경로로 라이트 고정 · 테마 따름을 정합니다.
                            <br />
                            인쇄할 때는 둘 다 라이트로 찍습니다(종이에 어두운 면을 찍지 않습니다).
                        </>
                    }
                >
                    <CodeBlock code={THEME_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    요약 문장은 조각내지 않고 한 덩어리로 받습니다.
                    <br />
                    연동 값에서 굵게 세울 곳만 별 두 개로 감싸 보내면 <code>renderReportEmphasis</code> 가 바꿉니다.
                </>
            }
        >
            <p className="typo-body-xl-regular text-foreground border-subtle-3 rounded-md border p-5">
                {renderReportEmphasis(EMPHASIS_SAMPLE)}
            </p>
            <CodeBlock code={EMPHASIS_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        도구 막대의 [인쇄하기] · [PDF 다운로드] · [닫기] 는 <code>button type=&quot;button&quot;</code>{' '}
                        이고 글자 이름이 보입니다. 함께 놓인 아이콘과 안내 문구의 Info 아이콘은{' '}
                        <code>aria-hidden=&quot;true&quot;</code> 입니다[5.1.1].
                    </>,
                    <>
                        모바일(768 미만)의 [닫기]는 X 아이콘 버튼이라 <code>aria-label=&quot;닫기&quot;</code> 로 이름을
                        줍니다[5.1.1].
                        <br />
                        태블릿 이상의 글자 버튼과 폭마다 하나만 보이고, CSS 로 순서를 바꾸지 않아 읽는 순서와 화면
                        순서가 같습니다[7.3.1].
                    </>,
                    <>
                        [PDF 다운로드]는 만드는 동안 <code>disabled</code> · <code>aria-busy</code> 로 진행 중임을
                        알립니다. 실패 문구는 <code>role=&quot;alert&quot;</code> 로 바로 읽힙니다[7.4.2].
                    </>,
                    <>
                        도구 막대는 <code>header</code>, 보고서 영역은 <code>main</code> 랜드마크입니다. 문서 이름은
                        헤딩이 아니므로 제목 계층은 용지 안 내용에서 정합니다[6.4.2].
                    </>,
                    <>
                        ReportDocument 머리는 h2, ReportSection 제목은 h3 입니다. 구획 표식 그림은 장식이라{' '}
                        <code>alt=&quot;&quot;</code> 입니다[5.1.1].
                    </>,
                    <>
                        LabelValueTable 은 <code>caption</code>(sr-only) · <code>th scope=&quot;row&quot;</code> 로 이름
                        · 값 쌍이 읽힙니다[7.3.2].
                    </>,
                    <>
                        <code>renderReportEmphasis</code> 는 강조 부분을 <code>strong</code> 으로 감싸 강조 의미가
                        마크업에 남습니다.
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="리포트 공통 부품 Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ReportShellGuidePage
