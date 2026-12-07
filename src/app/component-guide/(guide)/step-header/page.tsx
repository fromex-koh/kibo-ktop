// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {StepHeader, StepHeaderCompact} from '@/components/composite/step-header'
import {SELF_DIAGNOSIS_STEPS} from '@/constants/technology-evaluation'

export const metadata: Metadata = {title: 'StepHeader'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const DEMO_FRAME = 'bg-background border-subtle-3 flex flex-col gap-8 rounded-md border p-6'

const USAGE_CODE = `import {StepHeader} from '@/components/composite/step-header'

const STEPS = [
  '고객 정보 활용 동의',
  '기업·기술정보 입력',
  '체크리스트 입력',
  '제출 완료',
]

<StepHeader
  title="고객 정보 활용 동의"
  steps={STEPS}
  current={1}
  description="자가진단 진행을 위해 기업의 정보제공 동의 여부를 확인해 주세요."
/>`

const COMPACT_CODE = `import {StepHeaderCompact} from '@/components/composite/step-header'

<StepHeaderCompact
  title="기업·기술정보 입력"
  steps={STEPS}
  current={2}
/>`

const STEP_CASES = [
    {current: 2, title: '기업·기술정보 입력', description: '평가에 필요한 기업 및 기술 정보를 입력해 주세요.'},
    {
        current: 3,
        title: '체크리스트 입력',
        description: '평가 항목별 체크리스트를 작성해 주세요. 해당사항에 맞게 선택해 주십시오.',
    },
    {current: 4, title: '제출 완료', description: '자가진단 제출이 완료되었습니다.'},
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'step-header',
        cells: [
            '단계형 화면의 단계 제목 + 진행바',
            <code key="c">StepHeader</code>,
            'h2 제목 · 설명 · 진행바를 한 묶음으로 둡니다. 화면 제목(h1) 아래에 둡니다.',
        ],
    },
    {
        key: 'compact',
        cells: [
            '좁은 화면 상단에 고정되는 단계 표시',
            <code key="c">StepHeaderCompact</code>,
            '현재/전체 수와 제목만 보여 줍니다. 제목이 h1 이라 같은 폭에서 PageTitleBar 를 감추는 화면에서만 씁니다.',
        ],
    },
    {
        key: 'progress',
        cells: [
            '진행바만 필요',
            <Link key="c" href="/component-guide/step-progress" className={LINK_CLASS}>
                StepProgress
            </Link>,
            'StepHeader 안의 진행바입니다. 제목 · 설명을 따로 둘 때 단독으로 씁니다.',
        ],
    },
    {
        key: 'section-header',
        cells: [
            '단계 구분이 없는 섹션 제목',
            <Link key="c" href="/component-guide/section-header" className={LINK_CLASS}>
                SectionHeader
            </Link>,
            '진행 상태가 없는 일반 섹션에 씁니다. size="lg" 이면 StepHeader 제목과 크기가 같습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        <code>StepHeader</code> 는 <code>header</code> 안에 제목을 <code>h2</code> 로 그립니다. 단계는 바꿀 수 없습니다.
        <br />
        화면 제목(h1) 바로 아래에 두어 헤딩 단계를 건너뛰지 않습니다[6.4.2].
    </>,
    <>
        <code>StepHeaderCompact</code> 는 제목이 <code>h1</code> 입니다.
        <br />
        같은 폭에서 PageTitleBar(h1)를 <code>display: none</code> 으로 감춰 h1 이 하나만 남는 화면에서만 씁니다[6.4.2].
    </>,
    <>
        진행바는 <code>role=&quot;progressbar&quot;</code> 로 &quot;4단계 중 1단계 · 단계 제목&quot;처럼
        읽힙니다[8.2.1].
        <br />
        현재 단계는 숫자와 제목 글자로도 표시해 색에만 의존하지 않습니다[5.3.1].
    </>,
    <>
        <code>steps</code> 의 제목은 서로 겹치지 않게 넘깁니다(목록의 key 로도 쓰입니다).
    </>,
]

const PROPS_ITEMS = [
    ['StepHeader', 'title', '단계 제목입니다. h2 로 그립니다.', '필수', 'ReactNode'],
    ['StepHeader', 'steps', '전체 단계 제목 목록입니다. 길이가 전체 단계 수입니다.', '필수', 'readonly string[]'],
    [
        'StepHeader',
        'current',
        '현재 단계 번호입니다(1부터). 범위를 벗어나면 첫 · 마지막 단계로 맞춥니다.',
        '필수',
        'number',
    ],
    ['StepHeader', 'description', '제목 아래 설명입니다.', 'undefined', 'ReactNode'],
    ['StepHeader', 'className', '바깥 header 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'StepHeader',
        '그 밖의 header 속성',
        'header 에 그대로 전달됩니다(title 제외).',
        '-',
        "Omit<ComponentPropsWithoutRef<'header'>, 'title'>",
    ],
    ['StepHeaderCompact', 'title', '단계 제목입니다. h1 로 그립니다.', '필수', 'ReactNode'],
    [
        'StepHeaderCompact',
        'steps',
        '전체 단계 제목 목록입니다. 길이가 전체 단계 수입니다.',
        '필수',
        'readonly string[]',
    ],
    [
        'StepHeaderCompact',
        'current',
        '현재 단계 번호입니다(1부터). 범위를 벗어나면 첫 · 마지막 단계로 맞춥니다.',
        '필수',
        'number',
    ],
    ['StepHeaderCompact', 'className', '바깥 header 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'StepHeaderCompact',
        '그 밖의 header 속성',
        'header 에 그대로 전달됩니다(title 제외). description 은 받지 않습니다.',
        '-',
        "Omit<ComponentPropsWithoutRef<'header'>, 'title'>",
    ],
] as const

const StepHeaderGuidePage = () => (
    <GuidePageShell
        title="StepHeader"
        description="다단계 화면의 단계 제목 · 설명과 진행바를 한 묶음으로 보여 주는 헤더입니다."
        related={[
            '/component-guide/step-progress',
            '/component-guide/step-navigation',
            '/component-guide/section-header',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>steps</code> 에 전체 단계 제목을, <code>current</code> 에 현재 단계 번호(1부터)를 넘깁니다.
                    <br />
                    진행바(최대 폭 588px)는 xl 미만에서 제목 아래에, xl 부터 제목 오른쪽에 놓입니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                <StepHeader
                    title="고객 정보 활용 동의"
                    steps={SELF_DIAGNOSIS_STEPS}
                    current={1}
                    description="자가진단 진행을 위해 기업의 정보제공 동의 여부를 확인해 주세요."
                />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>StepHeaderCompact</code> 는 진행바 · 설명 없이 현재/전체 단계 수와 제목만 보여 줍니다.
                    <br />
                    좁은 화면 상단에 고정되는 자리에 씁니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                <StepHeaderCompact title="기업·기술정보 입력" steps={SELF_DIAGNOSIS_STEPS} current={2} />
            </div>
            <CodeBlock code={COMPACT_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    <code>current</code> 에 따라 진행바와 현재 · 다음 단계 제목이 바뀝니다.
                    <br />
                    마지막 단계에서는 다음 단계 제목이 나오지 않습니다.
                </>
            }
        >
            <div className={DEMO_FRAME}>
                {STEP_CASES.map((step) => (
                    <StepHeader
                        key={step.current}
                        title={step.title}
                        steps={SELF_DIAGNOSIS_STEPS}
                        current={step.current}
                        description={step.description}
                    />
                ))}
            </div>
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="화면 폭과 진행바 필요 여부로 고릅니다.">
            <Table
                caption="StepHeader · StepProgress · SectionHeader 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API">
            <PropsTable items={PROPS_ITEMS} caption="StepHeader Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default StepHeaderGuidePage
