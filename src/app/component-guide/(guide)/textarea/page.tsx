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
import {Field, FieldError, FieldLabel} from '@/components/ui/field'
import {Textarea} from '@/components/ui/textarea'
import TextareaCounterDemo from './textarea-counter-demo'
import TextareaFormDemo from './textarea-form-demo'

export const metadata: Metadata = {title: 'Textarea'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'
const FIELD_CLASS = 'max-w-90'

const USAGE_CODE = `import {Field, FieldLabel} from '@/components/ui/field'
import {Textarea} from '@/components/ui/textarea'

<Field className="max-w-90">
  <FieldLabel htmlFor="summary">요약</FieldLabel>
  <Textarea id="summary" name="summary" placeholder="내용을 입력하세요" />
</Field>`

const COUNTER_CODE = `import {TextareaCounter} from '@/components/composite/textarea-counter'
import {Field, FieldDescription, FieldLabel} from '@/components/ui/field'

const [message, setMessage] = useState('')

<Field className="max-w-90">
  <FieldLabel htmlFor="inquiry">문의 내용</FieldLabel>
  <TextareaCounter
    id="inquiry"
    name="inquiry"
    required
    maxLength={100}
    value={message}
    onChange={(event) => setMessage(event.currentTarget.value)}
    placeholder="내용을 입력하세요"
    aria-describedby="inquiry-help"
    footer={
      <FieldDescription id="inquiry-help">
        문의 내용을 100자 이내로 입력해 주세요.
      </FieldDescription>
    }
  />
</Field>`

const STATE_CODE = `{/* 오류 — Field 와 Textarea 에 함께 */}
<Field data-invalid>
  <FieldLabel htmlFor="summary">요약</FieldLabel>
  <Textarea id="summary" aria-invalid="true" aria-describedby="summary-error" />
  <FieldError id="summary-error">내용을 입력해 주세요.</FieldError>
</Field>

{/* 비활성 */}
<Textarea value="비활성 내용입니다." disabled readOnly />

{/* 읽기전용 */}
<Textarea name="summary" value="수정할 수 없는 내용입니다." readOnly />`

const FORM_CODE = `const inquiryRef = useRef<HTMLTextAreaElement>(null)
const [inquiry, setInquiry] = useState('')
const [inquiryError, setInquiryError] = useState(false)

const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault()
  const nextError = !inquiry.trim()
  setInquiryError(nextError)

  if (nextError) {
    inquiryRef.current?.focus()
    return
  }

  console.log(Object.fromEntries(new FormData(event.currentTarget)))
}

<form noValidate onSubmit={handleSubmit}>
  <Field data-invalid={inquiryError || undefined}>
    <FieldLabel htmlFor="inquiry">문의 내용</FieldLabel>
    <TextareaCounter
      ref={inquiryRef}
      id="inquiry"
      name="inquiry"
      required
      maxLength={100}
      value={inquiry}
      onChange={(event) => {
        setInquiry(event.currentTarget.value)
        setInquiryError(false)
      }}
      aria-invalid={inquiryError || undefined}
      aria-describedby={inquiryError ? 'inquiry-error' : undefined}
      footer={
        inquiryError
          ? <FieldError id="inquiry-error">문의 내용을 입력해 주세요.</FieldError>
          : null
      }
    />
  </Field>

  <Button type="submit">입력 내용 확인</Button>
</form>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'prop', header: '지정 방법', align: 'start'},
    {key: 'behavior', header: '동작', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'invalid',
        cells: [
            '오류',
            <code key="prop">aria-invalid</code>,
            'Field 에 data-invalid 를 함께 줍니다. 붉은 테두리 + 옅은 붉은 면(bg-field-invalid)입니다.',
        ],
    },
    {
        key: 'disabled',
        cells: ['비활성', <code key="prop">disabled</code>, '수정 · 포커스가 막히고 폼 제출에서 빠집니다.'],
    },
    {
        key: 'readonly',
        cells: [
            '읽기전용',
            <code key="prop">readOnly</code>,
            '수정만 막힙니다. 포커스 · 폼 제출은 됩니다. 면은 비활성과 같은 bg-field-disabled 입니다.',
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'situation', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'reason', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'single-line',
        cells: [
            '한 줄 입력(이름 · 번호 · 이메일)',
            <Link key="component" href="/component-guide/input" className={LINK_CLASS}>
                Input
            </Link>,
            '줄바꿈이 필요 없는 짧은 값입니다.',
        ],
    },
    {
        key: 'textarea',
        cells: [
            '여러 줄 입력, 길이 제한 표시 없음',
            <code key="component">Textarea</code>,
            '최소 높이 120px · 크기 조절 없음 · 넘치면 안에서 스크롤합니다.',
        ],
    },
    {
        key: 'counter',
        cells: [
            '여러 줄 입력 + 글자 수 표시',
            <code key="component">TextareaCounter</code>,
            '현재 / 최대 글자 수를 아래에 보여 주고 입력을 maxLength 로 제한합니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'Textarea',
        'name / value / defaultValue / onChange',
        '필드 이름과 입력값입니다. 제어 · 비제어 모두 됩니다.',
        '-',
        'textarea attributes',
    ],
    ['Textarea', 'placeholder', '입력 예시입니다. 라벨을 대신하지 못합니다.', 'undefined', 'string'],
    ['Textarea', 'required / minLength / maxLength', '필수 여부와 길이 조건입니다.', 'undefined', 'boolean / number'],
    ['Textarea', 'disabled / readOnly', '비활성 · 읽기전용 상태입니다.', 'false', 'boolean'],
    [
        'Textarea',
        'id / aria-invalid / aria-describedby',
        'FieldLabel, 설명 · 오류 메시지와 연결합니다.',
        'undefined',
        'string',
    ],
    ['Textarea', 'className', 'textarea 요소에 덧붙일 클래스입니다.', 'undefined', 'string'],
    ['TextareaCounter', 'maxLength', '필수. 입력 제한이자 카운터의 최댓값입니다.', '-', 'number'],
    [
        'TextareaCounter',
        'footer',
        '카운터 왼쪽에 둘 설명(FieldDescription) · 오류(FieldError)입니다.',
        'undefined',
        'ReactNode',
    ],
    ['TextareaCounter', 'aria-describedby', '넘긴 id 뒤에 카운터 id 를 자동으로 덧붙입니다.', 'undefined', 'string'],
    ['TextareaCounter', 'containerClassName', 'Textarea 와 카운터를 감싼 상자의 클래스입니다.', 'undefined', 'string'],
    ['TextareaCounter', 'className', '안쪽 Textarea 에 덧붙일 클래스입니다.', 'undefined', 'string'],
    [
        'TextareaCounter',
        '그 밖의 속성',
        'Textarea 속성을 그대로 받습니다(ref 포함).',
        '-',
        'ComponentProps<typeof Textarea>',
    ],
] as const

const A11Y_ITEMS = [
    <>
        <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>id</code> 를 연결합니다[7.4.1].
        <br />
        안내 문구는 <code>placeholder</code> 가 아니라 <code>FieldDescription</code> 으로 둡니다.
    </>,
    <>
        오류는 <code>aria-invalid</code> + <code>aria-describedby</code> + <code>FieldError</code>(
        <code>role=&quot;alert&quot;</code>)로 알립니다[7.4.2].
        <br />
        제출 시 첫 오류 칸으로 포커스를 옮깁니다.
    </>,
    <>
        <code>TextareaCounter</code> 는 글자 수를 <code>aria-live=&quot;polite&quot;</code> 로 알립니다[8.2.1].
        <br />
        숫자 표시는 숨기고 “현재 n자, 최대 m자” 문장을 읽어 줍니다.
    </>,
    <>
        포커스 외곽선은 <code>focus-visible</code> 에서 그립니다[6.1.2].
        <br />
        오류 칸은 마우스로 제출한 뒤 포커스가 옮겨져도(<code>focus</code>) 표시됩니다.
    </>,
]

const TextareaGuidePage = () => (
    <GuidePageShell
        title="Textarea"
        description="여러 줄을 입력받는 칸입니다. 글자 수를 함께 보여 줄 때는 TextareaCounter 를 씁니다."
        related={['/component-guide/form-fields', '/component-guide/field-label', '/component-guide/input']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>Field</code> 안에 <code>FieldLabel</code> 과 함께 둡니다.
                    <br />
                    <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>Textarea</code> 의 <code>id</code> 를
                    맞춥니다.
                </>
            }
        >
            <Field className={FIELD_CLASS}>
                <FieldLabel htmlFor="textarea-basic-default" className="text-foreground font-bold">
                    요약
                </FieldLabel>
                <Textarea id="textarea-basic-default" name="summary" placeholder="내용을 입력하세요" />
            </Field>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    크기 · 모양 변형은 없습니다.
                    <br />
                    글자 수 표시가 필요하면 <code>TextareaCounter</code> 로 바꿉니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="TextareaCounter"
                    description={
                        <>
                            칸 아래에 현재 / 최대 글자 수를 보여 주고, 입력을 <code>maxLength</code> 로 막습니다.
                            <br />
                            설명 · 오류 문구는 <code>footer</code> 에 넣으면 카운터 왼쪽에 놓입니다.
                        </>
                    }
                >
                    <TextareaCounterDemo />
                    <CodeBlock code={COUNTER_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    상태는 <code>Field</code> 와 <code>Textarea</code> 에 함께 지정합니다.
                    <br />
                    <code>TextareaCounter</code> 도 같은 속성을 받습니다.
                </>
            }
        >
            <Table caption="Textarea 상태 처리 기준" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="상태별 미리보기">
                    <div className="grid gap-6 lg:grid-cols-2">
                        <Field className={FIELD_CLASS}>
                            <FieldLabel htmlFor="textarea-state-default" className="text-foreground font-bold">
                                기본
                            </FieldLabel>
                            <Textarea id="textarea-state-default" name="defaultNote" placeholder="내용을 입력하세요" />
                        </Field>
                        <Field className={FIELD_CLASS}>
                            <FieldLabel htmlFor="textarea-state-filled" className="text-foreground font-bold">
                                값 입력됨
                            </FieldLabel>
                            <Textarea id="textarea-state-filled" name="filledNote" defaultValue="입력된 내용입니다." />
                        </Field>
                        <Field data-invalid className={FIELD_CLASS}>
                            <FieldLabel htmlFor="textarea-state-error" className="text-foreground font-bold">
                                오류
                            </FieldLabel>
                            <Textarea
                                id="textarea-state-error"
                                name="errorNote"
                                placeholder="내용을 입력하세요"
                                aria-invalid="true"
                                aria-describedby="textarea-state-error-message"
                            />
                            <FieldError id="textarea-state-error-message">내용을 입력해 주세요.</FieldError>
                        </Field>
                        <Field data-disabled="true" className={FIELD_CLASS}>
                            <FieldLabel htmlFor="textarea-state-disabled" className="text-foreground font-bold">
                                비활성
                            </FieldLabel>
                            <Textarea id="textarea-state-disabled" value="비활성 내용입니다." disabled readOnly />
                        </Field>
                        <Field className={FIELD_CLASS}>
                            <FieldLabel htmlFor="textarea-state-readonly" className="text-foreground font-bold">
                                읽기전용
                            </FieldLabel>
                            <Textarea
                                id="textarea-state-readonly"
                                name="readonlyNote"
                                value="수정할 수 없는 내용입니다."
                                readOnly
                            />
                        </Field>
                    </div>
                    <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>name</code> 을 주면 입력값이 폼으로 제출됩니다.
                    <br />
                    <code>readOnly</code> 값은 제출되고 <code>disabled</code> 값은 빠집니다.
                    <br />
                    오류가 있으면 메시지를 연결하고 첫 오류 칸으로 포커스를 옮깁니다.
                </>
            }
        >
            <TextareaFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="입력 길이와 글자 수 표시 여부로 고릅니다.">
            <Table
                caption="Input · Textarea · TextareaCounter 선택 기준"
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
                    <code>Textarea</code> 는 네이티브 textarea 속성을 그대로 받습니다.
                    <br />
                    <code>TextareaCounter</code> 는 여기에 카운터용 속성이 더해집니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Textarea · TextareaCounter Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default TextareaGuidePage
