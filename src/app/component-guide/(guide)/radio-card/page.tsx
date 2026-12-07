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
import {RadioCardBesideDemo, RadioCardDemo} from './radio-card-demo'

export const metadata: Metadata = {title: 'RadioCard'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {RadioCard, RadioCardGroup} from '@/components/composite/radio-card'

const [model, setModel] = useState('')

<p id="evaluation-models-title">Tech-Index 평가모형을 선택해 주세요.</p>

<RadioCardGroup value={model} onValueChange={setModel} aria-labelledby="evaluation-models-title">
  {models.map((item) => (
    <RadioCard
      key={item.value}
      value={item.value}
      badge={item.badge}
      title={item.title}
      description={<>{item.description[0]}<br />{item.description[1]}</>}
      illustration={<Image src={item.illustration} alt="" width={148} height={100} />}
    />
  ))}
</RadioCardGroup>`

const BELOW_CODE = `// 기본(below) — 설명이 제목 · 일러스트 줄 아래 전체 폭에 놓입니다.
<RadioCard value="general" badge="Tech-Index" title="혁신성장역량지수 (일반)" description={…} illustration={…} />`

const BESIDE_CODE = `// beside — 설명을 제목 바로 아래(일러스트 왼쪽 칸)에 두어 카드가 낮아집니다.
<RadioCard
  value="verification"
  descriptionPlacement="beside"
  title="평가검증 하기"
  description={<>문장 1<br />문장 2</>}
  illustration={…}
/>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {key: 'unchecked', cells: ['미선택', '회색 테두리 · 흰 면', '기본']},
    {
        key: 'checked',
        cells: [
            '선택',
            '파란 테두리 · 옅은 파란 면. 마우스를 올렸을 때도 같은 모양입니다.',
            <code key="prop">RadioCardGroup 의 value / defaultValue</code>,
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            '전용 모양이 없습니다. 고를 수 없고 마우스를 올려도 강조되지 않습니다.',
            <code key="prop">RadioCard 또는 RadioCardGroup 의 disabled</code>,
        ],
    },
] as const

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <RadioCardGroup
    name="evaluationModel"
    value={model}
    onValueChange={setModel}
    required
    aria-labelledby="evaluation-models-title"
  >
    …
  </RadioCardGroup>

  {/* 고르기 전에는 다음 버튼을 잠급니다. */}
  <StepNavigation appearance="plain" next={{type: 'submit', disabled: !model, children: '다음'}} />
</form>

new FormData(form).get('evaluationModel') // 고른 value 하나`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'radio-card',
        cells: [
            '배지 · 일러스트가 붙은 큰 선택지',
            <code key="component">RadioCard</code>,
            '누르면 이동하지 않고 값만 고릅니다.',
        ],
    },
    {
        key: 'option-card',
        cells: [
            '누르면 다른 화면으로 이동',
            <Link key="component" href="/component-guide/option-card" className={LINK_CLASS}>
                OptionCard
            </Link>,
            '겉모습은 같고 카드 전체가 링크입니다.',
        ],
    },
    {
        key: 'radio-chip',
        cells: [
            '제목 + 설명 한두 줄만 있는 선택지',
            <Link key="component" href="/component-guide/radio-chip" className={LINK_CLASS}>
                RadioChip
            </Link>,
            '글만 담는 낮은 상자입니다.',
        ],
    },
    {
        key: 'selectable-card',
        cells: [
            '라디오 · 체크박스 표시가 보여야 함',
            <Link key="component" href="/component-guide/selectable-card" className={LINK_CLASS}>
                SelectableCard
            </Link>,
            '여러 개 고르기(체크박스)도 됩니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        Radix RadioGroup 이 <code>role=&quot;radiogroup&quot;</code> · <code>radio</code> 와 선택 상태를 전달합니다
        [8.2.1].
    </>,
    <>
        <kbd>Tab</kbd> 은 묶음에 한 번 들어가고, 방향키로 카드를 옮기며 고릅니다[6.1.1].
    </>,
    <>
        묶음 이름은 <code>aria-labelledby</code> 또는 <code>aria-label</code> 로 줍니다[7.4.1].
    </>,
    <>
        카드가 <code>button</code> 이라 안에는 <code>span</code> · <code>br</code> 만 넣습니다(<code>p</code> ·{' '}
        <code>div</code> 금지)[8.1.1].
    </>,
    <>
        장식용 일러스트는 <code>alt=&quot;&quot;</code> 로 둡니다[5.1.1].
    </>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다[6.1.2].
    </>,
]

const PROPS_ITEMS = [
    ['RadioCardGroup', 'value', '고른 카드의 value 입니다. 제어 방식에 씁니다.', 'undefined', 'string'],
    ['RadioCardGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    ['RadioCardGroup', 'onValueChange', '선택이 바뀔 때 호출됩니다.', 'undefined', '(value: string) => void'],
    ['RadioCardGroup', 'name', '폼 필드 이름입니다. 고른 value 하나가 제출됩니다.', 'undefined', 'string'],
    ['RadioCardGroup', 'required / form', '필수 여부와 연결할 form 입니다.', 'false / undefined', 'boolean / string'],
    ['RadioCardGroup', 'disabled', '묶음 전체를 비활성으로 둡니다.', 'false', 'boolean'],
    ['RadioCardGroup', 'aria-labelledby / aria-label', '묶음 이름입니다.', 'undefined', 'string'],
    [
        'RadioCardGroup',
        'className',
        '묶음에 덧붙일 클래스입니다. 기본은 한 줄 1장, xl 부터 2장씩 놓는 grid 입니다.',
        'undefined',
        'string',
    ],
    ['RadioCard', 'value', '카드의 값입니다. 묶음 안에서 고유해야 합니다.', '필수', 'string'],
    ['RadioCard', 'title', '카드 제목입니다.', '필수', 'ReactNode'],
    [
        'RadioCard',
        'badge',
        '제목 위 배지입니다. 문자열은 기본 Badge(solid · info · pill · sm)로, 요소는 그대로 그립니다.',
        'undefined',
        'ReactNode',
    ],
    ['RadioCard', 'description', '설명입니다. 줄을 나누려면 br 을 넣습니다.', 'undefined', 'ReactNode'],
    ['RadioCard', 'illustration', '제목 오른쪽 일러스트 자리입니다.', 'undefined', 'ReactNode'],
    [
        'RadioCard',
        'descriptionPlacement',
        '설명 자리입니다. below 는 아래 전체 폭, beside 는 제목 바로 아래입니다.',
        "'below'",
        "'below' | 'beside'",
    ],
    ['RadioCard', 'disabled', '이 카드만 비활성으로 둡니다.', 'false', 'boolean'],
    ['RadioCard', 'className', '카드에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const RadioCardGuidePage = () => (
    <GuidePageShell
        title="RadioCard"
        description="배지 · 제목 · 설명 · 일러스트를 담은 카드 중 하나를 고르는 입력입니다."
        related={[
            '/component-guide/option-card',
            '/component-guide/radio-chip',
            '/component-guide/selectable-card',
            '/component-guide/radio',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>RadioCardGroup</code> 안에 <code>RadioCard</code> 를 넣고, 카드마다 <code>value</code> ·{' '}
                    <code>title</code> 을 줍니다.
                    <br />
                    카드는 한 줄에 한 장씩, xl(1280px)부터 두 장씩 놓입니다.
                </>
            }
        >
            <div className="flex flex-col gap-4">
                <p id="radio-card-usage-label" className="typo-body-l-medium text-foreground">
                    Tech-Index 평가모형을 선택해 주세요.
                </p>
                <RadioCardDemo labelledBy="radio-card-usage-label" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>descriptionPlacement</code> 로 설명 자리를 고릅니다.
                    <br />
                    모바일에서는 두 배치 모두 세로로 쌓입니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="below (기본)" description="설명이 제목 · 일러스트 줄 아래 전체 폭에 놓입니다.">
                    <CodeBlock code={BELOW_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
                <GuideSubBlock
                    title="beside"
                    description="설명을 제목 바로 아래(일러스트 왼쪽 칸)에 두어 카드가 낮아집니다. 설명이 긴 선택지에 씁니다."
                >
                    <div className="flex flex-col gap-4">
                        <p id="radio-card-beside-label" className="typo-body-l-medium text-foreground">
                            평가를 진행할 방식을 선택해주세요.
                        </p>
                        <RadioCardBesideDemo labelledBy="radio-card-beside-label" />
                    </div>
                    <CodeBlock code={BESIDE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    테두리 두께는 늘 2px 이고 색만 바뀝니다.
                    <br />
                    고를 때 카드 크기가 변하지 않습니다.
                </>
            }
        >
            <Table caption="RadioCard 상태별 모양과 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>RadioCardGroup</code> 에 <code>name</code> 을 주면 고른 <code>value</code> 하나가 제출됩니다.
                    <br />
                    필수값이면 고르기 전까지 다음 버튼을 <code>disabled</code> 로 둡니다.
                </>
            }
        >
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="이동하는 카드인지, 값을 고르는 카드인지로 먼저 나눕니다.">
            <Table
                caption="RadioCard · OptionCard · RadioChip · SelectableCard 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix RadioGroup 의 Root · Item 과 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="RadioCard Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RadioCardGuidePage
