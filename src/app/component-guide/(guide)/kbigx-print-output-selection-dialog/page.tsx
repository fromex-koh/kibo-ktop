// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {KbigxPrintOutputSelectionDialog} from '@/components/composite/k-bigx-print-output-selection-dialog'
import CodeBlock from '@/components/custom/code-block'
import {KBigxReportCard} from '@/components/custom/k-bigx-report-card'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Button} from '@/components/ui/button'
import {
    MOCK_PRINT_OUTPUT_SELECTION_DEFAULT_SELECTED,
    MOCK_PRINT_OUTPUT_SELECTION_SUMMARY,
} from '@/content/service/k-bigx-print-output-selection'
import {KBIGX_PRINT_CORP_PATH, KBIGX_PRINT_ORG_PATH} from '@/content/service/k-bigx-print-report'
import {getKBigxReportHistory, K_BIGX_REPORT_ROUTES} from '@/content/service/k-bigx-report-history'
import {getOrgKBigxReportHistory} from '@/content/service/org-k-bigx-report-history'

export const metadata: Metadata = {title: 'KbigxPrintOutputSelectionDialog'}

const USAGE_CODE = `import {KbigxPrintOutputSelectionDialog} from '@/components/composite/k-bigx-print-output-selection-dialog'
import {toPrintOutputSummary} from '@/content/service/k-bigx-print-output-selection'
import {getKbigxPrintHref, KBIGX_PRINT_CORP_PATH} from '@/content/service/k-bigx-print-report'
import {openReportTab} from '@/lib/open-report-print-tab'

<KbigxPrintOutputSelectionDialog
  summary={toPrintOutputSummary(report)}
  // [보고서 미리보기] — 고른 장만 담은 보고서 화면(report-print)을 새 탭으로 연다. 그 화면의 [PDF 다운로드] · [인쇄하기]를 쓴다.
  onPrint={(sections) => openReportTab(getKbigxPrintHref(KBIGX_PRINT_CORP_PATH, {reportId, sections}))}
>
  <Button type="button" variant="tertiary" size="md">인쇄 · 다운로드</Button>
</KbigxPrintOutputSelectionDialog>`

// 마이페이지 K-BIGx 보고서 이력 카드 — 같은 모달을 카드 버튼에 붙인다(k-bigx-report-download-button.tsx).
const HISTORY_USAGE_CODE = `import {KBigxReportDownloadButton} from '@/components/custom/k-bigx-report-download-button'
import {KBIGX_PRINT_CORP_PATH} from '@/content/service/k-bigx-print-report'

// 기업 화면은 KBIGX_PRINT_CORP_PATH, 기관 화면은 KBIGX_PRINT_ORG_PATH — 버튼 모양(보조 + 내려받기 아이콘)은 같다
<KBigxReportDownloadButton item={item} printPath={KBIGX_PRINT_CORP_PATH} />`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

// 보고서 이력 카드의 [인쇄 · 다운로드] 버튼(KBigxReportDownloadButton) — 모달을 붙인 카드 버튼이다.
const DOWNLOAD_BUTTON_PROPS_ITEMS = [
    [
        'KBigxReportDownloadButton',
        'item',
        '보고서 이력 한 건입니다. 모달 요약(기업명 · 조회기준일)과 보고서 id 를 씁니다.',
        '-',
        'KBigxReportHistoryItem',
    ],
    [
        'KBigxReportDownloadButton',
        'printPath',
        '미리보기로 열 보고서 화면 주소입니다. 기업 KBIGX_PRINT_CORP_PATH · 기관 KBIGX_PRINT_ORG_PATH.',
        '-',
        'string',
    ],
] as const

const FLOW_COLUMNS = [
    {key: 'step', header: '단계', align: 'start', rowHeader: true},
    {key: 'what', header: '화면', align: 'start', wrap: true},
] as const

const FLOW_ROWS = [
    {
        key: 'open',
        cells: [
            '웹 보고서 · 보고서 이력',
            '웹 보고서 머리 또는 보고서 이력 카드의 [인쇄 · 다운로드]를 누르면 이 모달이 열립니다.',
        ],
    },
    {
        key: 'select',
        cells: [
            '보고서 내용 선택',
            '대상 요약(기업명 · 조회기준일) 아래에서 보고서에 넣을 내용(진단브리핑 · 기업현황 등 6개)을 고릅니다. 하나도 고르지 않으면 [보고서 미리보기]가 눌리지 않습니다.',
        ],
    },
    {
        key: 'preview',
        cells: [
            '보고서 미리보기',
            '고른 내용만 담은 보고서 화면(report-print)이 새 탭에 뜹니다. 표지 · 목차 · 참고자료 · 뒷표지는 늘 들어갑니다.',
        ],
    },
    {
        key: 'download',
        cells: [
            'PDF 다운로드 · 인쇄하기',
            '새 탭 위쪽 막대의 [PDF 다운로드]로 PDF 파일을 받거나 [인쇄하기]로 바로 인쇄합니다(Safari 는 PDF 를 받아 인쇄하도록 안내 · 리포트 공통 참고). 새 탭은 주소의 보고서 id(?reportId=)로 보고서를 다시 조회해 그립니다.',
        ],
    },
] as const

// 화면 구성 — 모달을 여는 화면. 기업(corp) · 기관(org) 경로가 같은 부품을 쓴다.
const SCREEN_COLUMNS = [
    {key: 'screen', header: '화면 (경로)', align: 'start', rowHeader: true, wrap: true},
    {key: 'trigger', header: '여는 버튼', align: 'start', wrap: true},
] as const

const SCREEN_ROWS = [
    {
        key: 'web-report',
        cells: [
            'K-BIGx 웹 보고서 (/corp · /org/k-bigx-report/innovation-growth-report/diagnostic-briefing)',
            '보고서 머리의 [인쇄 · 다운로드](tertiary · md) — InnovationGrowthReportDocument',
        ],
    },
    {
        key: 'history',
        cells: [
            '마이페이지 K-BIGx 보고서 이력 (/corp · /org/mypage/k-bigx-report-history)',
            '카드의 [인쇄 · 다운로드](secondary · sm) — KBigxReportCard → KBigxReportDownloadButton',
        ],
    },
    {
        key: 'standalone',
        cells: [
            '모달 단독 확인 화면 (/corp · /org/k-bigx-report/innovation-growth-report/print-output-selection)',
            '트리거 없음 — defaultOpen · MOCK_* 값으로 열어 둠',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'KbigxPrintOutputSelectionDialog',
        'summary',
        '대상 요약(항목명 · 값)입니다. 웹 보고서는 toPrintOutputSummary(report), 이력 카드는 기업명 · 조회일시로 만듭니다.',
        '-',
        'readonly {label: string; value: string}[]',
    ],
    [
        'KbigxPrintOutputSelectionDialog',
        'defaultSelected',
        '열 때마다 골라 둘 항목입니다. 지난번에 고른 항목은 남기지 않습니다.',
        '[]',
        'readonly PrintOutputSectionId[]',
    ],
    [
        'KbigxPrintOutputSelectionDialog',
        'children',
        '모달을 여는 버튼입니다. 없으면 트리거를 그리지 않습니다.',
        'undefined',
        'ReactNode',
    ],
    [
        'KbigxPrintOutputSelectionDialog',
        'defaultOpen',
        '트리거 없이 처음부터 열어 둡니다(모달 단독 화면).',
        'undefined',
        'boolean',
    ],
    [
        'KbigxPrintOutputSelectionDialog',
        'onPrint',
        '[보고서 미리보기]를 누르면 고른 항목을 넘기고 모달을 닫습니다. 없으면 눌러도 아무 일도 없습니다(확인 화면).',
        'undefined',
        '(selected: PrintOutputSectionId[]) => void',
    ],
    ...DOWNLOAD_BUTTON_PROPS_ITEMS,
] as const

const KbigxPrintOutputSelectionDialogGuidePage = async () => {
    // 실제 이력 화면과 같은 목업 — 기업 첫 건([인쇄 · 다운로드])과 기관 대량정보조회 건(결과 파일 둘)을 나란히 보여 준다.
    const [historyItem] = await getKBigxReportHistory()
    const orgBulkItem = (await getOrgKBigxReportHistory()).find((item) => item.reportType === 'bulk-info')

    return (
        <GuidePageShell
            title="KbigxPrintOutputSelectionDialog"
            description={
                <>
                    K-BIGx 웹 보고서와 마이페이지 K-BIGx 보고서 이력 카드의 [인쇄 · 다운로드]에서 여는 모달입니다.
                    <br />한 부의 보고서에 넣을 내용을 고르고 미리보기를 엽니다.
                </>
            }
            related={[
                '/component-guide/report-shell',
                '/component-guide/kbigx-pdf-template',
                '/component-guide/dialog',
            ]}
        >
            <GuideSection name="화면 구성">
                <GuideSubBlockGroup>
                    <GuideSubBlock title="여는 화면">
                        <Table caption="모달을 여는 화면" columns={SCREEN_COLUMNS} rows={SCREEN_ROWS} size="md" />
                    </GuideSubBlock>
                    <GuideSubBlock title="흐름">
                        <Table caption="인쇄 · 다운로드 흐름" columns={FLOW_COLUMNS} rows={FLOW_ROWS} size="md" />
                    </GuideSubBlock>
                </GuideSubBlockGroup>
            </GuideSection>

            <GuideSection
                name="기본 사용"
                description={
                    <>
                        전체선택은 항목을 모두 켜고 끄며, 일부만 골라지면 &apos;일부&apos; 상태가 됩니다.
                        <br />
                        아래 데모는 onPrint 가 없어 [보고서 미리보기]를 눌러도 새 탭을 열지 않습니다.
                    </>
                }
            >
                <div>
                    <KbigxPrintOutputSelectionDialog
                        summary={MOCK_PRINT_OUTPUT_SELECTION_SUMMARY}
                        defaultSelected={MOCK_PRINT_OUTPUT_SELECTION_DEFAULT_SELECTED}
                    >
                        <Button type="button" variant="tertiary" size="md">
                            인쇄 · 다운로드
                        </Button>
                    </KbigxPrintOutputSelectionDialog>
                </div>
                <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
            </GuideSection>

            <GuideSection
                name="상태"
                description="열 때마다 defaultSelected 로 되돌립니다. 하나도 고르지 않으면 [보고서 미리보기]가 비활성입니다."
            >
                <GuideBulletList
                    items={[
                        '전체선택 — 모두 고름: 체크 / 일부: indeterminate / 없음: 해제',
                        '[보고서 미리보기] — 고른 항목이 없으면 disabled',
                    ]}
                />
            </GuideSection>

            <GuideSection
                name="조합 예시"
                description={
                    <>
                        보고서 이력 카드는 KBigxReportDownloadButton 이 이 모달을 엽니다(기업 · 기관 같은 모양).
                        <br />
                        아래 카드의 [인쇄 · 다운로드]는 실제 화면과 같이 모달 → [보고서 미리보기] → 새 탭 보고서로
                        이어집니다.
                    </>
                }
            >
                {historyItem && orgBulkItem ? (
                    <div className="grid gap-6 xl:grid-cols-2">
                        <div className="flex min-w-0 flex-col gap-3">
                            <p className="typo-title-m-bold text-foreground">
                                기업 —{' '}
                                <Link href="/corp/mypage/k-bigx-report-history" className={LINK_CLASS}>
                                    마이페이지 &gt; K-BIGx 보고서 이력
                                </Link>
                            </p>
                            <KBigxReportCard
                                item={historyItem}
                                routes={K_BIGX_REPORT_ROUTES}
                                printPath={KBIGX_PRINT_CORP_PATH}
                            />
                        </div>
                        <div className="flex min-w-0 flex-col gap-3">
                            <p className="typo-title-m-bold text-foreground">
                                기관 —{' '}
                                <Link href="/org/mypage/k-bigx-report-history" className={LINK_CLASS}>
                                    마이페이지 &gt; K-BIGx 보고서 이력
                                </Link>
                            </p>
                            <p className="typo-body-l-regular text-label-foreground">
                                대량정보조회 건 — [엑셀결과] · [HTML 압축파일](모달 없이 파일로 연결).
                            </p>
                            <KBigxReportCard
                                item={orgBulkItem}
                                routes={K_BIGX_REPORT_ROUTES}
                                printPath={KBIGX_PRINT_ORG_PATH}
                            />
                        </div>
                    </div>
                ) : null}
                <CodeBlock code={HISTORY_USAGE_CODE} language="tsx" copyLabel="복사" />
            </GuideSection>

            <GuideSection name="데이터 연결">
                <GuideBulletList
                    items={[
                        <>
                            항목 id(<code>PrintOutputSectionId</code>)는 인쇄본 주소의 <code>?sections=</code> 값입니다.
                            항목을 더하면 k-bigx-print-report.ts 의 <code>SECTION_PAGES</code> 도 더합니다.
                        </>,
                        <>
                            미리보기 주소는 <code>getKbigxPrintHref(printPath, {'{reportId, sections}'})</code> 로
                            만듭니다. 새 탭은 보고서 id 하나로 보고서를 다시 조회합니다.
                        </>,
                        '이력 카드의 값(기업명 등)은 모달 요약에만 쓰고 PDF 로 넘기지 않습니다. 카드와 PDF 의 같은 정보는 보고서 API 가 맞춰 내려 줍니다.',
                        '이력 카드의 조회기준일 자리는 조회일시(inquiredAt)를 씁니다. 이력 API 가 조회기준일을 주면 그 값으로 바꿉니다.',
                    ]}
                />
            </GuideSection>

            <GuideSection name="접근성">
                <GuideBulletList
                    items={[
                        '항목 묶음은 fieldset · legend(sr-only) 로 이름을 갖고, 체크박스마다 보이는 이름표를 aria-labelledby 로 연결합니다[7.4.1][5.1.1].',
                        "전체선택은 일부만 골라지면 '일부'(indeterminate) 상태로 읽힙니다[8.2.1].",
                        '대상 요약은 dl · dt · dd 로 항목명 · 값 쌍이 읽힙니다.',
                        '이력 카드 버튼은 sr-only 로 기업명을 덧붙여 어느 건의 보고서인지 이름에 담습니다[6.4.3].',
                        '포커스 가두기 · Esc 닫기 · 포커스 복귀는 Dialog(Radix)가 처리합니다[8.2.1].',
                    ]}
                />
            </GuideSection>

            <GuideSection name="Props API">
                <PropsTable
                    items={PROPS_ITEMS}
                    caption="KbigxPrintOutputSelectionDialog · KBigxReportDownloadButton Props 목록"
                />
            </GuideSection>
        </GuidePageShell>
    )
}

export default KbigxPrintOutputSelectionDialogGuidePage
