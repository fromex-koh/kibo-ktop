// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {RadioChip, RadioChipGroup} from '@/components/composite/radio-chip'
import {RadioChipDemo} from './radio-chip-demo'

export const metadata: Metadata = {title: 'RadioChip'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const USAGE_CODE = `import {RadioChip, RadioChipGroup} from '@/components/composite/radio-chip'

const [task, setTask] = useState('')

<h3 id="next-tasks-title">진행할 업무 선택</h3>

<RadioChipGroup value={task} onValueChange={setTask} aria-labelledby="next-tasks-title">
  {tasks.map((item) => (
    <RadioChip
      key={item.value}
      value={item.value}
      title={item.title}
      description={item.description.map((sentence) => (
        <span key={sentence} className="block">{sentence}</span>
      ))}
    />
  ))}
</RadioChipGroup>`

// 상태 미리보기 — 상태마다 칩 하나짜리 묶음. 선택은 묶음의 defaultValue, 비활성은 칩의 disabled 로 만든다.
const STATE_VALUE = 'preview'
const STATE_DESCRIPTION = '부가 설명이 들어가면 제목 아래에 놓입니다.'

const STATE_PREVIEWS = [
    {key: 'unchecked', label: '미선택', checked: false, disabled: false},
    {key: 'checked', label: '선택', checked: true, disabled: false},
    {key: 'unchecked-disabled', label: '미선택 · 비활성', checked: false, disabled: true},
    {key: 'checked-disabled', label: '선택 · 비활성', checked: true, disabled: true},
] as const

const STATE_STYLE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'look', header: '모양', align: 'start', wrap: true},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_STYLE_ROWS = [
    {
        key: 'unchecked',
        cells: ['미선택', '회색 테두리 · 흰 면 · 회색 제목(Regular) · 연한 회색 설명', '기본'],
    },
    {
        key: 'checked',
        cells: [
            '선택',
            <span key="look">
                파란 테두리 · 옅은 파란 면 · 파란 제목(Bold) · 파란 설명.
                <br />
                마우스를 올렸을 때도 같은 모양입니다.
            </span>,
            <code key="prop">RadioChipGroup 의 value / defaultValue</code>,
        ],
    },
    {
        key: 'unchecked-disabled',
        cells: [
            '미선택 · 비활성',
            '회색 면 · 회색 테두리 · 흐린 글자. 마우스를 올려도 바뀌지 않습니다.',
            <code key="prop">RadioChip 의 disabled</code>,
        ],
    },
    {
        key: 'checked-disabled',
        cells: [
            '선택 · 비활성',
            '비활성 모양에 한 단계 진한 테두리와 굵은 제목을 더해 고른 칩이 보입니다.',
            <code key="prop">고른 칩에 disabled (전체는 RadioChipGroup 의 disabled)</code>,
        ],
    },
] as const

const STATE_CODE = `<RadioChipGroup defaultValue="bulk-data" aria-label="진행할 업무 선택">
  <RadioChip value="bulk-data" title="평가내역조회" />
  {/* 이 칩만 고를 수 없습니다. */}
  <RadioChip value="batch-evaluation" title="일괄평가 진행" disabled />
</RadioChipGroup>`

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <RadioChipGroup name="nextTask" required aria-labelledby="next-tasks-title">
    <RadioChip value="bulk-data" title="평가내역조회" />
    <RadioChip value="batch-evaluation" title="일괄평가 진행" />
  </RadioChipGroup>
  <Button type="submit">다음</Button>
</form>

new FormData(form).get('nextTask') // 고른 value 하나 · 비활성 칩은 제출되지 않음`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'radio-chip',
        cells: [
            '제목 + 설명 한두 줄 중 하나를 고름',
            <code key="component">RadioChip</code>,
            '글만 담는 낮은 상자입니다. 배지 · 일러스트가 없습니다.',
        ],
    },
    {
        key: 'chip',
        cells: [
            '한 줄짜리 값을 고름',
            <Link key="component" href="/component-guide/chip" className={LINK_CLASS}>
                Chip
            </Link>,
            '라벨만 있는 작은 칩입니다. 여러 개 고르기(ChipCheckbox)도 됩니다.',
        ],
    },
    {
        key: 'radio-card',
        cells: [
            '배지 · 일러스트가 붙은 큰 선택지',
            <Link key="component" href="/component-guide/radio-card" className={LINK_CLASS}>
                RadioCard
            </Link>,
            '카드 전체가 라디오입니다. 누르면 이동하지 않고 값만 고릅니다.',
        ],
    },
    {
        key: 'selectable-card',
        cells: [
            '라디오 · 체크박스 표시가 보여야 함',
            <Link key="component" href="/component-guide/selectable-card" className={LINK_CLASS}>
                SelectableCard
            </Link>,
            '컨트롤과 라벨 · 배지를 한 카드로 묶습니다.',
        ],
    },
] as const

const A11Y_ITEMS = [
    <>
        Radix RadioGroup 이 <code>role=&quot;radiogroup&quot;</code> · <code>radio</code> 와 선택 상태를 전달합니다
        [8.2.1].
    </>,
    <>
        <kbd>Tab</kbd> 은 묶음에 한 번 들어가고, 방향키로 칩을 옮기며 고릅니다[6.1.1].
    </>,
    <>
        묶음 이름은 <code>aria-labelledby</code> 또는 <code>aria-label</code> 로 줍니다[7.4.1].
        <br />
        칩의 이름은 <code>title</code> · <code>description</code> 글자 전체입니다.
    </>,
    <>
        칩이 <code>button</code> 이라 <code>title</code> · <code>description</code> 에는 <code>span</code> 만 넣습니다(
        <code>p</code> · <code>div</code> 금지)[8.1.1].
    </>,
    <>선택은 테두리 · 면 색과 제목 굵기로 함께 표시합니다[5.3.1].</>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다[6.1.2].
    </>,
    <>
        비활성 칩은 <code>disabled</code> 버튼이라 포커스가 가지 않고, 사용 불가로 읽힙니다.
    </>,
]

const PROPS_ITEMS = [
    ['RadioChipGroup', 'value', '고른 칩의 value 입니다. 제어 방식에 씁니다.', 'undefined', 'string'],
    ['RadioChipGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    ['RadioChipGroup', 'onValueChange', '선택이 바뀔 때 호출됩니다.', 'undefined', '(value: string) => void'],
    ['RadioChipGroup', 'name', '폼 필드 이름입니다. 고른 value 하나가 제출됩니다.', 'undefined', 'string'],
    ['RadioChipGroup', 'required / form', '필수 여부와 연결할 form 입니다.', 'false / undefined', 'boolean / string'],
    ['RadioChipGroup', 'disabled', '묶음 전체를 비활성으로 둡니다.', 'false', 'boolean'],
    ['RadioChipGroup', 'aria-labelledby / aria-label', '묶음 이름입니다.', 'undefined', 'string'],
    [
        'RadioChipGroup',
        'className',
        '묶음에 덧붙일 클래스입니다. 기본은 한 줄 1개, md 부터 2개씩 놓는 grid 입니다.',
        'undefined',
        'string',
    ],
    ['RadioChip', 'value', '칩의 값입니다. 묶음 안에서 고유해야 합니다.', '필수', 'string'],
    ['RadioChip', 'title', '칩 제목입니다.', '필수', 'ReactNode'],
    [
        'RadioChip',
        'description',
        '제목 아래 설명입니다. 줄을 나누려면 block span 으로 넘깁니다.',
        'undefined',
        'ReactNode',
    ],
    ['RadioChip', 'disabled', '이 칩만 비활성으로 둡니다.', 'false', 'boolean'],
    ['RadioChip', 'className', '칩에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const RadioChipGuidePage = () => (
    <GuidePageShell
        title="RadioChip"
        description="제목과 설명을 가운데 정렬로 담은 상자 중 하나를 고르는 입력입니다."
        related={[
            '/component-guide/chip',
            '/component-guide/radio-card',
            '/component-guide/radio',
            '/component-guide/selectable-card',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>RadioChipGroup</code> 안에 <code>RadioChip</code> 을 넣고, 칩마다 <code>value</code> ·{' '}
                    <code>title</code> 을 줍니다.
                    <br />
                    칩은 한 줄에 하나씩, md(768px)부터 두 개씩 놓입니다.
                    <br />
                    나란한 칩은 가장 높은 칩에 높이를 맞춥니다.
                </>
            }
        >
            <div className="flex flex-col gap-4">
                <h3 id="radio-chip-usage-label" className="typo-title-m-bold text-foreground">
                    진행할 업무 선택
                </h3>
                <RadioChipDemo labelledBy="radio-chip-usage-label" />
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    미선택 · 선택 두 가지이고, 각 상태에 <code>disabled</code> 를 더하면 비활성입니다.
                    <br />
                    설명이 있어도 같은 규칙으로 바뀝니다.
                </>
            }
        >
            <div className="grid gap-6 md:grid-cols-2">
                {STATE_PREVIEWS.map((state) => (
                    <div key={state.key} className="flex flex-col gap-3">
                        <h3 className="typo-title-m-bold text-foreground">{state.label}</h3>
                        <RadioChipGroup
                            defaultValue={state.checked ? STATE_VALUE : undefined}
                            aria-label={`${state.label} 상태 예시`}
                            className="md:grid-cols-1"
                        >
                            <RadioChip value={STATE_VALUE} title="제목" disabled={state.disabled} />
                        </RadioChipGroup>
                        <RadioChipGroup
                            defaultValue={state.checked ? STATE_VALUE : undefined}
                            aria-label={`${state.label} 상태 예시(설명 포함)`}
                            className="md:grid-cols-1"
                        >
                            <RadioChip
                                value={STATE_VALUE}
                                title="제목"
                                description={STATE_DESCRIPTION}
                                disabled={state.disabled}
                            />
                        </RadioChipGroup>
                    </div>
                ))}
            </div>
            <Table
                caption="RadioChip 상태별 모양과 지정 방법"
                columns={STATE_STYLE_COLUMNS}
                rows={STATE_STYLE_ROWS}
                size="md"
            />
            <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>RadioChipGroup</code> 에 <code>name</code> 을 주면 고른 <code>value</code> 하나가 제출됩니다.
                    <br />
                    <code>required</code> 를 주면 고르기 전에는 제출이 막힙니다.
                </>
            }
        >
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="하나만 고르는 선택지는 담는 내용에 따라 나눠 씁니다.">
            <Table
                caption="RadioChip · Chip · RadioCard · SelectableCard 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix RadioGroup 의 Root · Item 과 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="RadioChip Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RadioChipGuidePage
