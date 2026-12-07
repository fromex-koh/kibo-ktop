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
import {Checkbox} from '@/components/ui/checkbox'
import {Field, FieldContent, FieldDescription, FieldLabel} from '@/components/ui/field'
import CheckboxFormDemo from './checkbox-form-demo'
import CheckboxIndeterminateDemo from './checkbox-indeterminate-demo'

export const metadata: Metadata = {title: 'Checkbox'}

const USAGE_CODE = `import {cn} from '@/lib/utils'
import {Checkbox} from '@/components/ui/checkbox'
import {Field, FieldLabel} from '@/components/ui/field'
import {FIELD_FOCUS_RING} from '@/constants/form'

<Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
  <Checkbox id="terms" name="terms" value="agreed" />
  <FieldLabel htmlFor="terms">이용약관에 동의합니다</FieldLabel>
</Field>`

const DESCRIPTION_CODE = `<Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
  <Checkbox id="notice" aria-describedby="notice-description" />
  <FieldContent>
    <FieldLabel htmlFor="notice">알림 수신</FieldLabel>
    <FieldDescription id="notice-description">
      서비스 소식을 이메일로 받습니다.
    </FieldDescription>
  </FieldContent>
</Field>`

const FORM_CODE = `<form onSubmit={handleSubmit}>
  {interests.map((interest) => (
    <Field key={interest.value} orientation="horizontal">
      <Checkbox
        id={\`interest-\${interest.value}\`}
        name="interest"
        value={interest.value}
      />
      <FieldLabel htmlFor={\`interest-\${interest.value}\`}>
        {interest.label}
      </FieldLabel>
    </Field>
  ))}
</form>

const formData = new FormData(form)
formData.getAll('interest') // 선택된 값 배열`

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'preview', header: '기본', align: 'start'},
    {key: 'disabled', header: '비활성 (disabled)', align: 'start'},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

// 표 칸 안의 미리보기 — Radix 가 Checkbox 옆에 두는 숨은 input 이 칸 밖으로 나가 표에 스크롤이 생기지 않게 기준 상자를 둔다.
// Checkbox 의 눌리는 영역(::after, 위아래 12)이 칸 여백(10)보다 커서 마지막 줄에서 표 아래로 넘치므로
// 위아래 2 를 더 두고 세로 가운데에 놓는다.
const StatePreview = ({children}: {children: ReactNode}) => (
    <span className="relative inline-flex py-0.5 align-middle">{children}</span>
)

const STATE_ROWS = [
    {
        key: 'unchecked',
        cells: [
            '미선택',
            <StatePreview key="preview">
                <Checkbox aria-label="미선택" />
            </StatePreview>,
            <StatePreview key="disabled">
                <Checkbox disabled aria-label="미선택 비활성" />
            </StatePreview>,
            '기본',
        ],
    },
    {
        key: 'checked',
        cells: [
            '선택',
            <StatePreview key="preview">
                <Checkbox defaultChecked aria-label="선택" />
            </StatePreview>,
            <StatePreview key="disabled">
                <Checkbox defaultChecked disabled aria-label="선택 비활성" />
            </StatePreview>,
            <code key="prop">checked / defaultChecked</code>,
        ],
    },
    {
        key: 'indeterminate',
        cells: [
            '부분 선택',
            <StatePreview key="preview">
                <Checkbox defaultChecked="indeterminate" aria-label="부분 선택" />
            </StatePreview>,
            <StatePreview key="disabled">
                <Checkbox defaultChecked="indeterminate" disabled aria-label="부분 선택 비활성" />
            </StatePreview>,
            <code key="prop">checked=&quot;indeterminate&quot;</code>,
        ],
    },
] as const

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'checkbox',
        cells: [
            '여러 개를 고르거나 단일 동의 여부를 받음',
            <code key="component">Checkbox</code>,
            '항목마다 독립적으로 켜고 끕니다.',
        ],
    },
    {
        key: 'radio',
        cells: [
            '여러 항목 중 하나만 고름',
            <Link key="component" href="/component-guide/radio" className={LINK_CLASS}>
                Radio
            </Link>,
            '같은 그룹에서 하나만 선택됩니다.',
        ],
    },
    {
        key: 'switch',
        cells: [
            '설정을 즉시 켜고 끔',
            <Link key="component" href="/component-guide/switch" className={LINK_CLASS}>
                Switch
            </Link>,
            '저장 버튼 없이 바로 적용되는 설정에 씁니다.',
        ],
    },
    {
        key: 'consent-list',
        cells: [
            '약관 · 동의 항목을 묶어 받음',
            <Link key="component" href="/component-guide/consent-list" className={LINK_CLASS}>
                ConsentList
            </Link>,
            '전체 동의와 항목별 동의를 한 묶음으로 제공합니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    [
        'Checkbox',
        'checked',
        '선택 상태입니다. 제어 방식에 씁니다. 부분 선택은 "indeterminate".',
        'undefined',
        'boolean | "indeterminate"',
    ],
    [
        'Checkbox',
        'onCheckedChange',
        '상태가 바뀔 때 호출됩니다.',
        'undefined',
        '(checked: boolean | "indeterminate") => void',
    ],
    ['Checkbox', 'defaultChecked', '비제어 초기 상태입니다.', 'undefined (미선택)', 'boolean | "indeterminate"'],
    [
        'Checkbox',
        'name / value',
        '폼 필드 이름과 제출값입니다. 체크된 항목만 제출되며 value 기본값은 on 입니다.',
        'undefined',
        'string',
    ],
    ['Checkbox', 'required / form', '필수 여부와 연결할 form 입니다.', 'undefined', 'boolean / string'],
    ['Checkbox', 'disabled', '클릭 · 포커스가 막히고 폼 제출에서 빠집니다.', 'false', 'boolean'],
    [
        'Checkbox',
        'id / aria-describedby / aria-invalid / aria-labelledby',
        'FieldLabel, 설명 · 오류 메시지와 연결합니다.',
        'undefined',
        'HTML attributes',
    ],
    [
        'Checkbox',
        'className',
        '체크박스 상자에 덧붙일 클래스입니다. 공통 스타일은 theme/checkbox.variants.ts 에서 바꿉니다.',
        'undefined',
        'string',
    ],
] as const

const A11Y_ITEMS = [
    <>
        모든 Checkbox 에 <code>FieldLabel htmlFor</code> 를 연결합니다[7.4.1].
        <br />
        라벨을 눌러도 토글됩니다.
    </>,
    <>
        오류는 <code>aria-invalid</code> + <code>aria-describedby</code> + <code>FieldError</code> 로 알립니다[7.4.2].
        <br />
        필수 표시 <code>*</code> 에는 <code>sr-only</code> &quot;(필수)&quot; 를 함께 둡니다[5.3.1].
    </>,
    <>
        <kbd>Tab</kbd> 으로 이동하고 <kbd>Space</kbd> 로 토글합니다[6.1.1].
    </>,
    <>
        포커스는 외곽선으로 표시됩니다[6.1.2].
        <br />
        <code>Field</code> 에 <code>FIELD_FOCUS_RING</code> 을 주면 외곽선이 라벨까지 감쌉니다.
    </>,
    <>
        상자 둘레 12px 까지 눌리는 영역입니다[6.1.3].
        <br />
        세로로 쌓을 때는 <code>FieldGroup</code> 간격을 그대로 써서 인접 항목과 겹치지 않게 합니다.
    </>,
]

const CheckboxGuidePage = () => (
    <GuidePageShell
        title="Checkbox"
        description="여러 개를 고르거나 동의 여부를 받는 입력입니다."
        related={[
            '/component-guide/radio',
            '/component-guide/switch',
            '/component-guide/consent-list',
            '/component-guide/form-fields',
        ]}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>Checkbox</code> 의 <code>id</code> 를
                    연결합니다.
                    <br />
                    크기는 24px(<code>size-6</code>) 하나뿐이라 <code>size</code> prop 이 없습니다.
                </>
            }
        >
            <Field orientation="horizontal" className={cn('w-fit', FIELD_FOCUS_RING)}>
                <Checkbox id="checkbox-terms" defaultChecked />
                <FieldLabel htmlFor="checkbox-terms">이용약관에 동의합니다</FieldLabel>
            </Field>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    미선택 · 선택 · 부분 선택 세 가지입니다.
                    <br />각 상태에 <code>disabled</code> 를 더하면 비활성입니다. 제어(<code>checked</code>) · 비제어(
                    <code>defaultChecked</code>) 모두 지원합니다.
                </>
            }
        >
            <Table caption="Checkbox 상태 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection name="조합 예시">
            <GuideSubBlockGroup>
                <GuideSubBlock
                    title="라벨과 설명"
                    description={
                        <>
                            <code>FieldContent</code> 안에 <code>FieldLabel</code> · <code>FieldDescription</code> 을
                            둡니다.
                            <br />
                            설명은 <code>aria-describedby</code> 로 연결합니다.
                        </>
                    }
                >
                    <Field orientation="horizontal" className={cn('w-fit max-w-90', FIELD_FOCUS_RING)}>
                        <Checkbox id="checkbox-notice" aria-describedby="checkbox-notice-description" />
                        <FieldContent>
                            <FieldLabel htmlFor="checkbox-notice" className="text-foreground font-bold">
                                알림 수신
                            </FieldLabel>
                            <FieldDescription id="checkbox-notice-description">
                                서비스 소식을 이메일로 받습니다.
                            </FieldDescription>
                        </FieldContent>
                    </Field>
                    <CodeBlock code={DESCRIPTION_CODE} language="tsx" copyLabel="복사" />
                </GuideSubBlock>

                <GuideSubBlock
                    title="전체 선택"
                    description={
                        <>
                            하위 항목이 일부만 선택되면 요약 Checkbox 를 <code>indeterminate</code> 로 둡니다.
                            <br />
                            요약 Checkbox 에는 <code>name</code> 을 주지 않아 하위 값만 제출됩니다.
                        </>
                    }
                >
                    <div className="border-foreground-subtle/30 bg-pastel-neutral/40 rounded-sm border p-5">
                        <CheckboxIndeterminateDemo />
                    </div>
                </GuideSubBlock>
            </GuideSubBlockGroup>
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    체크된 항목의 <code>name</code> · <code>value</code> 만 제출됩니다. 같은 <code>name</code> 의 여러
                    값은 <code>FormData.getAll()</code> 로 읽습니다.
                    <br />
                    필수 동의 오류는 <code>Field</code> 의 <code>data-invalid</code> · <code>aria-invalid</code> ·{' '}
                    <code>FieldError</code> 로 알리고, 첫 오류 항목으로 포커스를 옮깁니다.
                </>
            }
        >
            <CheckboxFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="하나만 고르는지, 여러 개를 고르는지, 동의 묶음인지로 나눕니다.">
            <Table
                caption="Checkbox · Radio · Switch · ConsentList 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection
            name="접근성"
            description={
                <>
                    체크박스 역할과 상태(<code>aria-checked</code>)는 Radix 가 처리합니다.
                    <br />
                    사용처는 라벨과 오류 연결을 맡습니다.
                </>
            }
        >
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="그 밖의 속성은 Radix Checkbox 와 같습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Checkbox Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default CheckboxGuidePage
