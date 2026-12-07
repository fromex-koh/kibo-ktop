// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {ProgressBar} from '@/components/custom/progress-bar'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'

export const metadata: Metadata = {title: 'ProgressBar'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {ProgressBar} from '@/components/custom/progress-bar'

<ProgressBar label="사업계획 작성 진행률" value={42.5} className="max-w-sm" />`

const VALUE_CODE = `{/* 값 텍스트 숨김 — value/max 로 비율을 계산한다(30/60 = 50%) */}
<ProgressBar label="업로드 진행률" value={30} max={60} showValue={false} />

{/* 소수점 없이 표시 — 42.5 → 43% */}
<ProgressBar label="작성 진행률" value={42.5} valueFractionDigits={0} />`

const STYLE_CODE = `{/* 막대 색 — 시맨틱 배경 유틸 */}
<ProgressBar label="검토 진행률" value={80} indicatorClassName="bg-success" />

{/* 배경 띠 굵기 — 기본 h-2(8px) */}
<ProgressBar label="제출 진행률" value={60} trackClassName="h-3" />`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'progress-bar',
        cells: [
            '작업 · 처리가 얼마나 진행됐는지',
            <code key="component">ProgressBar</code>,
            '백분율 텍스트와 막대를 함께 보입니다.',
        ],
    },
    {
        key: 'score-scale-bar',
        cells: [
            '점수를 눈금 위에 표시',
            <Link key="component" href="/component-guide/score-scale-bar" className={LINK_CLASS}>
                ScoreScaleBar
            </Link>,
            '눈금(0 · 25 · 50 · 75 · 100)과 점수 자리 표시선이 있는 점수 막대입니다(혁신성장역량지수 등).',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        Radix Progress 의 <code>role=&quot;progressbar&quot;</code> 에 <code>label</code> 이 <code>aria-label</code>,
        백분율 글이 <code>aria-valuetext</code> 로 연결됩니다[8.2.1].
        <br />
        <code>aria-valuenow</code> 는 원래 <code>value</code> 가 아니라 0~100 의 백분율입니다.
    </>,
    <>
        화면의 백분율 텍스트는 중복 낭독을 막으려 <code>aria-hidden</code> 입니다.
    </>,
    <>
        값을 숫자로도 보이므로 색만으로 진행 정도를 전하지 않습니다[5.3.1].
        <br />
        <code>showValue={'{false}'}</code> 로 숨기면 주변에 값을 텍스트로 둡니다.
    </>,
]

const PROPS_ITEMS = [
    ['ProgressBar', 'label', '진행 대상을 알리는 이름입니다. aria-label 로 들어갑니다.', '필수', 'string'],
    ['ProgressBar', 'value', '현재 값입니다. 0 ~ max 범위로 보정됩니다.', '필수', 'number'],
    ['ProgressBar', 'max', '완료를 뜻하는 최댓값입니다. 1 미만이면 1 로 보정됩니다.', '100', 'number'],
    ['ProgressBar', 'showValue', '막대 위에 백분율 텍스트를 보입니다.', 'true', 'boolean'],
    ['ProgressBar', 'valueFractionDigits', '백분율 소수점 자릿수입니다. 0 ~ 6 범위로 보정됩니다.', '1', 'number'],
    [
        'ProgressBar',
        'indicatorClassName',
        '채워지는 막대에 덧붙일 클래스입니다. 기본 색은 bg-primary 입니다.',
        'undefined',
        'string',
    ],
    [
        'ProgressBar',
        'trackClassName',
        '배경 띠의 굵기 · 색을 바꿀 클래스입니다. 기본은 h-2 · bg-muted 입니다.',
        'undefined',
        'string',
    ],
    ['ProgressBar', 'className', '래퍼(값 텍스트 + 막대)에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'ProgressBar',
        '...props',
        '나머지 div 속성을 래퍼에 전달합니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'div'>, 'children'>",
    ],
] as const

const ProgressBarGuidePage = () => (
    <GuidePageShell
        title="ProgressBar"
        description="현재 값을 백분율 텍스트와 막대로 함께 보여 주는 진행률 표시입니다."
        related={['/component-guide/score-scale-bar']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>value</code> 와 <code>max</code> 로 비율을 계산해 백분율 텍스트와 스크린리더 값을 함께
                    갱신합니다.
                    <br />
                    폭은 부모를 꽉 채우므로 필요하면 <code>className</code> 으로 상한을 줍니다.
                </>
            }
        >
            <div className="bg-background border-border flex justify-center rounded-xl border p-6">
                <ProgressBar label="사업계획 작성 진행률" value={42.5} className="max-w-sm" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="변형">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="값 표시"
                    description={
                        <>
                            <code>showValue</code> 로 백분율 텍스트를 숨기고, <code>valueFractionDigits</code> 로 소수점
                            자릿수를 바꿉니다.
                        </>
                    }
                >
                    <div className="bg-background border-border flex flex-col gap-6 rounded-xl border p-6">
                        <ProgressBar label="업로드 진행률" value={30} max={60} showValue={false} className="max-w-sm" />
                        <ProgressBar label="작성 진행률" value={42.5} valueFractionDigits={0} className="max-w-sm" />
                    </div>
                    <CodeBlock code={VALUE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="색 · 굵기"
                    description={
                        <>
                            막대 색은 <code>indicatorClassName</code>(기본 <code>bg-primary</code>), 배경 띠는{' '}
                            <code>trackClassName</code>(기본 <code>h-2 bg-muted</code>)으로 바꿉니다.
                            <br />
                            색은 시맨틱 배경 유틸을 씁니다.
                        </>
                    }
                >
                    <div className="bg-background border-border flex flex-col gap-6 rounded-xl border p-6">
                        <ProgressBar
                            label="검토 진행률"
                            value={80}
                            indicatorClassName="bg-success"
                            className="max-w-sm"
                        />
                        <ProgressBar label="제출 진행률" value={60} trackClassName="h-3" className="max-w-sm" />
                    </div>
                    <CodeBlock code={STYLE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="컴포넌트 선택">
            <Table
                caption="ProgressBar · ScoreScaleBar 사용 기준"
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
                    <code>label</code> 과 <code>value</code> 가 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="ProgressBar Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ProgressBarGuidePage
