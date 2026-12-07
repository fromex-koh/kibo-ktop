// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {ReactNode} from 'react'
import type {Metadata} from 'next'
import Link from 'next/link'
import {cn} from '@/lib/utils'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {FIELD_FOCUS_RING} from '@/constants/form'
import {Field, FieldContent, FieldDescription, FieldLabel} from '@/components/ui/field'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import RadioFormDemo from './radio-form-demo'

export const metadata: Metadata = {title: 'Radio'}

const USAGE_CODE = `import {Field, FieldLabel} from '@/components/ui/field'
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group'
import {FIELD_FOCUS_RING} from '@/constants/form'
import {cn} from '@/lib/utils'

<RadioGroup name="payment" defaultValue="card" aria-label="결제 수단">
  <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
    <RadioGroupItem id="payment-card" value="card" />
    <FieldLabel htmlFor="payment-card">신용카드</FieldLabel>
  </Field>
  <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
    <RadioGroupItem id="payment-transfer" value="transfer" />
    <FieldLabel htmlFor="payment-transfer">계좌이체</FieldLabel>
  </Field>
</RadioGroup>`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'preview', header: '기본', align: 'start'},
    {key: 'disabled', header: '비활성 (disabled)', align: 'start'},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

// 표 칸 안의 미리보기 — Radix 가 항목 옆에 두는 숨은 input 이 칸 밖으로 나가지 않게 기준 상자를 둔다.
// 항목의 눌리는 영역(::after)이 칸 여백보다 커서 마지막 줄에서 표 아래로 넘치지 않도록
// 위아래 2 를 더 두고 세로 가운데에 놓는다.
const StatePreview = ({children}: {children: ReactNode}) => (
    <span className="relative inline-flex py-0.5 align-middle">{children}</span>
)

// 미리보기마다 항목 하나짜리 그룹 — 선택 여부는 그룹의 defaultValue 로 정한다.
const STATE_VALUE = 'preview'

const STATE_ROWS = [
    {
        key: 'unchecked',
        cells: [
            '미선택',
            <StatePreview key="preview">
                <RadioGroup aria-label="미선택">
                    <RadioGroupItem value={STATE_VALUE} aria-label="미선택" />
                </RadioGroup>
            </StatePreview>,
            <StatePreview key="disabled">
                <RadioGroup aria-label="미선택 비활성">
                    <RadioGroupItem value={STATE_VALUE} disabled aria-label="미선택 비활성" />
                </RadioGroup>
            </StatePreview>,
            '기본',
        ],
    },
    {
        key: 'checked',
        cells: [
            '선택',
            <StatePreview key="preview">
                <RadioGroup defaultValue={STATE_VALUE} aria-label="선택">
                    <RadioGroupItem value={STATE_VALUE} aria-label="선택" />
                </RadioGroup>
            </StatePreview>,
            <StatePreview key="disabled">
                <RadioGroup defaultValue={STATE_VALUE} aria-label="선택 비활성">
                    <RadioGroupItem value={STATE_VALUE} disabled aria-label="선택 비활성" />
                </RadioGroup>
            </StatePreview>,
            <code key="prop">RadioGroup 의 value / defaultValue</code>,
        ],
    },
] as const

const FORM_CODE = `<form onSubmit={handleSubmit}>
  <FieldSet data-invalid={error || undefined}>
    <FieldLegend id="payment-label">결제 수단</FieldLegend>
    <RadioGroup
      name="paymentMethod"
      value={value}
      onValueChange={setValue}
      required
      aria-labelledby="payment-label"
      aria-invalid={error || undefined}
      aria-describedby={error ? 'payment-error' : undefined}
    >
      <RadioGroupItem id="payment-card" value="card" />
      <FieldLabel htmlFor="payment-card">신용카드</FieldLabel>
      <RadioGroupItem id="payment-transfer" value="transfer" />
      <FieldLabel htmlFor="payment-transfer">계좌이체</FieldLabel>
    </RadioGroup>
    {error ? <FieldError id="payment-error">결제 수단을 선택해 주세요.</FieldError> : null}
  </FieldSet>
</form>

new FormData(form).get('paymentMethod') // 선택된 value 하나`

const DESCRIPTION_CODE = `<RadioGroup defaultValue="email" aria-label="영수증 수신 방법">
  <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
    <RadioGroupItem
      id="receipt-email"
      value="email"
      aria-describedby="receipt-email-description"
    />
    <FieldContent>
      <FieldLabel htmlFor="receipt-email">이메일</FieldLabel>
      <FieldDescription id="receipt-email-description">
        등록된 이메일로 영수증을 전송합니다.
      </FieldDescription>
    </FieldContent>
  </Field>

  <Field orientation="horizontal" data-disabled="true">
    <RadioGroupItem id="receipt-fax" value="fax" disabled />
    <FieldLabel htmlFor="receipt-fax">팩스 수신 불가</FieldLabel>
  </Field>
</RadioGroup>`

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'radio',
        cells: [
            '선택지 중 하나만 고름(목록형)',
            <code key="component">Radio</code>,
            '라벨이 짧고 세로 · 가로로 나열할 때 씁니다.',
        ],
    },
    {
        key: 'radio-chip',
        cells: [
            '선택지마다 제목 + 설명 한두 줄이 붙음',
            <Link key="component" href="/component-guide/radio-chip" className={LINK_CLASS}>
                RadioChip
            </Link>,
            '글만 담는 상자 전체가 눌리는 영역입니다.',
        ],
    },
    {
        key: 'radio-card',
        cells: [
            '선택지마다 설명 · 아이콘이 붙음',
            <Link key="component" href="/component-guide/radio-card" className={LINK_CLASS}>
                RadioCard
            </Link>,
            '카드 전체가 눌리는 영역입니다.',
        ],
    },
    {
        key: 'checkbox',
        cells: [
            '여러 개를 고르거나 선택을 취소할 수 있어야 함',
            <Link key="component" href="/component-guide/checkbox" className={LINK_CLASS}>
                Checkbox
            </Link>,
            'Radio 는 한 번 고르면 선택을 비울 수 없습니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['RadioGroup', 'value', '선택된 항목의 value 입니다. 제어 방식에 씁니다.', 'undefined', 'string'],
    ['RadioGroup', 'defaultValue', '비제어 초기 선택값입니다.', 'undefined', 'string'],
    ['RadioGroup', 'onValueChange', '선택이 바뀔 때 호출됩니다.', 'undefined', '(value: string) => void'],
    ['RadioGroup', 'name', '폼 필드 이름입니다. 선택된 value 하나가 제출됩니다.', 'undefined', 'string'],
    ['RadioGroup', 'required / form', '필수 여부와 연결할 form 입니다.', 'false / undefined', 'boolean / string'],
    ['RadioGroup', 'disabled', '그룹 전체를 비활성으로 둡니다.', 'false', 'boolean'],
    [
        'RadioGroup',
        'orientation',
        '방향키 이동 방향입니다. 지정하지 않으면 네 방향키 모두 이동합니다.',
        'undefined',
        '"horizontal" | "vertical"',
    ],
    ['RadioGroup', 'loop', '끝 항목에서 방향키를 누르면 처음으로 돌아갑니다.', 'true', 'boolean'],
    [
        'RadioGroup',
        'aria-label / aria-labelledby / aria-invalid / aria-describedby',
        '그룹 이름 · 오류 상태 · 오류 메시지를 연결합니다.',
        'undefined',
        'HTML attributes',
    ],
    ['RadioGroup', 'className', '그룹에 덧붙일 클래스입니다. 기본은 grid w-full gap-2 입니다.', 'undefined', 'string'],
    ['RadioGroupItem', 'value', '항목의 값입니다. 그룹 안에서 고유해야 합니다.', '필수', 'string'],
    ['RadioGroupItem', 'disabled', '이 항목만 비활성으로 둡니다.', 'false', 'boolean'],
    [
        'RadioGroupItem',
        'id / aria-describedby',
        'FieldLabel · FieldDescription 과 연결합니다.',
        'undefined',
        'HTML attributes',
    ],
    ['RadioGroupItem', 'className', '항목 원에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        Radix 가 <code>role=&quot;radiogroup&quot;</code> · <code>radio</code> 와 <code>aria-checked</code> 를
        제공합니다.
        <br />
        그룹 이름은 <code>aria-label</code> 또는 <code>FieldLegend</code> + <code>aria-labelledby</code> 로
        붙입니다[7.4.1, 8.2.1].
    </>,
    <>
        <kbd>Tab</kbd> 은 그룹에 한 번 들어가고, 방향키로 항목을 옮기며 선택합니다[6.1.1].
    </>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다[6.1.2].
        <br />
        가로 배치 <code>Field</code> 에 <code>FIELD_FOCUS_RING</code> 을 주면 라벨까지 감쌉니다.
    </>,
    <>
        오류는 그룹의 <code>aria-invalid</code> + <code>aria-describedby</code> 로 <code>FieldError</code> 와
        잇습니다[7.4.2].
    </>,
    <>선택은 색 외에 안쪽 점으로도 구분됩니다[5.3.1].</>,
    <>원 둘레 12px 까지 눌리는 영역입니다. 인접 항목은 간격을 두어 겹치지 않게 합니다[6.1.3].</>,
]

const RadioGuidePage = () => (
    <GuidePageShell
        title="Radio"
        description="여러 선택지 중 하나만 고르는 입력입니다."
        related={[
            '/component-guide/checkbox',
            '/component-guide/radio-chip',
            '/component-guide/radio-card',
            '/component-guide/form-fields',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    선택값은 <code>RadioGroup</code> 이 갖고, 각 <code>RadioGroupItem</code> 에는 고유한{' '}
                    <code>value</code> · <code>id</code> 를 줍니다.
                    <br />
                    그룹에는 <code>aria-label</code> 또는 <code>aria-labelledby</code> 로 이름을 붙입니다.
                    <br />
                    크기는 24px(<code>size-6</code>) 하나뿐이라 <code>size</code> prop 이 없습니다.
                </>
            }
        >
            <RadioGroup defaultValue="card" aria-label="결제 수단" className="flex flex-col gap-3">
                <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
                    <RadioGroupItem value="card" id="radio-card" />
                    <FieldLabel htmlFor="radio-card">신용카드</FieldLabel>
                </Field>
                <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
                    <RadioGroupItem value="transfer" id="radio-transfer" />
                    <FieldLabel htmlFor="radio-transfer">계좌이체</FieldLabel>
                </Field>
            </RadioGroup>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    미선택 · 선택 두 가지입니다.
                    <br />각 상태에 <code>disabled</code> 를 더하면 비활성입니다.
                </>
            }
        >
            <Table caption="Radio 상태 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="설명과 비활성 항목"
                    description={
                        <>
                            <code>FieldContent</code> 안에 <code>FieldLabel</code> · <code>FieldDescription</code> 을
                            두고 <code>aria-describedby</code> 로 연결합니다.
                            <br />
                            <code>disabled</code> 는 항목 하나에도, 그룹 전체에도 줄 수 있습니다.
                        </>
                    }
                >
                    <RadioGroup defaultValue="email" aria-label="영수증 수신 방법" className="flex flex-col gap-4">
                        <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
                            <RadioGroupItem value="email" id="radio-email" aria-describedby="radio-email-description" />
                            <FieldContent>
                                <FieldLabel htmlFor="radio-email" className="text-foreground font-bold">
                                    이메일
                                </FieldLabel>
                                <FieldDescription id="radio-email-description">
                                    등록된 이메일로 영수증을 전송합니다.
                                </FieldDescription>
                            </FieldContent>
                        </Field>
                        <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)} data-disabled="true">
                            <RadioGroupItem value="fax" id="radio-fax" disabled />
                            <FieldLabel htmlFor="radio-fax">팩스 수신 불가</FieldLabel>
                        </Field>
                    </RadioGroup>
                    <CodeBlock code={DESCRIPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>RadioGroup</code> 에 <code>name</code> 을 주면 선택된 <code>value</code> 하나가 제출됩니다.
                    <br />
                    오류는 <code>FieldSet</code> 에 <code>data-invalid</code> 를 주고, 메시지를{' '}
                    <code>aria-describedby</code> 로 연결합니다.
                </>
            }
        >
            <RadioFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="단일 선택은 모양과 선택지 내용에 따라 고릅니다.">
            <Table
                caption="Radio · RadioChip · RadioCard · Checkbox 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix RadioGroup 과 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Radio Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default RadioGuidePage
