// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import {ProcessFlow, type ProcessFlowStep} from '@/components/custom/process-flow'
import PropsTable from '@/components/custom/props-table'

export const metadata: Metadata = {title: 'ProcessFlow'}

const REPORT_STEPS: ProcessFlowStep[] = [
    {id: 'extract', label: '전체 국내특허\n평가지표추출'},
    {id: 'compose', label: '학습대상\n특허구성'},
    {id: 'train', label: '평가모형\n학습'},
    {id: 'validate', label: '평가모형\n검증'},
    {id: 'done', label: '특허평가모형\n완료'},
]

const USAGE_CODE = `import {ProcessFlow} from '@/components/custom/process-flow'

<ProcessFlow
  ariaLabel="특허평가프로세스 — 평가모형 구축 순서"
  steps={[
    {id: 'extract', label: '전체 국내특허\\n평가지표추출'},
    {id: 'compose', label: '학습대상\\n특허구성'},
    // …
  ]}
/>`

const STEP_CASES: readonly {title: string; description: string; steps: ProcessFlowStep[]}[] = [
    {
        title: '단계가 셋일 때',
        description: '앞에서부터 진한 색 세 가지를 씁니다.',
        steps: REPORT_STEPS.slice(0, 3),
    },
    {
        title: '단계가 다섯을 넘을 때',
        description: '여섯째 단계부터는 마지막 색(blue.500)을 이어 씁니다.',
        steps: [...REPORT_STEPS, {id: 'extra-1', label: '추가 단계\n여섯'}, {id: 'extra-2', label: '추가 단계\n일곱'}],
    },
    {
        title: '세 줄짜리 이름',
        description: 'label 의 줄바꿈(\\n)대로 글자만 여러 줄로 서고 원 크기는 같습니다.',
        steps: [
            {id: 'a', label: '투입변수를\n특허평가모형에\n적용'},
            {id: 'b', label: '평가등급\n산출'},
        ],
    },
]

// 단계 색은 팔레트 유틸리티(bg-blue-900~500)라 다크에서 옅은 단계로 뒤집힌다 — 쓰는 곳(특허평가 결과 보고서)처럼
// 라이트로 고정한 범위(.light)에서 보여 준다. ReportThemeScope 가 리포트 화면에 같은 클래스를 단다.
const DEMO_FRAME = 'light bg-background text-foreground min-w-0 overflow-x-auto rounded-sm p-6'

const A11Y_ITEMS = [
    <>
        <code>ol</code> 목록으로 그려 단계 수와 순서가 스크린리더에 전해집니다.
        <br />첫 단계에는 &quot;n단계 중&quot; 안내가 붙고, 화살표는 읽지 않습니다[8.2.1].
    </>,
    <>색은 순서를 거드는 장식입니다. 순서는 글과 화살표로 전합니다[5.3.1].</>,
    <>
        흰 글자 대비는 라이트 색 기준입니다. 리포트처럼 라이트로 고정한 범위(<code>ReportThemeScope</code>)에서
        씁니다[5.3.3].
    </>,
    <>
        흐름도가 한 화면에 둘 이상이면 서로 다른 <code>ariaLabel</code> 을 줍니다.
    </>,
]

const PROPS_ITEMS = [
    [
        'ProcessFlow',
        'steps',
        '단계 목록입니다. 넣은 순서대로 원이 서고 화살표가 이어집니다.',
        '필수',
        'ProcessFlowStep[]',
    ],
    ['ProcessFlow', 'ariaLabel', '흐름도 전체의 이름입니다. ol 의 aria-label 로 들어갑니다.', '필수', 'string'],
    [
        'ProcessFlow',
        'className · ol props',
        '네이티브 ol 속성을 전달합니다. children 은 받지 않습니다.',
        'undefined',
        "Omit<ComponentPropsWithoutRef<'ol'>, 'children'>",
    ],
    ['ProcessFlowStep', 'id', '단계 식별자입니다. key 로 쓰이므로 고유해야 합니다.', '필수', 'string'],
    ['ProcessFlowStep', 'label', '단계 이름입니다. 줄바꿈(\\n)이 그대로 여러 줄로 섭니다.', '필수', 'string'],
] as const

const ProcessFlowGuidePage = () => (
    <GuidePageShell
        title="ProcessFlow"
        description="둥근 단계 여럿을 화살표로 이어 순서를 보여 줍니다. 앞 단계일수록 진한 파랑입니다."
        related={['/component-guide/report-shell']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>steps</code> 배열 순서대로 원과 화살표가 이어집니다.
                    <br />
                    특허평가 결과 보고서(인쇄용)의 참고자료 쪽에서 씁니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                <ProcessFlow ariaLabel="특허평가프로세스 — 평가모형 구축 순서" steps={REPORT_STEPS} />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    단계는 지름이 고정된 원(<code>size-40</code>)입니다.
                    <br />
                    색은 blue.900 에서 blue.500 까지 다섯 단계로 바뀝니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                {STEP_CASES.map((item) => (
                    <GuideSubBlock key={item.title} title={item.title} description={item.description}>
                        <div className={DEMO_FRAME}>
                            <ProcessFlow ariaLabel={item.title} steps={item.steps} />
                        </div>
                    </GuideSubBlock>
                ))}
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    사용처는 알맞은 <code>ariaLabel</code> 만 넘기면 됩니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="ProcessFlow Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ProcessFlowGuidePage
