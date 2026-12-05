// [퍼블리싱 가이드 전용] 이 파일은 /component-guide 문서 화면이다. 서비스 화면과 무관하며 이식하지 않아도 된다.

import type {Metadata} from 'next'
import Link from 'next/link'
import {cn} from '@/lib/utils'
import {Switch} from '@/components/composite/control-switch'
import CodeBlock from '@/components/custom/code-block'
import {GuideBulletList} from '@/components/custom/guide-lists'
import GuidePageShell from '@/components/custom/guide-page-shell'
import GuideSection from '@/components/custom/guide-section'
import PropsTable from '@/components/custom/props-table'
import {Table} from '@/components/custom/table'
import {FIELD_FOCUS_RING} from '@/constants/form'
import {Field, FieldLabel} from '@/components/ui/field'
import SwitchFormDemo from './switch-form-demo'

export const metadata: Metadata = {title: 'Switch'}

const USAGE_CODE = `import {Switch} from '@/components/composite/control-switch'

<Field orientation="horizontal" className={cn('w-fit gap-2', FIELD_FOCUS_RING)}>
  <Switch id="marketing" defaultChecked />
  <FieldLabel htmlFor="marketing">마케팅 정보 수신</FieldLabel>
</Field>`

const FORM_CODE = `const [enabled, setEnabled] = useState(false)

<form onSubmit={handleSubmit}>
  <Field orientation="horizontal" className={cn('w-fit gap-2', FIELD_FOCUS_RING)}>
    <Switch
      id="push-notification"
      name="pushNotification"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
    <FieldLabel htmlFor="push-notification">푸시 알림 받기</FieldLabel>
  </Field>
</form>

new FormData(form).has('pushNotification')
// 켜짐: true, 꺼짐: false`

const LINK_CLASS = 'text-primary-strong underline underline-offset-4'

const SIZE_COLUMNS = [
    {key: 'size', header: 'size', align: 'start', rowHeader: true},
    {key: 'height', header: '트랙 (폭 × 높이)', align: 'start'},
    {key: 'thumb', header: '손잡이', align: 'start'},
    {key: 'use', header: '사용 기준', align: 'start', wrap: true},
] as const

const SIZE_ROWS = [
    {key: 'lg', cells: [<code key="size">lg</code>, '72 × 40px', '32px', '넓은 설정 영역']},
    {key: 'md', cells: [<code key="size">md</code>, '64 × 40px', '28px', '일반 설정 (기본값)']},
    {key: 'sm', cells: [<code key="size">sm</code>, '56 × 32px', '24px', '목록 · 표처럼 촘촘한 영역']},
] as const

const STATE_COLUMNS = [
    {key: 'state', header: '상태', align: 'start', rowHeader: true},
    {key: 'preview', header: '기본', align: 'start'},
    {key: 'disabled', header: '비활성 (disabled)', align: 'start'},
    {key: 'prop', header: '지정 방법', align: 'start', wrap: true},
] as const

const STATE_ROWS = [
    {
        key: 'off',
        cells: [
            '꺼짐',
            <Switch key="preview" aria-label="꺼짐" />,
            <Switch key="disabled" disabled aria-label="꺼짐 비활성" />,
            '기본',
        ],
    },
    {
        key: 'on',
        cells: [
            '켜짐',
            <Switch key="preview" defaultChecked aria-label="켜짐" />,
            <Switch key="disabled" defaultChecked disabled aria-label="켜짐 비활성" />,
            <code key="prop">checked / defaultChecked</code>,
        ],
    },
] as const

const CHOICE_COLUMNS = [
    {key: 'case', header: '사용 상황', align: 'start', rowHeader: true},
    {key: 'component', header: '선택', align: 'start'},
    {key: 'note', header: '기준', align: 'start', wrap: true},
] as const

const CHOICE_ROWS = [
    {
        key: 'switch',
        cells: [
            '바꾸는 즉시 반영되는 켜짐 · 꺼짐 설정',
            <code key="component">Switch</code>,
            '알림 받기 · 공개 여부처럼 저장 버튼 없이 적용합니다.',
        ],
    },
    {
        key: 'checkbox',
        cells: [
            '제출 전에 확인하는 동의 · 여러 개 선택',
            <Link key="component" href="/component-guide/checkbox" className={LINK_CLASS}>
                Checkbox
            </Link>,
            '폼을 제출할 때 함께 보냅니다.',
        ],
    },
    {
        key: 'radio',
        cells: [
            '켜짐 · 꺼짐이 아닌 둘 이상의 선택지 중 하나',
            <Link key="component" href="/component-guide/radio" className={LINK_CLASS}>
                Radio
            </Link>,
            '선택지마다 이름이 있을 때 씁니다.',
        ],
    },
] as const

const PROPS_ITEMS = [
    ['Switch', 'checked', '켜짐 상태입니다. 제어 방식에 씁니다.', 'undefined', 'boolean'],
    ['Switch', 'onCheckedChange', '상태가 바뀔 때 호출됩니다.', 'undefined', '(checked: boolean) => void'],
    ['Switch', 'defaultChecked', '비제어 초기 상태입니다.', 'undefined (꺼짐)', 'boolean'],
    ['Switch', 'size', '크기입니다(변형 표 참고).', '"md"', '"lg" | "md" | "sm"'],
    [
        'Switch',
        'name / value',
        '폼 필드 이름과 제출값입니다. 켜졌을 때만 제출되며 value 기본값은 on 입니다.',
        'undefined',
        'string',
    ],
    ['Switch', 'required / form', '필수 여부와 연결할 form 입니다.', 'undefined', 'boolean / string'],
    ['Switch', 'disabled', '포커스 · 전환 · 폼 제출에서 빠집니다.', 'false', 'boolean'],
    [
        'Switch',
        'id / aria-label / aria-describedby',
        'FieldLabel · 설명과 연결합니다. 라벨이 없으면 aria-label 을 줍니다.',
        'undefined',
        'HTML attributes',
    ],
    [
        'Switch',
        'className',
        '트랙에 덧붙일 클래스입니다. 공통 스타일은 theme/switch.variants.ts 에서 바꿉니다.',
        'undefined',
        'string',
    ],
] as const

const A11Y_ITEMS = [
    <>
        Radix Switch 가 <code>role=&quot;switch&quot;</code> 와 <code>aria-checked</code> 를 제공합니다[8.2.1].
        <br />
        <kbd>Tab</kbd> 으로 이동하고 <kbd>Space</kbd> · <kbd>Enter</kbd> 로 전환합니다[6.1.1].
    </>,
    <>
        <code>FieldLabel htmlFor</code> 연결이 기본입니다. 라벨이 없으면 <code>aria-label</code> 을 줍니다[7.4.1].
    </>,
    <>
        포커스는 <code>focus-visible</code> 외곽선으로 표시됩니다[6.1.2].
        <br />
        켜짐 · 꺼짐은 색 외에 손잡이 위치로도 구분됩니다[5.3.1].
    </>,
    <>
        <code>disabled</code> 는 포커스를 받지 않습니다.
        <br />
        이유가 필요하면 근처 텍스트로 안내합니다.
    </>,
    <>
        전환 즉시 반영되는 설정에만 씁니다[7.2.1].
        <br />
        제출 전 확인이 필요한 동의는 Checkbox 를 씁니다.
    </>,
]

const SwitchGuidePage = () => (
    <GuidePageShell
        title="Switch"
        description="바로 반영되는 켜짐 · 꺼짐 설정에 쓰는 입력입니다."
        related={['/component-guide/checkbox', '/component-guide/radio', '/component-guide/form-fields']}
    >
        <GuideSection
            name="기본 사용"
            description={
                <>
                    <code>@/components/composite/control-switch</code> 에서 <code>Switch</code> 를 가져옵니다(
                    <code>ControlSwitch</code> 는 같은 컴포넌트의 다른 이름).
                    <br />
                    <code>ui/switch</code> 는 프로젝트 스타일이 없는 원본이라 화면에서 직접 쓰지 않습니다.
                    <br />
                    <code>FieldLabel</code> 의 <code>htmlFor</code> 와 <code>Switch</code> 의 <code>id</code> 를
                    연결합니다.
                </>
            }
        >
            <div className="flex flex-col gap-4">
                <Field orientation="horizontal" className={cn('w-fit gap-2', FIELD_FOCUS_RING)}>
                    <Switch id="switch-marketing" defaultChecked />
                    <FieldLabel htmlFor="switch-marketing">마케팅 정보 수신</FieldLabel>
                </Field>
                <Field orientation="horizontal" className={cn('w-fit gap-2', FIELD_FOCUS_RING)}>
                    <Switch id="switch-push" />
                    <FieldLabel htmlFor="switch-push">푸시 알림 받기</FieldLabel>
                </Field>
            </div>
            <CodeBlock code={USAGE_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection
            name="변형"
            description={
                <>
                    <code>size</code> 로 크기를 고릅니다. 기본은 <code>md</code> 입니다.
                </>
            }
        >
            <Table caption="Switch size 사용 기준" columns={SIZE_COLUMNS} rows={SIZE_ROWS} size="md" />
            <div className="flex flex-wrap items-center gap-8">
                {(['lg', 'md', 'sm'] as const).map((size) => (
                    <div key={size} className="flex flex-col items-center gap-2">
                        <Switch size={size} defaultChecked aria-label={`${size} 켜짐`} />
                        <code>{size}</code>
                    </div>
                ))}
            </div>
        </GuideSection>

        <GuideSection
            name="상태"
            description={
                <>
                    꺼짐 · 켜짐 두 가지입니다.
                    <br />각 상태에 <code>disabled</code> 를 더하면 비활성입니다.
                </>
            }
        >
            <Table caption="Switch 상태 지정 방법" columns={STATE_COLUMNS} rows={STATE_ROWS} size="md" />
        </GuideSection>

        <GuideSection
            name="데이터 연결"
            description={
                <>
                    <code>name</code> 을 주면 켜진 Switch 만 제출됩니다. 켜짐 여부는 <code>FormData.has()</code> 로
                    읽습니다.
                    <br />
                    바로 저장하는 설정은 <code>onCheckedChange</code> 의 값을 그대로 씁니다.
                </>
            }
        >
            <SwitchFormDemo />
            <CodeBlock code={FORM_CODE} language="tsx" copyLabel="복사" />
        </GuideSection>

        <GuideSection name="컴포넌트 선택" description="바로 반영되는지, 제출할 때 보내는지로 나눕니다.">
            <Table
                caption="Switch · Checkbox · Radio 사용 기준"
                columns={CHOICE_COLUMNS}
                rows={CHOICE_ROWS}
                size="md"
            />
        </GuideSection>

        <GuideSection name="접근성">
            <GuideBulletList items={A11Y_ITEMS} />
        </GuideSection>

        <GuideSection name="Props API" description="size 외에는 Radix Switch 속성을 그대로 받습니다.">
            <PropsTable items={PROPS_ITEMS} caption="Switch Props 목록" />
        </GuideSection>
    </GuidePageShell>
)

export default SwitchGuidePage
