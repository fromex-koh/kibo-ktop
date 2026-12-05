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
import ComboboxFormDemo from './combobox-form-demo'
import {ComboboxDemo, ComboboxStatesDemo} from './combobox-demo'

export const metadata: Metadata = {title: 'Combobox'}

const USAGE_CODE = `import {Combobox} from '@/components/composite/combobox'

const [value, setValue] = useState('')

<Field className="max-w-90">
  <FieldLabel htmlFor="corp">기업형태</FieldLabel>
  <Combobox
    id="corp"
    options={corpTypes}
    value={value}
    onValueChange={setValue}
    placeholder="기업형태를 선택하세요"
    aria-describedby="corp-help"
  />
  <FieldDescription id="corp-help">
    기업형태를 검색해 한 가지를 선택해 주세요.
  </FieldDescription>
</Field>`

const DROPDOWN_CODE = `<Combobox
  id="program"
  type="dropdown"
  options={programs}
  value={value}
  onValueChange={setValue}
  placeholder="지원 프로그램을 선택하세요"
  searchPlaceholder="지원 프로그램 검색"
/>`

const FORM_CODE = `const [value, setValue] = useState('')
const [hasError, setHasError] = useState(false)

const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
  event.preventDefault()
  const nextError = !value
  setHasError(nextError)

  if (nextError) {
    document.getElementById('organization')?.focus()
    return
  }

  console.log(Object.fromEntries(new FormData(event.currentTarget)))
}

<form noValidate onSubmit={handleSubmit}>
  <Field data-invalid={hasError || undefined}>
    <FieldLabel htmlFor="organization">신청 기관</FieldLabel>
    <Combobox
      id="organization"
      name="organization"
      required
      options={organizations}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        setHasError(false)
      }}
      aria-invalid={hasError || undefined}
      aria-describedby={hasError ? 'organization-error' : undefined}
    />
    {hasError ? (
      <FieldError id="organization-error">
        신청 기관을 선택해 주세요.
      </FieldError>
    ) : null}
  </Field>
  <Button type="submit">선택 내용 확인</Button>
</form>`

const STATE_CODE = `{/* 오류 — Field 와 Combobox 에 함께 */}
<Field data-invalid>
  <FieldLabel htmlFor="corp">기업형태</FieldLabel>
  <Combobox
    id="corp"
    options={corpTypes}
    value=""
    aria-invalid="true"
    aria-describedby="corp-error"
  />
  <FieldError id="corp-error">필수 항목입니다.</FieldError>
</Field>

{/* 읽기전용: 검색 · 값 변경 막힘, 값은 제출됨 */}
<Combobox options={corpTypes} value="corp" readOnly />

{/* 비활성: 포커스 · 검색 · 선택 막힘, 제출 제외 */}
<Combobox options={corpTypes} value="corp" disabled />`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const TYPE_COLUMNS = [
    {key: 'type', header: 'type', align: 'start', rowHeader: true},
    {key: 'search', header: '검색 위치', align: 'start'},
    {key: 'use', header: '사용 기준', align: 'start', wrap: true},
] as const

const TYPE_ROWS = [
    {
        key: 'input',
        cells: [<code key="type">input</code>, '필드 입력창', '선택지가 많아 바로 검색을 시작해야 할 때 (기본값)'],
    },
    {
        key: 'dropdown',
        cells: [<code key="type">dropdown</code>, '열린 목록 안', 'Select 처럼 값을 먼저 보고, 필요할 때만 검색할 때'],
    },
] as const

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
            'Field 에 data-invalid 를 함께 주고, 메시지를 aria-describedby 로 연결합니다.',
        ],
    },
    {
        key: 'readonly',
        cells: ['읽기전용', <code key="prop">readOnly</code>, '검색 · 값 변경이 막힙니다. 값은 제출됩니다.'],
    },
    {
        key: 'disabled',
        cells: ['비활성', <code key="prop">disabled</code>, '포커스 · 검색 · 선택이 막히고 폼 제출에서 빠집니다.'],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'situation', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'reason', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'combobox',
        cells: [
            '선택지가 많아 검색해서 하나를 고를 때',
            <code key="component">Combobox</code>,
            '입력한 글자로 선택지를 거릅니다.',
        ],
    },
    {
        key: 'select',
        cells: [
            '검색 없이 목록에서 고르면 충분할 때',
            <Link key="component" href="/component-guide/select" className={LINK_CLASS}>
                Select
            </Link>,
            '크기 2단(lg · md)과 defaultValue 를 지원합니다.',
        ],
    },
    {
        key: 'search-select-dialog',
        cells: [
            '지점 · 은행처럼 묶음을 고른 뒤 검색해서 한 줄을 고를 때',
            <Link key="component" href="/component-guide/search-select-dialog" className={LINK_CLASS}>
                SearchSelectDialog
            </Link>,
            '모달 안에서 묶음 선택 · 검색 · 확인 순서로 고릅니다.',
        ],
    },
    {
        key: 'date-picker',
        cells: [
            '날짜를 고를 때',
            <Link key="component" href="/component-guide/date-picker" className={LINK_CLASS}>
                DatePicker
            </Link>,
            '달력 팝오버로 고릅니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Combobox', 'options', '필수. 선택지 목록입니다.', '-', '{value: string; label: string}[]'],
    ['Combobox', 'type', '검색창 위치입니다.', "'input'", "'input' | 'dropdown'"],
    [
        'Combobox',
        'value',
        '선택된 option 의 value 입니다. 생략하면 컴포넌트 안에서 값을 관리합니다(defaultValue 는 없음).',
        'undefined',
        'string',
    ],
    [
        'Combobox',
        'onValueChange',
        '선택이 바뀔 때 호출됩니다. 선택을 비우면 빈 문자열이 옵니다.',
        'undefined',
        '(value: string) => void',
    ],
    ['Combobox', 'placeholder', '값이 없을 때 필드에 보이는 문구입니다.', "'선택하세요'", 'string'],
    ['Combobox', 'searchPlaceholder', 'dropdown 타입의 목록 안 검색창 문구입니다.', "'검색어를 입력하세요'", 'string'],
    ['Combobox', 'emptyText', '검색 결과가 없을 때 문구입니다.', "'결과가 없습니다.'", 'string'],
    [
        'Combobox',
        'name / form / required',
        '폼 필드 이름, 연결할 form id, 필수 여부입니다.',
        'undefined',
        'string / string / boolean',
    ],
    ['Combobox', 'disabled', '포커스 · 검색 · 선택이 막히고 폼 제출에서 빠집니다.', 'undefined', 'boolean'],
    ['Combobox', 'readOnly', '검색 · 값 변경이 막히고 폼 제출은 유지됩니다.', 'undefined', 'boolean'],
    [
        'Combobox',
        'id / aria-invalid / aria-describedby',
        'FieldLabel, 설명 · 오류 메시지와 연결합니다. input 은 입력창, dropdown 은 트리거에 붙습니다.',
        'undefined',
        'string / boolean',
    ],
    ['Combobox', 'className', '입력창 상자(input) 또는 트리거(dropdown)에 덧붙일 클래스입니다.', 'undefined', 'string'],
] as const

const A11Y_ITEMS = [
    <>
        <code>FieldLabel htmlFor</code> 와 <code>id</code> 를 연결합니다[7.4.1].
        <br />
        <code>placeholder</code> 는 라벨을 대신하지 못합니다.
    </>,
    <>
        오류는 <code>aria-invalid</code> + <code>aria-describedby</code> + <code>FieldError</code> 로 알립니다[7.4.2].
        <br />
        색만으로 오류를 전하지 않도록 메시지를 함께 둡니다[5.3.1].
    </>,
    <>
        <kbd>↑</kbd> <kbd>↓</kbd> 로 항목을 옮기고 <kbd>Enter</kbd> 로 고르며 <kbd>Esc</kbd> 로 닫습니다[6.1.1].
        <br />
        콤보박스 역할과 키보드 조작은 Base UI 가 처리합니다.
    </>,
    <>키보드 포커스는 외곽선으로 표시됩니다[6.1.2].</>,
]

const ComboboxGuidePage = () => (
    <GuidePageShell
        title="Combobox"
        description="검색해서 하나를 고르는 입력입니다. 검색창 위치에 따라 input · dropdown 두 타입이 있습니다."
        related={[
            '/component-guide/form-fields',
            '/component-guide/select',
            '/component-guide/search-select-dialog',
            '/component-guide/input',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>id</code> 를 <code>FieldLabel</code> 의 <code>htmlFor</code> 와 맞춥니다.
                    <br />
                    선택지는 <code>options</code> 배열로 넘기고, 선택값은 <code>value</code> ·{' '}
                    <code>onValueChange</code> 로 관리합니다.
                </>
            }
        >
            <ComboboxDemo />
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    두 타입은 props 가 같고 검색창 위치만 다릅니다.
                    <br />
                    높이는 48px 하나라 <code>size</code> 는 없습니다.
                </>
            }
        >
            <GuideSubBlockGroup>
                <GuideSubBlock title="type">
                    <Table caption="Combobox type 사용 기준" columns={TYPE_COLUMNS} rows={TYPE_ROWS} size="md" />
                    <CodeBlock code={DROPDOWN_CODE} language="tsx" copyLabel="dropdown 복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    상태는 <code>Field</code> 와 <code>Combobox</code> 에 함께 지정합니다.
                </>
            }
        >
            <Table caption="Combobox 상태 처리 기준" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
            <GuideSubBlockGroup>
                <GuideSubBlock title="상태별 미리보기">
                    <ComboboxStatesDemo />
                    <CodeBlock code={STATE_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>name</code> 을 주면 선택한 option 의 <code>value</code> 가 폼으로 제출됩니다.
                    <br />
                    읽기전용 값은 제출되고 비활성 값은 빠집니다.
                    <br />
                    필수 검증과 오류 연결은 사용처가 합니다.
                </>
            }
        >
            <ComboboxFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="검색이 필요한지, 목록 길이가 어떤지로 고릅니다.">
            <Table
                caption="Combobox · Select · SearchSelectDialog · DatePicker 선택 기준"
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
                    <code>options</code> 만 필수입니다.
                </>
            }
        >
            <PropsTable items={PROPS_ITEMS} caption="Combobox Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default ComboboxGuidePage
