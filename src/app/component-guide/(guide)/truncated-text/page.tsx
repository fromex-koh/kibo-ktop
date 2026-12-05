// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import {TruncatedText} from '@/components/composite/truncated-text'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'TruncatedText'}

const LONG_TEXT =
    '차세대 이동통신 네트워크 환경에서 인공지능 기반 트래픽 예측 모델을 이용하여 기지국 간 부하를 분산하고 전송 품질을 유지하는 트래픽 관리 시스템 및 방법'
const SHORT_TEXT = '무선 통신 시스템에서 데이터 및 제어 정보 송수신 방법'
const ONE_LINE_TEXT = '한국전자통신연구원 · 한국과학기술원 · 한국생산기술연구원'
const SUFFIX_TEXT = '(한국전자통신연구원 · 한국과학기술원 · 한국생산기술연구원 · 한국기계연구원 · 한국화학연구원)'

const DEMO_BOX = 'border-subtle-3 typo-body-l-regular text-label-foreground max-w-80 rounded-sm border p-4'

const USAGE_CODE = `import {TruncatedText} from '@/components/composite/truncated-text'

// 표 칸 안 긴 이름 — 두 줄을 넘으면 '…', 잘렸을 때만 툴팁으로 전체 이름을 보인다.
<TruncatedText lines={2} className="break-keep">
  {patent.title}
</TruncatedText>`

const ONE_LINE_CODE = `{/* lines 기본 1 — 줄바꿈 없이 폭을 꽉 채운 뒤 '…'(truncate) */}
<TruncatedText className="min-w-0">{company.name}</TruncatedText>`

const SUFFIX_CODE = `{/* 잘려도 끝의 ')' 를 남긴다 — 잘리면 '…)' 로 끝난다 */}
<TruncatedText lines={2} suffix=")" className="break-keep">{\`(\${holders})\`}</TruncatedText>`

const TOOLTIP_CODE = `import {TruncationTooltip} from '@/components/composite/truncated-text'

// SVG 글자처럼 줄 수로 자를 수 없는 곳 — 글은 직접 자르고, 잘렸는지도 직접 넘긴다
<TruncationTooltip content={label} isTruncated={shortLabel !== label}>
  <text x={x} y={y}>{shortLabel}</text>
</TruncationTooltip>`

const INPUT_COLUMNS = [
    {key: 'device', header: '입력', align: 'start', rowHeader: true},
    {key: 'open', header: '열기', align: 'start', wrap: true},
    {key: 'close', header: '닫기', align: 'start', wrap: true},
] as const

const INPUT_ROWS = [
    {key: 'mouse', cells: ['마우스(PC)', '글 위에 올리기', '글 밖으로 나가기']},
    {key: 'keyboard', cells: ['키보드', 'Tab 으로 초점', '초점 이동 · Esc']},
    {key: 'touch', cells: ['터치(모바일 · 태블릿)', '탭', '같은 글 다시 탭 · 바깥 탭']},
] as const

const USE_COLUMNS = [
    {key: 'where', header: '쓰는 곳', align: 'start', rowHeader: true},
    {key: 'lines', header: '줄 수', align: 'start'},
    {key: 'note', header: '비고', align: 'start', wrap: true},
] as const

const USE_ROWS = [
    {
        key: 'report-text-cell',
        cells: [
            'K-BIGx 웹 보고서 표의 글 칸(ReportTextCell)',
            '2 (일부 1)',
            '특허명 · 출원인 · 권리자 · 기관명 · 이름 · 업종 등. 권리자는 suffix 로 닫는 괄호를 남깁니다.',
        ],
    },
    {key: 'donut-legend', cells: ['PercentageDonutChart 범례 분류명', '1', '-']},
    {
        key: 'chart-name',
        cells: ['DivergingRankChart 막대 이름 · RankPyramidChart 업종명', '1', 'isFocusable={false}(그래프 안)'],
    },
    {key: 'tech-index', cells: ['Tech-Index 문장 속 기업명', '1', '뒤 조사는 TruncatedText 밖에 붙입니다.']},
    {key: 'company-name', cells: ['기업 조회 선택 기업명 · StickyActionBar 선택 칩', '1', '-']},
    {key: 'axis', cells: ['ComboBarLineChart 축 이름', '-', 'TruncationTooltip 만 씁니다.']},
] as const

const A11Y_ITEMS = [
    <>잘린 글만 Tab 초점을 받습니다. 잘리지 않은 글은 Tab 순서에 넣지 않습니다[6.1.1].</>,
    <>
        그래프(<code>role=&quot;img&quot;</code>) · <code>aria-hidden</code> 영역 안의 글은{' '}
        <code>isFocusable={'{false}'}</code> 로 두고, 전체 글은 그래프 이름이나 숨김 표가 읽어 줍니다.
    </>,
    <>
        말줄임은 화면에서만 자르므로 스크린리더는 전체 글을 읽습니다.
        <br />
        <code>suffix</code> 로 글을 줄였을 때도 보이는 글은 <code>aria-hidden</code>, 전체 글은 <code>sr-only</code> 로
        둡니다.
    </>,
    <>
        초점 표시는 <code>focus-visible</code> 외곽선입니다[6.1.2].
    </>,
]

const PROPS_ITEMS = [
    ['TruncatedText', 'children', '보일 글입니다. 툴팁에도 같은 글이 그대로 나옵니다.', '필수', 'string'],
    [
        'TruncatedText',
        'lines',
        '보이는 최대 줄 수입니다. 넘으면 마지막 줄 끝에 … 이 붙습니다. 1 은 줄바꿈 없이 폭을 꽉 채운 뒤 자릅니다(truncate).',
        '1',
        '1 | 2 | 3',
    ],
    [
        'TruncatedText',
        'suffix',
        "잘려도 끝에 남길 글입니다(예: ')'). 잘리면 '…' 뒤에 붙습니다. lines 2 · 3 과 함께 씁니다.",
        'undefined',
        'string',
    ],
    [
        'TruncatedText',
        'isFocusable',
        '잘렸을 때 Tab 초점을 받을지입니다. 그래프 · aria-hidden 영역 안에서는 false 로 둡니다.',
        'true',
        'boolean',
    ],
    ['TruncatedText', 'className', '글 상자에 덧붙일 클래스입니다(예: break-keep · min-w-0).', 'undefined', 'string'],
    ['TruncationTooltip', 'content', '툴팁에 보일 전체 글입니다.', '필수', 'string'],
    ['TruncationTooltip', 'isTruncated', '잘렸는지입니다. true 일 때만 툴팁이 열립니다.', '필수', 'boolean'],
    [
        'TruncationTooltip',
        'children',
        '툴팁을 여는 글 요소 하나(span · SVG text 등)입니다. ref · 이벤트를 받을 수 있어야 합니다.',
        '필수',
        'ReactElement',
    ],
] as const

const TruncatedTextGuidePage = () => (
    <GuidePageShell
        title="TruncatedText"
        description="정해진 줄 수를 넘는 글을 '…'로 자르고, 실제로 잘렸을 때만 전체 글을 툴팁으로 보입니다."
        related={['/component-guide/percentage-donut-chart', '/component-guide/diverging-rank-chart']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    위 칸은 두 줄을 넘어 잘렸으므로 마우스를 올리거나 탭하면 툴팁이 열립니다. 아래 칸은 다 보여 툴팁이
                    없습니다.
                    <br />창 폭이 바뀌면 다시 재서, 넓어져 다 보이면 툴팁도 꺼집니다.
                </>
            }
        >
            <div className="border-subtle-3 typo-body-l-regular text-label-foreground divide-subtle-3 flex max-w-80 flex-col divide-y rounded-sm border">
                <div className="p-4">
                    <TruncatedText lines={2} className="break-keep">
                        {LONG_TEXT}
                    </TruncatedText>
                </div>
                <div className="p-4">
                    <TruncatedText lines={2} className="break-keep">
                        {SHORT_TEXT}
                    </TruncatedText>
                </div>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="한 줄 (lines 기본값)"
                    description={
                        <>
                            <code>lines</code> 를 주지 않으면 한 줄입니다.
                            <br />
                            flex 안에서는 <code>min-w-0</code> 을 함께 줘야 줄어들어 잘립니다.
                        </>
                    }
                >
                    <div className={DEMO_BOX}>
                        <TruncatedText className="min-w-0">{ONE_LINE_TEXT}</TruncatedText>
                    </div>
                    <CodeBlock code={ONE_LINE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="끝 글 남기기 (suffix)"
                    description={
                        <>
                            글이 <code>suffix</code> 로 끝나면, 잘렸을 때 &apos;…&apos; 뒤에 그 글을 붙입니다.
                            <br />
                            <code>lines</code> 2 · 3 과 함께 씁니다.
                        </>
                    }
                >
                    <div className={DEMO_BOX}>
                        <TruncatedText lines={2} suffix=")" className="break-keep">
                            {SUFFIX_TEXT}
                        </TruncatedText>
                    </div>
                    <CodeBlock code={SUFFIX_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    잘린 글에만 툴팁 · 초점이 생깁니다.
                    <br />
                    마우스 · 키보드는 Radix Tooltip 기본 동작을 따르고, 터치는 컴포넌트가 탭으로 열고 닫게 처리합니다.
                </>
            }
        >
            <Table caption="말줄임 툴팁 여닫는 방법" columns={INPUT_COLUMNS} rows={INPUT_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="직접 자르는 글 (TruncationTooltip)"
                    description={
                        <>
                            차트 축 이름처럼 SVG 글자라 줄 수로 자를 수 없는 곳은 글을 직접 자르고{' '}
                            <code>TruncationTooltip</code> 만 감쌉니다.
                            <br />
                            여닫는 방법은 같습니다. 그래프(<code>role=&quot;img&quot;</code>) 안이라 Tab 초점은 두지
                            않습니다.
                        </>
                    }
                >
                    <CodeBlock code={TOOLTIP_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="쓰는 곳"
                    description={
                        <>
                            K-BIGx 웹 보고서 표의 글 칸은 <code>ReportTextCell</code>(innovation-growth-report-parts)로
                            감쌉니다.
                            <br />
                            법인 표기((주) · 주식회사)를 이름과 붙이고, 띄어 쓴 글은 낱말 단위 · 띄어쓰기 없는 이름은
                            글자 단위로 줄을 바꿉니다.
                        </>
                    }
                >
                    <Table caption="말줄임 툴팁 쓰는 곳" columns={USE_COLUMNS} rows={USE_ROWS} size="md" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="TruncatedText · TruncationTooltip Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default TruncatedTextGuidePage
