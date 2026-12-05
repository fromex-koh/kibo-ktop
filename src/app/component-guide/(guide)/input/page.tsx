// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {Lock} from 'lucide-react'
import {ClearableInput} from '@/components/composite/clearable-input'
import {PasswordInput} from '@/components/composite/password-input'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import GuideSubBlock, {GuideSubBlockGroup} from '@/components/custom/guide-sub-block'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {Field, FieldDescription, FieldError, FieldLabel} from '@/components/ui/field'
import {Input} from '@/components/ui/input'
import {InputGroup, InputGroupAddon, InputGroupInput} from '@/components/ui/input-group'
import InputFormDemo from './input-form-demo'

export const metadata: Metadata = {title: 'Input'}

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const BASIC_CODE = `<Field className="max-w-90">
  <FieldLabel htmlFor="email" className="gap-1 font-bold text-foreground">
    이메일
    <span aria-hidden="true" className="text-error-500">*</span>
    <span className="sr-only"> (필수)</span>
  </FieldLabel>
  <Input
    id="email"
    name="email"
    type="email"
    required
    autoComplete="email"
    placeholder="이메일을 입력하세요"
    aria-describedby="email-description"
  />
  <FieldDescription id="email-description">
    업무용 이메일을 입력해 주세요.
  </FieldDescription>
</Field>`

const STATE_CODE = `{/* 기본 */}
<Field className="max-w-90">
  <FieldLabel htmlFor="company-name" className="font-bold text-foreground">
    기업명
  </FieldLabel>
  <Input id="company-name" name="companyName" placeholder="기업명을 입력하세요" />
</Field>

{/* 값 입력됨 */}
<Field className="max-w-90">
  <FieldLabel htmlFor="manager-name" className="font-bold text-foreground">
    담당자명
  </FieldLabel>
  <Input id="manager-name" name="managerName" defaultValue="홍길동" />
</Field>

{/* 오류 */}
<Field data-invalid className="max-w-90">
  <FieldLabel htmlFor="applicant-name" className="font-bold text-foreground">
    신청자 이름
  </FieldLabel>
  <Input
    id="applicant-name"
    name="applicantName"
    placeholder="이름을 입력하세요"
    aria-invalid="true"
    aria-describedby="applicant-name-error"
  />
  <FieldError id="applicant-name-error">
    신청자 이름을 입력해 주세요.
  </FieldError>
</Field>

{/* 비활성 */}
<Field data-disabled="true" className="max-w-90">
  <FieldLabel htmlFor="disabled-company" className="font-bold text-foreground">
    기업명
  </FieldLabel>
  <Input id="disabled-company" value="기술보증기금" disabled readOnly />
</Field>

{/* 읽기전용 */}
<Field className="max-w-90">
  <FieldLabel htmlFor="corporate-number" className="font-bold text-foreground">
    법인번호
  </FieldLabel>
  <Input id="corporate-number" name="corporateNumber" value="110111-1234567" readOnly />
</Field>`

const COMPOSITE_CODE = `{/* 일반 입력: end action 없음 */}
<Input name="companyName" placeholder="기업명을 입력하세요" />

{/* 일반 입력값을 직접 지워야 할 때 */}
<ClearableInput name="keyword" placeholder="키워드를 입력하세요" />

{/* 비밀번호: 삭제 대신 표시·숨김 */}
<PasswordInput
  name="password"
  placeholder="비밀번호를 입력하세요"
  autoComplete="current-password"
/>

{/* 검색 실행 + 입력값 삭제는 SearchBar 사용 */}
<SearchBar
  name="keyword"
  label="통합 검색"
  placeholder="검색어를 입력하세요"
/>`

const FORM_CODE = `const nameRef = useRef<HTMLInputElement>(null)
const [nameError, setNameError] = useState(false)
const [submittedData, setSubmittedData] = useState('')

const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault()
  const formData = new FormData(event.currentTarget)
  const nextNameError = String(formData.get('applicantName') ?? '').trim() === ''

  setNameError(nextNameError)
  if (nextNameError) {
    nameRef.current?.focus()
    return
  }

  setSubmittedData(JSON.stringify(Object.fromEntries(formData)))
}

<form noValidate onSubmit={handleSubmit}>
  <Field data-invalid={nameError || undefined}>
    <FieldLabel htmlFor="applicant-name">신청자 이름</FieldLabel>
    <ClearableInput
      ref={nameRef}
      id="applicant-name"
      name="applicantName"
      placeholder="이름을 입력하세요"
      required
      aria-invalid={nameError || undefined}
      aria-describedby={nameError ? 'applicant-name-error' : undefined}
    />
    {nameError ? (
      <FieldError id="applicant-name-error">
        신청자 이름을 입력해 주세요.
      </FieldError>
    ) : null}
  </Field>

  <Button type="submit">입력 내용 확인</Button>
  <output aria-live="polite">{submittedData}</output>
</form>`

const ICON_CODE = `import {InputGroup, InputGroupAddon, InputGroupInput} from '@/components/ui/input-group'

<InputGroup>
  <InputGroupInput id="corporate-number" name="corporateNumber" value="110111-1234567" readOnly />
  <InputGroupAddon align="inline-end">
    <Lock aria-hidden="true" />
  </InputGroupAddon>
</InputGroup>`

const UNIT_CODE = `import {InputGroup, InputGroupAddon, InputGroupInput} from '@/components/composite/form-values'
import {NUMBER_FORMAT_THOUSANDS, formatThousands} from '@/lib/number-format'

{/* FormValuesProvider 안 — 단위는 상자 안 오른쪽, 값은 오른쪽 정렬, 세 자리 쉼표 */}
<InputGroup>
  <InputGroupInput
    id="applicant-count"
    name="applicantCount"
    inputMode="numeric"
    placeholder="0"
    format={formatThousands}
    data-number-format={NUMBER_FORMAT_THOUSANDS}
    className="text-right"
  />
  <InputGroupAddon align="inline-end" className="text-foreground">
    명
  </InputGroupAddon>
</InputGroup>`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'prop', header: '지정 방법', align: 'start'},
    {key: 'behavior', header: '동작 · 표시', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'invalid',
        cells: [
            '오류',
            <code key="prop">aria-invalid</code>,
            'Field 에 data-invalid 를 함께 주고 메시지를 aria-describedby 로 잇습니다. 테두리 destructive · 면 bg-field-invalid.',
        ],
    },
    {
        key: 'disabled',
        cells: [
            '비활성',
            <code key="prop">disabled</code>,
            '수정 · 포커스 · 폼 제출에서 빠집니다. 면 bg-field-disabled · 글자 text-disabled.',
        ],
    },
    {
        key: 'readonly',
        cells: [
            '읽기전용',
            <code key="prop">readOnly</code>,
            '수정만 막히고 포커스 · 폼 제출은 됩니다. 면 bg-field-disabled.',
        ],
    },
] as const

const COMPONENT_COLUMNS = [
    {key: 'component', header: '컴포넌트', align: 'start', rowHeader: true},
    {key: 'use', header: '사용 상황', align: 'start', wrap: true},
    {key: 'end', header: '끝 영역', align: 'start', wrap: true},
] as const

const COMPONENT_ROWS = [
    {
        key: 'input',
        cells: [<code key="component">Input</code>, '텍스트 · 이메일 · 숫자 입력', '없음'],
    },
    {
        key: 'clearable',
        cells: [
            <code key="component">ClearableInput</code>,
            '입력값을 한 번에 지워야 할 때',
            '입력값 삭제(값이 있고 포커스가 있을 때만 보임)',
        ],
    },
    {
        key: 'password',
        cells: [
            <code key="component">PasswordInput</code>,
            '비밀번호 입력',
            '표시 · 숨김 (삭제 버튼과 함께 쓰지 않음)',
        ],
    },
    {
        key: 'search',
        cells: [
            <Link key="component" href="/component-guide/search-bar" className={LINK_CLASS}>
                SearchBar
            </Link>,
            '검색 실행이 있는 입력',
            '입력값 삭제 · 검색 실행',
        ],
    },
    {
        key: 'group',
        cells: [
            <code key="component">InputGroup</code>,
            '상태 아이콘 · 단위 · 다른 동작을 붙일 때',
            'InputGroupAddon 또는 InputGroupButton',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Input', 'type', '데이터에 맞는 입력 타입. 비밀번호는 PasswordInput', 'text', 'text | email | tel | url …'],
    ['Input', 'name', '폼 제출 때 쓰는 필드 이름', '-', 'string'],
    ['Input', 'value / defaultValue / onChange', '제어 · 비제어 입력값', '-', 'string'],
    ['Input', 'placeholder', '입력 예시 · 형식 안내. 라벨을 대신하지 못함', '-', 'string'],
    ['Input', 'required / pattern / maxLength', '네이티브 입력 조건', '-', 'native'],
    ['Input', 'disabled / readOnly', '비활성 · 읽기전용', 'false', 'boolean'],
    ['Input', 'aria-invalid / aria-describedby', '오류 상태 · 설명 · 오류 메시지 연결', '-', 'boolean / string'],
    ['Input', 'className', '입력 요소 클래스', 'undefined', 'string'],
    ['ClearableInput', 'clearLabel', '지우기 버튼 aria-label', "'입력 지우기'", 'string'],
    ['ClearableInput', 'endAddon', '지우기 오른쪽에 늘 보이는 애드온', 'undefined', 'ReactNode'],
    ['ClearableInput', 'clearableWhenReadOnly', '읽기전용이어도 값이 있으면 지우기를 둔다', 'false', 'boolean'],
    ['ClearableInput', 'className', '바깥 InputGroup 클래스', 'undefined', 'string'],
    ['ClearableInput', 'inputClassName', '안쪽 input 클래스', 'undefined', 'string'],
    ['PasswordInput', 'showPasswordLabel', '표시 버튼 aria-label', "'비밀번호 표시'", 'string'],
    ['PasswordInput', 'hidePasswordLabel', '숨김 버튼 aria-label', "'비밀번호 숨기기'", 'string'],
    ['PasswordInput', 'inputClassName', '안쪽 input 클래스', 'undefined', 'string'],
] as const

const InputGuidePage = () => (
    <GuidePageShell
        title="Input"
        description="한 줄 값을 입력받는 Input 과 목적별 입력 컴포넌트입니다."
        related={[
            '/component-guide/field-label',
            '/component-guide/textarea',
            '/component-guide/search-bar',
            '/component-guide/form-fields',
            '/component-guide/form-tabs',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>id</code> 를 잇고, 데이터에 맞는{' '}
                    <code>type</code> · <code>name</code> · <code>autoComplete</code> 를 지정합니다.
                    <br />
                    일반 폼 필드는{' '}
                    <Link href="/component-guide/form-fields" className={LINK_CLASS}>
                        Field (form-fields)
                    </Link>
                    로 먼저 표현합니다.
                    <br />
                    높이: <code>h-control-h-md</code>(48px) 고정 · 너비: 부모 폭 100%
                </>
            }
        >
            <Field className="max-w-90">
                <FieldLabel htmlFor="input-email" className="text-foreground gap-1 font-bold">
                    이메일
                    <span aria-hidden="true" className="text-error-500">
                        *
                    </span>
                    <span className="sr-only"> (필수)</span>
                </FieldLabel>
                <Input
                    id="input-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="이메일을 입력하세요"
                    aria-describedby="input-email-description"
                />
                <FieldDescription id="input-email-description">업무용 이메일을 입력해 주세요.</FieldDescription>
            </Field>
            <CodeBlock code={BASIC_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    상태는 Field 와 Input 에 함께 지정합니다.
                    <br />
                    InputGroup · ClearableInput · PasswordInput 도 같은 면 색을 씁니다.
                </>
            }
        >
            <Table caption="Input 상태 처리 기준" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="상태별 미리보기">
                    <div className="grid gap-6 lg:grid-cols-2">
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-state-default" className="text-foreground font-bold">
                                기본
                            </FieldLabel>
                            <Input id="input-state-default" name="companyName" placeholder="기업명을 입력하세요" />
                        </Field>
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-state-filled" className="text-foreground font-bold">
                                값 입력됨
                            </FieldLabel>
                            <Input
                                id="input-state-filled"
                                name="managerName"
                                defaultValue="홍길동"
                                placeholder="이름을 입력하세요"
                            />
                        </Field>
                        <Field data-invalid className="max-w-90">
                            <FieldLabel htmlFor="input-state-error" className="text-foreground font-bold">
                                오류
                            </FieldLabel>
                            <Input
                                id="input-state-error"
                                name="applicantName"
                                placeholder="이름을 입력하세요"
                                aria-invalid="true"
                                aria-describedby="input-state-error-message"
                            />
                            <FieldError id="input-state-error-message">신청자 이름을 입력해 주세요.</FieldError>
                        </Field>
                        <Field data-disabled="true" className="max-w-90">
                            <FieldLabel htmlFor="input-state-disabled" className="text-foreground font-bold">
                                비활성
                            </FieldLabel>
                            <Input id="input-state-disabled" value="기술보증기금" disabled readOnly />
                        </Field>
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-state-readonly" className="text-foreground font-bold">
                                읽기전용
                            </FieldLabel>
                            <Input id="input-state-readonly" name="corporateNumber" value="110111-1234567" readOnly />
                        </Field>
                    </div>
                    <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="조합 예시"
            description={
                <>
                    상자 안 아이콘 · 단위는 <code>InputGroupAddon</code>, 클릭 동작은 <code>InputGroupButton</code> 을
                    씁니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="상태 아이콘" description="읽기전용 칸 끝에 잠금 아이콘을 둡니다.">
                    <Field className="max-w-90">
                        <FieldLabel htmlFor="input-corporate-number" className="text-foreground font-bold">
                            법인번호
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                id="input-corporate-number"
                                name="corporateNumber"
                                value="110111-1234567"
                                readOnly
                            />
                            <InputGroupAddon align="inline-end">
                                <Lock aria-hidden="true" className="size-5" />
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>
                    <CodeBlock code={ICON_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="수량 · 금액 단위"
                    description={
                        <>
                            명 · 건 · 개 · 백만원 · 원 · 일 같은 단위는 상자 안 오른쪽에 두고 값은 오른쪽 정렬합니다.
                            <br />세 자리마다 쉼표를 넣습니다(1,234,567).
                        </>
                    }
                >
                    <Field className="max-w-90">
                        <FieldLabel htmlFor="input-count" className="text-foreground font-bold">
                            신청 인원
                        </FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                id="input-count"
                                name="applicantCount"
                                inputMode="numeric"
                                placeholder="0"
                                className="text-right"
                            />
                            <InputGroupAddon align="inline-end" className="text-foreground">
                                명
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>
                    <GuideBulletList
                        items={[
                            <>
                                <code>type=&quot;number&quot;</code> 대신 form-values 의 <code>InputGroupInput</code> 을
                                씁니다.
                            </>,
                            <>
                                <code>inputMode=&quot;numeric&quot;</code> 과 <code>format={'{formatThousands}'}</code>
                                (lib/number-format)로 쉼표를 넣습니다.
                            </>,
                            <>
                                제출할 때 숫자로 바꾸도록 <code>data-number-format={'{NUMBER_FORMAT_THOUSANDS}'}</code>{' '}
                                를 줍니다.
                            </>,
                            '연도 · 월 · 날짜 · 번호(사업자 · 법인 · 특허 등록) · 전화번호는 쉼표를 넣지 않습니다.',
                            <>
                                음수 · 보낼 값 · setValue 로 넣는 값 · 자릿수 상한은{' '}
                                <Link href="/component-guide/form-tabs" className={LINK_CLASS}>
                                    폼 탭 가이드
                                </Link>
                                를 봅니다.
                            </>,
                        ]}
                    />
                    <CodeBlock code={UNIT_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    오류가 있으면 메시지를 잇고 첫 오류 입력으로 포커스를 옮깁니다.
                    <br />
                    <code>readOnly</code> 값은 제출되고 <code>disabled</code> 값은 빠집니다.
                </>
            }
        >
            <InputFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="입력 상자 끝에 필요한 동작으로 고릅니다.">
            <Table
                caption="입력 목적별 컴포넌트 선택 기준"
                columns={COMPONENT_COLUMNS}
                rows={COMPONENT_ROWS}
                size="md"
            />
            <GuideSubBlockGroup>
                <GuideSubBlock title="미리보기">
                    <div className="grid gap-6 lg:grid-cols-3">
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-default" className="text-foreground font-bold">
                                일반 입력
                            </FieldLabel>
                            <Input id="input-default" name="companyName" placeholder="기업명을 입력하세요" />
                        </Field>
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-clearable" className="text-foreground font-bold">
                                삭제 가능한 입력
                            </FieldLabel>
                            <ClearableInput
                                id="input-clearable"
                                name="keyword"
                                defaultValue="기술평가"
                                placeholder="키워드를 입력하세요"
                            />
                        </Field>
                        <Field className="max-w-90">
                            <FieldLabel htmlFor="input-password" className="text-foreground font-bold">
                                비밀번호
                            </FieldLabel>
                            <PasswordInput
                                id="input-password"
                                name="password"
                                placeholder="비밀번호를 입력하세요"
                                autoComplete="current-password"
                            />
                        </Field>
                    </div>
                    <CodeBlock code={COMPOSITE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList
                items={[
                    <>
                        <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>id</code> 로 라벨을 잇습니다.{' '}
                        <code>placeholder</code> 는 라벨을 대신하지 못합니다[7.4.1].
                    </>,
                    <>
                        오류는 <code>aria-invalid</code> + <code>aria-describedby</code> 로 <code>FieldError</code>(
                        <code>role=&quot;alert&quot;</code>)와 잇습니다[7.4.2].
                    </>,
                    <>
                        오류 칸은 마우스로 제출한 뒤에도 <code>focus</code> 만으로 포커스 외곽선을 표시합니다[6.1.2].
                    </>,
                    <>
                        아이콘 버튼(지우기 · 표시/숨김 · 검색)은 <code>aria-label</code> 을 가집니다[5.1.1]. 오류 ·
                        읽기전용은 색 외에 메시지 · 아이콘으로도 구분합니다[5.3.1].
                    </>,
                    <>
                        <code>onChange</code> 에서 곧바로 제출 · 이동하지 않고 명시적 버튼으로 실행합니다[7.2.1].
                    </>,
                ]}
            />
        </GuideSection>

        <GuideSection
            name="Props API"
            description={
                <>
                    <code>size</code> prop 은 없습니다. 네이티브 input 속성을 그대로 받습니다.
                    <br />
                    PasswordInput 은 <code>type</code> 을 안에서 정해 받지 않습니다. SearchBar props 는{' '}
                    <Link href="/component-guide/search-bar" className={LINK_CLASS}>
                        SearchBar 문서
                    </Link>
                    를 봅니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Input · ClearableInput · PasswordInput Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default InputGuidePage
